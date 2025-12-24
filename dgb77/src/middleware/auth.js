const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware للتحقق من التوكن وحماية المسارات
const auth = async (req, res, next) => {
    try {
        let token;

        // البحث عن التوكن في رؤوس الطلب
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        // التحقق من وجود التوكن
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'لم يتم العثور على توكن المصادقة. يرجى تسجيل الدخول أولاً.'
            });
        }

        // التحقق من صحة التوكن
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);

        if (!req.user) {
            return res.status(404).json({
                success: false,
                message: 'المستخدم غير موجود.'
            });
        }

        if (!req.user.isActive) {
            return res.status(403).json({
                success: false,
                message: 'حسابك معطل. يرجى التواصل مع الدعم.'
            });
        }

        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'انتهت صلاحية التوكن. يرجى تسجيل الدخول مجدداً.'
            });
        }
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                success: false,
                message: 'توكن غير صحيح.'
            });
        }
        res.status(500).json({
            success: false,
            message: 'خطأ في المصادقة',
            error: error.message
        });
    }
};

// Middleware للتحقق من صلاحيات الأدمن
const adminAuth = async (req, res, next) => {
    try {
        // التأكد من وجود المستخدم (يجب تشغيل middleware auth قبل هذا)
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'يجب تسجيل الدخول أولاً.'
            });
        }

        // التحقق من كون المستخدم أدمن
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'ليس لديك صلاحيات كافية للوصول لهذا المورد.'
            });
        }

        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'خطأ في التحقق من الصلاحيات',
            error: error.message
        });
    }
};

module.exports = { auth, adminAuth };
