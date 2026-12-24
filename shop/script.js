/* ============================================================
   SaluBàtà — Footwear
   ============================================================
   ADD YOUR OWN PHOTOS:
   1. Create an "images" folder next to index.html
   2. Put your shoe photos inside it
   3. In the products array below, replace "" with your paths
      Example: images: ["images/shoe1.jpg", "images/shoe1-side.jpg"]
   Leave "" for any photo you don't have yet.
   ============================================================ */

const products = [
  {
    id: 1,
    name: "Classic Low-Top Sneakers",
    brand: "SaluBàtà",
    category: "lifestyle",
    price: 125.00,
    originalPrice: 250.00,
    discount: 50,
    description: "These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "White", hex: "#f5f0e8" },
      { name: "Tan", hex: "#c4a574" },
      { name: "Black", hex: "#1a1a1a" }
    ],
    // REPLACE "" with your image paths, e.g. "images/classic-main.jpg"
    images: ["images/sneekers1.jpeg", "images/i.jpeg", "images/ii.jpeg", "images/iii.jpeg"]
  },
  {
    id: 2,
    name: "Urban Runner Pro",
    brand: "SaluBàtà",
    category: "running",
    price: 149.00,
    originalPrice: 199.00,
    discount: 25,
    description: "Lightweight performance sneakers designed for all-day comfort on city streets. Breathable upper with responsive cushioning.",
    sizes: ["40", "41", "42", "43", "44"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Grey", hex: "#9ca3af" }
    ],
    images: ["images/sneekers2.jpeg", "images/2i.jpeg",]
  },
  {
    id: 3,
    name: "Court Classic",
    brand: "SaluBàtà",
    category: "lifestyle",
    price: 110.00,
    originalPrice: null,
    discount: null,
    description: "Timeless low-top silhouette with premium materials. Perfect everyday sneaker that pairs with anything.",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Navy", hex: "#1e3a5f" }
    ],
    images: ["images/sneekers3.jpeg", "images/iv.jpeg"]
  },
  {
    id: 4,
    name: "Hoop Master X",
    brand: "SaluBàtà",
    category: "basketball",
    price: 179.00,
    originalPrice: 220.00,
    discount: 19,
    description: "Built for the court. High ankle support, sticky rubber outsole, and impact-ready cushioning.",
    sizes: ["41", "42", "43", "44", "45", "46"],
    colors: [
      { name: "Red", hex: "#dc2626" },
      { name: "Black", hex: "#1a1a1a" }
    ],
    images: ["images/sneekers4.jpeg", "images/vi.jpeg"]
  },
  {
    id: 5,
    name: "Trail Blazer",
    brand: "SaluBàtà",
    category: "running",
    price: 159.00,
    originalPrice: null,
    discount: null,
    description: "Rugged trail runner with aggressive tread and weather-resistant upper. Ready for off-road adventures.",
    sizes: ["40", "41", "42", "43", "44"],
    colors: [
      { name: "Olive", hex: "#4d5c3a" },
      { name: "Brown", hex: "#6b4423" }
    ],
    images: ["images/sneekers5.jpeg", "images/v.jpeg"]
  },
  {
    id: 6,
    name: "Midnight Drop",
    brand: "SaluBàtà",
    category: "limited",
    price: 220.00,
    originalPrice: 280.00,
    discount: 21,
    description: "Exclusive limited drop. Premium materials, unique colorway, and only a few pairs available.",
    sizes: ["41", "42", "43", "44"],
    colors: [
      { name: "Black", hex: "#0a0a0a" },
      { name: "Gold", hex: "#b8860b" }
    ],
    images: ["images/sneekers6.jpeg", "images/sneekers6i.jpeg", "images/sneekers6ii.jpeg"]
  }
];

/* ===== State ===== */
let cart = JSON.parse(localStorage.getItem('soleCart')) || [];
let wishlistIds = new Set(JSON.parse(localStorage.getItem('soleWishlist')) || []);
let currentProduct = null;
let currentImageIndex = 0;
let selectedQty = 1;
let selectedSize = null;
let selectedColor = null;
let currentFilter = 'all';
let currentSearch = '';
let showWishlistOnly = false;
let cartOpen = false;
let wishlist = false;
let quickAddProduct = null;
let quickAddSize = null;
let quickAddColor = null;
let quickAddTrigger = null;

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderArrivals();
  updateCartUI();
  setupEvents();
  const match = location.hash.match(/^#product-(\d+)$/);
  if (match) openProduct(Number(match[1]));
});

