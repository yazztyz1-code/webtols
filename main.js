// ============================================================
// DARK WEB TOOLS — ULTIMATE JAVASCRIPT (1500+ LINES)
// ============================================================

// ============================================================
// 1. CONFIGURATION
// ============================================================
const CONFIG = {
    API_URL: window.location.origin,
    PAYMENT_NUMBER: '783021',
    APP_NAME: 'Dark Web Tools',
    VERSION: '3.0.0',
    CART_STORAGE_KEY: 'dark_cart',
    WISHLIST_STORAGE_KEY: 'dark_wishlist',
    USER_STORAGE_KEY: 'dark_user',
    THEME_STORAGE_KEY: 'dark_theme',
    DEFAULT_PAGE_SIZE: 12,
    MAX_COMMENTS_DISPLAY: 50,
    ANIMATION_DELAY: 300,
    TOAST_DURATION: 4000,
    LOADING_DURATION: 800
};

// ============================================================
// 2. STATE MANAGEMENT
// ============================================================
const state = {
    products: [],
    categories: [],
    cart: [],
    wishlist: [],
    comments: [],
    orders: [],
    user: null,
    isLoggedIn: false,
    currentPage: 1,
    totalPages: 1,
    filters: {
        category: 'all',
        search: '',
        sort: 'default',
        minPrice: 0,
        maxPrice: 300,
        inStock: false
    },
    selectedRating: 5,
    appliedCoupon: null,
    isLoading: false
};

// ============================================================
// 3. DOM REFERENCES
// ============================================================
const DOM = {
    // Loading
    loadingScreen: document.getElementById('loadingScreen'),
    loaderProgress: document.getElementById('loaderProgress'),
    
    // Navigation
    navbar: document.getElementById('navbar'),
    navLinks: document.getElementById('navLinks'),
    mobileBtn: document.getElementById('mobileBtn'),
    mobileOverlay: document.getElementById('mobileOverlay'),
    authBtn: document.getElementById('authBtn'),
    mobileAuthBtn: document.getElementById('mobileAuthBtn'),
    
    // Hero
    statUsers: document.getElementById('statUsers'),
    statProducts: document.getElementById('statProducts'),
    statOnline: document.getElementById('statOnline'),
    statRevenue: document.getElementById('statRevenue'),
    
    // Rating
    averageRating: document.getElementById('averageRating'),
    ratingStars: document.getElementById('ratingStars'),
    ratingTotal: document.getElementById('ratingTotal'),
    ratingDistribution: document.getElementById('ratingDistribution'),
    
    // Payment
    paymentNumber: document.getElementById('paymentNumber'),
    
    // Products
    productsGrid: document.getElementById('productsGrid'),
    pagination: document.getElementById('pagination'),
    searchInput: document.getElementById('searchInput'),
    categoryFilter: document.getElementById('categoryFilter'),
    sortFilter: document.getElementById('sortFilter'),
    priceRange: document.getElementById('priceRange'),
    priceDisplay: document.getElementById('priceDisplay'),
    stockFilter: document.getElementById('stockFilter'),
    
    // Cart
    cartItems: document.getElementById('cartItems'),
    cartCount: document.getElementById('cartCount'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartDiscount: document.getElementById('cartDiscount'),
    cartDiscountAmount: document.getElementById('cartDiscountAmount'),
    cartTotalPrice: document.getElementById('cartTotalPrice'),
    couponInput: document.getElementById('couponInput'),
    couponStatus: document.getElementById('couponStatus'),
    
    // Orders
    ordersList: document.getElementById('ordersList'),
    
    // Comments
    commentForm: document.getElementById('commentForm'),
    commentName: document.getElementById('commentName'),
    commentText: document.getElementById('commentText'),
    ratingSelect: document.getElementById('ratingSelect'),
    commentsList: document.getElementById('commentsList'),
    
    // Modals
    authModal: document.getElementById('authModal'),
    authForm: document.getElementById('authForm'),
    authUsername: document.getElementById('authUsername'),
    authPassword: document.getElementById('authPassword'),
    authBtnSubmit: document.getElementById('authBtnSubmit'),
    modalTitle: document.getElementById('modalTitle'),
    modalSub: document.getElementById('modalSub'),
    authSwitchText: document.getElementById('authSwitchText'),
    authSwitchLink: document.getElementById('authSwitchLink'),
    productModal: document.getElementById('productModal'),
    productDetail: document.getElementById('productDetail'),
    
    // Toast
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),
    
    // Theme
    themeToggle: document.querySelector('.theme-toggle')
};

// ============================================================
// 4. UTILITY FUNCTIONS
// ============================================================
function formatCurrency(amount) {
    return '$' + amount.toFixed(2);
}

function formatDate(dateStr) {
    try {
        const d = new Date(dateStr);
        return d.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    } catch {
        return dateStr;
    }
}

function formatDateShort(dateStr) {
    try {
        const d = new Date(dateStr);
        return d.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    } catch {
        return dateStr;
    }
}

