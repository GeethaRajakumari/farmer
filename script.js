/**
 * ============================================================
 * FARMDIRECT — script.js
 * A complete vanilla JS application for Farmers Market Direct Connect
 * ============================================================
 */

'use strict';

/* ============================================================
   SECTION 1 — DATA STORE (Seed Data + LocalStorage)
   ============================================================ */

const PRODUCTS_DATA = [
  { id: 1, name: 'Heirloom Tomatoes', category: 'vegetables', emoji: '🍅', price: 4.99, unit: 'lb', farmerId: 1, farmer: 'Green Acres Farm', rating: 4.8, reviews: 124, badge: 'organic', desc: 'Sun-ripened heirloom tomatoes bursting with flavor. Grown without pesticides in rich composted soil. Perfect for salads, sauces, and sandwiches.' },
  { id: 2, name: 'Fresh Broccoli', category: 'vegetables', emoji: '🥦', price: 2.49, unit: 'head', farmerId: 2, farmer: 'Valley View Farm', rating: 4.6, reviews: 89, badge: null, desc: 'Crisp, dark green broccoli heads harvested fresh daily. High in vitamins C and K. Great for stir-fries or steaming.' },
  { id: 3, name: 'Fuji Apples', category: 'fruits', emoji: '🍎', price: 3.99, unit: 'lb', farmerId: 3, farmer: 'Orchard Hill', rating: 4.9, reviews: 201, badge: 'organic', desc: 'Crisp, sweet Fuji apples from our century-old orchard. Certified organic, hand-picked at peak ripeness. Perfect for eating fresh or baking.' },
  { id: 4, name: 'Sweet Corn', category: 'vegetables', emoji: '🌽', price: 0.99, unit: 'ear', farmerId: 1, farmer: 'Green Acres Farm', rating: 4.7, reviews: 156, badge: 'new', desc: 'Just-picked sweet corn with tender, juicy kernels. At its sweetest when cooked within hours of harvest. A summer staple.' },
  { id: 5, name: 'Farm Fresh Eggs', category: 'dairy', emoji: '🥚', price: 6.49, unit: 'dozen', farmerId: 4, farmer: 'Happy Hen Hollow', rating: 5.0, reviews: 312, badge: 'organic', desc: 'Free-range eggs from hens that roam green pastures. Rich, golden yolks with deep flavor from a natural diet. Certified humane.' },
  { id: 6, name: 'Raw Honey', category: 'honey', emoji: '🍯', price: 12.99, unit: 'jar', farmerId: 5, farmer: 'Beekeeper Bob\'s', rating: 4.9, reviews: 98, badge: null, desc: 'Unfiltered, raw honey from our local wildflower meadows. Naturally crystallized, packed with enzymes and antioxidants. No heat processing.' },
  { id: 7, name: 'Fresh Strawberries', category: 'fruits', emoji: '🍓', price: 5.99, unit: 'pint', farmerId: 3, farmer: 'Orchard Hill', rating: 4.8, reviews: 177, badge: 'sale', desc: 'Sun-kissed strawberries picked at peak ripeness. Sweet, aromatic, and bright red all the way through. Great for jams, desserts, or fresh eating.' },
  { id: 8, name: 'Whole Milk', category: 'dairy', emoji: '🥛', price: 4.29, unit: 'gallon', farmerId: 6, farmer: 'Meadow Creek Dairy', rating: 4.7, reviews: 143, badge: null, desc: 'Non-homogenized whole milk from grass-fed Jersey cows. Cream rises naturally to the top. Pasteurized on the farm daily.' },
  { id: 9, name: 'Purple Carrots', category: 'vegetables', emoji: '🥕', price: 3.49, unit: 'bunch', farmerId: 2, farmer: 'Valley View Farm', rating: 4.5, reviews: 62, badge: 'organic', desc: 'Striking purple and orange heirloom carrots with an earthy-sweet flavor. Packed with anthocyanins. Great raw or roasted.' },
  { id: 10, name: 'Russet Potatoes', category: 'vegetables', emoji: '🥔', price: 2.99, unit: '5 lb bag', farmerId: 1, farmer: 'Green Acres Farm', rating: 4.4, reviews: 88, badge: null, desc: 'Classic Idaho russets with fluffy interiors and earthy skins. Perfect for baking, mashing, or frying. Stored in root cellars for peak quality.' },
  { id: 11, name: 'Fresh Basil', category: 'herbs', emoji: '🌿', price: 1.99, unit: 'bunch', farmerId: 7, farmer: 'Herb Haven', rating: 4.8, reviews: 74, badge: 'new', desc: 'Fragrant Genovese basil bunches harvested same-morning. Essential for pesto, Caprese salads, and pasta dishes. Grown in rich organic soil.' },
  { id: 12, name: 'Wheat Berries', category: 'grains', emoji: '🌾', price: 4.49, unit: 'lb', farmerId: 8, farmer: 'Prairie Fields', rating: 4.6, reviews: 55, badge: 'organic', desc: 'Whole grain wheat berries from our dry-farmed fields. Nutty, chewy, and packed with fiber. Mill into flour or cook as a whole grain.' },
  { id: 13, name: 'Peaches', category: 'fruits', emoji: '🍑', price: 4.99, unit: 'lb', farmerId: 3, farmer: 'Orchard Hill', rating: 4.9, reviews: 134, badge: null, desc: 'Tree-ripened summer peaches so juicy you\'ll need a napkin. Sweet floral aroma, tender flesh. Perfect for cobblers, jams, or simply eating fresh.' },
  { id: 14, name: 'Aged Cheddar', category: 'dairy', emoji: '🧀', price: 9.99, unit: 'lb', farmerId: 6, farmer: 'Meadow Creek Dairy', rating: 4.8, reviews: 91, badge: null, desc: 'Sharp cheddar aged 12 months in our on-farm cheese cave. Complex, tangy flavor with crystalline texture. Made from 100% grass-fed milk.' },
  { id: 15, name: 'Mixed Greens', category: 'vegetables', emoji: '🥬', price: 3.99, unit: 'bag', farmerId: 7, farmer: 'Herb Haven', rating: 4.7, reviews: 109, badge: 'organic', desc: 'A colorful blend of arugula, spinach, mâche, and micro-greens. Harvested at the baby leaf stage for maximum tenderness and nutrition.' },
  { id: 16, name: 'Blueberries', category: 'fruits', emoji: '🫐', price: 6.99, unit: 'pint', farmerId: 3, farmer: 'Orchard Hill', rating: 5.0, reviews: 218, badge: 'organic', desc: 'Plump, sweet blueberries from our high-bush plants. Certified organic, never sprayed. Packed with antioxidants. Freeze well for year-round use.' },
];

