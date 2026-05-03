// Dummy Product Data
const products = [
    {
        id: 1,
        name: "Wireless Noise Cancelling Headphones",
        price: 299.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
        rating: 4.8,
        reviews: 1245
    },
    {
        id: 2,
        name: "Smart Watch Series 8",
        price: 399.00,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1000&auto=format&fit=crop",
        rating: 4.9,
        reviews: 856
    },
    {
        id: 3,
        name: "Premium Cotton T-Shirt",
        price: 24.99,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop",
        rating: 4.5,
        reviews: 320
    },
    {
        id: 4,
        name: "Classic Leather Sneakers",
        price: 89.99,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop",
        rating: 4.7,
        reviews: 542
    },
    {
        id: 5,
        name: "Minimalist Ceramic Vase",
        price: 34.50,
        category: "home",
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=1000&auto=format&fit=crop",
        rating: 4.6,
        reviews: 128
    },
    {
        id: 6,
        name: "Ergonomic Office Chair",
        price: 199.99,
        category: "home",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1000&auto=format&fit=crop",
        rating: 4.4,
        reviews: 89
    },
    {
        id: 7,
        name: "Yoga Mat with Alignment Lines",
        price: 45.00,
        category: "sports",
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?q=80&w=1000&auto=format&fit=crop",
        rating: 4.8,
        reviews: 412
    },
    {
        id: 8,
        name: "Adjustable Dumbbell Set",
        price: 149.00,
        category: "sports",
        image: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?q=80&w=1000&auto=format&fit=crop",
        rating: 4.9,
        reviews: 654
    },
    {
        id: 9,
        name: "4K Action Camera",
        price: 249.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1000&auto=format&fit=crop",
        rating: 4.5,
        reviews: 321
    },
    {
        id: 10,
        name: "Designer Sunglasses",
        price: 120.00,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop",
        rating: 4.6,
        reviews: 215
    },
    {
        id: 11,
        name: "Aromatherapy Diffuser",
        price: 39.99,
        category: "home",
        image: "https://images.unsplash.com/photo-1602928321679-560bb463f63c?q=80&w=1000&auto=format&fit=crop",
        rating: 4.3,
        reviews: 180
    },
    {
        id: 12,
        name: "Resistance Bands Set",
        price: 29.99,
        category: "sports",
        image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?q=80&w=1000&auto=format&fit=crop",
        rating: 4.7,
        reviews: 530
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('firaCart')) || [];

// Update Cart Count UI
function updateCartCount() {
    const countElements = document.querySelectorAll('#cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    countElements.forEach(el => {
        el.textContent = totalItems;
        // Simple animation
        el.classList.add('scale-125');
        setTimeout(() => el.classList.remove('scale-125'), 200);
    });
}

// Add to Cart Function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('firaCart', JSON.stringify(cart));
    updateCartCount();
    
    // Show toast notification
    showToast(`${product.name} added to cart!`);
}

// Toast Notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-dark text-white px-6 py-3 rounded-lg shadow-xl transform transition-transform duration-300 translate-y-20 z-50 flex items-center gap-3';
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-green-500"></i> ${message}`;
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.remove('translate-y-20'), 10);
    
    // Remove after 3s
    setTimeout(() => {
        toast.classList.add('translate-y-20');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Generate Stars HTML
function getStarsHTML(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let html = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            html += '<i class="fa-solid fa-star text-yellow-400 text-sm"></i>';
        } else if (i === fullStars && hasHalfStar) {
            html += '<i class="fa-solid fa-star-half-stroke text-yellow-400 text-sm"></i>';
        } else {
            html += '<i class="fa-regular fa-star text-yellow-400 text-sm"></i>';
        }
    }
    return html;
}

