// مساعدات التحقق من البيانات
const validateEmail = (email) => {
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return emailRegex.test(email);
};

const validatePassword = (password) => {
    // على الأقل 6 أحرف
    return password && password.length >= 6;
};

const validateFullName = (name) => {
    // على الأقل 3 أحرف بدون أرقام متوالية
    return name && name.length >= 3 && name.trim().split(' ').length >= 2;
};

const validatePhone = (phone) => {
    // رقم هاتف بسيط (يمكن تعديله حسب الحاجة)
    const phoneRegex = /^(\+\d{1,3}[- ]?)?\d{7,15}$/;
    return phoneRegex.test(phone);
};

// دالة لتنظيف البيانات من المسافات الزائدة
const sanitizeInput = (obj) => {
    const sanitized = {};
    for (let key in obj) {
        if (typeof obj[key] === 'string') {
            sanitized[key] = obj[key].trim();
        } else {
            sanitized[key] = obj[key];
        }
    }
    return sanitized;
};

module.exports = {
    validateEmail,
    validatePassword,
    validateFullName,
    validatePhone,
    sanitizeInput
};
