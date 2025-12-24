# 🎮 TH Store Backend API Documentation

## نظرة عامة

نظام backend كامل لمتجر إلكتروني متخصص في الألعاب والإكسسوارات، مع إدارة شاملة للمستخدمين والطلبات والسلة والمصادقة.

**Base URL:** `http://localhost:5000/api`

---

## 📋 جدول المحتويات

1. [المصادقة (Authentication)](#المصادقة)
2. [المستخدمون (Users)](#المستخدمون)
3. [السلة (Cart)](#السلة)
4. [الطلبات (Orders)](#الطلبات)
5. [رموز الأخطاء](#رموز-الأخطاء)

---

## 🔐 المصادقة

### 1. التسجيل (Sign Up)

**Endpoint:** `POST /auth/register`

**الهدف:** إنشاء حساب مستخدم جديد

**المتطلبات:**
```json
{
  "fullName": "أحمد محمد علي",
  "email": "ahmed@example.com",
  "password": "Password123",
  "passwordConfirm": "Password123"
}
```

**الاستجابة الناجحة (201):**
```json
{
  "success": true,
  "message": "تم إنشاء الحساب بنجاح! مرحباً بك في TH Store",
  "data": {
    "user": {
      "_id": "60d5ec49c1234567890abcde",
      "fullName": "أحمد محمد علي",
      "email": "ahmed@example.com",
      "role": "user",
      "isActive": true,
      "createdAt": "2024-12-24T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**الأخطاء الممكنة:**
- `400` - حقل مطلوب مفقود
- `409` - البريد الإلكتروني مسجل بالفعل

---

### 2. تسجيل الدخول (Login)

**Endpoint:** `POST /auth/login`

**المتطلبات:**
```json
{
  "email": "ahmed@example.com",
  "password": "Password123"
}
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "message": "تم تسجيل الدخول بنجاح",
  "data": {
    "user": { /* بيانات المستخدم */ },
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": "7d"
  }
}
```

**الأخطاء الممكنة:**
- `400` - البريد أو كلمة المرور مفقودة
- `401` - بيانات تسجيل الدخول غير صحيحة
- `403` - الحساب معطل

---

### 3. الحصول على بيانات المستخدم الحالي

**Endpoint:** `GET /auth/me`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49c1234567890abcde",
    "fullName": "أحمد محمد علي",
    "email": "ahmed@example.com",
    "role": "user",
    "isActive": true,
    "phone": "0501234567",
    "address": {
      "city": "الرياض",
      "country": "السعودية"
    }
  }
}
```

---

### 4. تسجيل الخروج (Logout)

**Endpoint:** `POST /auth/logout`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "message": "تم تسجيل الخروج بنجاح"
}
```

---

### 5. تحديث التوكن (Refresh Token)

**Endpoint:** `POST /auth/refresh`

**المتطلبات:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": "7d"
  }
}
```

---

## 👤 المستخدمون

### 1. تحديث الملف الشخصي

**Endpoint:** `PUT /users/profile`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**المتطلبات:**
```json
{
  "fullName": "أحمد محمد",
  "phone": "0501234567",
  "city": "الرياض",
  "country": "السعودية",
  "zipCode": "12345",
  "fullAddress": "شارع النيل، البناء 123"
}
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "message": "تم تحديث بيانات الملف الشخصي بنجاح",
  "data": { /* بيانات المستخدم المحدثة */ }
}
```

---

### 2. تغيير كلمة المرور

**Endpoint:** `POST /users/change-password`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**المتطلبات:**
```json
{
  "currentPassword": "OldPassword123",
  "newPassword": "NewPassword456",
  "newPasswordConfirm": "NewPassword456"
}
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "message": "تم تغيير كلمة المرور بنجاح"
}
```

---

### 3. حذف الحساب

**Endpoint:** `DELETE /users/account`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**المتطلبات:**
```json
{
  "password": "YourPassword123"
}
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "message": "تم حذف الحساب بنجاح. نتمنى أن نراك قريباً."
}
```

---

### 4. جميع المستخدمين (Admin Only)

**Endpoint:** `GET /users`

**رؤوس الطلب:**
```
Authorization: Bearer <admin-token>
```

**المعاملات:**
```
?page=1&limit=10&role=user
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "data": [ /* مصفوفة المستخدمين */ ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

### 5. الحصول على مستخدم (Admin Only)

**Endpoint:** `GET /users/:userId`

**رؤوس الطلب:**
```
Authorization: Bearer <admin-token>
```

---

### 6. تحديث صلاحيات المستخدم (Admin Only)

**Endpoint:** `PUT /users/:userId/role`

**رؤوس الطلب:**
```
Authorization: Bearer <admin-token>
```

**المتطلبات:**
```json
{
  "role": "admin"
}
```

---

### 7. تفعيل/تعطيل حساب (Admin Only)

**Endpoint:** `PATCH /users/:userId/status`

**رؤوس الطلب:**
```
Authorization: Bearer <admin-token>
```

---

## 🛒 السلة

### 1. الحصول على السلة

**Endpoint:** `GET /cart`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec49c1234567890abcde",
    "userId": "60d5ec49c1234567890abcde",
    "items": [
      {
        "_id": "60d5ec49c1234567890abcde",
        "productId": {
          "_id": "60d5ec49c1234567890abcde",
          "name": "PlayStation 5",
          "price": 1999
        },
        "quantity": 1,
        "price": 1999,
        "addedAt": "2024-12-24T10:30:00Z"
      }
    ],
    "totalPrice": 1999,
    "totalItems": 1
  }
}
```

---

### 2. إضافة منتج للسلة

**Endpoint:** `POST /cart/add`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**المتطلبات:**
```json
{
  "productId": "60d5ec49c1234567890abcde",
  "quantity": 1
}
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "message": "تم إضافة المنتج للسلة بنجاح",
  "data": { /* السلة المحدثة */ }
}
```

---

### 3. تحديث كمية المنتج

**Endpoint:** `PUT /cart/update`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**المتطلبات:**
```json
{
  "productId": "60d5ec49c1234567890abcde",
  "quantity": 2
}
```

---

### 4. حذف منتج من السلة

**Endpoint:** `POST /cart/remove`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**المتطلبات:**
```json
{
  "productId": "60d5ec49c1234567890abcde"
}
```

---

### 5. تفريغ السلة

**Endpoint:** `DELETE /cart/clear`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

---

## 📦 الطلبات

### 1. إنشاء طلب جديد

**Endpoint:** `POST /orders`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**المتطلبات:**
```json
{
  "shippingAddress": {
    "fullName": "أحمد محمد علي",
    "email": "ahmed@example.com",
    "phone": "0501234567",
    "city": "الرياض",
    "country": "السعودية",
    "zipCode": "12345",
    "fullAddress": "شارع النيل، البناء 123"
  },
  "paymentMethod": "credit_card",
  "shippingCost": 50,
  "discount": 0
}
```

**الاستجابة الناجحة (201):**
```json
{
  "success": true,
  "message": "تم إنشاء الطلب بنجاح",
  "data": {
    "_id": "60d5ec49c1234567890abcde",
    "orderNumber": "TH-20241224-00001",
    "userId": "60d5ec49c1234567890abcde",
    "items": [ /* المنتجات في الطلب */ ],
    "totalAmount": 2049,
    "status": "pending",
    "paymentStatus": "pending",
    "estimatedDelivery": "2024-12-31T10:30:00Z",
    "createdAt": "2024-12-24T10:30:00Z"
  }
}
```

---

### 2. الحصول على طلبات المستخدم

**Endpoint:** `GET /orders/my-orders`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**المعاملات:**
```
?page=1&limit=10&status=pending
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "data": [ /* مصفوفة الطلبات */ ],
  "pagination": { /* معلومات الترقيم */ }
}
```

---

### 3. الحصول على تفاصيل الطلب

**Endpoint:** `GET /orders/:orderId`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

---

### 4. إلغاء الطلب

**Endpoint:** `PATCH /orders/:orderId/cancel`

**رؤوس الطلب:**
```
Authorization: Bearer <token>
```

**الاستجابة الناجحة (200):**
```json
{
  "success": true,
  "message": "تم إلغاء الطلب بنجاح",
  "data": { /* تفاصيل الطلب */ }
}
```

---

### 5. جميع الطلبات (Admin Only)

**Endpoint:** `GET /orders`

**رؤوس الطلب:**
```
Authorization: Bearer <admin-token>
```

**المعاملات:**
```
?page=1&limit=10&status=pending&paymentStatus=pending
```

---

### 6. تحديث حالة الطلب (Admin Only)

**Endpoint:** `PUT /orders/:orderId/status`

**رؤوس الطلب:**
```
Authorization: Bearer <admin-token>
```

**المتطلبات:**
```json
{
  "status": "shipped",
  "paymentStatus": "completed",
  "trackingNumber": "TRK123456789"
}
```

---

## ⚠️ رموز الأخطاء

| الكود | الرسالة | الوصف |
|------|--------|-------|
| 200 | OK | الطلب نجح |
| 201 | Created | تم إنشاء المورد |
| 400 | Bad Request | طلب غير صحيح |
| 401 | Unauthorized | توكن غير صحيح أو مفقود |
| 403 | Forbidden | ليس لديك صلاحيات |
| 404 | Not Found | المورد غير موجود |
| 409 | Conflict | تعارض (مثل بريد مكرر) |
| 500 | Server Error | خطأ في الخادم |

---

## 🔒 الأمان

### التوكن (Token)

- **نوع التوكن:** JWT (JSON Web Token)
- **مدة الصلاحية:** 7 أيام
- **التشفير:** HS256

### تشفير كلمات المرور

- **الخوارزمية:** bcryptjs
- **مستوى الملح:** 10

### طرق الحماية

- ✅ تشفير كلمات المرور
- ✅ معايرة المدخلات
- ✅ حماية CORS
- ✅ Helmet.js للأمان
- ✅ منع الوصول غير المصرح
- ✅ التحقق من الجلسات

---

## 📊 حالات الطلبات

| الحالة | الوصف |
|--------|-------|
| pending | قيد الانتظار |
| processing | قيد المعالجة |
| shipped | تم الشحن |
| delivered | تم التسليم |
| cancelled | تم الإلغاء |

---

## 💳 حالات الدفع

| الحالة | الوصف |
|--------|-------|
| pending | قيد الانتظار |
| completed | مكتمل |
| failed | فشل |
| refunded | مرتجع |

---

## 🚀 طرق الدفع

- credit_card
- debit_card
- paypal
- stripe
- bank_transfer

---

## 📝 ملاحظات مهمة

1. جميع التاريخ بصيغة ISO 8601
2. جميع العملات بالريال السعودي (اختياري)
3. الأسعار بدون علامة عشرية (مثل 1999 = 19.99 ريال)
4. يجب تضمين التوكن في كل طلب محمي
5. بيانات المستخدم محمية ولا يمكن رؤيتها إلا من صاحبها أو الأدمن

---

**تم آخر تحديث:** 24 ديسمبر 2024

**النسخة:** 1.0.0
