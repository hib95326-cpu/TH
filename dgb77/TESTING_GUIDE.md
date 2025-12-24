# 🧪 دليل اختبار النظام

## 1. اختبار البنية الأساسية

```bash
# تشغيل الخادم
npm run dev

# يجب أن ترى:
✓ Server is running on port 5000
✓ Environment: development
✓ Database: mongodb://localhost:27017/th-store
```

## 2. اختبار الوصول للخادم

```bash
# Health Check
curl http://localhost:5000/api/health

# يجب أن تحصل على:
{
  "success": true,
  "message": "Server is running"
}
```

## 3. اختبار المصادقة

### تسجيل جديد (Sign Up)

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "أحمد محمد علي",
    "email": "ahmed@example.com",
    "password": "Password123",
    "passwordConfirm": "Password123"
  }'

# النتيجة:
{
  "success": true,
  "message": "تم إنشاء الحساب بنجاح",
  "data": {
    "user": {
      "_id": "...",
      "fullName": "أحمد محمد علي",
      "email": "ahmed@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### تسجيل الدخول (Login)

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ahmed@example.com",
    "password": "Password123"
  }'

# احفظ token من الاستجابة - ستحتاجه لاختبارات أخرى
TOKEN="your_token_here"
```

### الحصول على بيانات المستخدم

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"

# يجب أن تحصل على بيانات المستخدم
```

### تسجيل الخروج (Logout)

```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer $TOKEN"

# النتيجة:
{
  "success": true,
  "message": "تم تسجيل الخروج بنجاح"
}
```

## 4. اختبار إدارة المستخدم

### تحديث الملف الشخصي

```bash
curl -X PUT http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "0501234567",
    "city": "الرياض",
    "country": "السعودية"
  }'
```

### تغيير كلمة المرور

```bash
curl -X POST http://localhost:5000/api/users/change-password \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "Password123",
    "newPassword": "NewPassword456",
    "newPasswordConfirm": "NewPassword456"
  }'
```

## 5. اختبار السلة

### إضافة منتج للسلة

أولاً، تحتاج معرف منتج من قاعدة البيانات. يمكنك إنشاء منتج أولاً:

```javascript
// في MongoDB:
db.products.insertOne({
  name: "PlayStation 5",
  description: "Gaming Console",
  price: 1999,
  category: "consoles",
  stock: 10,
  image: "https://example.com/ps5.jpg"
})

// احفظ ال _id الذي سيتم إرجاعه
PRODUCT_ID="..."
```

الآن أضف المنتج للسلة:

```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"productId\": \"$PRODUCT_ID\",
    \"quantity\": 1
  }"

# النتيجة:
{
  "success": true,
  "message": "تم إضافة المنتج للسلة بنجاح",
  "data": {
    "totalPrice": 1999,
    "totalItems": 1,
    "items": [...]
  }
}
```

### الحصول على السلة

```bash
curl -X GET http://localhost:5000/api/cart \
  -H "Authorization: Bearer $TOKEN"
```

### تحديث الكمية

```bash
curl -X PUT http://localhost:5000/api/cart/update \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"productId\": \"$PRODUCT_ID\",
    \"quantity\": 2
  }"
```

### حذف منتج

```bash
curl -X POST http://localhost:5000/api/cart/remove \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"productId\": \"$PRODUCT_ID\"
  }"
```

## 6. اختبار الطلبات

### إنشاء طلب

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "shippingAddress": {
      "fullName": "أحمد محمد",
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
  }'

# احفظ ORDER_ID من الاستجابة
ORDER_ID="..."
```

### الحصول على الطلبات

```bash
curl -X GET http://localhost:5000/api/orders/my-orders \
  -H "Authorization: Bearer $TOKEN"
```

### تفاصيل الطلب

```bash
curl -X GET http://localhost:5000/api/orders/$ORDER_ID \
  -H "Authorization: Bearer $TOKEN"
```

### إلغاء الطلب

```bash
curl -X PATCH http://localhost:5000/api/orders/$ORDER_ID/cancel \
  -H "Authorization: Bearer $TOKEN"
```

## 7. اختبار الأخطاء

### بدون توكن

```bash
curl -X GET http://localhost:5000/api/auth/me

# النتيجة:
{
  "success": false,
  "message": "لم يتم العثور على توكن المصادقة"
}
```

### بيانات غير صحيحة

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "أح",
    "email": "invalid-email",
    "password": "123"
  }'

# النتيجة:
{
  "success": false,
  "message": "..."
}
```

### بريد مكرر

```bash
# حاول تسجيل نفس البريد مرتين
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "أحمد محمد",
    "email": "ahmed@example.com",
    "password": "Password123",
    "passwordConfirm": "Password123"
  }'

# سيحصل على:
{
  "success": false,
  "message": "هذا البريد الإلكتروني مسجل بالفعل"
}
```

## 8. اختبار صلاحيات الأدمن

### إنشاء مستخدم أدمن (في MongoDB):

```javascript
// أنشئ أولاً مستخدماً عادياً، ثم:
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### قائمة المستخدمين (Admin فقط)

```bash
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer $ADMIN_TOKEN"

# يجب أن يرى:
{
  "success": true,
  "data": [ /* قائمة المستخدمين */ ]
}
```

### محاولة بدون صلاحية Admin

```bash
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer $USER_TOKEN"

# النتيجة:
{
  "success": false,
  "message": "ليس لديك صلاحيات كافية"
}
```

## 9. باستخدام Postman

1. **افتح Postman**
2. **استيراد Collection:**
   - File → Import
   - اختر `postman_collection.json`

3. **ضع متغيرات البيئة:**
   - اضغط على العدسة (Environment)
   - أضف `BASE_URL = http://localhost:5000/api`

4. **اختبر الطلبات بالترتيب:**
   - Sign Up
   - Login
   - Get User
   - Update Profile
   - Add to Cart
   - Create Order
   - Logout

## 10. استخدام Thunder Client (VS Code)

1. **ثبت الـ Extension:**
   - Open Extensions Marketplace
   - ابحث عن "Thunder Client"
   - اضغط Install

2. **استيراد Collection:**
   - Thunder Client → Import
   - اختر `postman_collection.json`

3. **اختبر الـ API**

## 11. معايير القبول (Acceptance Criteria)

| الاختبار | النتيجة المتوقعة | ✅/❌ |
|--------|-----------------|------|
| التسجيل | إنشاء مستخدم + Token | ✅ |
| تسجيل الدخول | Token صحيح | ✅ |
| الوصول بدون Token | 401 Unauthorized | ✅ |
| بريد مكرر | 409 Conflict | ✅ |
| إضافة للسلة | تحديث السلة | ✅ |
| إنشاء طلب | رقم طلب فريد | ✅ |
| الأدمن فقط | 403 للمستخدمين العاديين | ✅ |

---

**نصائح مهمة:**
- استخدم `echo $TOKEN` للتحقق من قيمة التوكن
- احفظ المعرفات (IDs) من الاستجابات
- تحقق من MongoDB بعد كل عملية
- استخدم Chrome DevTools أو Postman للتصحيح

**تم آخر تحديث:** 24 ديسمبر 2024
