/* ==========================================================================
   Reusable Global Product Card Component
   Usage:
     ProductCard.create(product, { currency, brandLabel, buttonLabel })
     ProductCard.renderList(containerEl, products, {
       onAddToCart: (id) => {}
     })
   ========================================================================== */

(() => {
  'use strict';

  function calculateDiscount(price, mrp) {
    const p = Number(price) || 0;
    const m = Number(mrp) || 0;
    if (!m || m <= p) {
      return { hasDiscount: false, savings: 0, percent: 0 };
    }
    const savings = Math.round(m - p);
    const percent = Math.round((savings / m) * 100);
    return { hasDiscount: true, savings, percent };
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function create(product, options = {}) {
    const {
      currency = 'Rs. ',
      taxText = 'Inclusive of all taxes',
      brandLabel,
      buttonLabel = 'Add to Cart',
    } = options;

    const brand = escapeHtml(brandLabel || product.brand || 'ANNA INGREDIENTS');
    const title = escapeHtml(product.name || 'Product');
    const image = escapeHtml(product.image || '');
    const price = Number(product.price) || 0;
    const mrp = Number(product.mrp) || 0;
    const unit = product.unit ? `<span class="text-[12px] font-medium text-[#6f7b71] ml-0.5">${escapeHtml(product.unit)}</span>` : '';

    const { hasDiscount, savings, percent } = calculateDiscount(price, mrp);
    const badgeText = hasDiscount
      ? `${percent}% OFF`
      : product.badge
      ? escapeHtml(product.badge.toUpperCase())
      : '';

    const formattedPrice = `${currency}${price.toLocaleString('en-IN')}`;
    const formattedMrp = `${currency}${mrp.toLocaleString('en-IN')}`;
    const formattedSavings = `${currency}${savings.toLocaleString('en-IN')}`;

    const detailUrl = escapeHtml(options.detailUrl || `product.html?id=${encodeURIComponent(product.id)}`);

    return `
      <article class="global-product-card bg-white rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between h-full group" data-product-card="${escapeHtml(product.id)}">
        <div>
          <!-- Image Frame -->
          <a href="${detailUrl}" class="global-product-card__media relative aspect-square rounded-xl overflow-hidden flex items-center justify-center p-4 sm:p-5 block">
            ${
              badgeText
                ? `<span class="global-product-card__badge absolute top-3 left-3 z-10 inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase">${badgeText}</span>`
                : ''
            }
            <img
              src="${image}"
              alt="${title}"
              class="product-img w-[88%] h-[88%] object-contain mx-auto"
              loading="lazy"
            />
          </a>

          <!-- Brand & Title -->
          <div class="mt-3 text-left">
            <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7a847b] leading-none">
              ${brand}
            </p>
            <h3 class="font-serif-display text-[16px] sm:text-[17px] font-bold uppercase text-[#142016] leading-snug mt-1 line-clamp-2">
              <a href="${detailUrl}" class="hover:text-[#0b521d] transition-colors">${title}</a>
            </h3>

            <!-- Pricing Block -->
            <div class="mt-1.5">
              <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span class="text-[19px] font-extrabold text-[#111812] leading-tight">${formattedPrice}</span>${unit}
                ${
                  hasDiscount
                    ? `<span class="text-[12.5px] font-medium text-[#8a938b]">MRP <span class="line-through">${formattedMrp}</span></span>`
                    : ''
                }
              </div>

              ${
                hasDiscount
                  ? `<p class="text-[12.5px] font-semibold text-[#137a35] mt-1 leading-tight">You save ${formattedSavings} (${percent}%)</p>`
                  : `<p class="text-[12.5px] font-semibold text-[#137a35] mt-1 leading-tight">${escapeHtml(product.weight || 'Farm Fresh Quality')}</p>`
              }
              <p class="text-[11px] text-[#8a938b] mt-0.5">${escapeHtml(taxText)}</p>
            </div>
          </div>
        </div>

        <!-- Add to Cart Button -->
        <button
          type="button"
          data-add-cart="${escapeHtml(product.id)}"
          class="global-product-card__cta mt-3.5 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-[13.5px] font-semibold cursor-pointer"
        >
          <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>
          <span>${escapeHtml(buttonLabel)}</span>
        </button>
      </article>
    `;
  }

  function renderList(container, products, callbacks = {}) {
    if (!container) return;
    const { onAddToCart, ...cardOptions } = callbacks;

    container.innerHTML = products
      .map((product) => create(product, cardOptions))
      .join('');

    if (typeof onAddToCart === 'function') {
      container.querySelectorAll('[data-add-cart]').forEach((btn) => {
        btn.addEventListener('click', () => onAddToCart(btn.dataset.addCart));
      });
    }
  }

  window.ProductCard = Object.freeze({
    create,
    renderList,
    calculateDiscount,
  });
})();