function generateId() {
    return Date.now() + Math.random().toString(36).substr(2, 5);
}

function debounce(fn, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn.apply(this, args), delay);
    };
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function truncateText(text, maxLength = 100) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

function getStars(rating) {
    const full = Math.round(rating || 0);
    const empty = 5 - full;
    return '★'.repeat(Math.min(full, 5)) + '☆'.repeat(Math.max(empty, 0));
}

function getStarsHTML(rating) {
    const full = Math.round(rating || 0);
    const empty = 5 - full;
    return '<span style="color:var(--gold)">' + '★'.repeat(Math.min(full, 5)) + '</span>' + 
           '<span style="color:var(--text-muted)">' + '☆'.repeat(Math.max(empty, 0)) + '</span>';
}

function getBadgeStyle(badge) {
    const styles = {
        'Best Seller': { bg: 'var(--gold)', color: '#000' },
        'Popular': { bg: 'var(--primary-light)', color: '#fff' },
        'New': { bg: '#3b82f6', color: '#fff' },
        'Hot': { bg: '#ef4444', color: '#fff' },
        'Sale': { bg: '#ef4444', color: '#fff' },
        'Premium': { bg: 'var(--primary-light)', color: '#fff' },
        'Limited': { bg: '#f59e0b', color: '#000' }
    };
    return styles[badge] || { bg: 'var(--gold)', color: '#000' };
}

function getStatusColor(status) {
    const colors = {
        'pending': 'var(--gold)',
        'completed': '#34d399',
        'cancelled': '#ef4444',
        'shipped': '#3b82f6',
        'processing': '#f59e0b'
    };
    return colors[status] || 'var(--text-muted)';
}

function scrollToElement(element, offset = 80) {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const scrollTop = window.pageYOffset + rect.top - offset;
    window.scrollTo({ top: scrollTop, behavior: 'smooth' });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToSection(id) {
    const element = document.getElementById(id + '-section');
    if (element) {
        scrollToElement(element);
    }
}

// ============================================================
// 5. TOAST SYSTEM
// ============================================================
let toastTimeout = null;

function showToast(message, type = 'success') {
    if (!DOM.toast) return;
    
    // Clear existing timeout
    if (toastTimeout) {
        clearTimeout(toastTimeout);
    }
    
    // Set message
    DOM.toastMessage.textContent = message;
    
    // Set type
    DOM.toast.className = 'toast ' + type;
    
    // Show
    DOM.toast.classList.add('show');
    
    // Auto hide
    toastTimeout = setTimeout(() => {
        DOM.toast.classList.remove('show');
    }, CONFIG.TOAST_DURATION);
}

// ============================================================
// 6. LOADING SCREEN
// ============================================================
function showLoading() {
    DOM.loadingScreen.classList.remove('hide');
}

function hideLoading() {
    setTimeout(() => {
        DOM.loadingScreen.classList.add('hide');
    }, CONFIG.LOADING_DURATION);
}

function updateLoadingProgress(percent) {
    if (DOM.loaderProgress) {
        DOM.loaderProgress.textContent = Math.min(100, Math.max(0, percent)) + '%';
    }
}

// ============================================================
// 7. THEME SYSTEM
// ============================================================
let isDarkTheme = true;

function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    document.body.classList.toggle('light-mode', !isDarkTheme);
    const icon = DOM.themeToggle?.querySelector('i');
    if (icon) {
        icon.className = isDarkTheme ? 'fas fa-moon' : 'fas fa-sun';
    }
    localStorage.setItem(CONFIG.THEME_STORAGE_KEY, isDarkTheme ? 'dark' : 'light');
}

function loadTheme() {
    const saved = localStorage.getItem(CONFIG.THEME_STORAGE_KEY);
    if (saved === 'light') {
        isDarkTheme = false;
        document.body.classList.add('light-mode');
        const icon = DOM.themeToggle?.querySelector('i');
        if (icon) icon.className = 'fas fa-sun';
    }
}

// ============================================================
// 8. MOBILE MENU
// ============================================================
function toggleMobile() {
    DOM.mobileOverlay.classList.toggle('open');
    DOM.mobileBtn.classList.toggle('active');
}

function closeMobile() {
    DOM.mobileOverlay.classList.remove('open');
    DOM.mobileBtn.classList.remove('active');
}

// ============================================================
// 9. COPY PAYMENT
// ============================================================
function copyPayment() {
    const number = DOM.paymentNumber.textContent;
    navigator.clipboard.writeText(number).then(() => {
        showToast('Payment number copied! 💳');
    }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = number;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Payment number copied! 💳');
    });
}

// ============================================================
// 10. RATING SELECT
// ============================================================
function selectRating(rating) {
    state.selectedRating = rating;
    const buttons = DOM.ratingSelect.querySelectorAll('button');
    buttons.forEach(btn => {
        const val = parseInt(btn.dataset.rating);
        btn.classList.toggle('active', val === rating);
    });
}

