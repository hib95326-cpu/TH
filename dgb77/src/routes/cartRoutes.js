const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
} = require('../controllers/cartController');

// ============================================
// جميع مسارات السلة (محمية بـ auth)
// ============================================

/**
 * @route   GET /api/cart
 * @desc    الحصول على سلة المستخدم
 * @auth    Bearer Token
 * @returns { success, data: cart }
 */
router.get('/', auth, getCart);

/**
 * @route   POST /api/cart/add
 * @desc    إضافة منتج للسلة
 * @auth    Bearer Token
 * @body    { productId, quantity }
 * @returns { success, message, data: cart }
 */
router.post('/add', auth, addToCart);

/**
 * @route   PUT /api/cart/update
 * @desc    تحديث كمية منتج في السلة
 * @auth    Bearer Token
 * @body    { productId, quantity }
 * @returns { success, message, data: cart }
 */
router.put('/update', auth, updateCartItem);

/**
 * @route   POST /api/cart/remove
 * @desc    حذف منتج من السلة
 * @auth    Bearer Token
 * @body    { productId }
 * @returns { success, message, data: cart }
 */
router.post('/remove', auth, removeFromCart);

/**
 * @route   DELETE /api/cart/clear
 * @desc    تفريغ السلة بالكامل
 * @auth    Bearer Token
 * @returns { success, message, data: cart }
 */
router.delete('/clear', auth, clearCart);

module.exports = router;
