const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const {
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrderStatus,
    cancelOrder,
    getAllOrders
} = require('../controllers/orderController');

// ============================================
// مسارات الطلبات (محمية بـ auth)
// ============================================

/**
 * @route   POST /api/orders
 * @desc    إنشاء طلب جديد
 * @auth    Bearer Token
 * @body    { shippingAddress, paymentMethod, shippingCost, discount }
 * @returns { success, message, data: order }
 */
router.post('/', auth, createOrder);

/**
 * @route   GET /api/orders/my-orders
 * @desc    الحصول على طلبات المستخدم
 * @auth    Bearer Token
 * @query   page, limit, status
 * @returns { success, data: orders[], pagination }
 */
router.get('/my-orders', auth, getUserOrders);

/**
 * @route   GET /api/orders/:orderId
 * @desc    الحصول على تفاصيل طلب معين
 * @auth    Bearer Token
 * @params  orderId
 * @returns { success, data: order }
 */
router.get('/:orderId', auth, getOrderById);

/**
 * @route   PATCH /api/orders/:orderId/cancel
 * @desc    إلغاء الطلب
 * @auth    Bearer Token
 * @params  orderId
 * @returns { success, message, data: order }
 */
router.patch('/:orderId/cancel', auth, cancelOrder);

// ============================================
// مسارات الطلبات للأدمن (محمية بـ auth و adminAuth)
// ============================================

/**
 * @route   GET /api/orders
 * @desc    الحصول على جميع الطلبات
 * @auth    Bearer Token (Admin)
 * @query   page, limit, status, paymentStatus
 * @returns { success, data: orders[], pagination }
 */
router.get('/', auth, adminAuth, getAllOrders);

/**
 * @route   PUT /api/orders/:orderId/status
 * @desc    تحديث حالة الطلب
 * @auth    Bearer Token (Admin)
 * @params  orderId
 * @body    { status, paymentStatus, trackingNumber }
 * @returns { success, message, data: order }
 */
router.put('/:orderId/status', auth, adminAuth, updateOrderStatus);

module.exports = router;