function setupEvents() {
  document.getElementById('cart-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleCart();
  });

  document.getElementById('menu-btn').addEventListener('click', () => {
    document.getElementById('mobile-nav').classList.remove('hidden');
    document.getElementById('menu-btn').setAttribute('aria-expanded', 'true');
    document.querySelector('.mobile-nav-close').focus();
  });

  document.getElementById('search-toggle').addEventListener('click', toggleSearch);
  document.getElementById('header-search').addEventListener('submit', (event) => {
    event.preventDefault();
    currentSearch = document.getElementById('search-input').value.trim();
    renderProducts();
    document.getElementById('header-search').classList.add('hidden');
    document.getElementById('search-toggle').setAttribute('aria-expanded', 'false');
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelector('.account-link').addEventListener('click', (event) => {
    event.preventDefault();
    showView('home');
    document.getElementById('newsletter').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('newsletter-email').focus({ preventScroll: true });
  });
  document.getElementById('search-input').addEventListener('input', (event) => {
    currentSearch = event.target.value.trim();
    renderProducts();
  });
  document.getElementById('min-price').addEventListener('input', renderProducts);
  document.getElementById('max-price').addEventListener('input', renderProducts);
  document.getElementById('sort-products').addEventListener('change', renderProducts);
  document.getElementById('clear-filters').addEventListener('click', clearFilters);
  document.getElementById('wishlist-toggle').addEventListener('click', toggleWishlistView);
  document.getElementById('newsletter-form').addEventListener('submit', handleNewsletterSubmit);
  document.getElementById('quick-add-close').addEventListener('click', closeQuickAdd);
  document.getElementById('quick-add-modal').addEventListener('click', (event) => {
    if (event.target.id === 'quick-add-modal') closeQuickAdd();
  });
  document.getElementById('quick-add-confirm').addEventListener('click', (event) => {
    event.stopPropagation();
    confirmQuickAdd();
  });

  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('cart-dropdown');
    const btn = document.getElementById('cart-btn');
    const path = e.composedPath();
    if (path.some((target) => target instanceof Element && target.closest('.btn-add'))) return;
    if (cartOpen && !path.includes(dropdown) && !path.includes(btn)) closeCart();
  });

  const track = document.getElementById('pdp-track');
  let trackTimer;
  track.addEventListener('scroll', () => {
    clearTimeout(trackTimer);
    trackTimer = setTimeout(() => {
      const index = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      if (index !== currentImageIndex) { currentImageIndex = index; syncGallery(); }
    }, 80);
  });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stepImage(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepImage(-1); }
  });

  document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => setCategory(btn.dataset.filter)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeMobileNav();
      closeOrderModal();
      closeQuickAdd();
    }
    if (e.key === 'Tab') trapFocus(e);
  });
}

