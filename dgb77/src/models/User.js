const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// User Schema
const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, 'الاسم الثلاثي مطلوب'],
            trim: true,
            minlength: [3, 'الاسم يجب أن لا يقل عن 3 أحرف'],
            maxlength: [100, 'الاسم يجب أن لا يزيد عن 100 حرف']
        },
        email: {
            type: String,
            required: [true, 'البريد الإلكتروني مطلوب'],
            unique: [true, 'هذا البريد الإلكتروني مسجل بالفعل'],
            lowercase: true,
            match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'البريد الإلكتروني غير صحيح']
        },
        password: {
            type: String,
            required: [true, 'كلمة المرور مطلوبة'],
            minlength: [6, 'كلمة المرور يجب أن لا تقل عن 6 أحرف'],
            select: false // لا نرجع كلمة المرور بشكل افتراضي
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user'
        },
        isActive: {
            type: Boolean,
            default: true
        },
        phone: {
            type: String,
            trim: true
        },
        address: {
            city: String,
            country: String,
            zipCode: String,
            fullAddress: String
        },
        profileImage: {
            type: String,
            default: null
        },
        lastLogin: {
            type: Date,
            default: null
        },
        createdAt: {
            type: Date,
            default: Date.now
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

// Hash password قبل الحفظ
userSchema.pre('save', async function(next) {
    // إذا لم يتم تعديل كلمة المرور، تخطي التشفير
    if (!this.isModified('password')) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_ROUNDS) || 10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// دالة للتحقق من كلمة المرور
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// إخفاء كلمة المرور عند تحويل لـ JSON
userSchema.methods.toJSON = function() {
    const user = this.toObject();
    delete user.password;
    return user;
};

module.exports = mongoose.model('User', userSchema);