const FARMERS_DATA = [
  { id: 1, name: 'Green Acres Farm', owner: 'Robert & Mary Johnson', location: 'Sonoma, CA', emoji: '👨‍🌾', type: 'Vegetable Farm', tags: ['Vegetables', 'Organic', 'CSA Box'], products: 24, rating: 4.8, acres: 45, bio: 'Three generations of farming in the Sonoma Valley. We grow over 60 varieties of vegetables using biodynamic principles.' },
  { id: 2, name: 'Valley View Farm', owner: 'Carlos Mendez', location: 'Fresno, CA', emoji: '🧑‍🌾', type: 'Mixed Farm', tags: ['Vegetables', 'Grains'], products: 18, rating: 4.6, acres: 120, bio: 'Family farm serving the Central Valley since 1978. We\'re proud to grow diverse crops sustainably.' },
  { id: 3, name: 'Orchard Hill', owner: 'Sarah & Tom Pierce', location: 'Sebastopol, CA', emoji: '👩‍🌾', type: 'Fruit Orchard', tags: ['Fruits', 'Organic', 'Heirloom'], products: 32, rating: 4.9, acres: 78, bio: 'Our century-old orchard grows over 80 varieties of heirloom apples, pears, and stone fruits.' },
  { id: 4, name: 'Happy Hen Hollow', owner: 'Grace Kim', location: 'Petaluma, CA', emoji: '🐔', type: 'Poultry Farm', tags: ['Eggs', 'Free-Range', 'Humane'], products: 6, rating: 5.0, acres: 20, bio: 'Our 500 hens live their best lives on pasture, rotating through fresh grass daily. We believe happy hens lay better eggs.' },
  { id: 5, name: 'Beekeeper Bob\'s', owner: 'Bob Thornton', location: 'Napa, CA', emoji: '🐝', type: 'Apiary', tags: ['Honey', 'Wildflower', 'Raw'], products: 8, rating: 4.9, acres: 5, bio: 'We tend 200+ hives across Napa Valley\'s wildflower meadows. Our raw, unfiltered honey captures the terroir of the season.' },
  { id: 6, name: 'Meadow Creek Dairy', owner: 'The Dubois Family', location: 'Marin County, CA', emoji: '🐄', type: 'Dairy Farm', tags: ['Dairy', 'Grass-Fed', 'Artisan'], products: 12, rating: 4.7, acres: 200, bio: 'Multigenerational dairy in the lush Marin hills. Our Jersey cows graze on coastal grasses, producing rich, flavorful milk.' },
  { id: 7, name: 'Herb Haven', owner: 'Amara Osei', location: 'Santa Cruz, CA', emoji: '🌱', type: 'Herb Garden', tags: ['Herbs', 'Greens', 'Organic'], products: 15, rating: 4.8, acres: 8, bio: 'A specialty micro-farm focused on culinary and medicinal herbs. We supply restaurants and home cooks with the freshest possible greens.' },
  { id: 8, name: 'Prairie Fields', owner: 'Jake & Lily Chen', location: 'Sacramento, CA', emoji: '🌾', type: 'Grain Farm', tags: ['Grains', 'Wheat', 'Heritage'], products: 10, rating: 4.6, acres: 350, bio: 'We grow heritage grains the way they were meant to be grown—in healthy soil, without synthetic inputs. Proud to be organic certified.' },
];