function trapFocus(event) {
  const layer = document.querySelector('#mobile-nav:not(.hidden), #quick-add-modal:not(.hidden), #order-modal:not(.hidden)');
  if (!layer) return;
  const focusable = [...layer.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* ===== Views ===== */
function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const el = document.getElementById('view-' + name);
  if (el) el.classList.add('active');
  if (name !== 'product') {
    if (location.hash.startsWith('#product-')) history.replaceState(null, '', location.pathname + location.search);
    const sticky = document.getElementById('pdp-sticky');
    sticky.classList.remove('is-visible');
    sticky.setAttribute('aria-hidden', 'true');
    document.getElementById('pdp-sticky-cta').tabIndex = -1;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeCart();
}

function closeMobileNav() {
  if (document.getElementById('mobile-nav').classList.contains('hidden')) return;
  document.getElementById('mobile-nav').classList.add('hidden');
  document.getElementById('menu-btn').setAttribute('aria-expanded', 'false');
  document.querySelector('.menu-btn').focus();
}

/* ===== Products Grid ===== */
function renderProducts() {
  const grid = document.getElementById('products-grid');
  const minPrice = Number(document.getElementById('min-price').value) || 0;
  const maxPrice = document.getElementById('max-price').value === ''
    ? Infinity
    : Number(document.getElementById('max-price').value);
  const query = currentSearch.toLocaleLowerCase();
  const sort = document.getElementById('sort-products').value;
  let filtered = products.filter((product) => {
    const matchesCategory = currentFilter === 'all' || product.category === currentFilter;
    const matchesSearch = !query || `${product.name} ${product.brand} ${product.category} ${product.description}`.toLocaleLowerCase().includes(query);
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    const matchesWishlist = !showWishlistOnly || wishlistIds.has(product.id);
    return matchesCategory && matchesSearch && matchesPrice && matchesWishlist;
  });

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'newest') filtered.sort((a, b) => b.id - a.id);

  document.getElementById('results-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'pair' : 'pairs'}${showWishlistOnly ? ' saved' : ''}`;

  grid.innerHTML = filtered.length ? filtered.map(p => {
    const hasImage = p.images[0] && p.images[0].trim() !== '';
    let badge = '';
    if (p.discount) badge = `<span class="product-card-badge">${p.discount}% OFF</span>`;
    else if (p.category === 'limited') badge = `<span class="product-card-badge new">NEW</span>`;

    return `
      <article class="product-card" data-product="${p.id}">
        <button class="product-open" onclick="openProduct(${p.id})" aria-label="View ${p.name}">
          <div class="product-card-img">
            ${badge}
            ${hasImage
              ? `<img src="${p.images[0]}" alt="${p.name}" loading="lazy">`
              : `<div class="img-placeholder">Image coming soon</div>`
            }
          </div>
          <div class="product-card-body">
            <div class="product-card-brand">${p.brand}</div>
            <h3 class="product-card-name">${p.name}</h3>
            <div class="product-card-price">
              <span class="current">$${p.price.toFixed(2)}</span>
              ${p.originalPrice ? `<span class="old">$${p.originalPrice.toFixed(2)}</span>` : ''}
            </div>
          </div>
        </button>
        <button class="card-wishlist ${wishlistIds.has(p.id) ? 'active' : ''}" onclick="toggleProductWishlist(${p.id})" aria-label="${wishlistIds.has(p.id) ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${wishlistIds.has(p.id)}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <button class="card-add" onclick="openQuickAdd(${p.id})">Add to cart <span aria-hidden="true">↗</span></button>
      </article>
    `;
  }).join('') : `<p class="empty-results">${showWishlistOnly ? 'Your wishlist is empty. Save a pair with the heart icon.' : 'No pairs match those filters. Try widening your search.'}</p>`;
}

function renderArrivals() {
  const grid = document.getElementById('arrivals-grid');
  grid.innerHTML = products.slice(-3).reverse().map((product) => renderProductCard(product)).join('');
}

function renderProductCard(product) {
  const badge = product.discount ? `<span class="product-card-badge">${product.discount}% OFF</span>` : '';
  return `
    <article class="product-card" data-product="${product.id}">
      <button class="product-open" onclick="openProduct(${product.id})" aria-label="View ${product.name}">
        <div class="product-card-img">${badge}<img src="${product.images[0]}" alt="${product.name}" loading="lazy"></div>
        <div class="product-card-body">
          <div class="product-card-brand">${product.brand}</div>
          <h3 class="product-card-name">${product.name}</h3>
          <div class="product-card-price"><span class="current">$${product.price.toFixed(2)}</span>${product.originalPrice ? `<span class="old">$${product.originalPrice.toFixed(2)}</span>` : ''}</div>
        </div>
      </button>
      <button class="card-wishlist ${wishlistIds.has(product.id) ? 'active' : ''}" onclick="toggleProductWishlist(${product.id})" aria-label="${wishlistIds.has(product.id) ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${wishlistIds.has(product.id)}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      <button class="card-add" onclick="openQuickAdd(${product.id})">Add to cart <span aria-hidden="true">↗</span></button>
    </article>`;
}

function setCategory(category) {
  if (document.getElementById('view-product').classList.contains('active')) showView('home');
  currentFilter = category;
  document.querySelectorAll('.filter-btn').forEach((button) => {
    const active = button.dataset.filter === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.desktop-nav .nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.filter === category);
  });
  renderProducts();
  document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
}

function clearFilters() {
  currentFilter = 'all';
  currentSearch = '';
  showWishlistOnly = false;
  document.getElementById('search-input').value = '';
  document.getElementById('min-price').value = '';
  document.getElementById('max-price').value = '';
  document.getElementById('sort-products').value = 'featured';
  document.getElementById('wishlist-toggle').setAttribute('aria-pressed', 'false');
  document.getElementById('wishlist-toggle').setAttribute('aria-label', 'Show wishlist');
  document.querySelectorAll('.filter-btn').forEach((button) => {
    const active = button.dataset.filter === 'all';
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.desktop-nav .nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.filter === 'all');
  });
  renderProducts();
}

