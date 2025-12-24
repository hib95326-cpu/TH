// Middleware للتعامل مع الأخطاء
const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;

    // Error من Mongoose
    if (err.name === 'MongoServerError' && err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        err.message = `${field} موجود بالفعل. يرجى استخدام قيمة أخرى.`;
        err.statusCode = 400;
    }

    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors)
            .map(e => e.message)
            .join(', ');
        err.message = messages;
        err.statusCode = 400;
    }

    res.status(err.statusCode).json({
        success: false,
        message: err.message || 'حدث خطأ في الخادم',
        ...(process.env.NODE_ENV === 'development' && { error: err })
    });
};

module.exports = errorHandler;
