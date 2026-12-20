/* ==========================================================================
   Anna Ingredients — Interactive Storefront Logic
   ========================================================================== */

(() => {
  'use strict';

  /* ---------------- Product Catalog ---------------- */
  const PRODUCTS = [
    {
      id: 'cashew-nuts-1kg',
      brand: 'Anna Ingredients',
      name: 'Cashew Nuts',
      price: 380,
      mrp: 480,
      priceLabel: '₹380',
      badge: 'Best Seller',
      category: 'Cashew',
      image: 'assets/images/prod-cashew-bowl.jpg',
      gallery: [
        'assets/images/prod-cashew-bowl.jpg',
        'assets/images/prod-cashew-pile.jpg',
        'assets/images/prod-cashew-jar.jpg',
        'assets/images/about-cashews.jpg',
      ],
      weight: '1 kg Pack',
      description: 'Farm-fresh whole cashew nuts naturally sun-dried for creamy richness and crunch.',
      variants: [
        { label: '250g', price: 110, mrp: 140 },
        { label: '500g', price: 205, mrp: 260 },
        { label: '1 kg', price: 380, mrp: 480 },
      ],
      featured: true,
    },
    {
      id: 'w240-cashews-1kg',
      brand: 'Anna Ingredients',
      name: 'W240 Cashews',
      price: 1000,
      mrp: 1299,
      priceLabel: '₹1,000',
      badge: 'Premium',
      category: 'Cashew',
      image: 'assets/images/prod-w240-bowl.jpg',
      gallery: [
        'assets/images/prod-w240-bowl.jpg',
        'assets/images/prod-cashew-bowl.jpg',
        'assets/images/prod-cashew-jar.jpg',
        'assets/images/about-cashews.jpg',
      ],
      weight: '1 kg Premium Grade',
      description: 'Jumbo W240 export-grade whole cashews, hand-sorted for uniform ivory sheen.',
      variants: [
        { label: '250g', price: 270, mrp: 350 },
        { label: '500g', price: 520, mrp: 675 },
        { label: '1 kg', price: 1000, mrp: 1299 },
      ],
      featured: true,
    },
    {
      id: 'cashew-2pcs-850g',
      brand: 'Anna Ingredients',
      name: '2 Pcs Cashews (850g)',
      price: 850,
      mrp: 1099,
      priceLabel: '₹850',
      badge: 'Fresh',
      category: 'Cashew',
      image: 'assets/images/prod-cashew-pile.jpg',
      gallery: [
        'assets/images/prod-cashew-pile.jpg',
        'assets/images/prod-cashew-bowl.jpg',
        'assets/images/prod-cashew-jar.jpg',
        'assets/images/about-cashews.jpg',
      ],
      weight: '2 Split Pieces • 850g',
      description: 'Crisp two-piece split cashews ideal for everyday snacking, sweets, and rich gravies.',
      variants: [
        { label: '250g', price: 270, mrp: 345 },
        { label: '500g', price: 520, mrp: 670 },
        { label: '850g', price: 850, mrp: 1099 },
      ],
      featured: true,
    },
    {
      id: 'cashew-4pcs-650g',
      brand: 'Anna Ingredients',
      name: '4 Pcs Cashews (650g)',
      price: 650,
      mrp: 850,
      priceLabel: '₹650',
      badge: 'Popular',
      category: 'Cashew',
      image: 'assets/images/prod-cashew-jar.jpg',
      gallery: [
        'assets/images/prod-cashew-jar.jpg',
        'assets/images/prod-cashew-pile.jpg',
        'assets/images/prod-cashew-bowl.jpg',
        'assets/images/about-cashews.jpg',
      ],
      weight: '4 Pieces Jar • 650g',
      description: 'Convenient airtight jar of finely split cashews for baking, kheer, and garnishing.',
      variants: [
        { label: '250g', price: 265, mrp: 345 },
        { label: '500g', price: 510, mrp: 660 },
        { label: '650g Jar', price: 650, mrp: 850 },
      ],
      featured: true,
    },
    {
      id: 'organic-millets-combo',
      brand: 'Anna Ingredients',
      name: 'Organic Millets Combo',
      price: 520,
      mrp: 650,
      priceLabel: '₹520',
      badge: 'Organic',
      category: 'Millets',
      image: 'assets/images/cat-millets.jpg',
      gallery: [
        'assets/images/cat-millets.jpg',
        'assets/images/hero-banner.jpg',
        'assets/images/about-cashews.jpg',
      ],
      weight: '1.5 kg Assorted',
      description: 'Wholesome blend of foxtail, finger (ragi), pearl, and little millet sourced from local farms.',
      variants: [
        { label: '500g', price: 195, mrp: 245 },
        { label: '1 kg', price: 365, mrp: 455 },
        { label: '1.5 kg Combo', price: 520, mrp: 650 },
      ],
      featured: false,
    },
    {
      id: 'cold-pressed-oil-1l',
      brand: 'Anna Ingredients',
      name: 'Cold Pressed Oil',
      price: 490,
      mrp: 620,
      priceLabel: '₹490',
      badge: 'Wood Pressed',
      category: 'Cold Pressed Oil',
      image: 'assets/images/cat-oil.jpg',
      gallery: [
        'assets/images/cat-oil.jpg',
        'assets/images/hero-banner.jpg',
      ],
      weight: '1 Litre Glass Bottle',
      description: 'Unrefined wood-pressed natural oil retaining authentic aroma, vitamins, and nutrients.',
      variants: [
        { label: '500 ml', price: 260, mrp: 330 },
        { label: '1 Litre', price: 490, mrp: 620 },
        { label: '2 Litres', price: 940, mrp: 1190 },
      ],
      featured: false,
    },
    {
      id: 'premium-dry-fruits',
      brand: 'Anna Ingredients',
      name: 'Assorted Dry Fruits',
      price: 760,
      mrp: 999,
      priceLabel: '₹760',
      badge: 'Healthy',
      category: 'Dry Fruits',
      image: 'assets/images/cat-dryfruits.jpg',
      gallery: [
        'assets/images/cat-dryfruits.jpg',
        'assets/images/prod-cashew-bowl.jpg',
        'assets/images/about-cashews.jpg',
      ],
      weight: '500g Family Pack',
      description: 'Nutrient-dense mix of almonds, golden raisins, dried apricots, figs, and walnuts.',
      variants: [
        { label: '250g', price: 395, mrp: 520 },
        { label: '500g', price: 760, mrp: 999 },
        { label: '1 kg', price: 1460, mrp: 1899 },
      ],
      featured: false,
    },
  ];

  /* ---------------- Testimonials Data ---------------- */
  const TESTIMONIALS = [
    {
      name: 'Priya Sharma',
      quote: 'Excellent quality cashews. Fresh and tasty. Highly recommended!',
      avatar: 'assets/images/avatar-priya.jpg',
      rating: 5,
    },
    {
      name: 'Ramesh Kumar',
      quote: 'Best place for natural and healthy products. Will shop again!',
      avatar: 'assets/images/avatar-ramesh.jpg',
      rating: 5,
    },
    {
      name: 'Anitha Vijay',
      quote: 'Pure and premium quality. Great service and fast delivery.',
      avatar: 'assets/images/avatar-anitha.jpg',
      rating: 5,
    },
  ];

  /* ---------------- Coupons Catalog ---------------- */
  const COUPONS = {
    ANNA10: { type: 'percent', value: 10, minOrder: 0, label: '10% OFF' },
    FRESH50: { type: 'flat', value: 50, minOrder: 400, label: '₹50 OFF' },
    WELCOME100: { type: 'flat', value: 100, minOrder: 900, label: '₹100 OFF' },
  };

  /* ---------------- State ---------------- */
  let state = {
    cart: [],
    appliedCoupon: null,
    activeCategory: 'All',
    showAllProducts: false,
    heroIndex: 0,
    testimonialIndex: 0,
  };

  /* ---------------- DOM Helpers ---------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------------- Toast Notification ---------------- */
  function showToast(message, type = 'success') {
    const container = $('#toast-container');
    if (!container) return;

    const icon =
      type === 'error'
        ? `<svg class="w-4 h-4 text-rose-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>`
        : `<svg class="w-4 h-4 text-emerald-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`;

    const toast = document.createElement('div');
    toast.className =
      'toast-item flex items-center gap-2.5 bg-[#0a4218] text-white text-sm font-medium px-4 py-3 rounded-xl shadow-xl border border-emerald-700/40 max-w-sm';
    toast.innerHTML = `${icon}<span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  /* ---------------- Header Scroll Shadow ---------------- */
  function initStickyHeader() {
    const header = $('#main-header');
    if (!header) return;
    const onScroll = () => {
      if (window.scrollY > 24) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Hero Slider ---------------- */
  function initHeroSlider() {
    const slides = $$('.hero-slide');
    const dots = $$('.hero-dot');
    const heroSection = $('#hero-section');
    if (!slides.length) return;

    let timer = null;

    function goToSlide(idx) {
      state.heroIndex = (idx + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === state.heroIndex);
      });
      dots.forEach((dot, i) => {
        if (i === state.heroIndex) {
          dot.classList.add('bg-[#0b521d]', 'w-3', 'h-3');
          dot.classList.remove('bg-[#b7c8b2]', 'w-2.5', 'h-2.5');
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.classList.remove('bg-[#0b521d]', 'w-3', 'h-3');
          dot.classList.add('bg-[#b7c8b2]', 'w-2.5', 'h-2.5');
          dot.removeAttribute('aria-current');
        }
      });
    }

    function startAutoplay() {
      stopAutoplay();
      timer = setInterval(() => goToSlide(state.heroIndex + 1), 6000);
    }

    function stopAutoplay() {
      if (timer) clearInterval(timer);
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        goToSlide(idx);
        startAutoplay();
      });
    });

    if (heroSection) {
      heroSection.addEventListener('mouseenter', stopAutoplay);
      heroSection.addEventListener('mouseleave', startAutoplay);
    }

    goToSlide(0);
    startAutoplay();
  }

  /* ---------------- Render Products ---------------- */
  function getVisibleProducts() {
    if (state.activeCategory !== 'All') {
      return PRODUCTS.filter((p) => p.category === state.activeCategory);
    }
    return state.showAllProducts ? PRODUCTS : PRODUCTS.filter((p) => p.featured);
  }

  function renderProducts() {
    const grid = $('#products-grid');
    const viewAllBtn = $('#view-all-btn');
    const filterPillWrap = $('#active-filter-wrap');
    const filterLabel = $('#active-filter-label');
    if (!grid) return;

    const list = getVisibleProducts();

    if (filterPillWrap && filterLabel) {
      if (state.activeCategory !== 'All') {
        filterPillWrap.classList.remove('hidden');
        filterLabel.textContent = state.activeCategory;
      } else {
        filterPillWrap.classList.add('hidden');
      }
    }

    if (viewAllBtn) {
      if (state.activeCategory !== 'All') {
        viewAllBtn.innerHTML = `<span>Show All Products</span>
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>`;
      } else if (state.showAllProducts) {
        viewAllBtn.innerHTML = `<span>Show Featured</span>
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>`;
      } else {
        viewAllBtn.innerHTML = `<span>View All Products</span>
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>`;
      }
    }

    // Render using global reusable ProductCard component
    if (window.ProductCard) {
      window.ProductCard.renderList(grid, list, {
        onAddToCart: (id) => addToCart(id),
      });
    }
  }

  /* ---------------- Cart Logic ---------------- */
  function updateHeaderBadges() {
    const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    $$('.cart-badge').forEach((el) => (el.textContent = cartCount));
  }

  function addToCart(productId, qty = 1, variantLabel = null, unitPrice = null) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const finalPrice = unitPrice !== null ? Number(unitPrice) : product.price;
    const finalLabel = variantLabel || (product.variants?.[product.variants.length - 1]?.label ?? product.weight);
    const key = `${productId}__${finalLabel}`;

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        id: productId,
        qty,
        variantLabel: finalLabel,
        unitPrice: finalPrice,
      });
    }
    updateHeaderBadges();
    renderCartDrawer();
    showToast(`${product.name} (${finalLabel}) added to your cart`);
  }

  function updateCartQty(itemKey, delta) {
    const idx = state.cart.findIndex((item) => item.key === itemKey || item.id === itemKey);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    updateHeaderBadges();
    renderCartDrawer();
  }

  function removeFromCart(itemKey) {
    state.cart = state.cart.filter((item) => item.key !== itemKey && item.id !== itemKey);
    updateHeaderBadges();
    renderCartDrawer();
  }

  function calculateCouponDiscount(subtotal) {
    if (!state.appliedCoupon) return 0;
    const coupon = COUPONS[state.appliedCoupon];
    if (!coupon || subtotal < coupon.minOrder) return 0;
    if (coupon.type === 'percent') {
      return Math.round((subtotal * coupon.value) / 100);
    }
    return Math.min(coupon.value, subtotal);
  }

  function applyCoupon(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    const errorEl = $('#coupon-error');
    const subtotal = state.cart.reduce((sum, item) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      return sum + (item.unitPrice ?? prod?.price ?? 0) * item.qty;
    }, 0);

    const setError = (msg) => {
      if (!errorEl) return;
      if (msg) {
        errorEl.textContent = msg;
        errorEl.classList.remove('hidden');
      } else {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    };

    if (!code) {
      setError('Please enter a coupon code.');
      return;
    }

    if (!state.cart.length) {
      setError('Add items to your cart before applying a coupon.');
      return;
    }

    const coupon = COUPONS[code];
    if (!coupon) {
      setError('Invalid coupon code. Try ANNA10, FRESH50, or WELCOME100.');
      return;
    }

    if (subtotal < coupon.minOrder) {
      setError(`Minimum order of ₹${coupon.minOrder} required for ${code}.`);
      return;
    }

    state.appliedCoupon = code;
    setError('');
    const input = $('#coupon-input');
    if (input) input.value = '';
    renderCartDrawer();
    showToast(`Coupon ${code} (${coupon.label}) applied!`);
  }

  function removeCoupon() {
    state.appliedCoupon = null;
    const errorEl = $('#coupon-error');
    errorEl?.classList.add('hidden');
    renderCartDrawer();
    showToast('Coupon removed');
  }

  function renderCartUpsell() {
    const section = $('#cart-upsell-section');
    const list = $('#cart-upsell-list');
    if (!section || !list) return;

    const inCartIds = new Set(state.cart.map((item) => item.id));
    const suggestions = PRODUCTS.filter((p) => !inCartIds.has(p.id)).slice(0, 3);

    if (!suggestions.length) {
      section.classList.add('hidden');
      return;
    }

    section.classList.remove('hidden');
    list.innerHTML = suggestions
      .map(
        (p) => `
        <div class="flex items-center gap-3 p-2.5 rounded-xl bg-[#f7faf4] border border-[#e5ede0]">
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="shrink-0">
            <img src="${p.image}" alt="${p.name}" class="w-12 h-12 object-contain rounded-lg bg-white border border-[#e3ecdf] p-1 mix-blend-multiply" />
          </a>
          <div class="flex-1 min-w-0">
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="text-xs font-bold text-[#142a17] truncate block hover:text-[#0b521d]">${p.name}</a>
            <p class="text-[11px] font-semibold text-[#0b521d] mt-0.5">Rs. ${p.price.toLocaleString('en-IN')}</p>
          </div>
          <button
            type="button"
            data-upsell-add="${p.id}"
            class="shrink-0 px-3 py-1.5 rounded-lg bg-[#111612] hover:bg-[#0b521d] text-white text-[11px] font-bold transition-colors cursor-pointer"
          >
            + Add
          </button>
        </div>`
      )
      .join('');

    $$('[data-upsell-add]', list).forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.upsellAdd));
    });
  }

  function renderCartDrawer() {
    const body = $('#cart-drawer-body');
    const subtotalEl = $('#cart-subtotal');
    const totalEl = $('#cart-total');
    const discountRow = $('#cart-discount-row');
    const discountEl = $('#cart-discount');
    const appliedWrap = $('#coupon-applied-wrap');
    const appliedLabel = $('#coupon-applied-label');
    const couponError = $('#coupon-error');
    if (!body) return;

    const subtotal = state.cart.reduce((sum, item) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      const price = item.unitPrice ?? prod?.price ?? 0;
      return sum + price * item.qty;
    }, 0);

    // Clear coupon automatically if cart drops below minimum requirement
    if (state.appliedCoupon) {
      const c = COUPONS[state.appliedCoupon];
      if (!c || subtotal < c.minOrder || subtotal === 0) {
        state.appliedCoupon = null;
      }
    }

    const discount = calculateCouponDiscount(subtotal);
    const total = Math.max(0, subtotal - discount);

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;

    if (discountRow && discountEl) {
      if (discount > 0) {
        discountRow.classList.remove('hidden');
        discountEl.textContent = `−₹${discount.toLocaleString('en-IN')}`;
      } else {
        discountRow.classList.add('hidden');
      }
    }

    if (appliedWrap && appliedLabel) {
      if (state.appliedCoupon && COUPONS[state.appliedCoupon]) {
        appliedWrap.classList.remove('hidden');
        appliedLabel.textContent = `${state.appliedCoupon} (${COUPONS[state.appliedCoupon].label}) applied`;
        couponError?.classList.add('hidden');
      } else {
        appliedWrap.classList.add('hidden');
      }
    }

    renderCartUpsell();

    if (!state.cart.length) {
      body.innerHTML = `
        <div class="flex flex-col items-center justify-center text-center py-16 px-4">
          <div class="w-16 h-16 rounded-full bg-[#eef6e5] flex items-center justify-center text-[#0b521d] mb-4">
            <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
          </div>
          <h4 class="font-serif-display text-lg font-bold text-[#0e3d19]">Your cart is empty</h4>
          <p class="text-sm text-[#58665a] mt-1 mb-5">Explore our farm-fresh cashews, millets, and cold-pressed oils.</p>
          <button type="button" data-close-drawer="cart" class="btn-brand px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer">
            Continue Shopping
          </button>
        </div>`;
      $$('[data-close-drawer="cart"]', body).forEach((b) =>
        b.addEventListener('click', () => closeDrawer('cart-drawer'))
      );
      return;
    }

    body.innerHTML = state.cart
      .map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        if (!p) return '';
        const unitPrice = item.unitPrice ?? p.price;
        const itemKey = item.key || p.id;
        return `
        <div class="flex gap-3.5 py-4 border-b border-[#e9efe6] items-center">
          <img src="${p.image}" alt="${p.name}" class="w-[72px] h-[72px] object-contain rounded-xl bg-[#f7faf4] p-1.5 border border-[#e3ecdf] shrink-0" />
          <div class="flex-1 min-w-0">
            <h4 class="text-sm font-bold text-[#142a17] truncate">${p.name}</h4>
            <p class="text-xs text-[#58665a] mt-0.5">${item.variantLabel || p.weight} • ₹${unitPrice.toLocaleString('en-IN')}</p>
            <div class="flex items-center justify-between mt-2.5">
              <div class="inline-flex items-center border border-[#d6e2d2] rounded-full bg-white">
                <button type="button" data-qty-dec="${itemKey}" class="w-7 h-7 flex items-center justify-center text-[#0b521d] hover:bg-[#eef6e5] rounded-l-full font-bold cursor-pointer">−</button>
                <span class="w-7 text-center text-xs font-bold">${item.qty}</span>
                <button type="button" data-qty-inc="${itemKey}" class="w-7 h-7 flex items-center justify-center text-[#0b521d] hover:bg-[#eef6e5] rounded-r-full font-bold cursor-pointer">+</button>
              </div>
              <span class="text-sm font-bold text-[#0e3d19]">₹${(unitPrice * item.qty).toLocaleString('en-IN')}</span>
            </div>
          </div>
          <button type="button" data-cart-remove="${itemKey}" aria-label="Remove item" class="text-gray-400 hover:text-rose-500 p-1 cursor-pointer self-start">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>`;
      })
      .join('');

    $$('[data-qty-dec]', body).forEach((b) =>
      b.addEventListener('click', () => updateCartQty(b.dataset.qtyDec, -1))
    );
    $$('[data-qty-inc]', body).forEach((b) =>
      b.addEventListener('click', () => updateCartQty(b.dataset.qtyInc, 1))
    );
    $$('[data-cart-remove]', body).forEach((b) =>
      b.addEventListener('click', () => removeFromCart(b.dataset.cartRemove))
    );
  }

  /* ---------------- Drawers & Modals ---------------- */
  function openDrawer(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('is-open');
    const panel = el.querySelector('.drawer-panel, .drawer-panel-left');
    if (panel) panel.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    const panel = el.querySelector('.drawer-panel, .drawer-panel-left');
    if (panel) panel.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  /* ---------------- Testimonials Carousel ---------------- */
  function initTestimonials() {
    const track = $('#testimonial-track');
    const prevBtn = $('#testimonial-prev');
    const nextBtn = $('#testimonial-next');
    if (!track) return;

    function getVisibleCount() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    }

    function renderSlides() {
      track.innerHTML = TESTIMONIALS.map(
        (t) => `
        <div class="testimonial-slide shrink-0 px-2.5 sm:px-3" style="width: ${100 / getVisibleCount()}%">
          <article class="testimonial-card bg-white rounded-2xl p-5 sm:p-6 h-full flex items-center gap-4">
            <img
              src="${t.avatar}"
              alt="${t.name}"
              class="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full object-cover ring-2 ring-[#eef6e5] shrink-0"
            />
            <div class="min-w-0">
              <p class="text-[13.5px] sm:text-sm italic text-[#2f3d31] leading-relaxed mb-2">
                &ldquo;${t.quote}&rdquo;
              </p>
              <p class="text-sm font-bold text-[#142a17]">${t.name}</p>
              <div class="flex items-center gap-0.5 mt-1" aria-label="${t.rating} out of 5 stars">
                ${Array.from({ length: t.rating })
                  .map(
                    () =>
                      `<svg class="w-3.5 h-3.5 text-[#f5a623]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`
                  )
                  .join('')}
              </div>
            </div>
          </article>
        </div>`
      ).join('');
      updateTransform();
    }

    function updateTransform() {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, TESTIMONIALS.length - visible);
      if (state.testimonialIndex > maxIndex) state.testimonialIndex = 0;
      if (state.testimonialIndex < 0) state.testimonialIndex = maxIndex;
      const pct = (100 / visible) * state.testimonialIndex;
      track.style.transform = `translateX(-${pct}%)`;
    }

    function rotateItems(dir) {
      if (dir > 0) {
        const first = TESTIMONIALS.shift();
        TESTIMONIALS.push(first);
      } else {
        const last = TESTIMONIALS.pop();
        TESTIMONIALS.unshift(last);
      }
      renderSlides();
    }

    prevBtn?.addEventListener('click', () => {
      if (getVisibleCount() >= TESTIMONIALS.length) {
        rotateItems(-1);
      } else {
        state.testimonialIndex -= 1;
        updateTransform();
      }
    });

    nextBtn?.addEventListener('click', () => {
      if (getVisibleCount() >= TESTIMONIALS.length) {
        rotateItems(1);
      } else {
        state.testimonialIndex += 1;
        updateTransform();
      }
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderSlides, 120);
    });

    renderSlides();
  }

  /* ---------------- Search Overlay ---------------- */
  function initSearch() {
    const input = $('#search-input');
    const results = $('#search-results');
    if (!input || !results) return;

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      const matches = q
        ? PRODUCTS.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.description.toLowerCase().includes(q)
          )
        : PRODUCTS.slice(0, 4);

      if (!matches.length) {
        results.innerHTML = `<p class="text-center text-sm text-[#58665a] py-8">No products found matching "<strong>${query}</strong>".</p>`;
        return;
      }

      results.innerHTML = matches
        .map(
          (p) => `
          <div class="flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-[#f3f8ed] transition-colors">
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="flex items-center gap-3 min-w-0 flex-1">
              <img src="${p.image}" alt="${p.name}" class="w-12 h-12 object-contain rounded-lg bg-white border border-[#e3ecdf] p-1 shrink-0" />
              <div class="min-w-0">
                <h5 class="text-sm font-bold text-[#142a17] truncate hover:text-[#0b521d]">${p.name}</h5>
                <p class="text-xs text-[#58665a]">${p.category} • <strong class="text-[#0b521d]">${p.priceLabel}</strong></p>
              </div>
            </a>
            <button type="button" data-search-add="${p.id}" class="btn-brand text-xs font-semibold px-3.5 py-1.5 rounded-full shrink-0 cursor-pointer">
              Add
            </button>
          </div>`
        )
        .join('');

      $$('[data-search-add]', results).forEach((btn) => {
        btn.addEventListener('click', () => {
          addToCart(btn.dataset.searchAdd);
          closeModal('search-modal');
        });
      });
    }

    input.addEventListener('input', (e) => renderResults(e.target.value));
    renderResults('');
  }

  /* ---------------- Scroll Reveal ---------------- */
  function initScrollReveal() {
    const items = $$('.reveal');
    if (!items.length || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ---------------- Our Products Mega Menu (Hover + Click) ---------------- */
  function initMegaMenu() {
    const btn = $('#mega-menu-btn');
    const menu = $('#products-mega-menu');
    if (!btn || !menu) return;

    let closeTimer = null;

    const openMenu = () => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      menu.classList.add('is-open');
      btn.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    };

    const closeMenu = () => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      menu.classList.remove('is-open');
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    };

    const scheduleClose = () => {
      if (closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(closeMenu, 140);
    };

    // Hover interactions (desktop)
    btn.addEventListener('mouseenter', openMenu);
    btn.addEventListener('mouseleave', scheduleClose);
    menu.addEventListener('mouseenter', openMenu);
    menu.addEventListener('mouseleave', scheduleClose);

    // Click interaction (toggle for touch/accessibility)
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (menu.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !btn.contains(e.target)) {
        closeMenu();
      }
    });

    // Close when clicking any link inside the mega menu
    $$('a', menu).forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------------- Bind Events ---------------- */
  function initEvents() {
    // Open drawers
    $$('[data-open-cart]').forEach((el) => el.addEventListener('click', () => openDrawer('cart-drawer')));
    $$('[data-open-mobile-menu]').forEach((el) =>
      el.addEventListener('click', () => openDrawer('mobile-drawer'))
    );

    // Close drawers via button or backdrop click
    $$('[data-close-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer(btn.dataset.closeTarget);
        closeModal(btn.dataset.closeTarget);
      });
    });

    $$('.drawer-backdrop, .modal-wrap').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          closeDrawer(overlay.id);
          closeModal(overlay.id);
        }
      });
    });

    // Open search modal
    $$('[data-open-search]').forEach((btn) =>
      btn.addEventListener('click', () => {
        openModal('search-modal');
        setTimeout(() => $('#search-input')?.focus(), 120);
      })
    );

    // Category cards filter
    $$('[data-filter-category]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const cat = el.dataset.filterCategory;
        state.activeCategory = cat;
        state.showAllProducts = true;
        renderProducts();
        $('#products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeDrawer('mobile-drawer');
      });
    });

    // Clear category filter
    $('#clear-filter-btn')?.addEventListener('click', () => {
      state.activeCategory = 'All';
      state.showAllProducts = false;
      renderProducts();
    });

    // View All Products toggle
    $('#view-all-btn')?.addEventListener('click', () => {
      if (state.activeCategory !== 'All') {
        state.activeCategory = 'All';
        state.showAllProducts = true;
      } else {
        state.showAllProducts = !state.showAllProducts;
      }
      renderProducts();
    });

    // Coupon form & quick pills
    $('#coupon-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      applyCoupon($('#coupon-input')?.value);
    });
    $('#coupon-remove-btn')?.addEventListener('click', removeCoupon);
    $$('[data-quick-coupon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = $('#coupon-input');
        if (input) input.value = btn.dataset.quickCoupon;
        applyCoupon(btn.dataset.quickCoupon);
      });
    });

    // Checkout button demo
    $('#checkout-btn')?.addEventListener('click', () => {
      if (!state.cart.length) {
        showToast('Add products to your cart before checking out.', 'error');
        return;
      }
      closeDrawer('cart-drawer');
      showToast('Order preview ready! Proceeding to secure checkout.');
    });

    // Newsletter form
    $('#newsletter-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#newsletter-email');
      const email = input?.value.trim() || '';
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        input?.focus();
        return;
      }
      input.value = '';
      showToast('Thank you for subscribing to Anna Ingredients!');
    });

    // Contact page form
    $('#contact-page-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const box = $('#contact-success-box');
      form.reset();
      if (box) box.classList.remove('hidden');
      showToast('Message sent! Our Cuddalore team will contact you shortly.');
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['cart-drawer', 'mobile-drawer'].forEach(closeDrawer);
        ['search-modal'].forEach(closeModal);
      }
    });
  }

  /* ---------------- Product Detail Page ---------------- */
  function initProductDetailPage() {
    const root = $('#product-detail-root');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
    const variants = product.variants?.length
      ? product.variants
      : [{ label: product.weight || 'Standard', price: product.price, mrp: product.mrp || product.price }];

    let selectedVariantIdx = variants.length - 1;
    let qty = 1;

    // Document title & static fields
    document.title = `${product.name} — Anna Ingredients`;
    $('#pd-breadcrumb-cat').textContent = product.category;
    $('#pd-breadcrumb-name').textContent = product.name;
    $('#pd-category-pill').textContent = product.category;
    $('#pd-title').textContent = product.name;
    $('#pd-description').textContent = product.description;
    $('#pd-long-desc').textContent = `${product.description} Sourced directly from trusted growers and packed with utmost hygiene for Anna Ingredients families.`;

    // Gallery
    const mainImg = $('#pd-main-image');
    const thumbsWrap = $('#pd-thumbnails');
    const gallery = product.gallery?.length ? product.gallery : [product.image];
    mainImg.src = gallery[0];
    mainImg.alt = product.name;

    if (thumbsWrap) {
      thumbsWrap.innerHTML = gallery
        .map(
          (src, idx) => `
          <button type="button" data-pd-thumb="${src}" class="pd-thumb aspect-square rounded-2xl border-2 ${
            idx === 0 ? 'border-[#0b521d]' : 'border-[#e3ecdf]'
          } bg-[#f6faf2] p-2 overflow-hidden hover:border-[#0b521d] transition-colors cursor-pointer">
            <img src="${src}" alt="${product.name} view ${idx + 1}" class="w-full h-full object-contain mix-blend-multiply" />
          </button>`
        )
        .join('');

      $$('[data-pd-thumb]', thumbsWrap).forEach((btn) => {
        btn.addEventListener('click', () => {
          const src = btn.dataset.pdThumb;
          const isLifestyle = /about-cashews|hero-banner/i.test(src);
          mainImg.src = src;
          if (isLifestyle) {
            mainImg.classList.remove('object-contain', 'p-8', 'sm:p-10', 'mix-blend-multiply');
            mainImg.classList.add('object-cover');
          } else {
            mainImg.classList.remove('object-cover');
            mainImg.classList.add('object-contain', 'p-8', 'sm:p-10', 'mix-blend-multiply');
          }
          $$('.pd-thumb', thumbsWrap).forEach((t) => {
            t.classList.remove('border-[#0b521d]');
            t.classList.add('border-[#e3ecdf]');
          });
          btn.classList.add('border-[#0b521d]');
          btn.classList.remove('border-[#e3ecdf]');
        });
      });
    }

    function updatePricing() {
      const v = variants[selectedVariantIdx];
      const savings = Math.max(0, v.mrp - v.price);
      const pct = v.mrp > v.price ? Math.round((savings / v.mrp) * 100) : 0;

      $('#pd-price').textContent = `Rs. ${v.price.toLocaleString('en-IN')}`;
      $('#pd-mrp').innerHTML =
        v.mrp > v.price ? `MRP <span class="line-through">Rs. ${v.mrp.toLocaleString('en-IN')}</span>` : '';
      $('#pd-save').textContent =
        v.mrp > v.price ? `You save Rs. ${savings.toLocaleString('en-IN')} (${pct}%)` : '';
      $('#pd-discount-badge').textContent = pct > 0 ? `${pct}% OFF` : product.badge.toUpperCase();
      $('#pd-selected-variant-label').textContent = v.label;

      const waMsg = encodeURIComponent(
        `Hi Anna Ingredients! I would like to order ${qty} x ${product.name} (${v.label}) - Rs. ${(
          v.price * qty
        ).toLocaleString('en-IN')}.`
      );
      $('#pd-whatsapp-btn').href = `https://wa.me/918098286815?text=${waMsg}`;
    }

    function renderVariants() {
      const wrap = $('#pd-variants');
      wrap.innerHTML = variants
        .map((v, idx) => {
          const active = idx === selectedVariantIdx;
          return `
          <button
            type="button"
            data-variant-idx="${idx}"
            class="px-4 py-2.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
              active
                ? 'border-[#0b521d] bg-[#eef6e5] text-[#0e3d19] shadow-sm'
                : 'border-[#dce6d8] bg-white text-[#334235] hover:border-[#0b521d]/50'
            }"
          >
            <span class="block text-sm font-extrabold leading-tight">${v.label}</span>
            <span class="block text-[11px] font-semibold text-[#58665a] mt-0.5">Rs. ${v.price.toLocaleString('en-IN')}</span>
          </button>`;
        })
        .join('');

      $$('[data-variant-idx]', wrap).forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedVariantIdx = Number(btn.dataset.variantIdx);
          renderVariants();
          updatePricing();
        });
      });
    }

    // Quantity stepper
    const qtyEl = $('#pd-qty-val');
    $('#pd-qty-dec')?.addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      qtyEl.textContent = qty;
      updatePricing();
    });
    $('#pd-qty-inc')?.addEventListener('click', () => {
      qty += 1;
      qtyEl.textContent = qty;
      updatePricing();
    });

    // Add to Cart button
    $('#pd-add-to-cart')?.addEventListener('click', () => {
      const v = variants[selectedVariantIdx];
      addToCart(product.id, qty, v.label, v.price);
    });

    // Tabs with smooth panel animation re-trigger
    $$('[data-pd-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.pdTab;
        $$('.pd-tab-btn').forEach((b) => {
          b.classList.remove('bg-[#0b521d]', 'text-white', 'font-bold', 'hover:bg-[#0e6625]', 'shadow-sm');
          b.classList.add('text-[#334235]', 'font-semibold', 'hover:bg-[#eef6e5]');
        });
        btn.classList.add('bg-[#0b521d]', 'text-white', 'font-bold', 'hover:bg-[#0e6625]', 'shadow-sm');
        btn.classList.remove('text-[#334235]', 'font-semibold', 'hover:bg-[#eef6e5]');
        $$('.pd-tab-panel').forEach((p) => p.classList.add('hidden'));
        const activePanel = $(`#pd-tab-${key}`);
        if (activePanel) {
          activePanel.classList.remove('hidden');
          // Restart smooth fade-slide animation
          activePanel.style.animation = 'none';
          void activePanel.offsetHeight;
          activePanel.style.animation = '';
        }
      });
    });

    // Related Products (same category first, then others to fill 4 cards)
    const relatedGrid = $('#related-products-grid');
    if (relatedGrid && window.ProductCard) {
      const sameCat = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category);
      const others = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category);
      const related = [...sameCat, ...others].slice(0, 4);

      window.ProductCard.renderList(relatedGrid, related, {
        onAddToCart: (pid) => addToCart(pid),
      });
    }

    renderVariants();
    updatePricing();
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initStickyHeader();
    initMegaMenu();
    initHeroSlider();
    renderProducts();
    initProductDetailPage();
    updateHeaderBadges();
    renderCartDrawer();
    initTestimonials();
    initSearch();
    initScrollReveal();
    initEvents();
  });
})();