const TESTIMONIALS_DATA = [
  { name: 'Maria G.', role: 'Regular Customer', emoji: '👩', stars: 5, text: 'FarmDirect has completely changed how my family eats. I know exactly where our food comes from, and the quality is incomparable to anything at the supermarket.' },
  { name: 'David L.', role: 'Chef & Restaurant Owner', emoji: '👨‍🍳', stars: 5, text: 'As a chef, freshness is everything. My produce arrives within hours of harvest. My dishes have genuinely improved since discovering this platform.' },
  { name: 'Sophie R.', role: 'Health Enthusiast', emoji: '👩‍💻', stars: 4, text: 'Love that I can filter by organic and read exactly how each farm operates. Feels so much more transparent than anything else I\'ve tried.' },
  { name: 'James T.', role: 'Farmer via FarmDirect', emoji: '👨‍🌾', stars: 5, text: 'Finally, a platform that lets me connect directly with customers who value what I do. My income has grown 40% since joining FarmDirect.' },
  { name: 'Priya K.', role: 'Mom of Three', emoji: '👩', stars: 5, text: 'My kids are actually excited to eat vegetables now that they know where they come from! The educational aspect has been amazing for our family.' },
  { name: 'Omar B.', role: 'Food Blogger', emoji: '🧑', stars: 4, text: 'The variety is incredible. Heirloom tomatoes, heritage grains, raw honey — all in one place. FarmDirect is my secret weapon for content.' },
];

/* ── LocalStorage Helpers ── */
const LS = {
  get: (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch { console.warn('LocalStorage unavailable'); } },
  remove: (key) => { try { localStorage.removeItem(key); } catch {} },
};

/* ── App State ── */
const state = {
  currentUser: LS.get('fd_user') || null,
  cart: LS.get('fd_cart') || [],
  orders: LS.get('fd_orders') || [],
  activeCategory: 'all',
  searchQuery: '',
  sortBy: 'default',
  visibleProducts: 8,
  farmers: LS.get('fd_farmers') || [...FARMERS_DATA],
  products: LS.get('fd_products') || [...PRODUCTS_DATA],
};

/* ============================================================
   SECTION 2 — UTILITIES
   ============================================================ */

