const User = require('../models/User');
const { validatePassword, validatePhone, sanitizeInput } = require('../utils/validation');

// ============================================
// تعديل بيانات المستخدم
// ============================================
const updateUserProfile = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { fullName, phone, city, country, zipCode, fullAddress } = sanitizeInput(req.body);

        // تحديد الحقول المسموحة للتعديل
        const updateData = {};
        if (fullName) updateData.fullName = fullName;
        if (phone) {
            if (!validatePhone(phone)) {
                return res.status(400).json({
                    success: false,
                    message: 'رقم الهاتف غير صحيح'
                });
            }
            updateData.phone = phone;
        }
        
        // تحديث العنوان
        if (city || country || zipCode || fullAddress) {
            updateData.address = {
                city: city || req.user.address?.city,
                country: country || req.user.address?.country,
                zipCode: zipCode || req.user.address?.zipCode,
                fullAddress: fullAddress || req.user.address?.fullAddress
            };
        }

        const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            message: 'تم تحديث بيانات الملف الشخصي بنجاح',
            data: updatedUser.toJSON()
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// تغيير كلمة المرور
// ============================================
const changePassword = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { currentPassword, newPassword, newPasswordConfirm } = req.body;

        // التحقق من وجود جميع الحقول
        if (!currentPassword || !newPassword || !newPasswordConfirm) {
            return res.status(400).json({
                success: false,
                message: 'جميع الحقول مطلوبة'
            });
        }

        // التحقق من تطابق كلمات المرور الجديدة
        if (newPassword !== newPasswordConfirm) {
            return res.status(400).json({
                success: false,
                message: 'كلمات المرور الجديدة غير متطابقة'
            });
        }

        // التحقق من صحة كلمة المرور الجديدة
        if (!validatePassword(newPassword)) {
            return res.status(400).json({
                success: false,
                message: 'كلمة المرور يجب أن تكون على الأقل 6 أحرف'
            });
        }

        // الحصول على المستخدم مع كلمة المرور
        const user = await User.findById(userId).select('+password');

        // التحقق من كلمة المرور الحالية
        const isPasswordMatch = await user.matchPassword(currentPassword);
        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: 'كلمة المرور الحالية غير صحيحة'
            });
        }

        // تحديث كلمة المرور
        user.password = newPassword;
        await user.save();

        res.status(200).json({
            success: true,
            message: 'تم تغيير كلمة المرور بنجاح'
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// حذف حساب المستخدم
// ============================================
const deleteUserAccount = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                success: false,
                message: 'كلمة المرور مطلوبة للتأكيد'
            });
        }

        // الحصول على المستخدم مع كلمة المرور
        const user = await User.findById(userId).select('+password');

        // التحقق من كلمة المرور
        const isPasswordMatch = await user.matchPassword(password);
        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: 'كلمة المرور غير صحيحة'
            });
        }

        // حذف المستخدم
        await User.findByIdAndDelete(userId);

        res.status(200).json({
            success: true,
            message: 'تم حذف الحساب بنجاح. نتمنى أن نراك قريباً.'
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// الحصول على ملف المستخدم (للأدمن)
// ============================================
const getUserById = async (req, res, next) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);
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
// قائمة المستخدمين (للأدمن فقط)
// ============================================
const getAllUsers = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, role } = req.query;
        
        const query = role ? { role } : {};
        
        const users = await User
            .find(query)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .select('-password');

        const count = await User.countDocuments(query);

        res.status(200).json({
            success: true,
            data: users.map(u => u.toJSON()),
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
// تحديث صلاحيات المستخدم (للأدمن فقط)
// ============================================
const updateUserRole = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const { role } = req.body;

        if (!['user', 'admin'].includes(role)) {
            return res.status(400).json({
                success: false,
                message: 'الصلاحية غير صحيحة. يجب أن تكون user أو admin'
            });
        }

        const user = await User.findByIdAndUpdate(userId, { role }, { new: true });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'المستخدم غير موجود'
            });
        }

        res.status(200).json({
            success: true,
            message: 'تم تحديث صلاحيات المستخدم بنجاح',
            data: user.toJSON()
        });

    } catch (error) {
        next(error);
    }
};

// ============================================
// تفعيل/تعطيل حساب (للأدمن فقط)
// ============================================
const toggleUserStatus = async (req, res, next) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'المستخدم غير موجود'
            });
        }

        user.isActive = !user.isActive;
        await user.save();

        res.status(200).json({
            success: true,
            message: `تم ${user.isActive ? 'تفعيل' : 'تعطيل'} الحساب بنجاح`,
            data: user.toJSON()
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    updateUserProfile,
    changePassword,
    deleteUserAccount,
    getUserById,
    getAllUsers,
    updateUserRole,
    toggleUserStatus
};