function toggleSearch() {
  const form = document.getElementById('header-search');
  const open = form.classList.toggle('hidden') === false;
  document.getElementById('search-toggle').setAttribute('aria-expanded', String(open));
  if (open) document.getElementById('search-input').focus();
}

function toggleWishlistView() {
  showWishlistOnly = !showWishlistOnly;
  const button = document.getElementById('wishlist-toggle');
  button.setAttribute('aria-pressed', String(showWishlistOnly));
  button.setAttribute('aria-label', showWishlistOnly ? 'Show all products' : 'Show wishlist');
  if (document.getElementById('view-product').classList.contains('active')) showView('home');
  renderProducts();
  document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
}

function toggleProductWishlist(productId) {
  const returnFocus = document.activeElement;
  const wasSaved = wishlistIds.has(productId);
  if (wasSaved) wishlistIds.delete(productId);
  else wishlistIds.add(productId);
  localStorage.setItem('soleWishlist', JSON.stringify([...wishlistIds]));
  renderProducts();
  renderArrivals();
  if (returnFocus instanceof HTMLElement) {
    document.querySelectorAll(`.product-card[data-product="${productId}"] .card-wishlist`).forEach((button) => button.focus());
  }
  if (currentProduct?.id === productId) {
    wishlist = !wasSaved;
    const productWishlistButton = document.getElementById('wishlist-btn');
    productWishlistButton.classList.toggle('active', wishlist);
    productWishlistButton.setAttribute('aria-pressed', String(wishlist));
    productWishlistButton.setAttribute('aria-label', wishlist ? 'Remove from wishlist' : 'Add to wishlist');
  }
  document.querySelectorAll(`.product-card[data-product="${productId}"] .card-wishlist`).forEach((button) => {
    button.classList.toggle('active', wishlistIds.has(productId));
    button.setAttribute('aria-pressed', String(wishlistIds.has(productId)));
    button.setAttribute('aria-label', `${wishlistIds.has(productId) ? 'Remove from' : 'Add to'} wishlist`);
  });
  showToast(wasSaved ? 'Removed from wishlist' : 'Added to wishlist');
}

function handleNewsletterSubmit(event) {
  event.preventDefault();
  const feedback = document.getElementById('newsletter-feedback');
  feedback.textContent = 'Thanks for your interest. This demo does not send or store email addresses.';
  document.getElementById('newsletter-form').reset();
}

/* ===== Product Detail ===== */
const FREE_SHIPPING_THRESHOLD = 150;
const SIZE_CHART = {
  '39': { uk: '6', us: '7', cm: '24.5' },
  '40': { uk: '6.5', us: '7.5', cm: '25' },
  '41': { uk: '7.5', us: '8.5', cm: '26' },
  '42': { uk: '8', us: '9', cm: '26.5' },
  '43': { uk: '9', us: '10', cm: '27.5' },
  '44': { uk: '9.5', us: '10.5', cm: '28' },
  '45': { uk: '10.5', us: '11.5', cm: '29' },
  '46': { uk: '11', us: '12', cm: '29.5' }
};
const CATEGORY_LABELS = { running: 'Running', lifestyle: 'Lifestyle', basketball: 'Basketball', limited: 'Limited' };
let pdpObserver = null;
let ctaResetTimer;

function money(value) {
  return '$' + value.toFixed(2);
}

