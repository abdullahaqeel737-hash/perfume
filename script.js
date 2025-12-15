// Product Database - Inspired by GulAhmed's fragrance collection
const products = [
    {
        id: 1,
        name: "Opus Perfume for Men",
        price: 3518,
        originalPrice: 4200,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&h=500&fit=crop",
        category: "men",
        family: "Oriental Woody",
        intensity: "Strong",
        topNotes: "Bergamot, Lemon, Pink Pepper",
        heartNotes: "Rose, Jasmine, Geranium",
        baseNotes: "Sandalwood, Musk, Amber",
        description: "A sophisticated masculine fragrance that embodies strength and elegance. Perfect for the modern gentleman who appreciates luxury and refinement.",
        featured: true,
        newArrival: false,
        bestSeller: true
    },
    {
        id: 2,
        name: "Poem Perfume for Women",
        price: 4190,
        originalPrice: 5000,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop",
        category: "women",
        family: "Floral Oriental",
        intensity: "Moderate",
        topNotes: "Mandarin, Blackcurrant, Apple",
        heartNotes: "Rose Petals, Peony, Lily of the Valley",
        baseNotes: "Vanilla, Musk, Cedarwood",
        description: "An enchanting feminine fragrance that tells a story of romance and grace. Each note unfolds like verses of a beautiful poem.",
        featured: true,
        newArrival: true,
        bestSeller: true
    },
    {
        id: 3,
        name: "Epic 2 Perfume for Women",
        price: 1490,
        originalPrice: 1800,
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59db9?w=500&h=500&fit=crop",
        category: "women",
        family: "Fresh Floral",
        intensity: "Light",
        topNotes: "Citrus Zest, Green Apple, Pear",
        heartNotes: "Freesia, White Tea, Magnolia",
        baseNotes: "White Musk, Blonde Woods, Soft Amber",
        description: "A fresh and vibrant fragrance that captures the essence of modern femininity. Light yet memorable, perfect for everyday elegance.",
        featured: false,
        newArrival: true,
        bestSeller: false
    },
    {
        id: 4,
        name: "Enigma Perfume for Women",
        price: 2495,
        originalPrice: 3000,
        image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=500&h=500&fit=crop",
        category: "women",
        family: "Oriental Spicy",
        intensity: "Strong",
        topNotes: "Black Pepper, Cardamom, Ginger",
        heartNotes: "Dark Rose, Oud, Saffron",
        baseNotes: "Patchouli, Vanilla, Amber",
        description: "A mysterious and captivating fragrance that reveals its secrets slowly. For the woman who embraces her enigmatic nature.",
        featured: true,
        newArrival: false,
        bestSeller: false
    },
    {
        id: 5,
        name: "Ambassador Perfume for Men",
        price: 4118,
        originalPrice: 4800,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500&h=500&fit=crop",
        category: "men",
        family: "Woody Aromatic",
        intensity: "Strong",
        topNotes: "Lavender, Mint, Artemisia",
        heartNotes: "Geranium, Coriander, Orange Blossom",
        baseNotes: "Sandalwood, Cedar, Tonka Bean",
        description: "A distinguished fragrance for the accomplished man. Commanding presence with refined sophistication.",
        featured: true,
        newArrival: false,
        bestSeller: true
    },
    {
        id: 6,
        name: "Mystic Unisex Perfume",
        price: 3200,
        originalPrice: 3800,
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop",
        category: "unisex",
        family: "Woody Oriental",
        intensity: "Moderate",
        topNotes: "Bergamot, Black Pepper, Elemi",
        heartNotes: "Incense, Rose, Saffron",
        baseNotes: "Oud, Patchouli, Amber",
        description: "A transcendent fragrance that defies conventional boundaries. Equally captivating on both men and women.",
        featured: false,
        newArrival: true,
        bestSeller: false
    },
    {
        id: 7,
        name: "Rose Garden Body Mist",
        price: 890,
        originalPrice: 1200,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
        category: "mists",
        family: "Fresh Floral",
        intensity: "Light",
        topNotes: "Rose Petals, Dewdrops, Green Leaves",
        heartNotes: "Damask Rose, Peony, White Tea",
        baseNotes: "Soft Musk, Clean Cotton, Sheer Woods",
        description: "A delicate and refreshing body mist that captures the essence of a blooming rose garden at dawn.",
        featured: false,
        newArrival: false,
        bestSeller: true
    },
    {
        id: 8,
        name: "Vanilla Dreams Candle",
        price: 1250,
        originalPrice: 1500,
        image: "https://images.unsplash.com/photo-1602874801006-8e0c8fb75ac9?w=500&h=500&fit=crop",
        category: "candles",
        family: "Gourmand",
        intensity: "Moderate",
        topNotes: "Sweet Vanilla, Caramel, Honey",
        heartNotes: "Warm Spices, Tonka Bean, Coconut",
        baseNotes: "Sandalwood, Amber, Soft Musk",
        description: "Luxurious scented candle that fills your space with the warm, comforting aroma of vanilla dreams.",
        featured: false,
        newArrival: true,
        bestSeller: false
    },
    {
        id: 9,
        name: "Royal Oud Premium",
        price: 1600,
        originalPrice: 2000,
        image: "https://img.drz.lazcdn.com/static/pk/p/6a9bbada26b253139ea91014af83b93a.jpg_400x400q75.avif",
        category: "unisex",
        family: "Oriental Woody",
        intensity: "Strong",
        topNotes: "Saffron, Rose, Bergamot",
        heartNotes: "Oud, Jasmine, Patchouli",
        baseNotes: "Amber, Musk, Sandalwood",
        description: "A luxurious oriental fragrance featuring premium oud. Rich, sophisticated, and long-lasting with royal elegance.",
        featured: true,
        newArrival: true,
        bestSeller: false
    }
];

