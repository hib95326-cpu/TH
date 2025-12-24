const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// ============================================
// إنشاء طلب جديد
// ============================================
const createOrder = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { shippingAddress, paymentMethod, shippingCost = 0, discount = 0 } = req.body;

        // التحقق من البيانات المطلوبة
        if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.email || 
            !shippingAddress.phone || !shippingAddress.fullAddress) {
            return res.status(400).json({
                success: false,
                message: 'عنوان التوصيل مطلوب بالكامل'
            });
        }

        // الحصول على السلة
        const cart = await Cart.findOne({ userId }).populate('items.productId');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'السلة فارغة. لا يمكن إنشاء طلب'
            });
        }

        // التحقق من توفر المنتجات
        for (const item of cart.items) {
            const product = await Product.findById(item.productId._id);
            if (!product || product.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `المنتج ${product?.name} غير متوفر بالكمية المطلوبة`
                });
            }
        }

        // إنشاء array للمنتجات في الطلب
        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            productName: item.productId.name,
            quantity: item.quantity,
            price: item.price,
            subtotal: item.price * item.quantity
        }));

        // حساب الإجمالي
        const subtotal = cart.totalPrice;
        const totalAmount = subtotal + shippingCost - discount;

        // إنشاء الطلب
        const order = await Order.create({
            userId,
            items: orderItems,
            totalAmount,
            shippingAddress: {
                ...shippingAddress,
                email: shippingAddress.email || req.user.email
            },
            shippingCost,
            discount,
            paymentMethod,
            status: 'pending',
            paymentStatus: 'pending',
            estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // بعد 7 أيام
        });

        // تحديث المخزون
        for (const item of cart.items) {
            await Product.findByIdAndUpdate(
                item.productId._id,
                { $inc: { stock: -item.quantity } }
            );
        }

        // تفريغ السلة
        cart.items = [];
        cart.calculateTotal();
        await cart.save();

        res.status(201).json({
            success: true,
            message: 'تم إنشاء الطلب بنجاح',
            data: order
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// الحصول على الطلبات الخاصة بالمستخدم
// ============================================
const getUserOrders = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { page = 1, limit = 10, status } = req.query;

        const query = { userId };
        if (status) query.status = status;

        const orders = await Order
            .find(query)
            .populate('items.productId')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const count = await Order.countDocuments(query);

        res.status(200).json({
            success: true,
            data: orders,
            pagination: {
                page: page * 1,
                limit: limit * 1,
                total: count,
                pages: Math.ceil(count / limit)
            }
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// الحصول على تفاصيل الطلب
// ============================================
const getOrderById = async (req, res, next) => {
    try {
        const { orderId } = req.params;
        const userId = req.user._id;

        const order = await Order.findById(orderId).populate('items.productId');

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'الطلب غير موجود'
            });
        }

        // التحقق من ملكية الطلب (إلا إذا كان أدمن)
        if (order.userId.toString() !== userId.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'ليس لديك صلاحيات لعرض هذا الطلب'
            });
        }

        res.status(200).json({
            success: true,
            data: order
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// تحديث حالة الطلب (للأدمن فقط)
// ============================================
const updateOrderStatus = async (req, res, next) => {
    try {
        const { orderId } = req.params;
        const { status, paymentStatus, trackingNumber } = req.body;

        // التحقق من صحة الحالة
        const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'حالة الطلب غير صحيحة'
            });
        }

        const validPaymentStatuses = ['pending', 'completed', 'failed', 'refunded'];
        if (paymentStatus && !validPaymentStatuses.includes(paymentStatus)) {
            return res.status(400).json({
                success: false,
                message: 'حالة الدفع غير صحيحة'
            });
        }

        // تحديث الطلب
        const updateData = {};
        if (status) updateData.status = status;
        if (paymentStatus) updateData.paymentStatus = paymentStatus;
        if (trackingNumber) updateData.trackingNumber = trackingNumber;
        if (status === 'delivered') updateData.actualDelivery = new Date();

        const order = await Order.findByIdAndUpdate(orderId, updateData, { new: true });

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'الطلب غير موجود'
            });
        }

        res.status(200).json({
            success: true,
            message: 'تم تحديث حالة الطلب بنجاح',
            data: order
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// إلغاء الطلب
// ============================================
const cancelOrder = async (req, res, next) => {
    try {
        const { orderId } = req.params;
        const userId = req.user._id;

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'الطلب غير موجود'
            });
        }

        // التحقق من ملكية الطلب
        if (order.userId.toString() !== userId.toString()) {
            return res.status(403).json({
                success: false,
                message: 'ليس لديك صلاحيات لإلغاء هذا الطلب'
            });
        }

        // التحقق من إمكانية الإلغاء
        if (!['pending', 'processing'].includes(order.status)) {
            return res.status(400).json({
                success: false,
                message: 'لا يمكن إلغاء الطلب في هذه الحالة'
            });
        }

        // إرجاع المنتجات للمخزون
        for (const item of order.items) {
            await Product.findByIdAndUpdate(
                item.productId,
                { $inc: { stock: item.quantity } }
            );
        }

        // تحديث حالة الطلب
        order.status = 'cancelled';
        order.paymentStatus = 'refunded';
        await order.save();

        res.status(200).json({
            success: true,
            message: 'تم إلغاء الطلب بنجاح',
            data: order
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// جميع الطلبات (للأدمن فقط)
// ============================================
const getAllOrders = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, status, paymentStatus } = req.query;

        const query = {};
        if (status) query.status = status;
        if (paymentStatus) query.paymentStatus = paymentStatus;

        const orders = await Order
            .find(query)
            .populate('userId', 'fullName email')
            .populate('items.productId')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const count = await Order.countDocuments(query);

        res.status(200).json({
            success: true,
            data: orders,
            pagination: {
                page: page * 1,
                limit: limit * 1,
                total: count,
                pages: Math.ceil(count / limit)
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrderStatus,
    cancelOrder,
    getAllOrders
};