function openProduct(id) {
  currentProduct = products.find(p => p.id === id);
  if (!currentProduct) return;

  const p = currentProduct;
  currentImageIndex = 0;
  selectedQty = 1;
  selectedSize = null;
  selectedColor = p.colors[0] ? p.colors[0].name : null;
  wishlist = wishlistIds.has(p.id);

  document.getElementById('breadcrumb-category').textContent = CATEGORY_LABELS[p.category] || 'Collections';
  document.getElementById('breadcrumb-name').textContent = p.name;
  document.getElementById('product-brand').textContent = p.brand;
  document.getElementById('pdp-style').textContent = `Style SB-${String(p.id).padStart(3, '0')}`;
  document.getElementById('product-title').textContent = p.name;
  document.getElementById('product-desc').textContent = p.description;
  document.getElementById('product-price').textContent = money(p.price);
  document.getElementById('qty-value').textContent = selectedQty;
  document.getElementById('size-error').textContent = '';
  document.getElementById('size-block').classList.remove('has-error');
  updateWishlistButton();

  const discEl = document.getElementById('product-discount');
  const origEl = document.getElementById('product-original');
  const saveEl = document.getElementById('pdp-save');
  const tagEl = document.getElementById('pdp-tag');
  discEl.classList.toggle('hidden', !p.discount);
  origEl.classList.toggle('hidden', !p.originalPrice);
  saveEl.classList.toggle('hidden', !p.originalPrice);
  if (p.discount) discEl.textContent = `−${p.discount}%`;
  if (p.originalPrice) {
    origEl.textContent = money(p.originalPrice);
    saveEl.textContent = `You save ${money(p.originalPrice - p.price)}`;
  }
  const tag = p.category === 'limited' ? 'Limited drop' : (p.discount ? `${p.discount}% off` : '');
  tagEl.textContent = tag;
  tagEl.classList.toggle('hidden', !tag);

  // Gallery: every photo is a slide; thumbnails scroll the track
  const photos = p.images.filter(src => src && src.trim() !== '');
  document.getElementById('main-placeholder').classList.toggle('hidden', photos.length > 0);
  document.getElementById('pdp-track').innerHTML = photos.map((src, i) => `
    <figure class="pdp-slide" aria-roledescription="slide" aria-label="${i + 1} of ${photos.length}">
      <img src="${src}" alt="${p.name}, photo ${i + 1}" ${i ? 'loading="lazy"' : ''}>
    </figure>`).join('');
  document.getElementById('thumbnails').innerHTML = photos.map((src, i) => `
    <button type="button" class="thumb ${i === 0 ? 'active' : ''}" onclick="selectImage(${i})" aria-label="Show photo ${i + 1}" aria-pressed="${i === 0}">
      <img src="${src}" alt="">
    </button>`).join('');
  document.getElementById('pdp-track').scrollLeft = 0;
  document.querySelector('.pdp-stage-nav').classList.toggle('hidden', photos.length < 2);
  document.getElementById('thumbnails').classList.toggle('hidden', photos.length < 2);
  syncGallery();

  // Sizes, with UK/US shown under each EU size
  document.getElementById('size-options').innerHTML = p.sizes.map(s => {
    const conv = SIZE_CHART[s];
    return `<button type="button" role="radio" class="size-btn" data-size="${s}" aria-checked="false" onclick="selectSize('${s}')">
      <span class="size-eu">${s}</span>${conv ? `<span class="size-alt">UK ${conv.uk}</span>` : ''}
    </button>`;
  }).join('');
  document.getElementById('size-picked').textContent = '';

  // Colours
  document.getElementById('color-options').innerHTML = p.colors.map((c, i) => `
    <button type="button" role="radio" class="color-btn ${i === 0 ? 'active' : ''}"
            style="--swatch:${c.hex}" data-color="${c.name}"
            onclick="selectColor('${c.name}', this)"
            aria-label="${c.name}" aria-checked="${i === 0}"><span></span></button>
  `).join('');
  document.getElementById('color-name').textContent = selectedColor || '';

  // Specs and size table
  document.getElementById('pdp-specs').innerHTML = [
    ['Category', CATEGORY_LABELS[p.category] || p.category],
    ['Colourways', p.colors.map(c => c.name).join(', ')],
    ['Sizes', `EU ${p.sizes[0]}–${p.sizes[p.sizes.length - 1]}`]
  ].map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('');
  document.getElementById('pdp-size-table').innerHTML =
    `<thead><tr><th scope="col">EU</th><th scope="col">UK</th><th scope="col">US</th><th scope="col">Foot (cm)</th></tr></thead><tbody>` +
    p.sizes.map(s => {
      const c = SIZE_CHART[s] || { uk: '–', us: '–', cm: '–' };
      return `<tr><th scope="row">${s}</th><td>${c.uk}</td><td>${c.us}</td><td>${c.cm}</td></tr>`;
    }).join('') + '</tbody>';
  document.getElementById('acc-fit').open = false;

  // Sticky bar
  document.getElementById('pdp-sticky-img').src = photos[0] || '';
  document.getElementById('pdp-sticky-name').textContent = p.name;
  document.getElementById('pdp-sticky-price').textContent = money(p.price);

  document.getElementById('related-products').innerHTML = products
    .filter((product) => product.id !== p.id)
    .sort((a, b) => (b.category === p.category) - (a.category === p.category))
    .slice(0, 3)
    .map(renderProductCard)
    .join('');

  updateCta();
  updateShipMeter();
  showView('product');
  history.replaceState(null, '', `#product-${p.id}`);
  window.scrollTo({ top: 0 });
  watchStickyBar();
}