// Global State
let currentUser = null;
let cart = [];
let currentProduct = null;
let filteredProducts = [...products];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load theme first
    loadTheme();
    
    // Check for existing user session
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateAuthUI();
    }
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
    
    // Load featured products on homepage
    loadFeaturedProducts();
    
    // Load all products for collection page
    loadProducts();
    
    // Set up event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Handle escape key for modals
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeAllModals();
        }
    });
}

// Navigation Functions
function showHome() {
    showPage('home');
    updateNavigation();
}

function showCollection() {
    showPage('collection');
    loadProducts();
    updateNavigation();
}

function showAuth() {
    if (currentUser) {
        showDashboard();
    } else {
        document.getElementById('auth-modal').style.display = 'block';
        showLoginForm();
    }
}

function showDashboard() {
    showPage('dashboard');
    loadUserDashboard();
    updateNavigation();
}

function showAbout() {
    showHome();
    setTimeout(() => {
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function showContact() {
    showHome();
    setTimeout(() => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function showCart() {
    document.getElementById('cart-modal').style.display = 'block';
    loadCartItems();
}

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function updateNavigation() {
    // Update active nav links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
    });
}

function toggleMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
}

// Product Functions
function loadFeaturedProducts() {
    const featuredProducts = products.filter(product => product.featured);
    const container = document.getElementById('featured-products');
    
    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

function loadProducts() {
    const container = document.getElementById('products-grid');
    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const discountPercentage = product.originalPrice ? 
        Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    
    return `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <button class="btn-secondary" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
                    <button class="btn-primary" onclick="event.stopPropagation(); showProductDetail(${product.id})">Quick View</button>
                </div>
                ${discountPercentage > 0 ? `<div class="discount-badge">-${discountPercentage}%</div>` : ''}
                ${product.newArrival ? '<div class="new-badge">New</div>' : ''}
                ${product.bestSeller ? '<div class="bestseller-badge">Best Seller</div>' : ''}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="current-price">Rs ${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="original-price">Rs ${product.originalPrice.toLocaleString()}</span>` : ''}
                </div>
                <div class="product-family">${product.family}</div>
            </div>
        </div>
    `;
}

function showProductDetail(productId) {
    currentProduct = products.find(p => p.id === productId);
    if (!currentProduct) return;
    
    // Populate modal with product details
    document.getElementById('product-detail-image').src = currentProduct.image;
    document.getElementById('product-detail-name').textContent = currentProduct.name;
    document.getElementById('product-detail-price').textContent = `Rs ${currentProduct.price.toLocaleString()}`;
    
    if (currentProduct.originalPrice) {
        document.getElementById('product-detail-original').textContent = `Rs ${currentProduct.originalPrice.toLocaleString()}`;
        document.getElementById('product-detail-original').style.display = 'inline';
    } else {
        document.getElementById('product-detail-original').style.display = 'none';
    }
    
    document.getElementById('product-detail-family').textContent = `${currentProduct.family} • ${currentProduct.intensity} Intensity`;
    document.getElementById('top-notes').textContent = currentProduct.topNotes;
    document.getElementById('heart-notes').textContent = currentProduct.heartNotes;
    document.getElementById('base-notes').textContent = currentProduct.baseNotes;
    document.getElementById('product-detail-description').textContent = currentProduct.description;
    
    // Show modal
    document.getElementById('product-modal').style.display = 'block';
}

function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
    currentProduct = null;
}

// Filter and Sort Functions
function filterByCategory(category) {
    showCollection();
    document.getElementById('categoryFilter').value = category;
    applyFilters();
}

function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const sortFilter = document.getElementById('sortFilter').value;
    
    // Start with all products
    filteredProducts = [...products];
    
    // Apply category filter
    if (categoryFilter) {
        filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
    }
    
    // Apply price filter
    if (priceFilter) {
        const [min, max] = priceFilter.split('-').map(p => p.replace('+', ''));
        filteredProducts = filteredProducts.filter(product => {
            if (max) {
                return product.price >= parseInt(min) && product.price <= parseInt(max);
            } else {
                return product.price >= parseInt(min);
            }
        });
    }
    
    // Apply sorting
    if (sortFilter) {
        switch (sortFilter) {
            case 'price-low':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'newest':
                filteredProducts.sort((a, b) => b.newArrival - a.newArrival);
                break;
        }
    }
    
    // Reload products
    loadProducts();
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    
    // Show success message
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    loadCartItems();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateCartUI();
        loadCartItems();
    }
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
    loadCartItems();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = cartCount;
}

function loadCartItems() {
    const container = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty</p>';
        document.getElementById('cart-total').textContent = '0';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">Rs ${item.price.toLocaleString()}</div>
                <div class="cart-item-controls">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button onclick="removeFromCart(${item.id})" class="remove-btn">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total').textContent = total.toLocaleString();
}

function closeCartModal() {
    document.getElementById('cart-modal').style.display = 'none';
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    if (!currentUser) {
        closeCartModal();
        showAuth();
        return;
    }
    
    closeCartModal();
    showPage('checkout');
    loadCheckoutItems();
}

// Checkout Functions
function loadCheckoutItems() {
    const container = document.getElementById('checkout-items');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 200;
    const total = subtotal + deliveryFee;
    
    container.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>Rs ${(item.price * item.quantity).toLocaleString()}</span>
        </div>
    `).join('');
    
    document.getElementById('checkout-subtotal').textContent = subtotal.toLocaleString();
    document.getElementById('checkout-total').textContent = total.toLocaleString();
}

function placeOrder(event) {
    event.preventDefault();
    
    const name = document.getElementById('customer-name').value;
    const email = document.getElementById('customer-email').value;
    const phone = document.getElementById('customer-phone').value;
    const address = document.getElementById('customer-address').value;
    const city = document.getElementById('city').value;
    
    if (!name || !email || !phone || !address || !city) {
        showNotification('Please fill all required fields!');
        return;
    }
    
    // Create order summary
    const orderItems = cart.map(item => `${item.name} x ${item.quantity} - Rs ${(item.price * item.quantity).toLocaleString()}`).join('\n');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + 200;
    
    const orderMessage = `🛍️ *NEW ORDER - LUXE FRAGRANCES*

👤 *Customer Details:*
Name: ${name}
Email: ${email}
Phone: ${phone}
Address: ${address}
City: ${city}

🎁 *Order Items:*
${orderItems}

💰 *Order Summary:*
Subtotal: Rs ${subtotal.toLocaleString()}
Delivery: Rs 200
Total: Rs ${total.toLocaleString()}

💳 Payment: Cash on Delivery
📅 Order Date: ${new Date().toLocaleDateString()}

Please confirm this order. Thank you! 🙏`;

    // Save order to history
    saveOrderToHistory({
        id: Date.now(),
        customer: { name, email, phone, address, city },
        items: [...cart],
        subtotal,
        deliveryFee: 200,
        total,
        date: new Date().toISOString(),
        status: 'Pending'
    });
    
    // Open WhatsApp
    const whatsappURL = `https://wa.me/923315535280?text=${encodeURIComponent(orderMessage)}`;
    window.open(whatsappURL, '_blank');
    
    // Clear cart and show success
    clearCart();
    showNotification('Order placed successfully! You will be redirected to WhatsApp.');
    
    // Redirect to home after a delay
    setTimeout(() => {
        showHome();
    }, 2000);
}

function saveOrderToHistory(order) {
    const orders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    orders.push(order);
    localStorage.setItem('orderHistory', JSON.stringify(orders));
}

// Authentication Functions
function showAuthModal() {
    document.getElementById('auth-modal').style.display = 'block';
    showLoginForm();
}

function closeAuthModal() {
    document.getElementById('auth-modal').style.display = 'none';
}

function showLoginForm() {
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('signup-form').classList.add('hidden');
    document.getElementById('forgot-form').classList.add('hidden');
}

function showSignupForm() {
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('signup-form').classList.remove('hidden');
    document.getElementById('forgot-form').classList.add('hidden');
}

function showForgotPassword() {
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('signup-form').classList.add('hidden');
    document.getElementById('forgot-form').classList.remove('hidden');
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateAuthUI();
        closeAuthModal();
        showNotification(`Welcome back, ${user.name}!`);
    } else {
        showNotification('Invalid email or password!');
    }
}

