const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const {
    updateUserProfile,
    changePassword,
    deleteUserAccount,
    getUserById,
    getAllUsers,
    updateUserRole,
    toggleUserStatus
} = require('../controllers/userController');

// ============================================
// مسارات المستخدم (محمية بـ auth)
// ============================================

/**
 * @route   PUT /api/users/profile
 * @desc    تحديث بيانات الملف الشخصي
 * @auth    Bearer Token
 * @body    { fullName, phone, city, country, zipCode, fullAddress }
 * @returns { success, message, data: user }
 */
router.put('/profile', auth, updateUserProfile);

/**
 * @route   POST /api/users/change-password
 * @desc    تغيير كلمة المرور
 * @auth    Bearer Token
 * @body    { currentPassword, newPassword, newPasswordConfirm }
 * @returns { success, message }
 */
router.post('/change-password', auth, changePassword);

/**
 * @route   DELETE /api/users/account
 * @desc    حذف حساب المستخدم
 * @auth    Bearer Token
 * @body    { password }
 * @returns { success, message }
 */
router.delete('/account', auth, deleteUserAccount);

// ============================================
// مسارات الأدمن (محمية بـ auth و adminAuth)
// ============================================

/**
 * @route   GET /api/users
 * @desc    الحصول على قائمة جميع المستخدمين
 * @auth    Bearer Token (Admin)
 * @query   page, limit, role
 * @returns { success, data: users[], pagination }
 */
router.get('/', auth, adminAuth, getAllUsers);

/**
 * @route   GET /api/users/:userId
 * @desc    الحصول على بيانات مستخدم معين
 * @auth    Bearer Token (Admin)
 * @params  userId
 * @returns { success, data: user }
 */
router.get('/:userId', auth, adminAuth, getUserById);

/**
 * @route   PUT /api/users/:userId/role
 * @desc    تحديث صلاحيات المستخدم
 * @auth    Bearer Token (Admin)
 * @params  userId
 * @body    { role: 'user' | 'admin' }
 * @returns { success, message, data: user }
 */
router.put('/:userId/role', auth, adminAuth, updateUserRole);

/**
 * @route   PATCH /api/users/:userId/status
 * @desc    تفعيل/تعطيل حساب المستخدم
 * @auth    Bearer Token (Admin)
 * @params  userId
 * @returns { success, message, data: user }
 */
router.patch('/:userId/status', auth, adminAuth, toggleUserStatus);

module.exports = router;