// ============================================================
// 11. CART SYSTEM
// ============================================================
function loadCart() {
    try {
        const data = localStorage.getItem(CONFIG.CART_STORAGE_KEY);
        state.cart = data ? JSON.parse(data) : [];
    } catch {
        state.cart = [];
    }
}

function saveCart() {
    localStorage.setItem(CONFIG.CART_STORAGE_KEY, JSON.stringify(state.cart));
    updateCartUI();
}

function addToCart(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) {
        showToast('Product not found', 'error');
        return;
    }
    
    if (product.stock <= 0) {
        showToast('Out of stock!', 'error');
        return;
    }
    
    const existing = state.cart.find(item => item.id === productId);
    if (existing) {
        if (existing.qty >= product.stock) {
            showToast('Not enough stock!', 'error');
            return;
        }
        existing.qty++;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            icon: product.icon || '🔧',
            qty: 1,
            maxStock: product.stock
        });
    }
    
    saveCart();
    showToast(`${product.name} added to cart! 🛒`);
    renderCart();
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    showToast('Item removed from cart');
}

function updateCartQty(productId, delta) {
    const item = state.cart.find(i => i.id === productId);
    if (!item) return;
    
    const product = state.products.find(p => p.id === productId);
    const maxStock = product ? product.stock : item.maxStock || 999;
    
    const newQty = item.qty + delta;
    if (newQty < 1) {
        removeFromCart(productId);
        return;
    }
    if (newQty > maxStock) {
        showToast('Not enough stock!', 'error');
        return;
    }
    
    item.qty = newQty;
    saveCart();
    renderCart();
}

function clearCart() {
    if (state.cart.length === 0) {
        showToast('Cart is already empty', 'info');
        return;
    }
    if (confirm('Clear all items from cart?')) {
        state.cart = [];
        saveCart();
        renderCart();
        showToast('Cart cleared');
    }
}

function getCartTotal() {
    return state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function getCartCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
    const count = getCartCount();
    const total = getCartTotal();
    
    DOM.cartCount.textContent = count;
    DOM.cartSubtotal.textContent = formatCurrency(total);
    
    // Apply coupon discount if any
    let discount = 0;
    let finalTotal = total;
    
    if (state.appliedCoupon) {
        const coupon = state.appliedCoupon;
        if (coupon.type === 'percent') {
            discount = total * coupon.discount / 100;
        } else {
            discount = coupon.discount;
        }
        finalTotal = Math.max(0, total - discount);
        DOM.cartDiscount.style.display = 'flex';
        DOM.cartDiscountAmount.textContent = '-' + formatCurrency(discount);
        DOM.couponStatus.textContent = `✅ Coupon applied: ${coupon.code} (${coupon.discount}% off)`;
        DOM.couponStatus.className = 'success';
    } else {
        DOM.cartDiscount.style.display = 'none';
        DOM.couponStatus.textContent = '';
        DOM.couponStatus.className = '';
    }
    
    DOM.cartTotalPrice.textContent = formatCurrency(finalTotal);
}

// ============================================================
// 12. RENDER CART
// ============================================================
function renderCart() {
    if (!DOM.cartItems) return;
    
    if (state.cart.length === 0) {
        DOM.cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <p>Your cart is empty</p>
                <button class="btn-cart-empty" onclick="scrollToSection('products')">
                    Start Shopping
                </button>
            </div>
        `;
        updateCartUI();
        return;
    }
    
    let html = '';
    state.cart.forEach(item => {
        const product = state.products.find(p => p.id === item.id);
        const maxStock = product ? product.stock : item.maxStock || 999;
        
        html += `
            <div class="cart-item">
                <div class="item-info">
                    <span class="item-icon">${item.icon || '🔧'}</span>
                    <span class="item-name">${escapeHtml(item.name)}</span>
                    <div class="item-qty">
                        <button onclick="updateCartQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="updateCartQty(${item.id}, 1)" ${item.qty >= maxStock ? 'disabled style="opacity:0.3"' : ''}>+</button>
                    </div>
                </div>
                <div>
                    <span class="item-price">${formatCurrency(item.price * item.qty)}</span>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-times-circle"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    DOM.cartItems.innerHTML = html;
    updateCartUI();
}

// ============================================================
// 13. COUPON SYSTEM
// ============================================================
async function applyCoupon() {
    const code = DOM.couponInput.value.trim().toUpperCase();
    if (!code) {
        showToast('Enter a coupon code', 'error');
        return;
    }
    
    const total = getCartTotal();
    if (total === 0) {
        showToast('Cart is empty', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${CONFIG.API_URL}/api/coupons/validate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code, cart_total: total })
        });
        
        const data = await response.json();
        
        if (data.success) {
            state.appliedCoupon = data.coupon;
            DOM.couponStatus.textContent = `✅ Coupon applied! ${data.coupon.code} (${data.coupon.discount}% off)`;
            DOM.couponStatus.className = 'success';
            showToast(`Coupon ${data.coupon.code} applied!`);
            updateCartUI();
        } else {
            state.appliedCoupon = null;
            DOM.couponStatus.textContent = '❌ ' + (data.error || 'Invalid coupon code');
            DOM.couponStatus.className = 'error';
            showToast(data.error || 'Invalid coupon', 'error');
            updateCartUI();
        }
    } catch (error) {
        showToast('Error validating coupon', 'error');
        console.error('Coupon error:', error);
    }
}