function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showNotification('User with this email already exists!');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        joinDate: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateAuthUI();
    closeAuthModal();
    showNotification(`Welcome to Luxe Fragrances, ${name}!`);
}

function handleForgotPassword(event) {
    event.preventDefault();
    
    const email = document.getElementById('forgot-email').value;
    
    // In a real app, this would send an email
    showNotification('Password reset link sent to your email!');
    showLoginForm();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showHome();
    showNotification('Logged out successfully!');
}

function updateAuthUI() {
    const authLink = document.getElementById('auth-link');
    
    if (currentUser) {
        authLink.textContent = currentUser.name;
        authLink.onclick = showDashboard;
    } else {
        authLink.textContent = 'Login';
        authLink.onclick = showAuthModal;
    }
}

// Dashboard Functions
function loadUserDashboard() {
    // Load user profile
    document.getElementById('user-profile').innerHTML = `
        <div class="profile-info">
            <h3>${currentUser.name}</h3>
            <p>Email: ${currentUser.email}</p>
            <p>Member since: ${new Date(currentUser.joinDate).toLocaleDateString()}</p>
        </div>
    `;
    
    // Load order history
    const orders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    const userOrders = orders.filter(order => order.customer.email === currentUser.email);
    
    if (userOrders.length === 0) {
        document.getElementById('order-history').innerHTML = '<p>No orders yet</p>';
    } else {
        document.getElementById('order-history').innerHTML = userOrders.map(order => `
            <div class="order-item">
                <div class="order-header">
                    <span>Order #${order.id}</span>
                    <span>${new Date(order.date).toLocaleDateString()}</span>
                </div>
                <div class="order-details">
                    <p>Items: ${order.items.length}</p>
                    <p>Total: Rs ${order.total.toLocaleString()}</p>
                    <p>Status: ${order.status}</p>
                </div>
            </div>
        `).join('');
    }
}

