/* ============================================
   GAMING STORE - JAVASCRIPT FUNCTIONALITY
   ============================================ */

// ============================================
// STATE MANAGEMENT
// ============================================

let currentLanguage = 'ar';
let cartItems = [];
let currentSlide = 0;
let autoplayInterval = null;
let isAutoplayActive = true;

// Mock Products Data
const productsData = [
    {
        id: 1,
        name: 'PlayStation 5',
        price: 1999,
        image: 'https://images.unsplash.com/photo-1538481143235-417d10fd1d5d?w=300&h=300&fit=crop'
    },
    {
        id: 2,
        name: 'Xbox Series X',
        price: 2199,
        image: 'https://images.unsplash.com/photo-1552820728-8ac41f1b4dfe?w=300&h=300&fit=crop'
    },
    {
        id: 3,
        name: 'Nintendo Switch',
        price: 1299,
        image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=300&h=300&fit=crop'
    },
    {
        id: 4,
        name: 'Gaming Keyboard RGB',
        price: 399,
        image: 'https://images.unsplash.com/photo-1587829191301-db59e2e5bc0b?w=300&h=300&fit=crop'
    },
    {
        id: 5,
        name: 'Gaming Mouse Pro',
        price: 299,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop'
    },
    {
        id: 6,
        name: 'Headset Gaming Pro',
        price: 599,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop'
    },
    {
        id: 7,
        name: 'Monitor 4K Gaming',
        price: 1499,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=300&fit=crop'
    },
    {
        id: 8,
        name: 'Gaming Controller',
        price: 199,
        image: 'https://images.unsplash.com/photo-1559954519-4fab5e2e2266?w=300&h=300&fit=crop'
    }
];

// Translation Object
const translations = {
    ar: {
        emptyCart: 'السلة فارغة',
        emptyCartDesc: 'لا توجد منتجات في سلتك',
        backHome: 'عودة للرئيسية',
        total: 'الإجمالي',
        subtotal: 'المجموع الفرعي',
        tax: 'الضريبة',
        shipping: 'الشحن',
        checkout: 'إتمام الشراء',
        currency: 'ر.س',
        search: 'ادخل كلمة البحث',
        home: 'الرئيسية',
        products: 'المنتجات',
        categories: 'الفئات',
        offers: 'العروض',
        contact: 'اتصل بنا',
        about: 'عن المتجر'
    },
    en: {
        emptyCart: 'Empty Cart',
        emptyCartDesc: 'No products in your cart',
        backHome: 'Back to Home',
        total: 'Total',
        subtotal: 'Subtotal',
        tax: 'Tax',
        shipping: 'Shipping',
        checkout: 'Checkout',
        currency: 'SAR',
        search: 'Search products...',
        home: 'Home',
        products: 'Products',
        categories: 'Categories',
        offers: 'Offers',
        contact: 'Contact',
        about: 'About'
    }
};

// ============================================
// DOM ELEMENTS
// ============================================

const menuToggle = document.getElementById('menuToggle');
const sideMenu = document.getElementById('sideMenu');
const menuClose = document.getElementById('menuClose');
const overlay = document.getElementById('overlay');
const langToggle = document.getElementById('langToggle');
const cartBtn = document.getElementById('cartBtn');
const cartBadge = document.getElementById('cartBadge');
const cartPage = document.getElementById('cartPage');
const cartContent = document.getElementById('cartContent');
const backBtn = document.getElementById('backBtn');
const productsGrid = document.getElementById('productsGrid');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dots = document.querySelectorAll('.dot');
const heroCarousel = document.getElementById('heroCarousel');
const menuLinks = document.querySelectorAll('.menu-link');

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    loadCartFromLocalStorage();
    renderProducts();
    startCarouselAutoplay();
    attachEventListeners();
    updateLanguageUI();
}

// ============================================
// EVENT LISTENERS
// ============================================