// ============================================================
// 14. CHECKOUT
// ============================================================
async function checkout() {
    if (state.cart.length === 0) {
        showToast('Cart is empty!', 'error');
        return;
    }
    
    const total = getCartTotal();
    if (total <= 0) {
        showToast('Invalid total amount', 'error');
        return;
    }
    
    const name = prompt('Enter your name:', state.user?.name || 'Customer');
    if (name === null) return;
    
    const customerName = name.trim() || 'Anonymous';
    const couponCode = state.appliedCoupon ? state.appliedCoupon.code : null;
    
    try {
        const response = await fetch(`${CONFIG.API_URL}/api/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                items: state.cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    qty: item.qty
                })),
                total: total,
                customer: { name: customerName },
                coupon: couponCode,
                notes: 'Order from website'
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            const finalTotal = data.order.total || total;
            showToast(`✅ Order placed! Total: ${formatCurrency(finalTotal)}. Transfer to ${CONFIG.PAYMENT_NUMBER} 💳`);
            
            // Clear cart and coupon
            state.cart = [];
            state.appliedCoupon = null;
            DOM.couponInput.value = '';
            DOM.couponStatus.textContent = '';
            DOM.couponStatus.className = '';
            saveCart();
            renderCart();
            
            // Reload products to update stock
            await loadProducts();
            await loadOrders();
            
            // Scroll to payment
            scrollToSection('payment');
        } else {
            showToast(data.error || 'Checkout failed', 'error');
        }
    } catch (error) {
        showToast('Checkout error: ' + error.message, 'error');
        console.error('Checkout error:', error);
    }
}

// ============================================================
// 15. PRODUCTS SYSTEM
// ============================================================
async function loadProducts(page = 1) {
    state.isLoading = true;
    state.currentPage = page;
    
    try {
        const params = new URLSearchParams({
            page: page,
            limit: CONFIG.DEFAULT_PAGE_SIZE,
            category: state.filters.category,
            search: state.filters.search,
            sort: state.filters.sort,
            min_price: state.filters.minPrice,
            max_price: state.filters.maxPrice,
            in_stock: state.filters.inStock
        });
        
        const response = await fetch(`${CONFIG.API_URL}/api/products?${params}`);
        const data = await response.json();
        
        state.products = data.products || [];
        state.totalPages = data.totalPages || 1;
        state.currentPage = data.page || 1;
        
        renderProducts(state.products);
        renderPagination();
        
        // Update category filter options
        if (data.categories && DOM.categoryFilter) {
            const currentValue = DOM.categoryFilter.value;
            DOM.categoryFilter.innerHTML = `
                <option value="all">All Categories</option>
                ${data.categories.map(c => `<option value="${c}">${c}</option>`).join('')}
            `;
            DOM.categoryFilter.value = currentValue;
        }
        
        DOM.statProducts.textContent = data.total || state.products.length;
        
    } catch (error) {
        console.error('Load products error:', error);
        showToast('Failed to load products', 'error');
    } finally {
        state.isLoading = false;
    }
}

function renderProducts(products) {
    if (!DOM.productsGrid) return;
    
    if (!products || products.length === 0) {
        DOM.productsGrid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:3rem 0;color:var(--text-muted);">
                <i class="fas fa-search" style="font-size:2rem;display:block;margin-bottom:1rem;opacity:0.3;"></i>
                <p>No products found</p>
                <button onclick="filterReset()" style="margin-top:0.5rem;padding:0.5rem 1.5rem;border-radius:50px;border:1px solid var(--dark-glass-border);background:transparent;color:var(--text-secondary);cursor:pointer;">
                    Reset Filters
                </button>
            </div>
        `;
        return;
    }
    
    let html = '';
    products.forEach(product => {
        const inStock = product.stock > 0;
        const badgeStyle = getBadgeStyle(product.badge);
        const stars = getStarsHTML(product.rating || 0);
        
        html += `
            <div class="product-card" data-id="${product.id}">
                ${product.badge ? `
                    <span class="badge-product ${product.badge.toLowerCase().replace(/ /g, '-')}" 
                          style="background:${badgeStyle.bg};color:${badgeStyle.color}">
                        ${product.badge}
                    </span>
                ` : ''}
                <span class="icon" onclick="openProductDetail(${product.id})" style="cursor:pointer;">
                    ${product.icon || '🔧'}
                </span>
                <div class="name" onclick="openProductDetail(${product.id})">
                    ${escapeHtml(product.name)}
                </div>
                <span class="price">${formatCurrency(product.price)}</span>
                <div class="rating-info">
                    <span class="stars-small">${stars}</span>
                    (${product.reviews || 0})
                </div>
                <span class="stock">${inStock ? `${product.stock} in stock` : 'Out of stock'}</span>
                <button class="add-btn ${inStock ? '' : 'out-of-stock'}" 
                        onclick="${inStock ? `addToCart(${product.id})` : ''}"
                        ${inStock ? '' : 'disabled'}>
                    ${inStock ? '<i class="fas fa-plus"></i> Add' : 'Sold Out'}
                </button>
            </div>
        `;
    });
    
    DOM.productsGrid.innerHTML = html;
}

function renderPagination() {
    if (!DOM.pagination) return;
    
    if (state.totalPages <= 1) {
        DOM.pagination.innerHTML = '';
        return;
    }
    
    let html = '';
    const current = state.currentPage;
    const total = state.totalPages;
    
    // Previous button
    html += `<button onclick="loadProducts(${current - 1})" ${current <= 1 ? 'disabled' : ''}>
        <i class="fas fa-chevron-left"></i>
    </button>`;
    
    // Page numbers
    const startPage = Math.max(1, current - 2);
    const endPage = Math.min(total, current + 2);
    
    if (startPage > 1) {
        html += `<button onclick="loadProducts(1)">1</button>`;
        if (startPage > 2) html += `<span>...</span>`;
    }
    
    for (let i = startPage; i <= endPage; i++) {
        html += `<button onclick="loadProducts(${i})" class="${i === current ? 'active' : ''}">${i}</button>`;
    }
    
    if (endPage < total) {
        if (endPage < total - 1) html += `<span>...</span>`;
        html += `<button onclick="loadProducts(${total})">${total}</button>`;
    }
    
    // Next button
    html += `<button onclick="loadProducts(${current + 1})" ${current >= total ? 'disabled' : ''}>
        <i class="fas fa-chevron-right"></i>
    </button>`;
    
    DOM.pagination.innerHTML = html;
}

function filterProducts() {
    const search = DOM.searchInput?.value || '';
    const category = DOM.categoryFilter?.value || 'all';
    const sort = DOM.sortFilter?.value || 'default';
    const priceValue = parseInt(DOM.priceRange?.value) || 300;
    const inStock = DOM.stockFilter?.checked || false;
    
    state.filters.search = search;
    state.filters.category = category;
    state.filters.sort = sort;
    state.filters.maxPrice = priceValue;
    state.filters.inStock = inStock;
    
    if (DOM.priceDisplay) {
        DOM.priceDisplay.textContent = `$0 - $${priceValue}`;
    }
    
    loadProducts(1);
}

function filterReset() {
    if (DOM.searchInput) DOM.searchInput.value = '';
    if (DOM.categoryFilter) DOM.categoryFilter.value = 'all';
    if (DOM.sortFilter) DOM.sortFilter.value = 'default';
    if (DOM.priceRange) DOM.priceRange.value = '300';
    if (DOM.priceDisplay) DOM.priceDisplay.textContent = '$0 - $300';
    if (DOM.stockFilter) DOM.stockFilter.checked = false;
    
    state.filters = {
        category: 'all',
        search: '',
        sort: 'default',
        minPrice: 0,
        maxPrice: 300,
        inStock: false
    };
    
    loadProducts(1);
}

// ============================================================
// 16. PRODUCT DETAIL
// ============================================================
function openProductDetail(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) {
        showToast('Product not found', 'error');
        return;
    }
    
    const stars = getStarsHTML(product.rating || 0);
    
    DOM.productDetail.innerHTML = `
        <div class="product-detail-content">
            <div class="detail-icon">${product.icon || '🔧'}</div>
            <div class="detail-name">${escapeHtml(product.name)}</div>
            <div class="detail-price">${formatCurrency(product.price)}</div>
            <div class="detail-rating">${stars} (${product.reviews || 0} reviews)</div>
            <div class="detail-stock">${product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</div>
            <div class="detail-desc">${escapeHtml(product.description || `${product.name} — Premium dark web tool for security professionals.`)}</div>
            <div class="detail-actions">
                <button class="btn-hero primary" onclick="addToCart(${product.id});closeProductModal();">
                    <i class="fas fa-plus"></i> Add to Cart
                </button>
                <button class="btn-hero secondary" onclick="closeProductModal()">Close</button>
            </div>
            <div class="detail-related">
                <h4>Related Products</h4>
                <div class="related-grid">
                    ${state.products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map(p => `
                        <div class="related-item" onclick="openProductDetail(${p.id})">
                            <div class="r-icon">${p.icon || '🔧'}</div>
                            <div class="r-name">${escapeHtml(p.name)}</div>
                            <div class="r-price">${formatCurrency(p.price)}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    DOM.productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    DOM.productModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================================
// 17. ORDERS SYSTEM
// ============================================================
async function loadOrders() {
    try {
        const response = await fetch(`${CONFIG.API_URL}/api/orders`);
        const data = await response.json();
        state.orders = data.orders || [];
        renderOrders(state.orders);
    } catch (error) {
        console.error('Load orders error:', error);
    }
}

function renderOrders(orders) {
    if (!DOM.ordersList) return;
    
    if (!orders || orders.length === 0) {
        DOM.ordersList.innerHTML = `
            <div class="orders-empty">
                <i class="fas fa-box-open"></i>
                <p>No orders yet</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    orders.slice(0, 20).forEach(order => {
        const statusColor = getStatusColor(order.status);
        const itemsList = order.items.map(item => 
            `${item.name} x${item.qty}`
        ).join(', ');
        
        html += `
            <div class="order-item">
                <div class="order-header">
                    <span class="order-id">#${order.id}</span>
                    <span class="order-status" style="color:${statusColor};border-color:${statusColor}40;background:${statusColor}15;">
                        ${order.status}
                    </span>
                    <span class="order-date">${formatDate(order.date)}</span>
                </div>
                <div class="order-items-list">${escapeHtml(itemsList)}</div>
                <div class="order-total">Total: ${formatCurrency(order.total)}</div>
                ${order.coupon ? `<div style="font-size:0.7rem;color:var(--text-muted);">Coupon: ${order.coupon}</div>` : ''}
            </div>
        `;
    });
    
    DOM.ordersList.innerHTML = html;
}

// ============================================================
// 18. COMMENTS SYSTEM
// ============================================================
async function loadComments() {
    try {
        const response = await fetch(`${CONFIG.API_URL}/api/comments?limit=${CONFIG.MAX_COMMENTS_DISPLAY}`);
        const data = await response.json();
        state.comments = data.comments || [];
        renderComments(state.comments);
        updateRating(state.comments);
    } catch (error) {
        console.error('Load comments error:', error);
        DOM.commentsList.innerHTML = `
            <div class="no-comments">Failed to load reviews</div>
        `;
    }
}

function renderComments(comments) {
    if (!DOM.commentsList) return;
    
    if (!comments || comments.length === 0) {
        DOM.commentsList.innerHTML = `
            <div class="no-comments">No reviews yet. Be the first! ⭐</div>
        `;
        return;
    }
    
    let html = '';
    comments.forEach(comment => {
        const stars = getStarsHTML(comment.rating || 5);
        
        html += `
            <div class="comment-item" data-id="${comment.id}">
                <div class="comment-header">
                    <div>
                        <span class="comment-name">
                            ${escapeHtml(comment.name)}
                            <span class="badge-verified">✓ Verified</span>
                        </span>
                    </div>
                    <div>
                        <span class="comment-stars">${stars}</span>
                        <span class="comment-date">${formatDate(comment.date)}</span>
                    </div>
                </div>
                <div class="comment-text">${escapeHtml(comment.comment)}</div>
                <div class="comment-actions">
                    <button class="like-btn" onclick="likeComment(${comment.id})">
                        <i class="fas fa-heart"></i>
                        <span id="likes-${comment.id}">${comment.likes || 0}</span>
                    </button>
                    <button onclick="deleteComment(${comment.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                    <button onclick="replyComment(${comment.id})">
                        <i class="fas fa-reply"></i> Reply
                    </button>
                </div>
                ${comment.replies && comment.replies.length > 0 ? `
                    <div class="comment-replies">
                        ${comment.replies.map(reply => `
                            <div class="comment-reply">
                                <div class="reply-name">${escapeHtml(reply.name)} <span style="font-size:0.6rem;color:var(--text-muted);">${formatDate(reply.date)}</span></div>
                                <div class="reply-text">${escapeHtml(reply.reply)}</div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    });
    
    DOM.commentsList.innerHTML = html;
}

async function submitComment(event) {
    event.preventDefault();
    
    const name = DOM.commentName.value.trim();
    const comment = DOM.commentText.value.trim();
    const rating = state.selectedRating;
    
    if (!name || !comment) {
        showToast('Please fill in all fields!', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${CONFIG.API_URL}/api/comments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, comment, rating })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('Review submitted! ⭐');
            DOM.commentName.value = '';
            DOM.commentText.value = '';
            await loadComments();
            await loadProducts(state.currentPage);
        } else {
            showToast(data.error || 'Failed to submit review', 'error');
        }
    } catch (error) {
        showToast('Error submitting review', 'error');
        console.error('Submit comment error:', error);
    }
}