/** Show a toast notification */
function notify(message, type = 'success', duration = 3500) {
  const container = document.getElementById('notification-container');
  const el = document.createElement('div');
  el.className = `notification ${type}`;
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  el.innerHTML = `<span>${icons[type] || '✅'}</span> <span>${message}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('fade-out');
    el.addEventListener('animationend', () => el.remove());
  }, duration);
}

/** Format a price number to $ string */
function fmt(n) { return '$' + parseFloat(n).toFixed(2); }

/** Generate a star rating string */
function stars(r) {
  const full = Math.floor(r), half = r % 1 >= 0.5;
  return '⭐'.repeat(full) + (half ? '✨' : '') + ` (${r})`;
}

/** Debounce helper */
function debounce(fn, ms) {
  let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

/** Animated counter for hero stats */
function animateCounter(el, target) {
  let start = 0;
  const duration = 2000;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString() + (target >= 1000 ? '+' : '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ============================================================
   SECTION 3 — AUTH
   ============================================================ */

function loginUser(user) {
  state.currentUser = user;
  LS.set('fd_user', user);
  updateAuthUI();
}

function logout() {
  state.currentUser = null;
  LS.remove('fd_user');
  updateAuthUI();
  notify('You\'ve been logged out. See you soon! 👋');
  document.getElementById('user-dropdown').classList.add('hidden');
}

function updateAuthUI() {
  const authNav = document.getElementById('auth-nav');
  const userNav = document.getElementById('user-nav');
  if (state.currentUser) {
    authNav.classList.add('hidden');
    userNav.classList.remove('hidden');
    const av = document.getElementById('user-avatar-nav');
    av.textContent = state.currentUser.fname ? state.currentUser.fname[0].toUpperCase() : '👤';
    av.title = `${state.currentUser.fname} ${state.currentUser.lname}`;
  } else {
    authNav.classList.remove('hidden');
    userNav.classList.add('hidden');
  }
}

function toggleDropdown() {
  document.getElementById('user-dropdown').classList.toggle('hidden');
}

/* ── Login Form ── */
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('l-email');
  const password = document.getElementById('l-password');
  let valid = true;

  if (!validateEmail(email.value)) {
    showError(email, 'l-email-error', 'Please enter a valid email address');
    valid = false;
  } else clearError(email, 'l-email-error');

  if (password.value.length < 6) {
    showError(password, 'l-password-error', 'Password must be at least 6 characters');
    valid = false;
  } else clearError(password, 'l-password-error');

  if (!valid) return;

  // Check against stored users
  const users = LS.get('fd_users') || [];
  const user = users.find(u => u.email === email.value && u.password === password.value);

  if (user) {
    loginUser(user);
    closeModal('login-modal');
    notify(`Welcome back, ${user.fname}! 🌿`);
    e.target.reset();
  } else {
    // Demo mode: create a guest session
    loginUser({ fname: 'Guest', lname: 'User', email: email.value, password: password.value });
    closeModal('login-modal');
    notify(`Welcome, Guest! 🌿 (Demo mode — any password works)`);
    e.target.reset();
  }
});

/* ── Signup Form ── */
document.getElementById('signup-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const fname = document.getElementById('s-fname');
  const lname = document.getElementById('s-lname');
  const email = document.getElementById('s-email');
  const password = document.getElementById('s-password');
  const confirm = document.getElementById('s-confirm');
  const terms = document.getElementById('s-terms');
  let valid = true;

  if (fname.value.trim().length < 2) {
    showError(fname, 's-fname-error', 'First name must be at least 2 characters'); valid = false;
  } else clearError(fname, 's-fname-error');

  if (lname.value.trim().length < 2) {
    showError(lname, 's-lname-error', 'Last name must be at least 2 characters'); valid = false;
  } else clearError(lname, 's-lname-error');

  if (!validateEmail(email.value)) {
    showError(email, 's-email-error', 'Please enter a valid email address'); valid = false;
  } else clearError(email, 's-email-error');

  const pwStrength = getPasswordStrength(password.value);
  if (password.value.length < 8) {
    showError(password, 's-password-error', 'Password must be at least 8 characters'); valid = false;
  } else clearError(password, 's-password-error');

  if (password.value !== confirm.value) {
    showError(confirm, 's-confirm-error', 'Passwords do not match'); valid = false;
  } else clearError(confirm, 's-confirm-error');

  if (!terms.checked) {
    document.getElementById('s-terms-error').textContent = 'You must accept the Terms of Service'; valid = false;
  } else document.getElementById('s-terms-error').textContent = '';

  if (!valid) return;

  const newUser = {
    id: Date.now(),
    fname: fname.value.trim(),
    lname: lname.value.trim(),
    email: email.value.trim(),
    password: password.value,
    joined: new Date().toLocaleDateString(),
  };

  const users = LS.get('fd_users') || [];
  if (users.find(u => u.email === newUser.email)) {
    showError(email, 's-email-error', 'An account with this email already exists');
    return;
  }
  users.push(newUser);
  LS.set('fd_users', users);

  loginUser(newUser);
  closeModal('signup-modal');
  notify(`Welcome to FarmDirect, ${newUser.fname}! 🌿`);
  e.target.reset();
});

/* ── Farmer Registration ── */
document.getElementById('farmer-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = [
    { id: 'f-name', errId: 'f-name-error', msg: 'Farm name is required', check: v => v.trim().length >= 2 },
    { id: 'f-owner', errId: 'f-owner-error', msg: 'Owner name is required', check: v => v.trim().length >= 2 },
    { id: 'f-phone', errId: 'f-phone-error', msg: 'Valid phone number required', check: v => /^[\d\s\+\-\(\)]{7,}$/.test(v) },
    { id: 'f-location', errId: 'f-location-error', msg: 'Location is required', check: v => v.trim().length >= 2 },
    { id: 'f-acres', errId: 'f-acres-error', msg: 'Farm size must be a positive number', check: v => parseFloat(v) > 0 },
    { id: 'f-type', errId: 'f-type-error', msg: 'Please select a farm type', check: v => v !== '' },
    { id: 'f-bio', errId: 'f-bio-error', msg: 'Please write a brief farm description (min 20 chars)', check: v => v.trim().length >= 20 },
  ];

  let valid = true;
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    if (!f.check(el.value)) { showError(el, f.errId, f.msg); valid = false; }
    else clearError(el, f.errId);
  });

  if (!valid) return;

  const farmData = {
    id: Date.now(),
    name: document.getElementById('f-name').value.trim(),
    owner: document.getElementById('f-owner').value.trim(),
    location: document.getElementById('f-location').value.trim(),
    emoji: '🌾',
    type: document.getElementById('f-type').value,
    tags: [document.getElementById('f-type').value, document.getElementById('f-organic').checked ? 'Organic' : null].filter(Boolean),
    products: 0,
    rating: 4.5,
    acres: parseFloat(document.getElementById('f-acres').value),
    bio: document.getElementById('f-bio').value.trim(),
  };

  state.farmers.unshift(farmData);
  LS.set('fd_farmers', state.farmers);
  renderFarmers();
  closeModal('farmer-modal');
  notify('Your farm has been registered! 🌾 Welcome to FarmDirect!');
  e.target.reset();
});

/* ── Password Strength ── */
document.getElementById('s-password').addEventListener('input', (e) => {
  const strength = getPasswordStrength(e.target.value);
  const bar = document.querySelector('.pw-bar');
  const colors = ['', '#e74c3c', '#f39c12', '#f1c40f', '#2ecc71', '#27ae60'];
  bar.style.width = (strength * 20) + '%';
  bar.style.background = colors[strength];
});

function getPasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

/* ── Form Validation Helpers ── */
function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

function showError(inputEl, errId, message) {
  inputEl.classList.add('invalid');
  inputEl.classList.remove('valid');
  document.getElementById(errId).textContent = message;
}

function clearError(inputEl, errId) {
  inputEl.classList.remove('invalid');
  inputEl.classList.add('valid');
  document.getElementById(errId).textContent = '';
}

/* ── Toggle Password Visibility ── */
function togglePw(inputId) {
  const el = document.getElementById(inputId);
  el.type = el.type === 'password' ? 'text' : 'password';
}

/* ============================================================
   SECTION 4 — MODALS
   ============================================================ */

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
  document.getElementById(id.replace('-modal', '-overlay')).classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  document.getElementById(id.replace('-modal', '-overlay')).classList.add('hidden');
  document.body.style.overflow = '';
}

function switchModal(fromId, toId) {
  closeModal(fromId);
  setTimeout(() => openModal(toId), 150);
}

// Close modals on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ['login-modal', 'signup-modal', 'farmer-modal', 'product-modal'].forEach(id => {
      if (!document.getElementById(id).classList.contains('hidden')) closeModal(id);
    });
    closeDashboard();
    closeCart();
  }
});

/* ============================================================
   SECTION 5 — PRODUCTS
   ============================================================ */

function getFilteredProducts() {
  let list = [...state.products];

  // Category filter
  if (state.activeCategory !== 'all') {
    list = list.filter(p => p.category === state.activeCategory);
  }

  // Search filter
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.farmer.toLowerCase().includes(q) ||
      (p.desc && p.desc.toLowerCase().includes(q))
    );
  }

  // Sort
  switch (state.sortBy) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'name-asc': list.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'rating-desc': list.sort((a, b) => b.rating - a.rating); break;
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const noResults = document.getElementById('no-results');
  const loadMore = document.getElementById('load-more-btn');
  const list = getFilteredProducts();
  const visible = list.slice(0, state.visibleProducts);

  if (list.length === 0) {
    grid.innerHTML = '';
    noResults.classList.remove('hidden');
    loadMore.parentElement.classList.add('hidden');
    return;
  }

  noResults.classList.add('hidden');
  loadMore.parentElement.classList.remove('hidden');
  loadMore.disabled = visible.length >= list.length;
  loadMore.textContent = visible.length >= list.length ? 'All products shown' : 'Load More Products';

  grid.innerHTML = visible.map((p, i) => `
    <article class="product-card reveal" style="animation-delay:${(i % 4) * 0.08}s" onclick="openProductModal(${p.id})">
      <div class="product-img">
        <span>${p.emoji}</span>
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge.charAt(0).toUpperCase() + p.badge.slice(1)}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-farmer">🌾 ${p.farmer}</div>
        <div class="product-meta">
          <div>
            <span class="product-price">${fmt(p.price)}</span>
            <span class="product-unit"> / ${p.unit}</span>
          </div>
          <div class="product-rating">⭐ ${p.rating} <span style="color:var(--text-muted)">(${p.reviews})</span></div>
        </div>
        <div class="product-actions">
          <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); openProductModal(${p.id})">Details</button>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${p.id})">Add to Cart 🛒</button>
        </div>
      </div>
    </article>
  `).join('');

  // Trigger reveal animations
  setTimeout(() => {
    document.querySelectorAll('.product-card.reveal').forEach(el => {
      observer.observe(el);
    });
  }, 50);
}

function openProductModal(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;

  const content = document.getElementById('product-modal-content');
  content.innerHTML = `
    <div class="product-detail">
      <div class="product-detail-img">${p.emoji}</div>
      <div class="product-detail-info">
        <div class="product-category">${p.category}</div>
        <h2>${p.name}</h2>
        <div class="product-rating" style="margin-bottom:12px">⭐ ${p.rating} · ${p.reviews} reviews</div>
        <div class="product-detail-price">${fmt(p.price)} <span style="font-size:0.9rem;color:var(--text-muted);font-family:var(--font-body);font-weight:400">per ${p.unit}</span></div>
        <p class="product-detail-desc">${p.desc || 'Fresh, locally grown produce from ' + p.farmer + '.'}</p>
        <div class="contact-item" style="margin-bottom:16px">🌾 <span><strong>${p.farmer}</strong></span></div>
        <div class="qty-selector">
          <label>Quantity:</label>
          <div class="qty-control">
            <button class="qty-btn" onclick="changeModalQty(-1)">−</button>
            <span class="qty-num" id="modal-qty">1</span>
            <button class="qty-btn" onclick="changeModalQty(1)">+</button>
          </div>
        </div>
        <div class="product-actions" style="border:none;padding:0">
          <button class="btn btn-primary btn-full" onclick="addToCartWithQty(${p.id})">Add to Cart 🛒</button>
        </div>
      </div>
    </div>
  `;

  openModal('product-modal');
}

function changeModalQty(delta) {
  const el = document.getElementById('modal-qty');
  const current = parseInt(el.textContent) || 1;
  el.textContent = Math.max(1, Math.min(99, current + delta));
}

function addToCartWithQty(productId) {
  const qty = parseInt(document.getElementById('modal-qty')?.textContent) || 1;
  for (let i = 0; i < qty; i++) addToCart(productId, false);
  closeModal('product-modal');
  updateCartUI();
  notify(`Added to cart! 🛒`);
}

/* ── Categories ── */
document.querySelectorAll('.cat-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeCategory = btn.dataset.cat;
    state.visibleProducts = 8;
    renderProducts();
  });
});

/* ── Search ── */
const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');

searchInput.addEventListener('input', debounce((e) => {
  state.searchQuery = e.target.value;
  searchClear.classList.toggle('hidden', !e.target.value);
  state.visibleProducts = 8;
  renderProducts();
}, 300));

searchClear.addEventListener('click', () => {
  searchInput.value = '';
  state.searchQuery = '';
  searchClear.classList.add('hidden');
  renderProducts();
  searchInput.focus();
});

/* ── Sort ── */
document.getElementById('sort-select').addEventListener('change', (e) => {
  state.sortBy = e.target.value;
  renderProducts();
});

/* ── Load More ── */
document.getElementById('load-more-btn').addEventListener('click', () => {
  state.visibleProducts += 8;
  renderProducts();
});

/* ============================================================
   SECTION 6 — FARMERS
   ============================================================ */

function renderFarmers() {
  const grid = document.getElementById('farmers-grid');
  grid.innerHTML = state.farmers.map((f, i) => `
    <div class="farmer-card reveal" style="animation-delay:${(i % 4) * 0.1}s">
      <div class="farmer-avatar">${f.emoji}</div>
      <div class="farmer-name">${f.name}</div>
      <div class="farmer-location">📍 ${f.location}</div>
      <div class="farmer-tags">
        ${f.tags.map(t => `<span class="farmer-tag">${t}</span>`).join('')}
      </div>
      <div class="farmer-stats">
        <div class="farmer-stat">
          <div class="farmer-stat-num">${f.products}</div>
          <div class="farmer-stat-label">Products</div>
        </div>
        <div class="farmer-stat">
          <div class="farmer-stat-num">⭐ ${f.rating}</div>
          <div class="farmer-stat-label">Rating</div>
        </div>
        <div class="farmer-stat">
          <div class="farmer-stat-num">${f.acres}</div>
          <div class="farmer-stat-label">Acres</div>
        </div>
      </div>
      <button class="btn btn-outline btn-sm btn-full" onclick="viewFarmerProducts(${f.id})">View Products</button>
    </div>
  `).join('');

  setTimeout(() => {
    document.querySelectorAll('.farmer-card.reveal').forEach(el => observer.observe(el));
  }, 50);
}

function viewFarmerProducts(farmerId) {
  const farmer = state.farmers.find(f => f.id === farmerId);
  if (!farmer) return;

  // Filter products to this farmer and scroll to products
  state.activeCategory = 'all';
  state.searchQuery = farmer.name;
  document.getElementById('search-input').value = farmer.name;
  document.getElementById('search-clear').classList.remove('hidden');

  document.querySelectorAll('.cat-chip').forEach(b => b.classList.remove('active'));
  document.querySelector('.cat-chip[data-cat="all"]').classList.add('active');

  renderProducts();

  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================
   SECTION 7 — TESTIMONIALS
   ============================================================ */

function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  grid.innerHTML = TESTIMONIALS_DATA.map((t, i) => `
    <div class="testimonial-card reveal" style="animation-delay:${(i % 3) * 0.1}s">
      <div class="testimonial-stars">${'⭐'.repeat(t.stars)}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.emoji}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ============================================================
   SECTION 8 — CART
   ============================================================ */

