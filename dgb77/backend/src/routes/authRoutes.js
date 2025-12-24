const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const {
    signUp,
    login,
    logout,
    getCurrentUser,
    refreshTokenHandler
} = require('../controllers/authController');

// ============================================
// مسارات المصادقة (بدون حماية)
// ============================================

/**
 * @route   POST /api/auth/register
 * @desc    إنشاء حساب جديد
 * @body    { fullName, email, password, passwordConfirm }
 * @returns { success, message, data: { user, token, refreshToken } }
 */
router.post('/register', signUp);

/**
 * @route   POST /api/auth/login
 * @desc    تسجيل الدخول
 * @body    { email, password }
 * @returns { success, message, data: { user, token, refreshToken } }
 */
router.post('/login', login);

/**
 * @route   POST /api/auth/refresh
 * @desc    تحديث التوكن
 * @body    { refreshToken }
 * @returns { success, data: { token, expiresIn } }
 */
router.post('/refresh', refreshTokenHandler);

// ============================================
// مسارات المصادقة (محمية بـ auth)
// ============================================

/**
 * @route   GET /api/auth/me
 * @desc    الحصول على بيانات المستخدم الحالي
 * @auth    Bearer Token
 * @returns { success, data: user }
 */
router.get('/me', auth, getCurrentUser);

/**
 * @route   POST /api/auth/logout
 * @desc    تسجيل الخروج
 * @auth    Bearer Token
 * @returns { success, message }
 */
router.post('/logout', auth, logout);

module.exports = router;