function updateWishlistButton() {
  const btn = document.getElementById('wishlist-btn');
  btn.classList.toggle('active', wishlist);
  btn.setAttribute('aria-pressed', String(wishlist));
  btn.setAttribute('aria-label', wishlist ? 'Remove from wishlist' : 'Add to wishlist');
}

function updateCta(state) {
  if (!currentProduct) return;
  const cta = document.getElementById('pdp-cta');
  const text = document.getElementById('pdp-cta-text');
  const price = document.getElementById('pdp-cta-price');
  const sticky = document.getElementById('pdp-sticky-cta');
  cta.classList.toggle('needs-size', !selectedSize);
  cta.classList.toggle('is-added', state === 'added');
  if (state === 'added') {
    text.textContent = 'Added to cart';
    price.textContent = '✓';
    sticky.textContent = 'Added to cart';
    return;
  }
  text.textContent = selectedSize ? 'Add to cart' : 'Choose a size';
  price.textContent = selectedSize ? money(currentProduct.price * selectedQty) : '';
  sticky.textContent = selectedSize ? `Add to cart, ${money(currentProduct.price * selectedQty)}` : 'Choose a size';
}

function updateShipMeter() {
  if (!currentProduct) return;
  const inCart = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const withThis = inCart + currentProduct.price * selectedQty;
  const remaining = FREE_SHIPPING_THRESHOLD - withThis;
  const text = document.getElementById('pdp-ship-text');
  const box = document.getElementById('pdp-ship');
  box.classList.toggle('is-free', remaining <= 0);
  text.innerHTML = remaining <= 0
    ? '<strong>Free shipping</strong> on this order.'
    : `Add <strong>${money(remaining)}</strong> more for free shipping.`;
  document.getElementById('pdp-meter-fill').style.width = Math.min(100, (withThis / FREE_SHIPPING_THRESHOLD) * 100) + '%';
}

function syncGallery() {
  const total = document.querySelectorAll('#pdp-track .pdp-slide').length || 1;
  document.getElementById('pdp-counter').textContent = `${currentImageIndex + 1} of ${total}`;
  document.getElementById('pdp-prev').disabled = currentImageIndex === 0;
  document.getElementById('pdp-next').disabled = currentImageIndex >= total - 1;
  document.querySelectorAll('#thumbnails .thumb').forEach((t, i) => {
    t.classList.toggle('active', i === currentImageIndex);
    t.setAttribute('aria-pressed', String(i === currentImageIndex));
  });
}

function updateMainImage() {
  const track = document.getElementById('pdp-track');
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  track.scrollTo({ left: currentImageIndex * track.clientWidth, behavior });
  syncGallery();
}

function selectImage(index) {
  const total = document.querySelectorAll('#pdp-track .pdp-slide').length;
  currentImageIndex = Math.max(0, Math.min(total - 1, index));
  updateMainImage();
}

function stepImage(delta) {
  selectImage(currentImageIndex + delta);
}

function selectSize(size) {
  selectedSize = size;
  document.querySelectorAll('#size-options .size-btn').forEach(btn => {
    const on = btn.dataset.size === size;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-checked', String(on));
  });
  const conv = SIZE_CHART[size];
  document.getElementById('size-picked').textContent = conv ? `: ${size} · UK ${conv.uk} · US ${conv.us}` : `: ${size}`;
  document.getElementById('size-error').textContent = '';
  document.getElementById('size-block').classList.remove('has-error');
  updateCta();
}

function selectColor(name, el) {
  selectedColor = name;
  document.querySelectorAll('#color-options .color-btn').forEach(button => {
    button.classList.toggle('active', button === el);
    button.setAttribute('aria-checked', String(button === el));
  });
  document.getElementById('color-name').textContent = name;
}

function changeQty(delta) {
  selectedQty = Math.max(1, Math.min(10, selectedQty + delta));
  document.getElementById('qty-value').textContent = selectedQty;
  document.getElementById('qty-value').setAttribute('aria-label', `Quantity: ${selectedQty}`);
  updateCta();
  updateShipMeter();
}