function addToCart(productId, showNotif = true) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...product, qty: 1 });
  }

  LS.set('fd_cart', state.cart);
  updateCartUI();
  if (showNotif) notify(`${product.emoji} ${product.name} added to cart!`);
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.id !== productId);
  LS.set('fd_cart', state.cart);
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { LS.set('fd_cart', state.cart); updateCartUI(); }
}

function clearCart() {
  if (state.cart.length === 0) { notify('Cart is already empty', 'warning'); return; }
  state.cart = [];
  LS.set('fd_cart', state.cart);
  updateCartUI();
  notify('Cart cleared 🗑️', 'info');
}

function checkout() {
  if (state.cart.length === 0) { notify('Your cart is empty!', 'warning'); return; }
  if (!state.currentUser) {
    closeCart();
    setTimeout(() => openModal('login-modal'), 300);
    notify('Please sign in to checkout', 'warning');
    return;
  }

  // Simulate order placement
  const order = {
    id: 'ORD-' + Date.now().toString().slice(-6),
    items: [...state.cart],
    total: getCartTotal(),
    date: new Date().toLocaleDateString(),
    status: 'Processing',
  };

  state.orders.unshift(order);
  LS.set('fd_orders', state.orders);
  clearCart();
  closeCart();
  notify(`Order ${order.id} placed! 🎉 Total: ${fmt(order.total)}`);
}

