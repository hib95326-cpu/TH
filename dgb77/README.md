# 🎮 TH Store Backend

نظام backend متكامل وآمن لمتجر إلكتروني متخصص في الألعاب والإكسسوارات الإلكترونية.

---

## 🌟 المميزات الرئيسية

### 🔐 نظام المصادقة
- ✅ التسجيل مع التحقق من البيانات
- ✅ تسجيل الدخول الآمن
- ✅ توليد JWT Tokens
- ✅ تحديث التوكنات (Refresh Tokens)
- ✅ تسجيل الخروج

### 👤 إدارة المستخدمين
- ✅ تحديث الملف الشخصي
- ✅ تغيير كلمة المرور
- ✅ حذف الحساب
- ✅ إدارة الصلاحيات (User/Admin)
- ✅ تفعيل/تعطيل الحسابات

### 🛒 نظام السلة
- ✅ إضافة/حذف المنتجات
- ✅ تحديث الكميات
- ✅ حساب الإجمالي التلقائي
- ✅ حفظ السلة للمستخدم المسجل

### 📦 نظام الطلبات
- ✅ إنشاء طلبات
- ✅ تتبع الطلبات
- ✅ إدارة حالات الطلبات
- ✅ إلغاء الطلبات
- ✅ حساب الإجمالي مع التكاليف

### 🔒 الأمان
- ✅ تشفير bcryptjs لكلمات المرور
- ✅ معايرة جميع المدخلات
- ✅ حماية CORS
- ✅ Helmet.js للأمان
- ✅ حماية من الوصول غير المصرح
- ✅ التحقق من الجلسات

### 📊 الإدارة
- ✅ لوحة تحكم الأدمن
- ✅ إدارة المستخدمين
- ✅ إدارة الطلبات
- ✅ تحديث حالات الطلبات

---

## 🛠️ التكنولوجيا المستخدمة

| الأداة | الإصدار | الوصف |
|------|---------|-------|
| **Node.js** | 14+ | بيئة تشغيل JavaScript |
| **Express.js** | 4.18+ | إطار عمل ويب |
| **MongoDB** | 4.0+ | قاعدة بيانات NoSQL |
| **Mongoose** | 7.0+ | ODM لـ MongoDB |
| **JWT** | 9.0+ | المصادقة والتفويض |
| **bcryptjs** | 2.4+ | تشفير كلمات المرور |
| **CORS** | 2.8+ | التحكم في الوصول |
| **Helmet** | 7.0+ | أمان HTTP |

---

## 📋 المتطلبات

- **Node.js**: v14 أو أحدث
- **npm**: v6 أو أحدث
- **MongoDB**: v4.0 أو أحدث (محلي أو سحابي)

---

## 🚀 البدء السريع

### 1. استنساخ المشروع

```bash
cd backend
```

### 2. تثبيت المكتبات

```bash
npm install
```

### 3. إعداد متغيرات البيئة

أنشئ ملف `.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/th-store
JWT_SECRET=your_super_secret_jwt_key_12345678
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
CORS_ORIGIN=http://localhost:3000,file://
```

### 4. التشغيل

```bash
# للتطوير
npm run dev

# للإنتاج
npm start
```

### 5. اختبار الخادم

```
GET http://localhost:5000/api/health
```

---

## 📁 هيكل المشروع

```
backend/
├── src/
│   ├── config/
│   │   └── database.js              # إعدادات MongoDB
│   ├── controllers/
│   │   ├── authController.js        # المصادقة
│   │   ├── userController.js        # المستخدمون
│   │   ├── cartController.js        # السلة
│   │   └── orderController.js       # الطلبات
│   ├── middleware/
│   │   ├── auth.js                  # حماية المسارات
│   │   └── errorHandler.js          # معالجة الأخطاء
│   ├── models/
│   │   ├── User.js                  # نموذج المستخدم
│   │   ├── Product.js               # نموذج المنتج
│   │   ├── Cart.js                  # نموذج السلة
│   │   └── Order.js                 # نموذج الطلب
│   ├── routes/
│   │   ├── authRoutes.js            # مسارات المصادقة
│   │   ├── userRoutes.js            # مسارات المستخدمين
│   │   ├── cartRoutes.js            # مسارات السلة
│   │   └── orderRoutes.js           # مسارات الطلبات
│   ├── utils/
│   │   ├── tokenManager.js          # إدارة التوكنات
│   │   └── validation.js            # التحقق من البيانات
│   └── server.js                    # نقطة الدخول
├── .env                             # متغيرات البيئة
├── .env.example                     # مثال المتغيرات
├── .gitignore                       # ملفات Git
├── package.json                     # المكتبات
├── API_DOCUMENTATION.md             # توثيق API
├── SETUP_GUIDE.md                   # دليل التثبيت
└── examples.js                      # أمثلة الاستخدام
```

---

## 📚 الوثائق

### API Endpoints

#### المصادقة
- `POST /api/auth/register` - التسجيل
- `POST /api/auth/login` - تسجيل الدخول
- `POST /api/auth/logout` - تسجيل الخروج
- `GET /api/auth/me` - بيانات المستخدم الحالي
- `POST /api/auth/refresh` - تحديث التوكن