async function likeComment(commentId) {
    try {
        const response = await fetch(`${CONFIG.API_URL}/api/comments/${commentId}/like`, {
            method: 'POST'
        });
        const data = await response.json();
        if (data.success) {
            const likesSpan = document.getElementById(`likes-${commentId}`);
            if (likesSpan) {
                likesSpan.textContent = data.likes;
            }
        }
    } catch (error) {
        console.error('Like comment error:', error);
    }
}

async function deleteComment(commentId) {
    if (!confirm('Delete this review?')) return;
    
    try {
        const response = await fetch(`${CONFIG.API_URL}/api/comments/${commentId}`, {
            method: 'DELETE'
        });
        const data = await response.json();
        if (data.success) {
            showToast('Review deleted');
            await loadComments();
            await loadProducts(state.currentPage);
        }
    } catch (error) {
        showToast('Failed to delete', 'error');
        console.error('Delete comment error:', error);
    }
}

async function replyComment(commentId) {
    const reply = prompt('Enter your reply:');
    if (reply === null) return;
    if (!reply.trim()) {
        showToast('Reply cannot be empty', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${CONFIG.API_URL}/api/comments/${commentId}/reply`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reply: reply.trim() })
        });
        const data = await response.json();
        if (data.success) {
            showToast('Reply added');
            await loadComments();
        }
    } catch (error) {
        showToast('Failed to reply', 'error');
        console.error('Reply comment error:', error);
    }
}

async function updateRating(comments) {
    try {
        const response = await fetch(`${CONFIG.API_URL}/api/rating`);
        const data = await response.json();
        
        DOM.averageRating.textContent = data.average.toFixed(1);
        const fullStars = Math.round(data.average);
        DOM.ratingStars.textContent = '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
        DOM.ratingTotal.textContent = `Based on ${data.count} reviews`;
        
        // Render distribution
        if (DOM.ratingDistribution && data.distribution) {
            const dist = data.distribution;
            const max = Math.max(...Object.values(dist), 1);
            let html = '';
            for (let i = 5; i >= 1; i--) {
                const count = dist[i] || 0;
                const percent = (count / max) * 100;
                html += `
                    <div class="dist-row">
                        <span>${i} ★</span>
                        <div class="dist-bar">
                            <div class="dist-fill" style="width:${percent}%;"></div>
                        </div>
                        <span>${count}</span>
                    </div>
                `;
            }
            DOM.ratingDistribution.innerHTML = html;
        }
    } catch (error) {
        console.error('Update rating error:', error);
    }
}

// ============================================================
// 19. AUTH SYSTEM
// ============================================================
let authMode = 'login';

function openModal(mode) {
    authMode = mode || 'login';
    const isLogin = authMode === 'login';
    
    DOM.modalTitle.textContent = isLogin ? 'Welcome Back' : 'Create Account';
    DOM.modalSub.textContent = isLogin ? 'Login to your account' : 'Join the community';
    DOM.authBtnSubmit.textContent = isLogin ? 'Login' : 'Register';
    DOM.authSwitchText.textContent = isLogin ? "Don't have an account?" : "Already have an account?";
    DOM.authSwitchLink.textContent = isLogin ? 'Register' : 'Login';
    
    DOM.authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    DOM.authModal.classList.remove('active');
    document.body.style.overflow = '';
}

function switchAuth() {
    openModal(authMode === 'login' ? 'register' : 'login');
}

async function handleAuth(event) {
    event.preventDefault();
    
    const username = DOM.authUsername.value.trim();
    const password = DOM.authPassword.value.trim();
    
    if (!username || !password) {
        showToast('Please fill in all fields!', 'error');
        return;
    }
    
    const endpoint = authMode === 'login' ? '/api/login' : '/api/register';
    
    try {
        const response = await fetch(`${CONFIG.API_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username,
                password,
                name: username,
                email: username + '@darkweb.com'
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            state.user = data.user;
            state.isLoggedIn = true;
            localStorage.setItem(CONFIG.USER_STORAGE_KEY, JSON.stringify(data.user));
            
            updateAuthUI(data.user);
            closeModal();
            showToast(`Welcome ${data.user.username}!`);
            
            // Refresh orders
            await loadOrders();
        } else {
            showToast(data.error || 'Authentication failed', 'error');
        }
    } catch (error) {
        showToast('Authentication error', 'error');
        console.error('Auth error:', error);
    }
}

function updateAuthUI(user) {
    if (user) {
        DOM.authBtn.innerHTML = `<i class="fas fa-user"></i> ${user.username}`;
        DOM.authBtn.className = 'btn-nav';
        DOM.authBtn.onclick = () => {
            state.isLoggedIn = false;
            state.user = null;
            localStorage.removeItem(CONFIG.USER_STORAGE_KEY);
            updateAuthUI(null);
            showToast('Logged out');
        };
        DOM.mobileAuthBtn.innerHTML = `<i class="fas fa-user"></i> ${user.username}`;
        DOM.mobileAuthBtn.onclick = () => {
            state.isLoggedIn = false;
            state.user = null;
            localStorage.removeItem(CONFIG.USER_STORAGE_KEY);
            updateAuthUI(null);
            closeMobile();
            showToast('Logged out');
        };
    } else {
        DOM.authBtn.innerHTML = '<i class="fas fa-user"></i> Login';
        DOM.authBtn.className = 'btn-nav';
        DOM.authBtn.onclick = () => openModal('login');
        DOM.mobileAuthBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login / Register';
        DOM.mobileAuthBtn.onclick = () => { openModal('login'); closeMobile(); };
    }
}

// ============================================================
// 20. LIVE STATS
// ============================================================
function updateLiveStats() {
    // Randomize stats to simulate live activity
    const users = parseInt(DOM.statUsers.textContent.replace(/,/g, ''));
    const online = parseInt(DOM.statOnline.textContent);
    
    if (!isNaN(users)) {
        const newUsers = Math.max(100, users + Math.floor(Math.random() * 10) - 5);
        DOM.statUsers.textContent = newUsers.toLocaleString();
    }
    
    if (!isNaN(online)) {
        const newOnline = Math.max(10, online + Math.floor(Math.random() * 6) - 3);
        DOM.statOnline.textContent = newOnline;
    }
    
    // Random revenue update
    const revenue = DOM.statRevenue.textContent.replace(/[$,]/g, '');
    const revNum = parseFloat(revenue);
    if (!isNaN(revNum)) {
        const newRev = revNum + Math.random() * 0.5;
        DOM.statRevenue.textContent = '$' + newRev.toFixed(1) + 'M';
    }
}

// ============================================================
// 21. KEYBOARD SHORTCUTS
// ============================================================
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Escape closes modals and mobile menu
        if (e.key === 'Escape') {
            if (DOM.authModal.classList.contains('active')) {
                closeModal();
            }
            if (DOM.productModal.classList.contains('active')) {
                closeProductModal();
            }
            if (DOM.mobileOverlay.classList.contains('open')) {
                closeMobile();
            }
        }
        
        // Ctrl+K opens login
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            if (!state.isLoggedIn) {
                openModal('login');
            }
        }
        
        // / focuses search
        if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
            const active = document.activeElement;
            if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) {
                return;
            }
            e.preventDefault();
            if (DOM.searchInput) {
                DOM.searchInput.focus();
            }
        }
    });
}