function getCartTotal() {
  return state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function updateCartUI() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = count;

  const itemsEl = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const footerEl = document.getElementById('cart-footer');

  if (state.cart.length === 0) {
    itemsEl.innerHTML = '';
    emptyEl.classList.remove('hidden');
    footerEl.classList.add('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  footerEl.classList.remove('hidden');

  itemsEl.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-icon">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-farmer">${item.farmer}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <div>
        <div class="cart-item-price">${fmt(item.price * item.qty)}</div>
        <div class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">✕</div>
      </div>
    </div>
  `).join('');

  document.getElementById('cart-total').textContent = fmt(getCartTotal());
}

function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('cart-btn').addEventListener('click', () => {
  if (document.getElementById('cart-sidebar').classList.contains('open')) closeCart();
  else openCart();
});

/* ============================================================
   SECTION 9 — DASHBOARD
   ============================================================ */

function showDashboard() {
  document.getElementById('user-dropdown').classList.add('hidden');
  document.getElementById('dashboard-panel').classList.remove('hidden');
  document.getElementById('dashboard-overlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  switchTab('overview');
}

function closeDashboard() {
  document.getElementById('dashboard-panel').classList.add('hidden');
  document.getElementById('dashboard-overlay').classList.add('hidden');
  document.body.style.overflow = '';
}

function switchTab(tab) {
  document.querySelectorAll('.dash-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });

  const content = document.getElementById('dashboard-content');
  const user = state.currentUser;

  if (tab === 'overview') {
    const totalSpent = state.orders.reduce((s, o) => s + o.total, 0);
    content.innerHTML = `
      <div class="dash-stats">
        <div class="dash-stat-card">
          <div class="dash-stat-big">${state.orders.length}</div>
          <div class="dash-stat-label">Total Orders</div>
        </div>
        <div class="dash-stat-card">
          <div class="dash-stat-big">${fmt(totalSpent)}</div>
          <div class="dash-stat-label">Total Spent</div>
        </div>
        <div class="dash-stat-card">
          <div class="dash-stat-big">${state.cart.length}</div>
          <div class="dash-stat-label">Items in Cart</div>
        </div>
      </div>
      <div class="dash-section-title">Recent Activity</div>
      ${state.orders.slice(0, 3).length > 0 ? state.orders.slice(0, 3).map(o => `
        <div class="order-item">
          <div class="order-icon">📦</div>
          <div class="order-info">
            <div class="order-name">Order #${o.id} — ${o.items.length} item(s)</div>
            <div class="order-date">${o.date} · ${fmt(o.total)}</div>
          </div>
          <div class="order-status">${o.status}</div>
        </div>
      `).join('') : '<p style="color:var(--text-muted)">No recent orders. Start shopping!</p>'}
    `;
  }

  if (tab === 'orders') {
    content.innerHTML = `
      <div class="dash-section-title">All Orders (${state.orders.length})</div>
      ${state.orders.length > 0 ? state.orders.map(o => `
        <div class="order-item">
          <div class="order-icon">📦</div>
          <div class="order-info">
            <div class="order-name">${o.id} — ${o.items.map(i => i.name).join(', ')}</div>
            <div class="order-date">${o.date} · ${fmt(o.total)}</div>
          </div>
          <div class="order-status">${o.status}</div>
        </div>
      `).join('') : '<p style="color:var(--text-muted)">No orders yet. Browse our market to get started!</p>'}
    `;
  }

  if (tab === 'profile') {
    content.innerHTML = `
      <div class="dash-section-title">Profile Information</div>
      <form class="profile-form" onsubmit="saveProfile(event)">
        <div class="form-row">
          <div class="form-group">
            <label>First Name</label>
            <input type="text" id="p-fname" value="${user?.fname || ''}" />
          </div>
          <div class="form-group">
            <label>Last Name</label>
            <input type="text" id="p-lname" value="${user?.lname || ''}" />
          </div>
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" id="p-email" value="${user?.email || ''}" />
        </div>
        <div class="form-group">
          <label>Member Since</label>
          <input type="text" value="${user?.joined || 'Today'}" disabled style="opacity:0.6" />
        </div>
        <button type="submit" class="btn btn-primary">Save Changes</button>
      </form>
    `;
  }
}

function saveProfile(e) {
  e.preventDefault();
  if (!state.currentUser) return;
  state.currentUser.fname = document.getElementById('p-fname').value;
  state.currentUser.lname = document.getElementById('p-lname').value;
  state.currentUser.email = document.getElementById('p-email').value;
  LS.set('fd_user', state.currentUser);
  updateAuthUI();
  notify('Profile updated! ✅');
}

/* ============================================================
   SECTION 10 — CONTACT FORM
   ============================================================ */

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = [
    { id: 'c-name', errId: 'c-name-error', msg: 'Name is required', check: v => v.trim().length >= 2 },
    { id: 'c-email', errId: 'c-email-error', msg: 'Valid email required', check: v => validateEmail(v) },
    { id: 'c-subject', errId: 'c-subject-error', msg: 'Subject is required', check: v => v.trim().length >= 3 },
    { id: 'c-message', errId: 'c-message-error', msg: 'Message must be at least 20 characters', check: v => v.trim().length >= 20 },
  ];

  let valid = true;
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    if (!f.check(el.value)) { showError(el, f.errId, f.msg); valid = false; }
    else clearError(el, f.errId);
  });

  if (!valid) return;

  // Save to localStorage
  const messages = LS.get('fd_messages') || [];
  messages.push({
    name: document.getElementById('c-name').value,
    email: document.getElementById('c-email').value,
    subject: document.getElementById('c-subject').value,
    message: document.getElementById('c-message').value,
    date: new Date().toISOString(),
  });
  LS.set('fd_messages', messages);

  e.target.reset();
  document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(el => el.classList.remove('valid'));
  notify('Message sent! We\'ll get back to you within 24 hours. 📨');
});

/* ── Newsletter ── */
document.getElementById('newsletter-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('nl-email');
  const errEl = document.getElementById('nl-error');
  if (!validateEmail(email.value)) {
    errEl.textContent = 'Please enter a valid email address';
    return;
  }
  errEl.textContent = '';
  const subs = LS.get('fd_newsletter') || [];
  if (!subs.includes(email.value)) {
    subs.push(email.value);
    LS.set('fd_newsletter', subs);
  }
  email.value = '';
  notify('Subscribed! You\'ll get weekly fresh updates 🌿');
});

/* ============================================================
   SECTION 11 — NAVBAR & SCROLL EFFECTS
   ============================================================ */

const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Navbar scroll class
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Active nav link tracking
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

/* ── Hamburger ── */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  const isOpen = navLinksEl.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  hamburger.querySelectorAll('span').forEach((s, i) => {
    if (isOpen) {
      if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
      if (i === 1) s.style.opacity = '0';
      if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      s.style.transform = '';
      s.style.opacity = '';
    }
  });
});

// Close nav on link click (mobile)
navLinksEl.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// Close dropdown on outside click
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('user-dropdown');
  if (!e.target.closest('.user-nav')) dropdown.classList.add('hidden');
});

/* ============================================================
   SECTION 12 — DARK MODE
   ============================================================ */

const themeToggle = document.getElementById('theme-toggle');
const savedTheme = LS.get('fd_theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  LS.set('fd_theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeToggle.querySelector('.theme-icon').textContent = theme === 'dark' ? '🌙' : '☀️';
}

/* ============================================================
   SECTION 13 — INTERSECTION OBSERVER (Scroll Animations)
   ============================================================ */

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

// Observe static reveal elements
document.querySelectorAll('.step-card, .testimonial-card, .contact-item').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Hero stat counter — triggered once on first entry
const heroSection = document.querySelector('.hero');
const counterObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll('.stat-num').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target));
    });
    counterObserver.disconnect();
  }
}, { threshold: 0.5 });
if (heroSection) counterObserver.observe(heroSection);

/* ============================================================
   SECTION 14 — SMOOTH SCROLL (nav links)
   ============================================================ */

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   SECTION 15 — INITIALIZE APP
   ============================================================ */

function init() {
  // Render all dynamic sections
  renderProducts();
  renderFarmers();
  renderTestimonials();
  updateCartUI();
  updateAuthUI();

  // Add reveal class to farmer and testimonial cards when rendered
  setTimeout(() => {
    document.querySelectorAll('.farmer-card, .testimonial-card').forEach(el => {
      observer.observe(el);
    });
  }, 200);

  console.log(
    '%c🌿 FarmDirect %c— Fresh From the Field\nBuilt with HTML, CSS, Vanilla JS\nPrompt by Ruben Hassid',
    'color:#2d5a27;font-size:1.2rem;font-weight:bold',
    'color:#7ab648;font-size:0.85rem'
  );
}

// Run on DOM ready
document.addEventListener('DOMContentLoaded', init);