#### المستخدمون
- `PUT /api/users/profile` - تحديث الملف الشخصي
- `POST /api/users/change-password` - تغيير كلمة المرور
- `DELETE /api/users/account` - حذف الحساب
- `GET /api/users` - قائمة المستخدمين (Admin)
- `GET /api/users/:userId` - بيانات مستخدم (Admin)
- `PUT /api/users/:userId/role` - تحديث الصلاحيات (Admin)

#### السلة
- `GET /api/cart` - الحصول على السلة
- `POST /api/cart/add` - إضافة منتج
- `PUT /api/cart/update` - تحديث الكمية
- `POST /api/cart/remove` - حذف منتج
- `DELETE /api/cart/clear` - تفريغ السلة

#### الطلبات
- `POST /api/orders` - إنشاء طلب
- `GET /api/orders/my-orders` - طلبات المستخدم
- `GET /api/orders/:orderId` - تفاصيل الطلب
- `PATCH /api/orders/:orderId/cancel` - إلغاء الطلب
- `GET /api/orders` - جميع الطلبات (Admin)
- `PUT /api/orders/:orderId/status` - تحديث الحالة (Admin)

**اقرأ [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) للتفاصيل الكاملة**

---

## 🔐 الأمان

### التشفير
- bcryptjs: تشفير كلمات المرور بـ 10 جولات
- JWT: معايرة التوكنات مع SHA-256

### حماية المسارات
- جميع المسارات الحساسة محمية بـ JWT
- تحقق من الصلاحيات للمسارات الإدارية
- معالجة الأخطاء الشاملة

### معايرة البيانات
- التحقق من صيغة البريد الإلكتروني
- التحقق من قوة كلمة المرور
- تنظيف المدخلات من المسافات الزائدة

---

## 📊 نماذج قاعدة البيانات

### User Schema
```javascript
{
  fullName: String (مطلوب),
  email: String (فريد، مطلوب),
  password: String (مشفر),
  role: String (user | admin),
  isActive: Boolean,
  phone: String,
  address: Object,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Product Schema
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  stock: Number,
  image: String,
  rating: Number,
  reviews: Array,
  isActive: Boolean
}
```

### Cart Schema
```javascript
{
  userId: ObjectId (فريد),
  items: [{
    productId: ObjectId,
    quantity: Number,
    price: Number,
    addedAt: Date
  }],
  totalPrice: Number,
  totalItems: Number
}
```

### Order Schema
```javascript
{
  userId: ObjectId,
  orderNumber: String (فريد),
  items: Array,
  totalAmount: Number,
  shippingAddress: Object,
  status: String (pending|processing|shipped|delivered|cancelled),
  paymentStatus: String (pending|completed|failed|refunded),
  paymentMethod: String,
  estimatedDelivery: Date,
  createdAt: Date
}
```

---

## 🧪 الاختبار

### استخدام cURL

```bash
# التسجيل
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"fullName":"أحمد","email":"ahmed@test.com","password":"Pass123","passwordConfirm":"Pass123"}'

# تسجيل الدخول
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ahmed@test.com","password":"Pass123"}'
```

### استخدام Postman

1. افتح Postman
2. استيراد Collection من [postman_collection.json](./postman_collection.json)
3. ضع Token في Variable `{{token}}`
4. شغّل الطلبات

---

## 📝 ملف السجل

### v1.0.0 (24 ديسمبر 2024)
- ✅ نظام المصادقة الكامل
- ✅ إدارة المستخدمين
- ✅ نظام السلة
- ✅ نظام الطلبات
- ✅ حماية شاملة
- ✅ توثيق كاملة

---

## 🐛 استكشاف الأخطاء

| المشكلة | الحل |
|--------|------|
| Cannot connect to MongoDB | تأكد من تشغيل MongoDB وتصحيح URI |
| Port already in use | غيّر PORT في .env أو أغلق التطبيق الآخر |
| JWT Secret not found | تأكد من وجود JWT_SECRET في .env |
| CORS error | تحقق من CORS_ORIGIN في .env |

---

## 🤝 المساهمة

نرحب بمساهماتك! يرجى:

1. Fork المشروع
2. إنشاء فرع للميزة الجديدة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

---

## 📜 الترخيص

هذا المشروع مرخص تحت MIT License - انظر [LICENSE](./LICENSE) للتفاصيل.

---

## 📞 التواصل

**البريد الإلكتروني:** support@thstore.com

**الموقع:** https://thstore.com

**تويتر:** @THStore

---

## 🎯 الخطط المستقبلية

- [ ] إضافة نظام الدفع (Stripe, PayPal)
- [ ] نظام الإشعارات (Email, Push)
- [ ] نظام التقييمات والتعليقات
- [ ] تحليلات متقدمة
- [ ] نظام الكوبونات والعروض
- [ ] دعم تعدد العملات
- [ ] تطبيق الهاتف المحمول

---

## 📈 الإحصائيات

- **المسارات:** 20+ API Endpoint
- **النماذج:** 4 MongoDB Schemas
- **Controllers:** 4 Controllers رئيسية
- **Middleware:** حماية شاملة
- **سطور الكود:** 2000+ سطر

---

## 🌍 الدعم الدولي

- ✅ العربية (AR)
- ✅ الإنجليزية (EN)
- ✅ البنية الأساسية لدعم لغات أخرى

---

**تم التطوير بـ ❤️ في 2024**

**آخر تحديث:** 24 ديسمبر 2024