function openAccordion(id) {
  const el = document.getElementById(id);
  el.open = true;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.querySelector('summary').focus({ preventScroll: true });
}

function flagMissingSize() {
  const block = document.getElementById('size-block');
  document.getElementById('size-error').textContent = 'Choose your size to add this pair to your cart.';
  block.classList.remove('has-error');
  void block.offsetWidth; // restart the shake animation
  block.classList.add('has-error');
  block.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const first = block.querySelector('.size-btn');
  if (first) first.focus({ preventScroll: true });
}

function stickyAdd() {
  if (!selectedSize) { flagMissingSize(); return; }
  addToCart();
}

function updateStickyBar() {
  const sticky = document.getElementById('pdp-sticky');
  const productVisible = document.getElementById('view-product').classList.contains('active');
  const actions = document.getElementById('pdp-actions');
  const show = productVisible && actions.getBoundingClientRect().bottom < 0;
  if (sticky.classList.contains('is-visible') === show) return;
  sticky.classList.toggle('is-visible', show);
  sticky.setAttribute('aria-hidden', String(!show));
  document.getElementById('pdp-sticky-cta').tabIndex = show ? 0 : -1;
}

function watchStickyBar() {
  if (pdpObserver) return;
  pdpObserver = true;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; updateStickyBar(); });
  }, { passive: true });
}

function toggleWishlist() {
  if (!currentProduct) return;
  toggleProductWishlist(currentProduct.id);
}

/* ===== Cart ===== */
function addToCart() {
  if (!currentProduct) return;
  if (!selectedSize) {
    flagMissingSize();
    return;
  }

  addProductToCart(currentProduct, selectedSize, selectedColor, selectedQty);
  updateCta('added');
  clearTimeout(ctaResetTimer);
  ctaResetTimer = setTimeout(() => updateCta(), 2000);
}

function addProductToCart(product, size, color, qty) {
  const key = product.id + '-' + size + '-' + (color || '');
  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      key: key,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || '',
      size,
      color,
      qty
    });
  }

  saveCart();
  updateCartUI();
  showToast('Added to cart');
  openCart();
}

function openQuickAdd(productId) {
  quickAddProduct = products.find((product) => product.id === productId);
  if (!quickAddProduct) return;
  quickAddSize = null;
  quickAddColor = quickAddProduct.colors[0]?.name || null;
  quickAddTrigger = document.activeElement;
  document.getElementById('quick-add-product').textContent = quickAddProduct.name;
  document.getElementById('quick-add-error').textContent = '';
  document.getElementById('quick-add-sizes').innerHTML = quickAddProduct.sizes.map((size) => `
    <button type="button" class="size-btn" aria-pressed="false" onclick="selectQuickAddSize('${size}')">${size}</button>
  `).join('');
  document.getElementById('quick-add-colors').innerHTML = quickAddProduct.colors.map((color) => `
    <button type="button" class="color-btn ${color.name === quickAddColor ? 'active' : ''}" style="background:${color.hex}" aria-label="${color.name}" aria-pressed="${color.name === quickAddColor}" title="${color.name}" onclick="selectQuickAddColor('${color.name}')"></button>
  `).join('');
  document.getElementById('quick-add-modal').classList.remove('hidden');
  document.querySelector('#quick-add-sizes .size-btn')?.focus();
}