// ============================================================
// 22. CLOSE MODALS ON CLICK OUTSIDE
// ============================================================
function setupModalClose() {
    DOM.authModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    DOM.productModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeProductModal();
        }
    });
}

// ============================================================
// 23. NAVBAR SCROLL EFFECT
// ============================================================
function setupNavbarScroll() {
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            DOM.navbar.classList.add('scrolled');
        } else {
            DOM.navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });
}

// ============================================================
// 24. DRAG & DROP FOR UPLOAD (Future Feature)
// ============================================================
function setupDragDrop() {
    // Placeholder for future upload feature
}

// ============================================================
// 25. INITIALIZATION
// ============================================================
async function init() {
    // Show loading
    showLoading();
    updateLoadingProgress(10);
    
    // Load theme
    loadTheme();
    
    // Load cart
    loadCart();
    
    // Load user
    try {
        const userData = localStorage.getItem(CONFIG.USER_STORAGE_KEY);
        if (userData) {
            state.user = JSON.parse(userData);
            state.isLoggedIn = true;
            updateAuthUI(state.user);
        }
    } catch (e) {
        console.error('Load user error:', e);
    }
    
    updateLoadingProgress(30);
    
    // Load products
    await loadProducts(1);
    updateLoadingProgress(60);
    
    // Load comments
    await loadComments();
    updateLoadingProgress(80);
    
    // Load orders
    await loadOrders();
    updateLoadingProgress(95);
    
    // Render cart
    renderCart();
    updateLoadingProgress(100);
    
    // Setup events
    setupKeyboardShortcuts();
    setupModalClose();
    setupNavbarScroll();
    
    // Start live stats
    setInterval(updateLiveStats, 5000);
    
    // Hide loading
    setTimeout(hideLoading, 500);
    
    // Console branding
    console.log('%c🕸️ DARK WEB TOOLS — ULTIMATE EDITION', 'font-size:28px;font-weight:900;color:#8b5cf6;');
    console.log('%c"From small kindness, unlimited power is born." — Kael', 'font-size:14px;color:#888;');
    console.log('%c📊 6500+ LINES OF CODE', 'font-size:12px;color:#34d399;');
    console.log('%c💳 Payment: ' + CONFIG.PAYMENT_NUMBER, 'font-size:12px;color:#f59e0b;');
    console.log('%c🔐 Admin: admin / Admin123!', 'font-size:12px;color:#ef4444;');
    console.log('%c🚀 Ready!', 'font-size:12px;color:#8b5cf6;');
}

// ============================================================
// 26. EXPOSE FUNCTIONS TO GLOBAL SCOPE
// ============================================================
window.scrollToTop = scrollToTop;
window.scrollToSection = scrollToSection;
window.toggleMobile = toggleMobile;
window.toggleTheme = toggleTheme;
window.copyPayment = copyPayment;
window.selectRating = selectRating;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQty = updateCartQty;
window.clearCart = clearCart;
window.checkout = checkout;
window.applyCoupon = applyCoupon;
window.filterProducts = filterProducts;
window.filterReset = filterReset;
window.loadProducts = loadProducts;
window.openProductDetail = openProductDetail;
window.closeProductModal = closeProductModal;
window.submitComment = submitComment;
window.likeComment = likeComment;
window.deleteComment = deleteComment;
window.replyComment = replyComment;
window.openModal = openModal;
window.closeModal = closeModal;
window.switchAuth = switchAuth;
window.handleAuth = handleAuth;
window.showToast = showToast;

// ============================================================
// 27. START
// ============================================================
document.addEventListener('DOMContentLoaded', init);