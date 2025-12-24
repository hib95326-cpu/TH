/**
 * مثال عملي لاستخدام API
 * 
 * يمكن تشغيل هذا الملف لاختبار جميع الوظائف الأساسية
 * 
 * npm install axios (إذا لم تكن مثبتة)
 * node examples.js
 */

// const axios = require('axios');

// const API_URL = 'http://localhost:5000/api';

// // ============================================
// // متغيرات الاختبار
// // ============================================

// let userToken = '';
// let refreshTokenValue = '';
// let productId = '';
// let orderId = '';

// // دالة مساعدة للطلبات
// const api = axios.create({
//     baseURL: API_URL,
//     headers: {
//         'Content-Type': 'application/json'
//     }
// });

// // ============================================
// // 1. التسجيل
// // ============================================
// async function testSignUp() {
//     try {
//         console.log('\n📝 اختبار التسجيل...');
//         const response = await api.post('/auth/register', {
//             fullName: 'أحمد محمد علي',
//             email: `ahmed${Date.now()}@example.com`,
//             password: 'Password123',
//             passwordConfirm: 'Password123'
//         });
//         
//         userToken = response.data.data.token;
//         refreshTokenValue = response.data.data.refreshToken;
        
//         console.log('✓ تم إنشاء الحساب بنجاح');
//         console.log('- البريد:', response.data.data.user.email);
//         console.log('- الاسم:', response.data.data.user.fullName);
//     } catch (error) {
//         console.error('✗ خطأ:', error.response?.data?.message || error.message);
//     }
// }

// // ============================================
// // 2. تسجيل الدخول
// // ============================================
// async function testLogin() {
//     try {
//         console.log('\n🔐 اختبار تسجيل الدخول...');
//         const response = await api.post('/auth/login', {
//             email: 'ahmed@example.com',
//             password: 'Password123'
//         });
        
//         userToken = response.data.data.token;
//         console.log('✓ تم تسجيل الدخول بنجاح');
//     } catch (error) {
//         console.error('✗ خطأ:', error.response?.data?.message);
//     }
// }

// // ============================================
// // 3. الحصول على بيانات المستخدم
// // ============================================
// async function testGetUser() {
//     try {
//         console.log('\n👤 اختبار الحصول على بيانات المستخدم...');
//         const response = await api.get('/auth/me', {
//             headers: { Authorization: `Bearer ${userToken}` }
//         });
        
//         console.log('✓ تم جلب البيانات بنجاح');
//         console.log('- الاسم:', response.data.data.fullName);
//         console.log('- البريد:', response.data.data.email);
//     } catch (error) {
//         console.error('✗ خطأ:', error.response?.data?.message);
//     }
// }

// // ============================================
// // 4. تحديث الملف الشخصي
// // ============================================
// async function testUpdateProfile() {
//     try {
//         console.log('\n✏️ اختبار تحديث الملف الشخصي...');
//         const response = await api.put('/users/profile', 
//             {
//                 phone: '0501234567',
//                 city: 'الرياض',
//                 country: 'السعودية'
//             },
//             { headers: { Authorization: `Bearer ${userToken}` } }
//         );
        
//         console.log('✓ تم التحديث بنجاح');
//     } catch (error) {
//         console.error('✗ خطأ:', error.response?.data?.message);
//     }
// }

// // ============================================
// // 5. إضافة منتج للسلة
// // ============================================
// async function testAddToCart() {
//     try {
//         console.log('\n🛒 اختبار إضافة منتج للسلة...');
        
//         // استخدم معرف منتج حقيقي من قاعدة البيانات
//         const response = await api.post('/cart/add',
//             {
//                 productId: '60d5ec49c1234567890abcde', // غيّر هذا بمعرف حقيقي
//                 quantity: 1
//             },
//             { headers: { Authorization: `Bearer ${userToken}` } }
//         );
        
//         console.log('✓ تم إضافة المنتج للسلة');
//         console.log('- عدد المنتجات:', response.data.data.totalItems);
//         console.log('- الإجمالي:', response.data.data.totalPrice);
//     } catch (error) {
//         console.error('✗ خطأ:', error.response?.data?.message);
//     }
// }

// // ============================================
// // 6. الحصول على السلة
// // ============================================
// async function testGetCart() {
//     try {
//         console.log('\n🛍️ اختبار الحصول على السلة...');
//         const response = await api.get('/cart', {
//             headers: { Authorization: `Bearer ${userToken}` }
//         });
        
//         console.log('✓ تم جلب السلة');
//         console.log('- عدد المنتجات:', response.data.data.totalItems);
//         console.log('- الإجمالي:', response.data.data.totalPrice);
//     } catch (error) {
//         console.error('✗ خطأ:', error.response?.data?.message);
//     }
// }

// // ============================================
// // 7. إنشاء طلب
// // ============================================
// async function testCreateOrder() {
//     try {
//         console.log('\n📦 اختبار إنشاء طلب...');
//         const response = await api.post('/orders',
//             {
//                 shippingAddress: {
//                     fullName: 'أحمد محمد',
//                     email: 'ahmed@example.com',
//                     phone: '0501234567',
//                     city: 'الرياض',
//                     country: 'السعودية',
//                     zipCode: '12345',
//                     fullAddress: 'شارع النيل، البناء 123'
//                 },
//                 paymentMethod: 'credit_card',
//                 shippingCost: 50
//             },
//             { headers: { Authorization: `Bearer ${userToken}` } }
//         );
        
//         orderId = response.data.data._id;
//         console.log('✓ تم إنشاء الطلب بنجاح');
//         console.log('- رقم الطلب:', response.data.data.orderNumber);
//         console.log('- الإجمالي:', response.data.data.totalAmount);
//     } catch (error) {
//         console.error('✗ خطأ:', error.response?.data?.message);
//     }
// }

// // ============================================
// // 8. الحصول على طلبات المستخدم
// // ============================================
// async function testGetUserOrders() {
//     try {
//         console.log('\n📋 اختبار الحصول على الطلبات...');
//         const response = await api.get('/orders/my-orders', {
//             headers: { Authorization: `Bearer ${userToken}` }
//         });
        
//         console.log('✓ تم جلب الطلبات');
//         console.log('- عدد الطلبات:', response.data.data.length);
//     } catch (error) {
//         console.error('✗ خطأ:', error.response?.data?.message);
//     }
// }

// // ============================================
// // 9. تسجيل الخروج
// // ============================================
// async function testLogout() {
//     try {
//         console.log('\n🚪 اختبار تسجيل الخروج...');
//         const response = await api.post('/auth/logout',
//             {},
//             { headers: { Authorization: `Bearer ${userToken}` } }
//         );
        
//         console.log('✓ تم تسجيل الخروج بنجاح');
//     } catch (error) {
//         console.error('✗ خطأ:', error.response?.data?.message);
//     }
// }

// // ============================================
// // تشغيل الاختبارات
// // ============================================
// async function runTests() {
//     console.log('🚀 بدء اختبار API...\n');
    
//     await testSignUp();
//     await testGetUser();
//     await testUpdateProfile();
//     // await testAddToCart();
//     // await testGetCart();
//     // await testCreateOrder();
//     // await testGetUserOrders();
//     await testLogout();
    
//     console.log('\n✅ انتهت الاختبارات\n');
// }

// // تشغيل الاختبارات
// if (require.main === module) {
//     runTests().catch(console.error);
// }

// module.exports = {
//     testSignUp,
//     testLogin,
//     testGetUser,
//     testUpdateProfile,
//     testAddToCart,
//     testGetCart,
//     testCreateOrder,
//     testGetUserOrders,
//     testLogout
// };
