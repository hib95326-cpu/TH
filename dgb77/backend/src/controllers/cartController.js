const Cart = require('../models/Cart');
const Product = require('../models/Product');

// ============================================
// الحصول على سلة المستخدم
// ============================================
const getCart = async (req, res, next) => {
    try {
        const userId = req.user._id;

        let cart = await Cart.findOne({ userId }).populate('items.productId');

        if (!cart) {
            cart = await Cart.create({ userId, items: [] });
        }

        res.status(200).json({
            success: true,
            data: cart
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// إضافة منتج للسلة
// ============================================
const addToCart = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { productId, quantity = 1 } = req.body;

        // التحقق من المدخلات
        if (!productId || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: 'معرف المنتج والكمية مطلوبان'
            });
        }

        // التحقق من وجود المنتج
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'المنتج غير موجود'
            });
        }

        // التحقق من توفر المنتج
        if (product.stock < quantity) {
            return res.status(400).json({
                success: false,
                message: `الكمية المطلوبة غير متوفرة. المتوفر: ${product.stock}`
            });
        }

        // الحصول على أو إنشاء السلة
        let cart = await Cart.findOne({ userId });
        if (!cart) {
            cart = await Cart.create({ userId, items: [] });
        }

        // البحث عن المنتج في السلة
        const existingItem = cart.items.find(item => item.productId.toString() === productId);

        if (existingItem) {
            // إذا كان موجود، زيادة الكمية
            const newQuantity = existingItem.quantity + quantity;
            if (product.stock < newQuantity) {
                return res.status(400).json({
                    success: false,
                    message: `الكمية الإجمالية تتجاوز المتوفر. المتوفر: ${product.stock}`
                });
            }
            existingItem.quantity = newQuantity;
        } else {
            // إضافة منتج جديد
            cart.items.push({
                productId,
                quantity,
                price: product.price
            });
        }

        // حفظ السلة
        cart.calculateTotal();
        await cart.save();

        res.status(200).json({
            success: true,
            message: 'تم إضافة المنتج للسلة بنجاح',
            data: await cart.populate('items.productId')
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// تحديث كمية المنتج في السلة
// ============================================
const updateCartItem = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { productId, quantity } = req.body;

        // التحقق من المدخلات
        if (!productId || !quantity || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: 'معرف المنتج والكمية مطلوبان'
            });
        }

        // الحصول على السلة
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'السلة غير موجودة'
            });
        }

        // البحث عن المنتج
        const cartItem = cart.items.find(item => item.productId.toString() === productId);
        if (!cartItem) {
            return res.status(404).json({
                success: false,
                message: 'المنتج غير موجود في السلة'
            });
        }

        // التحقق من توفر الكمية
        const product = await Product.findById(productId);
        if (product.stock < quantity) {
            return res.status(400).json({
                success: false,
                message: `الكمية المطلوبة غير متوفرة. المتوفر: ${product.stock}`
            });
        }

        // تحديث الكمية
        cartItem.quantity = quantity;
        cartItem.addedAt = new Date();

        // حفظ السلة
        cart.calculateTotal();
        await cart.save();

        res.status(200).json({
            success: true,
            message: 'تم تحديث الكمية بنجاح',
            data: await cart.populate('items.productId')
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// حذف منتج من السلة
// ============================================
const removeFromCart = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { productId } = req.body;

        if (!productId) {
            return res.status(400).json({
                success: false,
                message: 'معرف المنتج مطلوب'
            });
        }

        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'السلة غير موجودة'
            });
        }

        // إزالة المنتج
        cart.items = cart.items.filter(item => item.productId.toString() !== productId);

        // حفظ السلة
        cart.calculateTotal();
        await cart.save();

        res.status(200).json({
            success: true,
            message: 'تم حذف المنتج من السلة بنجاح',
            data: await cart.populate('items.productId')
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// تفريغ السلة
// ============================================
const clearCart = async (req, res, next) => {
    try {
        const userId = req.user._id;

        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'السلة غير موجودة'
            });
        }

        cart.items = [];
        cart.calculateTotal();
        await cart.save();

        res.status(200).json({
            success: true,
            message: 'تم تفريغ السلة بنجاح',
            data: cart
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
};
