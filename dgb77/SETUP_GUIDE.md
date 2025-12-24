# 🚀 دليل التثبيت والتشغيل

## المتطلبات

- Node.js v14 أو أحدث
- MongoDB (محلي أو عبر الإنترنت)
- npm أو yarn

---

## خطوات التثبيت

### 1. تثبيت المكتبات

```bash
cd backend
npm install
```

### 2. إعداد متغيرات البيئة

أنشئ ملف `.env` في مجلد `backend`:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/th-store
MONGODB_TEST_URI=mongodb://localhost:27017/th-store-test

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345678
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_in_production_87654321
JWT_REFRESH_EXPIRE=30d

# Bcrypt
BCRYPT_ROUNDS=10

# CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:8080,file://
```

### 3. تشغيل MongoDB

**على Windows:**
```bash
mongod
```

**أو استخدم MongoDB Atlas (السحابة):**
```
mongodb+srv://username:password@cluster.mongodb.net/th-store
```

### 4. تشغيل الخادم

**للتطوير (مع Nodemon):**
```bash
npm run dev
```

**للإنتاج:**
```bash
npm start
```

---

## ✅ التحقق من التشغيل

بعد التشغيل، يجب أن ترى:

```
==================================================
✓ Server is running on port 5000
✓ Environment: development
✓ Database: mongodb://localhost:27017/th-store
==================================================
```

جرّب الـ Health Check:
```
GET http://localhost:5000/api/health
```

---

## 📝 أمثلة الاستخدام

### 1. التسجيل

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "أحمد محمد علي",
    "email": "ahmed@example.com",
    "password": "Password123",
    "passwordConfirm": "Password123"
  }'
```

### 2. تسجيل الدخول

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ahmed@example.com",
    "password": "Password123"
  }'
```

### 3. إضافة منتج للسلة

```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "PRODUCT_ID_HERE",
    "quantity": 1
  }'
```

### 4. إنشاء طلب

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "shippingAddress": {
      "fullName": "أحمد محمد",
      "email": "ahmed@example.com",
      "phone": "0501234567",
      "city": "الرياض",
      "country": "السعودية",
      "zipCode": "12345",
      "fullAddress": "شارع النيل"
    },
    "paymentMethod": "credit_card",
    "shippingCost": 50
  }'
```

---

## 📂 هيكل المجلدات

```
backend/
├── src/
│   ├── config/           # إعدادات قاعدة البيانات
│   │   └── database.js
│   ├── controllers/      # منطق المعالجة
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── middleware/       # Middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/           # نماذج قاعدة البيانات
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/           # المسارات
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── utils/            # دوال مساعدة
│   │   ├── tokenManager.js
│   │   └── validation.js
│   └── server.js         # الملف الرئيسي
├── .env                  # متغيرات البيئة
├── .gitignore
├── package.json
└── API_DOCUMENTATION.md  # توثيق API
```

---

## 🧪 الاختبار

### استخدام Postman

1. فتح Postman
2. استيراد Collection من `postman_collection.json`
3. تعيين متغير `BASE_URL` على `http://localhost:5000/api`
4. تشغيل الاختبارات

### استخدام cURL

انظر أمثلة الاستخدام أعلاه

### استخدام Thunder Client (VS Code Extension)

1. تثبيت Extension Thunder Client
2. استيراد Collection
3. تشغيل الطلبات

---

## 🔧 متغيرات البيئة المهمة

| المتغير | الوصف | الافتراضي |
|---------|-------|---------|
| PORT | منفذ الخادم | 5000 |
| NODE_ENV | بيئة التشغيل | development |
| MONGODB_URI | عنوان قاعدة البيانات | localhost:27017 |
| JWT_SECRET | مفتاح التشفير | - |
| BCRYPT_ROUNDS | عدد جولات التشفير | 10 |
| CORS_ORIGIN | أصول CORS المسموحة | * |

---

## ⚠️ استكشاف الأخطاء

### خطأ: Cannot connect to MongoDB

**الحل:**
```bash
# تأكد من تشغيل MongoDB
mongod

# أو تحقق من اتصال MongoDB Atlas
```

### خطأ: Port 5000 already in use

**الحل:**
```bash
# غيّر PORT في .env
PORT=5001

# أو أغلق التطبيق الآخر الذي يستخدم المنفذ
```

### خطأ: JWT Secret not defined

**الحل:**
```bash
# تأكد من وجود JWT_SECRET في .env
JWT_SECRET=your_secret_key_here
```

---

## 📚 موارد إضافية

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express Documentation](https://expressjs.com/)
- [JWT Introduction](https://jwt.io/)
- [Bcryptjs Documentation](https://www.npmjs.com/package/bcryptjs)

---

## 📞 الدعم

للمساعدة أو الإبلاغ عن مشاكل، يرجى التواصل عبر البريد الإلكتروني.

**تم آخر تحديث:** 24 ديسمبر 2024
