<!-- ============================================
     GAMING STORE - ADVANCED USAGE GUIDE
     ============================================
-->

# 📚 دليل الاستخدام المتقدم

## 🔧 التخصيص والتطوير

### 1. إضافة منتجات جديدة

افتح `app.js` وعدّل مصفوفة `productsData`:

```javascript
const productsData = [
    {
        id: 1,
        name: 'اسم المنتج',
        price: 999,
        image: 'https://example.com/image.jpg'
    },
    // أضف منتجات جديدة هنا
];
```

### 2. تغيير الألوان

في `styles.css`، عدّل المتغيرات:

```css
:root {
    --primary-green: #00FF4C;      /* اللون الأساسي */
    --dark-bg: #0B0B0B;            /* خلفية الصفحة */
    --card-dark: #1A1A1A;          /* خلفية البطاقات */
    --text-light: #FFFFFF;         /* اللون الفاتح للنصوص */
    --text-secondary: #B0B0B0;     /* النصوص الثانوية */
    --red-alert: #FF0000;          /* تنبيهات */
}
```

### 3. تعديل شرائح Carousel

في `index.html`، عدّل عناصر `.carousel-slide`:

```html
<div class="carousel-slide">
    <div class="slide-content">
        <img src="رابط-الصورة.jpg" alt="الوصف" class="slide-image">
        <div class="slide-overlay">
            <h1 class="slide-title">العنوان</h1>
            <p class="slide-desc">الوصف</p>
            <button class="cta-btn">زر الإجراء</button>
        </div>
    </div>
</div>
```

### 4. إضافة وظائف جديدة

في `app.js`، أضف دوال جديدة:

```javascript
// مثال: دالة جديدة
function myCustomFunction() {
    console.log('دالة مخصصة');
}

// استدعاء الدالة من الحدث
document.addEventListener('DOMContentLoaded', () => {
    myCustomFunction();
});
```

### 5. إضافة صفحات جديدة

يمكنك إضافة صفحات جديدة باستخدام نفس الهيكل:

```html
<!-- about.html -->
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header"><!-- ... --></header>
    <main>
        <!-- محتوى الصفحة -->
    </main>
    <script src="app.js"></script>
</body>
</html>
```

---

## 🔌 الربط مع API خارجي

### مثال: سحب المنتجات من API

استبدل مصفوفة `productsData` بطلب API:

```javascript
async function fetchProducts() {
    try {
        const response = await fetch('https://api.example.com/products');
        const data = await response.json();
        productsData = data;
        renderProducts();
    } catch (error) {
        console.error('خطأ في سحب المنتجات:', error);
    }
}

// استدعاء الدالة عند التحميل
window.addEventListener('load', fetchProducts);
```

### مثال: حفظ الطلب في Database

```javascript
async function submitOrder() {
    try {
        const response = await fetch('https://api.example.com/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                items: cartItems,
                total: calculateTotal()
            })
        });
        const result = await response.json();
        console.log('تم حفظ الطلب:', result);
    } catch (error) {
        console.error('خطأ:', error);
    }
}
```

---

## 🎯 أمثلة متقدمة

### مثال 1: إضافة نظام الفلترة

```javascript
function filterProducts(category) {
    const filtered = productsData.filter(p => p.category === category);
    productsGrid.innerHTML = '';
    filtered.forEach(product => {
        // ... عرض المنتج
    });
}
```

### مثال 2: نظام الخصم

```javascript
function applyDiscount(code) {
    const discountMap = {
        'SAVE10': 0.1,
        'SAVE20': 0.2,
    };
    
    const discount = discountMap[code] || 0;
    const total = calculateTotal();
    return total * (1 - discount);
}
```

### مثال 3: نظام التقييم

```javascript
function addRating(productId, rating) {
    const product = productsData.find(p => p.id === productId);
    if (product) {
        product.rating = rating;
        product.reviews = (product.reviews || 0) + 1;
    }
}
```

---

## 📦 نشر الموقع

### الخيار 1: Netlify (مجاني)

1. ارفع ملفات المشروع إلى GitHub
2. اذهب إلى [netlify.com](https://netlify.com)
3. انقر "New site from Git"
4. اختر مستودع GitHub الخاص بك
5. انقر "Deploy"

### الخيار 2: Vercel (مجاني)

1. اذهب إلى [vercel.com](https://vercel.com)
2. انقر "New Project"
3. استيراد مستودع GitHub
4. النقر "Deploy"

### الخيار 3: استضافة تقليدية

1. ارفع الملفات باستخدام FTP
2. أو استخدم لوحة التحكم الخاصة بالمضيف

---

## 🐛 حل المشاكل الشائعة

### المشكلة: الصور لا تظهر

**الحل:**
- تأكد من صحة رابط الصورة
- استخدم HTTPS بدل HTTP
- جرب صورة مختلفة

### المشكلة: الكاروسيل لا يتحرك

**الحل:**
```javascript
// تأكد من وجود هذا الكود
startCarouselAutoplay();
```

### المشكلة: السلة لا تحفظ

**الحل:**
```javascript
// تأكد من تفعيل LocalStorage
localStorage.setItem('gameStoreCart', JSON.stringify(cartItems));
```

### المشكلة: اللغة العربية لا تظهر بشكل صحيح

**الحل:**
- تأكد من: `<meta charset="UTF-8">`
- تأكد من: `<html lang="ar" dir="rtl">`

---

## 📈 تحسينات الأداء

### تقليل حجم الملفات

```bash
# استخدم أداة minification
terser app.js -o app.min.js
cleancss -o styles.min.css styles.css
```

### تحسين الصور

```bash
# استخدم أداة compression
imagemin img/* --out-dir=img-min
```

### Lazy Loading

```html
<img src="image.jpg" loading="lazy" alt="Description">
```

---

## 🔐 الأمان

### منع XSS attacks

```javascript
// لا تستخدم innerHTML مع مدخلات المستخدم
// بدل:
element.innerHTML = userInput; // خطر

// استخدم:
element.textContent = userInput; // آمن
```

### التحقق من البيانات

```javascript
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
```

---

## 📊 تحليل الأداء

استخدم أدوات التطور لقياس الأداء:

```javascript
// قياس سرعة الدالة
console.time('functionName');
myFunction();
console.timeEnd('functionName');
```

---

## 🎓 موارد التعلم

- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript.info](https://javascript.info/)
- [CSS-Tricks](https://css-tricks.com/)
- [Web.dev](https://web.dev/)

---

**للمزيد من التفاصيل، راجع README.md و PROJECT.md**
