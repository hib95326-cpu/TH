const mongoose = require('mongoose');

// اتصال قاعدة البيانات
const connectDB = async () => {
    try {
        const URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/th-store';
        
        const connection = await mongoose.connect(URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log(`✓ تم الاتصال بقاعدة البيانات: ${connection.connection.host}`);
        return connection;
    } catch (error) {
        console.error('✗ خطأ في الاتصال بقاعدة البيانات:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
