// دالة إغلاق جميع النوافذ - عامة (Global) لتعمل مع onclick في HTML
function closeAllModals() {
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('cart-sidebar').classList.remove('active');
    document.getElementById('payment-modal').classList.remove('active');
    document.getElementById('product-details-modal').classList.remove('active');
}

document.addEventListener('DOMContentLoaded', () => {
    // العناصر
    const fetchBtn = document.getElementById('fetch-btn');
    const productsGrid = document.getElementById('products-grid');
    const loader = document.getElementById('loader');
    const filtersSection = document.getElementById('filters-section');
    const searchInput = document.getElementById('search-input');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cartIconBtn = document.getElementById('cart-icon-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const paymentModal = document.getElementById('payment-modal');
    const paymentForm = document.getElementById('payment-form');
    const paymentTotalEl = document.getElementById('payment-total');
    const detailsModal = document.getElementById('product-details-modal');
    const detailsImg = document.getElementById('details-img');
    const detailsCategory = document.getElementById('details-category');
    const detailsTitle = document.getElementById('details-title');
    const detailsRate = document.getElementById('details-rate');
    const detailsCount = document.getElementById('details-count');
    const detailsDesc = document.getElementById('details-description');
    const detailsPrice = document.getElementById('details-price');
    const detailsAddBtn = document.getElementById('details-add-btn');
    const overlay = document.getElementById('overlay');

    // بيانات التطبيق
    let productsList = [];
    let currentCategory = 'all';
    let cart = JSON.parse(localStorage.getItem('smartStoreCart')) || [];
    if (cart.length > 0) updateCartUI();

    // === الغطاء الخلفي: يغلق كل شيء عند النقر عليه ===
    overlay.addEventListener('click', closeAllModals);

    // === فتح السلة ===
    function openCart() {
        closeAllModals();
        overlay.classList.add('active');
        cartSidebar.classList.add('active');
    }
    cartIconBtn.addEventListener('click', openCart);

    // === فتح الدفع ===
    function openPayment() {
        closeAllModals();
        overlay.classList.add('active');
        paymentModal.classList.add('active');
    }
    checkoutBtn.addEventListener('click', openPayment);

    // === فتح تفاصيل المنتج ===
    function openProductDetails(productId) {
        const product = productsList.find(p => p.id === productId);
        if (!product) return;

        detailsImg.src = product.image;
        detailsImg.alt = product.title;
        detailsCategory.textContent = product.category;
        detailsTitle.textContent = product.title;
        detailsRate.textContent = product.rating.rate;
        detailsCount.textContent = product.rating.count;
        detailsDesc.textContent = product.description;
        detailsPrice.textContent = `$${product.price.toFixed(2)}`;
        detailsAddBtn.setAttribute('data-id', product.id);

        closeAllModals();
        overlay.classList.add('active');
        detailsModal.classList.add('active');
    }

    // === إغلاق بالـ Escape ===
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllModals();
    });

    // === جلب البيانات ===
    fetchBtn.addEventListener('click', fetchProducts);

    async function fetchProducts() {
        productsGrid.innerHTML = '';
        loader.style.display = 'flex';
        fetchBtn.disabled = true;
        fetchBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الاتصال...';

        try {
            const response = await fetch('https://fakestoreapi.com/products');
            if (!response.ok) throw new Error('فشل جلب البيانات');

            productsList = await response.json();
            loader.style.display = 'none';
            filtersSection.style.display = 'flex';
            renderProducts(productsList);

            fetchBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم التحديث';
            setTimeout(() => {
                fetchBtn.disabled = false;
                fetchBtn.innerHTML = '<i class="fa-solid fa-rotate"></i> تحديث المنتجات';
            }, 2000);
        } catch (error) {
            console.error('Error:', error);
            loader.style.display = 'none';
            productsGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; color: #ef4444; padding: 30px; background: rgba(239, 68, 68, 0.1); border-radius: 10px;">
                    <h3>عذراً! فشل الاتصال بالخادم.</h3>
                </div>
            `;
            fetchBtn.disabled = false;
            fetchBtn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> إعادة المحاولة';
        }
    }

    // === البحث والتصفية ===
    function filterProducts() {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = productsList.filter(product => {
            const matchesSearch = product.title.toLowerCase().includes(searchTerm) ||
                                  product.category.toLowerCase().includes(searchTerm);
            const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
            return matchesSearch && matchesCategory;
        });
        renderProducts(filtered);
    }

    searchInput.addEventListener('input', filterProducts);
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            filterProducts();
        });
    });

    // === عرض المنتجات ===
    function renderProducts(products) {
        productsGrid.innerHTML = '';
        if (products.length === 0) {
            productsGrid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:40px; color:var(--muted);">لا توجد نتائج مطابقة للبحث</div>';
            return;
        }

        products.forEach((product, index) => {
            const categoriesAr = {
                "men's clothing": "رجالي",
                "women's clothing": "نسائي",
                "jewelery": "مجوهرات",
                "electronics": "إلكترونيات"
            };
            const catName = categoriesAr[product.category] || product.category;

            const card = document.createElement('div');
            card.className = 'product-card fade-in';
            card.style.animationDelay = `${index * 0.05}s`;
            card.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
                </div>
                <div class="product-category">${catName}</div>
                <h3 class="product-title" title="${product.title}">${product.title}</h3>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="primary-btn add-to-cart-btn" data-id="${product.id}">
                        <i class="fa-solid fa-cart-plus"></i> إضافة
                    </button>
                </div>
            `;
            productsGrid.appendChild(card);

            // فتح التفاصيل بالضغط على البطاقة
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.add-to-cart-btn')) {
                    openProductDetails(product.id);
                }
            });
        });

        // أزرار إضافة للسلة
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                addToCart(id);
                const originalHTML = btn.innerHTML;
                btn.innerHTML = '<i class="fa-solid fa-check"></i> تمت';
                btn.style.backgroundColor = 'var(--success)';
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.style.backgroundColor = '';
                }, 1000);
            });
        });
    }

    // === إضافة للسلة ===
    function addToCart(productId) {
        const product = productsList.find(p => p.id === productId);
        if (!product) return;
        const cartItem = cart.find(item => item.id === productId);
        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartUI();
        saveCart();
        if (!cartSidebar.classList.contains('active')) openCart();
    }

    // === إزالة من السلة ===
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCartUI();
        saveCart();
    }

    // === حفظ السلة ===
    function saveCart() {
        localStorage.setItem('smartStoreCart', JSON.stringify(cart));
    }

    // === تحديث واجهة السلة ===
    function updateCartUI() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartCountEl.textContent = totalItems;
        cartTotalPriceEl.textContent = `$${totalPrice.toFixed(2)}`;
        paymentTotalEl.textContent = `$${totalPrice.toFixed(2)}`;
        checkoutBtn.disabled = cart.length === 0;

        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart"><i class="fa-solid fa-basket-shopping fa-3x" style="opacity:0.2; margin-bottom:15px;"></i><br>السلة فارغة حالياً</div>';
            return;
        }

        cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item fade-in';
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:5px;">
                        <span style="color:var(--accent); font-weight:bold;">$${(item.price * item.quantity).toFixed(2)}</span>
                        <span style="font-size:0.8rem; background:rgba(255,255,255,0.1); padding:2px 8px; border-radius:10px;">الكمية: ${item.quantity}</span>
                    </div>
                </div>
                <button class="close-btn remove-item" data-id="${item.id}" style="width:30px;height:30px;font-size:0.9rem;"><i class="fa-solid fa-trash-can"></i></button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                removeFromCart(id);
            });
        });
    }

    // === إتمام الدفع ===
    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = paymentForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري المعالجة...';
        submitBtn.disabled = true;

        setTimeout(() => {
            alert('🎉 تم الدفع بنجاح! شكرًا لتسوقك معنا.');
            cart = [];
            saveCart();
            updateCartUI();
            closeAllModals();
            paymentForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });

    // === إضافة من داخل نافذة التفاصيل ===
    detailsAddBtn.addEventListener('click', (e) => {
        const id = parseInt(e.currentTarget.getAttribute('data-id'));
        addToCart(id);
        const originalText = detailsAddBtn.innerHTML;
        detailsAddBtn.innerHTML = '<i class="fa-solid fa-check"></i> تمت الإضافة';
        detailsAddBtn.style.backgroundColor = 'var(--success)';
        setTimeout(() => {
            detailsAddBtn.innerHTML = originalText;
            detailsAddBtn.style.backgroundColor = '';
        }, 1500);
    });
});