function attachEventListeners() {
    // Menu Toggle
    menuToggle.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);

    // Language Toggle
    langToggle.addEventListener('click', toggleLanguage);

    // Cart
    cartBtn.addEventListener('click', openCart);
    backBtn.addEventListener('click', closeCart);

    // Carousel
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => goToSlide(parseInt(e.target.dataset.slide)));
    });

    // Carousel Touch & Pause on Interaction
    heroCarousel.addEventListener('mouseenter', pauseAutoplay);
    heroCarousel.addEventListener('mouseleave', resumeAutoplay);
    heroCarousel.addEventListener('touchstart', pauseAutoplay);
    heroCarousel.addEventListener('touchend', resumeAutoplay);

    // Menu Links
    menuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// ============================================
// MENU FUNCTIONS
// ============================================

function openMenu() {
    sideMenu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    sideMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// LANGUAGE FUNCTIONS
// ============================================

function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    updateLanguageUI();
    localStorage.setItem('language', currentLanguage);
}

function updateLanguageUI() {
    // Update document direction
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    
    // Update language toggle button
    const langArText = document.querySelector('.lang-ar');
    const langEnText = document.querySelector('.lang-en');
    
    if (currentLanguage === 'ar') {
        langArText.style.color = 'var(--primary-green)';
        langArText.style.fontWeight = '700';
        langEnText.style.color = 'var(--text-secondary)';
        langEnText.style.fontWeight = '400';
    } else {
        langArText.style.color = 'var(--text-secondary)';
        langArText.style.fontWeight = '400';
        langEnText.style.color = 'var(--primary-green)';
        langEnText.style.fontWeight = '700';
    }

    // Update placeholder
    const searchInput = document.getElementById('searchInput');
    searchInput.placeholder = translations[currentLanguage].search;
}

// ============================================
// CAROUSEL FUNCTIONS
// ============================================

function startCarouselAutoplay() {
    autoplayInterval = setInterval(() => {
        if (isAutoplayActive) {
            nextSlide();
        }
    }, 5000); // Change slide every 5 seconds
}

function pauseAutoplay() {
    isAutoplayActive = false;
}

function resumeAutoplay() {
    isAutoplayActive = true;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % document.querySelectorAll('.carousel-slide').length;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + document.querySelectorAll('.carousel-slide').length) % document.querySelectorAll('.carousel-slide').length;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function updateCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dotsArray = document.querySelectorAll('.dot');

    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) {
            slide.classList.add('active');
        }
    });

    dotsArray.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentSlide) {
            dot.classList.add('active');
        }
    });
}

// ============================================
// PRODUCTS FUNCTIONS
// ============================================

function renderProducts() {
    productsGrid.innerHTML = '';
    
    productsData.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${translations[currentLanguage].currency} ${product.price.toLocaleString('ar-SA')}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    ${currentLanguage === 'ar' ? 'إضافة للسلة' : 'Add to Cart'}
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    const existingItem = cartItems.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    saveCartToLocalStorage();
    
    // Visual feedback
    showNotification(currentLanguage === 'ar' ? 'تم إضافة المنتج للسلة' : 'Product added to cart');
}

function removeFromCart(productId) {
    cartItems = cartItems.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToLocalStorage();
}

function updateQuantity(productId, delta) {
    const item = cartItems.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            saveCartToLocalStorage();
        }
    }
}

function updateCartUI() {
    cartBadge.textContent = cartItems.reduce((total, item) => total + item.quantity, 0);
    updateCurrency();
}

function updateCurrency() {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const currencyDisplay = document.querySelector('.currency');
    currencyDisplay.textContent = `${translations[currentLanguage].currency} ${total.toLocaleString('ar-SA')}`;
}

// ============================================
// CART PAGE FUNCTIONS
// ============================================

function openCart() {
    cartPage.style.display = 'block';
    document.body.style.overflow = 'hidden';
    renderCartPage();
}

function closeCart() {
    cartPage.style.display = 'none';
    document.body.style.overflow = '';
}