// Render Product Card
function createProductCard(product) {
    return `
        <div class="product-card bg-white rounded-2xl overflow-hidden border border-gray-100 flex flex-col h-full group relative">
            <div class="relative h-60 overflow-hidden bg-gray-100">
                <img src="${product.image}" alt="${product.name}" class="product-img w-full h-full object-cover">
                <!-- Quick add button overlay -->
                <button onclick="addToCart(${product.id})" class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur text-dark font-semibold py-2 px-6 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 hover:bg-brand hover:text-white flex items-center gap-2">
                    <i class="fa-solid fa-cart-plus"></i> Quick Add
                </button>
            </div>
            <div class="p-5 flex flex-col flex-grow">
                <div class="text-xs text-brand font-semibold uppercase tracking-wider mb-2">${product.category}</div>
                <h3 class="font-bold text-gray-800 mb-1 leading-tight line-clamp-2">${product.name}</h3>
                
                <div class="flex items-center gap-2 mb-3 mt-auto pt-4">
                    <div class="flex">${getStarsHTML(product.rating)}</div>
                    <span class="text-xs text-gray-500">(${product.reviews})</span>
                </div>
                
                <div class="flex items-center justify-between">
                    <span class="text-xl font-bold text-dark">$${product.price.toFixed(2)}</span>
                    <button onclick="addToCart(${product.id})" class="w-10 h-10 rounded-full bg-orange-50 text-brand flex items-center justify-center hover:bg-brand hover:text-white transition-colors">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Render Trending Products (Index Page)
function renderTrendingProducts() {
    const container = document.getElementById('trending-products');
    if (!container) return;
    
    // Pick first 4 products for trending
    const trending = products.slice(0, 4);
    container.innerHTML = trending.map(p => createProductCard(p)).join('');
}

// Render All Products (Products Page)
function renderAllProducts(filterCategory = 'all') {
    const container = document.getElementById('products-grid');
    if (!container) return;

    let filtered = products;
    if (filterCategory !== 'all') {
        filtered = products.filter(p => p.category === filterCategory);
    }
    
    if (filtered.length === 0) {
        container.innerHTML = `<div class="col-span-full text-center py-10 text-gray-500">No products found.</div>`;
        return;
    }

    container.innerHTML = filtered.map(p => createProductCard(p)).join('');
}

// Cart Page Functions
function updateCartItemQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        localStorage.setItem('firaCart', JSON.stringify(cart));
        updateCartCount();
        renderCartItems();
    }
}

function removeCartItem(id) {
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('firaCart', JSON.stringify(cart));
    updateCartCount();
    renderCartItems();
}

function renderCartItems() {
    const container = document.getElementById('cart-items');
    const summaryContainer = document.getElementById('cart-summary');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <i class="fa-solid fa-cart-shopping text-6xl text-gray-200 mb-4"></i>
                <h2 class="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
                <p class="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
                <a href="products.html" class="inline-block bg-brand hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-colors">Start Shopping</a>
            </div>
        `;
        if (summaryContainer) summaryContainer.style.display = 'none';
        return;
    }

    if (summaryContainer) summaryContainer.style.display = 'block';

    let subtotal = 0;
    
    container.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <div class="flex flex-col sm:flex-row items-center gap-6 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm mb-4">
                <img src="${item.image}" alt="${item.name}" class="w-24 h-24 object-cover rounded-lg">
                <div class="flex-grow text-center sm:text-left">
                    <h3 class="font-bold text-lg text-gray-800">${item.name}</h3>
                    <p class="text-brand font-semibold">$${item.price.toFixed(2)}</p>
                </div>
                <div class="flex items-center gap-4">
                    <div class="flex items-center border border-gray-200 rounded-full">
                        <button onclick="updateCartItemQuantity(${item.id}, -1)" class="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-brand transition-colors"><i class="fa-solid fa-minus text-xs"></i></button>
                        <span class="w-8 text-center font-semibold text-sm">${item.quantity}</span>
                        <button onclick="updateCartItemQuantity(${item.id}, 1)" class="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-brand transition-colors"><i class="fa-solid fa-plus text-xs"></i></button>
                    </div>
                    <div class="w-20 text-right font-bold text-lg">
                        $${itemTotal.toFixed(2)}
                    </div>
                    <button onclick="removeCartItem(${item.id})" class="text-red-400 hover:text-red-600 transition-colors p-2">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    // Update Summary
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;
    
    document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cart-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Handle URL parameters for products page filtering
    if (window.location.pathname.includes('products.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category') || 'all';
        
        // Update active state of filter buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            if (btn.dataset.filter === category) {
                btn.classList.add('bg-brand', 'text-white');
                btn.classList.remove('bg-white', 'text-gray-700');
            } else {
                btn.classList.remove('bg-brand', 'text-white');
                btn.classList.add('bg-white', 'text-gray-700');
            }
            
            btn.addEventListener('click', (e) => {
                const newCat = e.currentTarget.dataset.filter;
                // Update URL without reload
                const newUrl = new URL(window.location);
                if (newCat === 'all') newUrl.searchParams.delete('category');
                else newUrl.searchParams.set('category', newCat);
                window.history.pushState({}, '', newUrl);
                
                // Update UI
                filterBtns.forEach(b => {
                    b.classList.remove('bg-brand', 'text-white');
                    b.classList.add('bg-white', 'text-gray-700');
                });
                e.currentTarget.classList.add('bg-brand', 'text-white');
                e.currentTarget.classList.remove('bg-white', 'text-gray-700');
                
                renderAllProducts(newCat);
            });
        });

        renderAllProducts(category);
    }

    // Handle Cart Page
    if (window.location.pathname.includes('cart.html')) {
        renderCartItems();
    }
});