// Utility Functions
function contactWhatsApp() {
    const message = "Hello! I would like to inquire about your fragrances.";
    const whatsappURL = `https://wa.me/923315535280?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #000000;
        color: #FFFFFF;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

function buyNow() {
    if (!currentProduct) return;
    
    addToCart(currentProduct.id);
    closeProductModal();
    proceedToCheckout();
}

// VIP Premium Theme Toggle Function
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    
    // Add smooth transition with glow effect
    body.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        // VIP Dark Mode
        themeToggle.innerHTML = '🌟 Light Mode';
        themeToggle.style.cssText = `
            background: linear-gradient(45deg, #d4af37, #ffd700, #d4af37);
            color: #000;
            border: none;
            border-radius: 25px;
            padding: 10px 20px;
            font-weight: bold;
            box-shadow: 0 0 20px rgba(212, 175, 55, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.2);
            transform: scale(1.05);
            transition: all 0.3s ease;
        `;
        localStorage.setItem('theme', 'dark');
        showNotification('🌌 VIP Dark Mode Activated!');
        
        // Enhanced sparkle effect
        createVIPSparkles();
    } else {
        // Classic Light Mode
        themeToggle.innerHTML = '🌙 Dark Mode';
        themeToggle.style.cssText = `
            background: linear-gradient(45deg, #000, #333, #000);
            color: #fff;
            border: none;
            border-radius: 25px;
            padding: 10px 20px;
            font-weight: bold;
            box-shadow: 0 0 15px rgba(0, 0, 0, 0.3);
            transition: all 0.3s ease;
        `;
        localStorage.setItem('theme', 'light');
        showNotification('☀️ Classic Light Mode!');
    }
    
    // Remove transition after animation
    setTimeout(() => {
        body.style.transition = '';
        themeToggle.style.transform = 'scale(1)';
    }, 800);
}

// Create VIP sparkle effect for theme switch
function createVIPSparkles() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            const sparkleTypes = ['✨', '⭐', '🌟', '💫', '🔸', '🔹'];
            sparkle.innerHTML = sparkleTypes[Math.floor(Math.random() * sparkleTypes.length)];
            sparkle.style.cssText = `
                position: fixed;
                top: ${Math.random() * 100}vh;
                left: ${Math.random() * 100}vw;
                font-size: ${Math.random() * 25 + 15}px;
                pointer-events: none;
                z-index: 9999;
                animation: vipSparkleFloat 3s ease-out forwards;
                filter: drop-shadow(0 0 10px rgba(212, 175, 55, 0.8));
            `;
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 3000);
        }, i * 150);
    }
}

// Load saved theme with enhanced VIP styling
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeToggle) {
            themeToggle.innerHTML = '🌟 Light Mode';
            themeToggle.style.cssText = `
                background: linear-gradient(45deg, #d4af37, #ffd700, #d4af37);
                color: #000;
                border: none;
                border-radius: 25px;
                padding: 10px 20px;
                font-weight: bold;
                box-shadow: 0 0 15px rgba(212, 175, 55, 0.4);
                transition: all 0.3s ease;
                cursor: pointer;
            `;
        }
    } else {
        if (themeToggle) {
            themeToggle.innerHTML = '🌙 Dark Mode';
            themeToggle.style.cssText = `
                background: linear-gradient(45deg, #000, #333, #000);
                color: #fff;
                border: none;
                border-radius: 25px;
                padding: 10px 20px;
                font-weight: bold;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
                transition: all 0.3s ease;
                cursor: pointer;
            `;
        }
    }
    
    // Add hover effects
    if (themeToggle) {
        themeToggle.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.boxShadow = this.style.boxShadow.replace('0.4', '0.8').replace('0.2', '0.4');
        });
        
        themeToggle.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = this.style.boxShadow.replace('0.8', '0.4').replace('0.4', '0.2');
        });
    }
}

// Logo double-click admin access
function openAdminPanel() {
    const password = prompt('🔐 Admin Access Required:');
    if (password === '378895') {
        // Direct redirect - most reliable method
        window.location.href = 'admin.html';
    } else if (password !== null) {
        alert('❌ Access Denied!');
    }
}

// Add CSS for notifications and VIP effects
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes vipSparkleFloat {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg) scale(0.5);
        }
        25% {
            opacity: 0.8;
            transform: translateY(-30px) rotate(90deg) scale(1);
        }
        50% {
            opacity: 1;
            transform: translateY(-60px) rotate(180deg) scale(1.2);
        }
        75% {
            opacity: 0.6;
            transform: translateY(-90px) rotate(270deg) scale(0.8);
        }
        100% {
            opacity: 0;
            transform: translateY(-120px) rotate(360deg) scale(0.3);
        }
    }
    
    .discount-badge, .new-badge, .bestseller-badge {
        position: absolute;
        top: 10px;
        right: 10px;
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: bold;
        color: white;
    }
    
    .discount-badge {
        background: #ff4444;
    }
    
    .new-badge {
        background: #44ff44;
        top: 10px;
        left: 10px;
    }
    
    .bestseller-badge {
        background: #D4AF37;
        top: 40px;
        left: 10px;
    }
    
    .cart-item-controls {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 10px;
    }
    
    .cart-item-controls button {
        padding: 5px 10px;
        border: 1px solid #ddd;
        background: white;
        cursor: pointer;
        border-radius: 5px;
    }
    
    .remove-btn {
        background: #ff4444 !important;
        color: white !important;
        border-color: #ff4444 !important;
    }
    
    .order-item {
        background: white;
        padding: 1rem;
        border-radius: 10px;
        margin-bottom: 1rem;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .order-header {
        display: flex;
        justify-content: space-between;
        font-weight: bold;
        margin-bottom: 0.5rem;
    }
    
    .profile-info {
        background: white;
        padding: 2rem;
        border-radius: 10px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    /* VIP Theme Toggle Button Enhancements */
    #theme-toggle {
        position: relative;
        overflow: hidden;
    }
    
    #theme-toggle::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        transition: left 0.6s;
    }
    
    #theme-toggle:hover::before {
        left: 100%;
    }
`;
document.head.appendChild(style);