function selectQuickAddColor(name) {
  quickAddColor = name;
  document.querySelectorAll('#quick-add-colors .color-btn').forEach((button) => {
    const selected = button.getAttribute('aria-label') === name;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function selectQuickAddSize(size) {
  quickAddSize = size;
  document.querySelectorAll('#quick-add-sizes .size-btn').forEach((button) => {
    const selected = button.textContent === size;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.getElementById('quick-add-error').textContent = '';
}

function confirmQuickAdd() {
  if (!quickAddProduct) return;
  if (!quickAddSize) {
    document.getElementById('quick-add-error').textContent = 'Choose a size to continue.';
    document.querySelector('#quick-add-sizes .size-btn')?.focus();
    return;
  }
  addProductToCart(quickAddProduct, quickAddSize, quickAddColor, 1);
  closeQuickAdd();
}

function closeQuickAdd() {
  const modal = document.getElementById('quick-add-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  quickAddProduct = null;
  quickAddSize = null;
  quickAddColor = null;
  if (quickAddTrigger instanceof HTMLElement) quickAddTrigger.focus();
}

function removeFromCart(key) {
  cart = cart.filter(item => item.key !== key);
  saveCart();
  updateCartUI();
  showToast('Item removed');
}

function saveCart() {
  localStorage.setItem('soleCart', JSON.stringify(cart));
}

function updateCartUI() {
  updateShipMeter();
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cart-badge');
  const itemsEl = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const footerEl = document.getElementById('cart-footer');

  if (totalItems > 0) {
    badge.textContent = totalItems;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  if (cart.length === 0) {
    itemsEl.innerHTML = '';
    emptyEl.classList.remove('hidden');
    footerEl.classList.add('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  footerEl.classList.remove('hidden');

  itemsEl.innerHTML = cart.map(item => {
    const hasImg = item.image && item.image.trim() !== '';
    return `
      <div class="cart-item">
        <div class="cart-item-img">
          ${hasImg
            ? `<img src="${item.image}" alt="${item.name}">`
            : `<div class="img-placeholder">No image</div>`
          }
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-meta">Size ${item.size}${item.color ? ' · ' + item.color : ''} · $${item.price.toFixed(2)}</div>
          <div class="cart-item-quantity"><button type="button" onclick="changeCartQty('${item.key}', -1)" aria-label="Decrease ${item.name} quantity">−</button><span>${item.qty}</span><button type="button" onclick="changeCartQty('${item.key}', 1)" aria-label="Increase ${item.name} quantity">+</button><strong>$${(item.price * item.qty).toFixed(2)}</strong></div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.key}')" aria-label="Remove">×</button>
      </div>
    `;
  }).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cart-subtotal').textContent = '$' + subtotal.toFixed(2);
}

function changeCartQty(key, delta) {
  const item = cart.find((entry) => entry.key === key);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
}

function toggleCart() {
  if (cartOpen) closeCart();
  else openCart();
}

function openCart() {
  updateCartUI();
  document.getElementById('cart-dropdown').classList.remove('hidden');
  document.getElementById('cart-btn').setAttribute('aria-expanded', 'true');
  cartOpen = true;
}

function closeCart() {
  const dropdown = document.getElementById('cart-dropdown');
  const shouldRestoreFocus = dropdown.contains(document.activeElement);
  dropdown.classList.add('hidden');
  document.getElementById('cart-btn').setAttribute('aria-expanded', 'false');
  cartOpen = false;
  if (shouldRestoreFocus) document.getElementById('cart-btn').focus();
}

/* ===== Checkout ===== */
function openCheckout() {
  if (cart.length === 0) return;
  closeCart();
  renderCheckoutSummary();
  showView('checkout');
}

function renderCheckoutSummary() {
  const itemsEl = document.getElementById('checkout-items');
  itemsEl.innerHTML = cart.map(item => {
    const hasImg = item.image && item.image.trim() !== '';
    return `
      <div class="checkout-item">
        <div class="checkout-item-img">
          ${hasImg
            ? `<img src="${item.image}" alt="${item.name}">`
            : `<div class="img-placeholder" style="font-size:0.6rem;">No img</div>`
          }
        </div>
        <div>
          <div class="checkout-item-name">${item.name}</div>
          <div class="checkout-item-meta">Size ${item.size}${item.color ? ' · ' + item.color : ''} × ${item.qty}</div>
        </div>
        <div class="checkout-item-price">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
    `;
  }).join('');

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 150 ? 0 : 9.99;
  const total = subtotal + shipping;

  document.getElementById('checkout-subtotal').textContent = '$' + subtotal.toFixed(2);
  document.getElementById('checkout-shipping').textContent = shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2);
  document.getElementById('checkout-total').textContent = '$' + total.toFixed(2);
}

function placeOrder(e) {
  e.preventDefault();
  if (cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 150 ? 0 : 9.99;
  const total = subtotal + shipping;

  document.getElementById('order-message').textContent =
    `This demo recorded ${totalItems} item${totalItems > 1 ? 's' : ''} for $${total.toFixed(2)}. No payment was taken and no order was sent.`;

  cart = [];
  saveCart();
  updateCartUI();
  document.getElementById('checkout-form').reset();
  document.getElementById('order-modal').classList.remove('hidden');
  document.querySelector('#order-modal button').focus();
}

function closeOrderModal() {
  const modal = document.getElementById('order-modal');
  if (modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  showView('home');
  document.getElementById('cart-btn').focus();
}

/* ===== Toast ===== */
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.classList.add('hidden'), 300);
  }, 2200);
}
