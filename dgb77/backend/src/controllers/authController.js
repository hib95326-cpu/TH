const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { generateToken, generateRefreshToken, verifyToken } = require('../utils/tokenManager');
const { validateEmail, validatePassword, validateFullName, sanitizeInput } = require('../utils/validation');

// ============================================
// Sign Up (إنشاء حساب جديد)
// ============================================
const signUp = async (req, res, next) => {
    try {
        const { fullName, email, password, passwordConfirm } = sanitizeInput(req.body);

        // التحقق من وجود جميع الحقول المطلوبة
        if (!fullName || !email || !password || !passwordConfirm) {
            return res.status(400).json({
                success: false,
                message: 'جميع الحقول مطلوبة: الاسم الثلاثي، البريد الإلكتروني، كلمة المرور'
            });
        }

        // التحقق من تطابق كلمات المرور
        if (password !== passwordConfirm) {
            return res.status(400).json({
                success: false,
                message: 'كلمات المرور غير متطابقة'
            });
        }

        // التحقق من صحة البريد الإلكتروني
        if (!validateEmail(email)) {
            return res.status(400).json({
                success: false,
                message: 'البريد الإلكتروني غير صحيح'
            });
        }

        // التحقق من صحة كلمة المرور
        if (!validatePassword(password)) {
            return res.status(400).json({
                success: false,
                message: 'كلمة المرور يجب أن تكون على الأقل 6 أحرف'
            });
        }

        // التحقق من صحة الاسم
        if (!validateFullName(fullName)) {
            return res.status(400).json({
                success: false,
                message: 'الاسم يجب أن يكون على الأقل 3 أحرف ويتضمن الاسم الأول والأخير'
            });
        }

        // التحقق من عدم وجود بريد إلكتروني مكرر
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'هذا البريد الإلكتروني مسجل بالفعل'
            });
        }

        // إنشاء مستخدم جديد
        const newUser = await User.create({
            fullName,
            email: email.toLowerCase(),
            password
        });

        // توليد التوكنات
        const token = generateToken(newUser._id);
        const refreshToken = generateRefreshToken(newUser._id);

        // حفظ التوكن في قاعدة البيانات (اختياري)
        newUser.refreshToken = refreshToken;
        await newUser.save();

        // إرسال الاستجابة
        res.status(201).json({
            success: true,
            message: 'تم إنشاء الحساب بنجاح! مرحباً بك في TH Store',
            data: {
                user: newUser.toJSON(),
                token,
                refreshToken
            }
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// Login (تسجيل الدخول)
// ============================================
const login = async (req, res, next) => {
    try {
        const { email, password } = sanitizeInput(req.body);

        // التحقق من وجود البريد وكلمة المرور
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'البريد الإلكتروني وكلمة المرور مطلوبان'
            });
        }

        // البحث عن المستخدم وتضمين كلمة المرور
        const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

        // التحقق من وجود المستخدم
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
            });
        }

        // التحقق من حالة الحساب
        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: 'حسابك معطل. يرجى التواصل مع الدعم'
            });
        }

        // التحقق من كلمة المرور
        const isPasswordMatch = await user.matchPassword(password);
        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
            });
        }

        // تحديث وقت آخر تسجيل دخول
        user.lastLogin = new Date();
        await user.save();

        // توليد التوكنات
        const token = generateToken(user._id);
        const refreshToken = generateRefreshToken(user._id);

        // حفظ التوكن في قاعدة البيانات (اختياري)
        user.refreshToken = refreshToken;
        await user.save();

        res.status(200).json({
            success: true,
            message: 'تم تسجيل الدخول بنجاح',
            data: {
                user: user.toJSON(),
                token,
                refreshToken,
                expiresIn: '7d'
            }
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// Logout (تسجيل الخروج)
// ============================================
const logout = async (req, res, next) => {
    try {
        const userId = req.user._id;

        // حذف التوكن من قاعدة البيانات (إذا كنت تحفظه)
        await User.findByIdAndUpdate(userId, { refreshToken: null });

        res.status(200).json({
            success: true,
            message: 'تم تسجيل الخروج بنجاح'
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// Get Current User (الحصول على بيانات المستخدم الحالي)
// ============================================
const getCurrentUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'المستخدم غير موجود'
            });
        }

        res.status(200).json({
            success: true,
            data: user.toJSON()
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// Refresh Token (تحديث التوكن)
// ============================================
const refreshTokenHandler = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({
                success: false,
                message: 'رمز التحديث مطلوب'
            });
        }

        // التحقق من صحة Refresh Token
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const user = await User.findById(decoded.id);

        if (!user || user.refreshToken !== refreshToken) {
            return res.status(401).json({
                success: false,
                message: 'رمز التحديث غير صحيح'
            });
        }

        // توليد توكن جديد
        const newToken = generateToken(user._id);

        res.status(200).json({
            success: true,
            data: {
                token: newToken,
                expiresIn: '7d'
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    signUp,
    login,
    logout,
    getCurrentUser,
    refreshTokenHandler
};