function renderCartPage() {
    if (cartItems.length === 0) {
        cartContent.innerHTML = `
            <div class="cart-empty">
                <div class="empty-icon">🛒</div>
                <p class="empty-text">${translations[currentLanguage].emptyCart}</p>
                <p class="empty-text" style="font-size: 14px; color: var(--text-secondary);">
                    ${translations[currentLanguage].emptyCartDesc}
                </p>
            </div>
        `;
        return;
    }

    let itemsHTML = '';
    cartItems.forEach(item => {
        itemsHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-price">${translations[currentLanguage].currency} ${item.price.toLocaleString('ar-SA')}</p>
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})" title="${currentLanguage === 'ar' ? 'حذف' : 'Remove'}">
                    🗑️
                </button>
            </div>
        `;
    });

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.05); // 5% tax
    const shipping = subtotal > 500 ? 0 : 50; // Free shipping over 500
    const total = subtotal + tax + shipping;

    cartContent.innerHTML = `
        <div>
            ${itemsHTML}
            <div class="cart-summary">
                <div class="summary-row">
                    <span class="summary-label">${translations[currentLanguage].subtotal}</span>
                    <span class="summary-value">${translations[currentLanguage].currency} ${subtotal.toLocaleString('ar-SA')}</span>
                </div>
                <div class="summary-row">
                    <span class="summary-label">${translations[currentLanguage].tax}</span>
                    <span class="summary-value">${translations[currentLanguage].currency} ${tax.toLocaleString('ar-SA')}</span>
                </div>
                <div class="summary-row">
                    <span class="summary-label">${translations[currentLanguage].shipping}</span>
                    <span class="summary-value">${shipping === 0 ? (currentLanguage === 'ar' ? 'مجاني' : 'Free') : translations[currentLanguage].currency + ' ' + shipping}</span>
                </div>
                <div class="summary-row summary-total">
                    <span class="summary-label">${translations[currentLanguage].total}</span>
                    <span class="summary-value">${translations[currentLanguage].currency} ${total.toLocaleString('ar-SA')}</span>
                </div>
            </div>
            <button class="checkout-btn">
                ${currentLanguage === 'ar' ? 'إتمام الشراء' : 'Checkout'}
            </button>
        </div>
    `;
}

// ============================================
// STORAGE FUNCTIONS
// ============================================

function saveCartToLocalStorage() {
    localStorage.setItem('gameStoreCart', JSON.stringify(cartItems));
}

function loadCartFromLocalStorage() {
    const saved = localStorage.getItem('gameStoreCart');
    if (saved) {
        cartItems = JSON.parse(saved);
        updateCartUI();
    }
}

// ============================================
// NOTIFICATION FUNCTION
// ============================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #00FF4C 0%, #00DD40 100%);
        color: #000;
        padding: 16px 24px;
        border-radius: 8px;
        font-weight: 700;
        z-index: 3000;
        animation: slideInFromRight 0.3s ease-out;
        box-shadow: 0 0 20px rgba(0, 255, 76, 0.5);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInFromRight 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// TOUCH SUPPORT FOR CAROUSEL
// ============================================

let touchStartX = 0;
let touchEndX = 0;

heroCarousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

heroCarousel.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) {
            // Swiped left, go to next slide
            nextSlide();
        } else {
            // Swiped right, go to previous slide
            prevSlide();
        }
    }
}

// ============================================
// SEARCH FUNCTIONALITY (BASIC)
// ============================================

const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = productsData.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );
    
    if (searchTerm.trim() === '') {
        renderProducts();
    } else {
        productsGrid.innerHTML = '';
        if (filtered.length === 0) {
            productsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px 20px;">
                    <p style="color: var(--text-secondary); font-size: 16px;">
                        ${currentLanguage === 'ar' ? 'لا توجد منتجات' : 'No products found'}
                    </p>
                </div>
            `;
        } else {
            filtered.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-price">${translations[currentLanguage].currency} ${product.price.toLocaleString('ar-SA')}</p>
                        <button class="add-to-cart" onclick="addToCart(${product.id})">
                            ${currentLanguage === 'ar' ? 'إضافة للسلة' : 'Add to Cart'}
                        </button>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
        }
    }
});

// ============================================
// LOAD SAVED LANGUAGE
// ============================================

window.addEventListener('load', () => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
        document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
        updateLanguageUI();
    }
});
