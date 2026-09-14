/* ==========================================================================
   COBALT E-COMMERCE SERVICES STORE - MULTI-PAGE & ANIMATION ENGINE
   ========================================================================== */

const SERVICES_DATA = [
  {
    id: 'social-media-posts',
    pageUrl: 'social-media-posts.html',
    title: 'تصميم وإدارة منشورات السوشيال ميديا',
    category: 'social',
    categoryName: 'السوشيال ميديا',
    badge: '⭐ مبيعات وتفاعل',
    delivery: '⚡ تسليم في 48 ساعة',
    rating: 4.95,
    reviewsCount: 64,
    image: 'assets/cobalt_social_cover_1787772934272.jpg',
    priceSAR: 199,
    oldPriceSAR: 350,
    shortDesc: 'تصاميم جرافيك وإدارة احترافية لكافة منصات التواصل لزيادة المبيعات والوصول للجمهور المستهدف.',
    deliverables: [
      'تصاميم مقاسات مخصصة (بوستات، ستوريز، ريلز)',
      'صياغة الكابشن والهاشتاجات النشطة الموجهة',
      'تسليم ملفات الجرافيك بدقة عالية PNG + قوالب التعديل'
    ],
    packageTypes: [
      { id: 'posts_4', name: '4 منشورات', priceSAR: 199 },
      { id: 'posts_8', name: '8 منشورات', priceSAR: 349 },
      { id: 'posts_12', name: '12 منشور', priceSAR: 480 }
    ],
    addons: []
  },
  {
    id: 'website-design',
    pageUrl: 'website-design.html',
    title: 'تصميم وتطوير المواقع الإلكترونية والشركات',
    category: 'web',
    categoryName: 'تصميم موقع إلكتروني',
    badge: '🚀 الأكثر طلباً للشركات',
    delivery: '⚡ تسليم في 5-7 أيام',
    rating: 4.97,
    reviewsCount: 54,
    image: 'assets/cobalt_web_cover_1787772997952.jpg',
    priceSAR: 1499,
    oldPriceSAR: 2400,
    shortDesc: 'تصميم مواقع تعريفية وصفحات هبوط عصرية سريعة، متجاوبة 100% مع كافة الجوالات ومجهزة بالكامل.',
    deliverables: [
      'تصميم عصري متجاوب 100% مع الجوال والشاشات المختلفة',
      'ربط استمارة التواصل والواتساب وخرائط جوجل',
      'استضافة ودومين مجاني للسنة الأولى مع شهادة SSL'
    ],
    packageTypes: [
      { id: 'landing_page', name: 'صفحة هبوط Landing Page', priceSAR: 999 },
      { id: 'company_site', name: 'موقع شركة متكامل (5-8 صفحات)', priceSAR: 1499 },
      { id: 'booking_services', name: 'موقع خدمات وحجوزات متقدم', priceSAR: 1899 }
    ],
    addons: []
  },
  {
    id: 'ecommerce-store',
    pageUrl: 'ecommerce-store.html',
    title: 'تصميم وتجهيز المتاجر الإلكترونية المتكاملة',
    category: 'store',
    categoryName: 'المتجر الإلكتروني',
    badge: '🛍️ تجارة إلكترونية متكاملة',
    delivery: '⚡ تسليم في 5-8 أيام',
    rating: 4.98,
    reviewsCount: 68,
    image: 'assets/cobalt_web_cover_1787772997952.jpg',
    priceSAR: 1999,
    oldPriceSAR: 3200,
    shortDesc: 'متجر إلكتروني احترافي متكامل مهيأ للمبيعات، مربوط ببوابات الدفع (مدى، Apple Pay) وشركات الشحن.',
    deliverables: [
      'تجهيز وضبط المنتجات والتصنيفات وسياسات المتجر',
      'ربط بوابات الدفع الإلكتروني (مدى، فيزا، تابي، تمارا)',
      'ربط خيارات وشركات الشحن وحساب الضريبة التلقائي'
    ],
    packageTypes: [
      { id: 'store_starter', name: 'متجر مبتدئ (حتى 50 منتج)', priceSAR: 1999 },
      { id: 'store_pro', name: 'متجر احترافي غير محدود', priceSAR: 2899 }
    ],
    addons: []
  },
  {
    id: 'motion-graphics',
    pageUrl: 'motion-graphics.html',
    title: 'إنتاج فيديوهات الموشن جرافيك والمونتاج',
    category: 'motion',
    categoryName: 'موشن جرافيك / فيديو',
    badge: '🎬 فيديو إعلاني مبهر',
    delivery: '⚡ تسليم في 3-5 أيام',
    rating: 4.94,
    reviewsCount: 46,
    image: 'assets/cobalt_marketing_cover_1787773021459.jpg',
    priceSAR: 850,
    oldPriceSAR: 1400,
    shortDesc: 'فيديوهات موشن جرافيك 2D/3D إعلانية جذابة مع كتابة السيناريو الاحترافي والتعليق الصوتي الفاخر.',
    deliverables: [
      'كتابة سيناريو إعلاني جذاب (Scriptwriting)',
      'تعليق صوتي فخم بمختلف اللهجات واللغات',
      'تحريك ورسوم بصرية عالية الدقة 4K / Full HD'
    ],
    packageTypes: [
      { id: 'motion_15s', name: 'فيديو 15 ثانية', priceSAR: 550 },
      { id: 'motion_30s', name: 'فيديو 30 ثانية', priceSAR: 850 },
      { id: 'motion_60s', name: 'فيديو 60 ثانية', priceSAR: 1450 }
    ],
    addons: []
  },
  {
    id: 'digital-marketing',
    pageUrl: 'digital-marketing.html',
    title: 'إدارة حملات التسويق الرقمي والإعلانات الممولة',
    category: 'marketing',
    categoryName: 'التسويق والإعلانات',
    badge: '📈 مضاعفة المبيعات',
    delivery: '⚡ إطلاق فوري خلال 24 ساعة',
    rating: 4.96,
    reviewsCount: 59,
    image: 'assets/cobalt_marketing_cover_1787773021459.jpg',
    priceSAR: 750,
    oldPriceSAR: 1200,
    shortDesc: 'إطلاق وإدارة الحملات الإعلانية على سناب شات، تيك توك، انستقرام، وجوجل لتحقيق أعلى عائد مبيعات.',
    deliverables: [
      'تحديد واستهداف الجمهور والشرائح الأكثر شراءً بدقة',
      'إعداد وتجهيز الإعلانات والتتبع التحليلي المباشر',
      'تقارير أداء يومية وأسبوعية لتحسين تكلفة النتائج'
    ],
    packageTypes: [
      { id: 'campaign_single', name: 'إدارة حملة منصة واحدة', priceSAR: 750 },
      { id: 'campaign_multi', name: 'إدارة حملات متكاملة متعددة المنصات', priceSAR: 1400 }
    ],
    addons: []
  }
];

// Currencies
const CURRENCIES = {
  SAR: { symbol: 'ر.س', rate: 1.0, name: 'ريال سعودي' },
  USD: { symbol: '$', rate: 0.27, name: 'دولار أمريكي' },
  AED: { symbol: 'د.إ', rate: 0.98, name: 'درهم إماراتي' },
  EGP: { symbol: 'ج.م', rate: 13.2, name: 'جنيه مصري' }
};

let currentCurrency = 'SAR';

function setCurrency(currKey) {
  if (CURRENCIES[currKey]) {
    currentCurrency = currKey;
    document.getElementById('currentCurrencyLabel').innerText = currKey + ' (' + CURRENCIES[currKey].symbol + ')';
    renderServicesCatalog();
    renderCart();
    if (typeof calculateEstimatedPrice === 'function') calculateEstimatedPrice();
    showToast(`تم تغيير العملة إلى ${CURRENCIES[currKey].name}`);
  }
}

function formatPrice(priceSAR) {
  const curr = CURRENCIES[currentCurrency];
  const converted = Math.round(priceSAR * curr.rate);
  return `${converted.toLocaleString()} ${curr.symbol}`;
}

// Hero Slider
let currentHeroSlide = 0;
const HERO_SLIDES_DATA = [
  {
    title: 'تصميم وتطوير المواقع والمتاجر الإلكترونية الفائقة',
    subtitle: 'مواقع ومتاجر عصرية فائقة السرعة مربوطة ببوابات الدفع (مدى، Apple Pay) والشحن ومتجاوبة 100% مع الجوال.',
    tag: '💻 الأكثر طلباً للنمو الرقمي',
    image: 'assets/cobalt_web_cover_1787772997952.jpg',
    pageUrl: 'website-design.html'
  },
  {
    title: 'إدارة وتصاميم السوشيال ميديا والحملات الإعلانية',
    subtitle: 'تصاميم جرافيك مبتكرة وإدارة حملات ممولة موجهة بدقة على سناب شات، تيك توك، وانستقرام لزيادة المبيعات.',
    tag: '📈 مضاعفة التفاعل والوصول',
    image: 'assets/cobalt_social_cover_1787772934272.jpg',
    pageUrl: 'social-media-posts.html'
  },
  {
    title: 'إنتاج فيديوهات الموشن جرافيك والمونتاج الإعلاني',
    subtitle: 'فيديوهات بصرية مبهرة مع كتابة السيناريو الاحترافي والتعليق الصوتي الفخم لتحويل المشاهدين إلى عملاء.',
    tag: '🎬 فيديو إعلاني تفاعلي مبهر',
    image: 'assets/cobalt_marketing_cover_1787773021459.jpg',
    pageUrl: 'motion-graphics.html'
  }
];

function initHeroSlider() {
  renderHeroSlide(0);
  setInterval(() => {
    currentHeroSlide = (currentHeroSlide + 1) % HERO_SLIDES_DATA.length;
    renderHeroSlide(currentHeroSlide);
  }, 6000);
}

function renderHeroSlide(index) {
  currentHeroSlide = index;
  const slide = HERO_SLIDES_DATA[index];
  const heroImg = document.getElementById('heroSlideImg');
  const dotsContainer = document.getElementById('heroSliderDots');

  if (heroImg && slide) {
    heroImg.style.opacity = 0;
    setTimeout(() => {
      heroImg.src = slide.image;
      heroImg.style.opacity = 1;
    }, 200);
  }

  if (dotsContainer) {
    let dotsHTML = '';
    HERO_SLIDES_DATA.forEach((_, i) => {
      dotsHTML += `<button class="slider-dot ${i === index ? 'active' : ''}" onclick="renderHeroSlide(${i})" title="${HERO_SLIDES_DATA[i].title}"></button>`;
    });
    dotsContainer.innerHTML = dotsHTML;
  }
}

// Calculator Widget
function calculateEstimatedPrice() {
  const serviceSelect = document.getElementById('calcServiceSelect');
  const speedSelect = document.getElementById('calcSpeedSelect');
  const langCheck = document.getElementById('calcLangCheck');
  if (!serviceSelect || !speedSelect) return;

  const service = SERVICES_DATA.find(s => s.id === serviceSelect.value);
  if (!service) return;

  let totalSAR = service.priceSAR;
  if (speedSelect.value === 'express') totalSAR += 150;
  else if (speedSelect.value === 'vip') totalSAR += 250;
  if (langCheck && langCheck.checked) totalSAR += 200;

  const resultLabel = document.getElementById('calcResultPrice');
  if (resultLabel) resultLabel.innerText = formatPrice(totalSAR);
}

function orderFromCalculator() {
  const serviceSelect = document.getElementById('calcServiceSelect');
  if (serviceSelect) {
    const service = SERVICES_DATA.find(s => s.id === serviceSelect.value);
    if (service) {
      const speedSelect = document.getElementById('calcSpeedSelect')?.value || 'normal';
      const speedName = speedSelect === 'express' ? 'تسليم عاجل' : (speedSelect === 'vip' ? 'تسليم فوري VIP' : 'تسليم قياسي');
      addToCart(service.id, speedName, [], 1, 'طلب حاسبة الأسعار المباشر');
    }
  }
}

// PORTFOLIO SHOWCASE DATA
const PORTFOLIO_DATA = [
  {
    id: 'portfolio-1',
    title: 'تصميم موقع شركة متكامل - نماء للحلول الذكية',
    tag: 'web',
    categoryName: 'تصميم موقع إلكتروني',
    client: 'شركة نماء للحلول الذكية - الرياض',
    duration: '5 أيام عمل',
    serviceUrl: 'website-design.html',
    desc: 'تصميم موقع تعريفي متكامل سريع متجاوب مع الجوالات، مربوط باستمارة الحجز والواتساب مع تهيئة محركات البحث SEO وشهادة SSL.',
    image: 'assets/cobalt_web_cover_1787772997952.jpg'
  },
  {
    id: 'portfolio-2',
    title: 'تصميم متجر إلكتروني متكامل - متجر سدير ستايل',
    tag: 'store',
    categoryName: 'المتجر الإلكتروني',
    client: 'متجر سدير ستايل للأزياء - الخبر',
    duration: '6 أيام عمل',
    serviceUrl: 'ecommerce-store.html',
    desc: 'تصميم متجر إلكتروني فائق السرعة والتجاوب مربوط بجميع بوابات الدفع (مدى، Apple Pay) وشركات الشحن ومكتمل بكافة المنتجات.',
    image: 'assets/cobalt_web_cover_1787772997952.jpg'
  },
  {
    id: 'portfolio-3',
    title: 'تصاميم وإدارة السوشيال ميديا - عيادات دبي الطبية',
    tag: 'social',
    categoryName: 'السوشيال ميديا',
    client: 'مجموعة عيادات ريم الطبية - دبي',
    duration: '48 ساعة',
    serviceUrl: 'social-media-posts.html',
    desc: 'حزمة منشورات إعلانية مبتكرة للانستغرام والسناب شات مع كتابة المحتوى التسويقي أدت إلى زيادة نسبة الحجوزات بمعدل 40%.',
    image: 'assets/cobalt_social_cover_1787772934272.jpg'
  },
  {
    id: 'portfolio-4',
    title: 'فيديو موشن جرافيك 60 ثانية - تطبيق وصلني',
    tag: 'motion',
    categoryName: 'موشن جرافيك / فيديو',
    client: 'تطبيق وصلني للخدمات اللوجستية',
    duration: '4 أيام عمل',
    serviceUrl: 'motion-graphics.html',
    desc: 'إنتاج فيديو إعلاني موشن جرافيك 60 ثانية يشمل كتابة السيناريو الإعلاني، والتعليق الصوتي الفخم، والتحريك البصري الـ 2D المبتكر.',
    image: 'assets/cobalt_marketing_cover_1787773021459.jpg'
  },
  {
    id: 'portfolio-5',
    title: 'إدارة حملات إعلانية ممولة - براند نايس كير',
    tag: 'marketing',
    categoryName: 'التسويق والإعلانات',
    client: 'براند نايس لمنتجات العناية - جدة',
    duration: 'إطلاق فوري 24 ساعة',
    serviceUrl: 'digital-marketing.html',
    desc: 'إطلاق حملات ممولة موجهة على تيك توك وسناب شات حققت ROAS 4.8x ومضاعفة مبيعات المتجر الإلكتروني 3 أضعاف.',
    image: 'assets/cobalt_marketing_cover_1787773021459.jpg'
  }
];

function filterPortfolio(categoryKey, btnElem) {
  document.querySelectorAll('.portfolio-filter-btn').forEach(b => b.classList.remove('active'));
  if (btnElem) btnElem.classList.add('active');

  const container = document.getElementById('portfolioGridContainer');
  if (!container) return;

  const filtered = categoryKey === 'all' ? PORTFOLIO_DATA : PORTFOLIO_DATA.filter(p => p.tag === categoryKey);
  let html = '';
  filtered.forEach((item, index) => {
    html += `
      <div class="portfolio-item" onclick="openPortfolioModal(${index})" style="cursor:pointer;">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="portfolio-overlay">
          <div class="portfolio-title">${item.title}</div>
          <div class="portfolio-tag">🔍 انقر لاستعراض التفاصيل الكاملة للمشروع</div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

function openPortfolioModal(index) {
  const item = PORTFOLIO_DATA[index];
  if (!item) return;

  document.getElementById('portModalImg').src = item.image;
  document.getElementById('portModalTag').innerText = item.categoryName;
  document.getElementById('portModalTitle').innerText = item.title;
  document.getElementById('portModalClient').innerText = item.client;
  document.getElementById('portModalDuration').innerText = item.duration;
  document.getElementById('portModalDesc').innerText = item.desc;

  const actionBtn = document.getElementById('portModalActionBtn');
  if (actionBtn) actionBtn.href = item.serviceUrl;

  document.getElementById('portfolioModal').classList.add('active');
}

function toggleFaq(button) {
  button.parentElement.classList.toggle('active');
}

// Shopping Cart Engine (PERSISTENT & ACCURATE)
let cartState = { items: [], appliedCoupon: null, discountPercentage: 0 };

function initCartState() {
  const saved = localStorage.getItem('cobalt_cart_data');
  if (saved) {
    try { cartState = JSON.parse(saved); } catch (e) { }
  }
  updateCartBadge();
  renderCart();
}

function saveCartState() {
  localStorage.setItem('cobalt_cart_data', JSON.stringify(cartState));
  updateCartBadge();
}

function updateCartBadge() {
  const count = cartState.items.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cartBadgeCount');
  if (badge) {
    badge.innerText = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

/**
 * Dynamic Questionnaire Helper Functions
 */
window.toggleMultiChip = function(btnElem, hiddenInputId) {
  btnElem.classList.toggle('active');
  const parent = btnElem.closest('.multi-select-chip-group');
  if (!parent) return;
  const activeChips = Array.from(parent.querySelectorAll('.multi-chip-btn.active')).map(b => b.getAttribute('data-value') || b.innerText.trim());
  const hiddenInput = document.getElementById(hiddenInputId);
  if (hiddenInput) hiddenInput.value = JSON.stringify(activeChips);
};

window.toggleSwitchGroup = function(btnElem, value, targetInputId, conditionalTargetId = null, showOnValue = 'yes') {
  const group = btnElem.parentElement;
  group.querySelectorAll('.switch-toggle-btn').forEach(b => b.classList.remove('active'));
  btnElem.classList.add('active');
  const hiddenInput = document.getElementById(targetInputId);
  if (hiddenInput) hiddenInput.value = value;
  if (conditionalTargetId) {
    const condElem = document.getElementById(conditionalTargetId);
    if (condElem) {
      if (String(value).toLowerCase() === String(showOnValue).toLowerCase()) {
        condElem.classList.add('active');
      } else {
        condElem.classList.remove('active');
      }
    }
  }
};

window.toggleConditionalField = function(targetId, shouldShow) {
  const elem = document.getElementById(targetId);
  if (elem) {
    if (shouldShow) elem.classList.add('active');
    else elem.classList.remove('active');
  }
};

window.addUrlRow = function(containerId, placeholder = 'https://...') {
  const container = document.getElementById(containerId);
  if (!container) return;
  const row = document.createElement('div');
  row.className = 'url-repeater-row';
  row.innerHTML = `
    <input type="url" class="form-control dynamic-url-input" placeholder="${placeholder}">
    <button type="button" class="btn-remove-url" onclick="this.parentElement.remove()" title="حذف الرابط">✕</button>
  `;
  container.appendChild(row);
};

window.handleEnhancedFileUpload = function(inputElem, previewContainerId) {
  const container = document.getElementById(previewContainerId);
  if (!container || !inputElem.files || !inputElem.files.length) return;
  
  for (let i = 0; i < inputElem.files.length; i++) {
    const file = inputElem.files[i];
    const tag = document.createElement('div');
    tag.className = 'upload-file-tag';
    tag.setAttribute('data-filename', file.name);
    tag.innerHTML = `
      <span>📄 ${file.name} (${(file.size / 1024).toFixed(1)} KB)</span>
      <span class="remove-file-btn" onclick="this.parentElement.remove()" title="إلغاء الملف">✕</span>
    `;
    container.appendChild(tag);
  }
};

window.getUploadedFileNames = function(previewContainerId) {
  const container = document.getElementById(previewContainerId);
  if (!container) return [];
  const tags = container.querySelectorAll('.upload-file-tag');
  return Array.from(tags).map(t => t.getAttribute('data-filename') || t.innerText.trim());
};

window.getRepeaterUrls = function(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return [];
  const inputs = container.querySelectorAll('input[type="url"]');
  return Array.from(inputs).map(i => i.value.trim()).filter(v => v.length > 0);
};

/**
 * Universal Robust Add To Cart Engine
 */
function addToCart(serviceId, selectedTypeId = null, selectedAddonIds = [], qty = 1, customNotes = '', uploadedFileNames = [], customPriceSAR = null, customDetails = null) {
  const service = SERVICES_DATA.find(s => s.id === serviceId);
  if (!service) return;

  if (!Array.isArray(selectedAddonIds)) selectedAddonIds = [];
  qty = Math.max(1, parseInt(qty) || 1);

  let optionName = selectedTypeId || 'الباقة الأوفـر';
  let itemPriceSAR = service.priceSAR;

  // Custom price override or package type lookup
  if (customPriceSAR !== null && !isNaN(customPriceSAR) && customPriceSAR > 0) {
    itemPriceSAR = customPriceSAR;
  } else if (selectedTypeId && service.packageTypes) {
    const pkg = service.packageTypes.find(p => p.id === selectedTypeId || p.name === selectedTypeId);
    if (pkg && pkg.priceSAR) itemPriceSAR = pkg.priceSAR;
  }

  // Calculate Addons
  let addonsList = [];
  if (selectedAddonIds.length > 0 && service.addons) {
    selectedAddonIds.forEach(addonId => {
      const addon = service.addons.find(a => a.id === addonId);
      if (addon) {
        itemPriceSAR += addon.priceSAR;
        addonsList.push(addon.title);
      }
    });
  }

  const uniqueId = `${serviceId}_${selectedTypeId || 'default'}_${selectedAddonIds.sort().join('-')}_${Date.now()}`;

  cartState.items.push({
    uniqueCartId: uniqueId,
    serviceId: service.id,
    serviceTitle: service.title,
    image: service.image,
    optionName: optionName,
    basePriceSAR: itemPriceSAR,
    addons: addonsList,
    qty: qty,
    notes: customNotes || '',
    files: uploadedFileNames || [],
    customDetails: customDetails || null
  });

  saveCartState();
  renderCart();
  openCartDrawer();
  showToast(`✅ تمت إضافة "${service.title}" ومواصفات الطلب إلى السلة!`);
}

function removeFromCart(uniqueCartId) {
  cartState.items = cartState.items.filter(item => item.uniqueCartId !== uniqueCartId);
  saveCartState();
  renderCart();
  showToast('تم حذف الخدمة من السلة');
}

function updateCartQty(uniqueCartId, delta) {
  const item = cartState.items.find(i => i.uniqueCartId === uniqueCartId);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(uniqueCartId);
    else { saveCartState(); renderCart(); }
  }
}

function applyPromoCode(code) {
  const cleanCode = (code || '').trim().toUpperCase();
  if (cleanCode === 'COBALT20') {
    cartState.appliedCoupon = 'COBALT20';
    cartState.discountPercentage = 20;
    saveCartState();
    renderCart();
    showToast('🎉 تم تطبيق كود الخصم 20% بنجاح!');
  } else {
    showToast('⚠️ كود الخصم غير صالح', 'danger');
  }
}

function calculateTotals() {
  const subtotalSAR = cartState.items.reduce((sum, item) => sum + (item.basePriceSAR * item.qty), 0);
  const discountSAR = Math.round(subtotalSAR * (cartState.discountPercentage / 100));
  const netSubtotalSAR = subtotalSAR - discountSAR;
  const vatSAR = Math.round(netSubtotalSAR * 0.15);
  const totalSAR = netSubtotalSAR + vatSAR;
  return { subtotalSAR, discountSAR, vatSAR, totalSAR };
}

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');
  if (!container) return;

  if (cartState.items.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-view" style="text-align:center; padding: 40px 20px;">
        <div class="empty-cart-icon" style="font-size:3.5rem; margin-bottom:12px;">🛒</div>
        <h3 style="color:#FFF; font-size:1.2rem; font-weight:800;">السلة فارغة حالياً</h3>
        <p style="color: var(--text-muted); font-size: 0.88rem; margin-top: 6px;">استكشف خدماتنا الرقمية المميزة وأضف ما تحتاجه للبدء في تطوير مشروعك!</p>
        <button onclick="closeCartDrawer()" class="btn-outline" style="margin-top: 20px;">تصفح الكتالوج الآن</button>
      </div>
    `;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';

  let html = '';
  cartState.items.forEach(item => {
    const itemTotalFormatted = formatPrice(item.basePriceSAR * item.qty);
    const itemUnitPriceFormatted = formatPrice(item.basePriceSAR);

    const hasCustomData = !!(item.customDetails || (item.files && item.files.length) || item.notes);

    html += `
      <div class="cart-item">
        <img src="${item.image}" class="cart-item-img" alt="${item.serviceTitle}">
        <div class="cart-item-details">
          <div class="cart-item-title" style="font-weight:800; color:#FFF; font-size:0.95rem; line-height:1.4;">${item.serviceTitle}</div>
          <div class="cart-item-meta" style="font-size:0.8rem; color:var(--cyan-accent); font-weight:700; margin: 4px 0;">الخيار: ${item.optionName}</div>
          <div style="font-size:0.78rem; color:var(--text-muted);">سعر القطعة: ${itemUnitPriceFormatted}</div>
          ${hasCustomData ? `<div style="margin:4px 0; font-size:0.75rem; color:#38BDF8; background:rgba(56,189,248,0.12); border:1px solid rgba(56,189,248,0.25); padding:3px 8px; border-radius:4px; display:inline-block;">📋 استبيان ومتطلبات الطلب مرفقة</div>` : ''}
          <div class="cart-item-bottom" style="display:flex; align-items:center; justify-content:space-between; margin-top:10px;">
            <div class="cart-item-price" style="font-weight:900; color:#FFF; font-size:1.05rem;">${itemTotalFormatted}</div>
            <div style="display:flex; align-items:center; gap:8px;">
              <button onclick="updateCartQty('${item.uniqueCartId}', -1)" style="color:var(--cyan-accent); font-weight:800; font-size:1.1rem; padding:0 8px; background:rgba(255,255,255,0.06); border-radius:6px;">-</button>
              <span style="font-weight:800; font-size:0.92rem; color:#FFF;">${item.qty}</span>
              <button onclick="updateCartQty('${item.uniqueCartId}', 1)" style="color:var(--cyan-accent); font-weight:800; font-size:1.1rem; padding:0 8px; background:rgba(255,255,255,0.06); border-radius:6px;">+</button>
              <button onclick="removeFromCart('${item.uniqueCartId}')" style="color:var(--danger); font-size:0.78rem; font-weight:800; margin-right:8px;">حذف</button>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;

  const totals = calculateTotals();
  const subLabel = document.getElementById('cartSubtotalValue');
  const vatLabel = document.getElementById('cartVatValue');
  const totLabel = document.getElementById('cartTotalValue');
  const discRow = document.getElementById('cartDiscountRow');
  const discValue = document.getElementById('cartDiscountValue');

  if (subLabel) subLabel.innerText = formatPrice(totals.subtotalSAR);
  if (vatLabel) vatLabel.innerText = formatPrice(totals.vatSAR);
  if (totLabel) totLabel.innerText = formatPrice(totals.totalSAR);

  if (discRow && discValue) {
    if (totals.discountSAR > 0) {
      discRow.style.display = 'flex';
      discValue.innerText = `- ${formatPrice(totals.discountSAR)}`;
    } else {
      discRow.style.display = 'none';
    }
  }
}

function openCartDrawer() {
  renderCart();
  let overlay = document.getElementById('cartOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'cartOverlay';
    overlay.className = 'cart-overlay';
    overlay.onclick = closeCartDrawer;
    document.body.appendChild(overlay);
  }
  overlay.classList.add('active');
  const drawer = document.getElementById('cartDrawer');
  if (drawer) drawer.classList.add('active');
}

function closeCartDrawer() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.classList.remove('active');
  const drawer = document.getElementById('cartDrawer');
  if (drawer) drawer.classList.remove('active');
}

let activeCategoryFilter = 'all';

function filterCategory(categoryKey, tabElement) {
  activeCategoryFilter = categoryKey;
  document.querySelectorAll('.category-tab').forEach(tab => tab.classList.remove('active'));
  if (tabElement) tabElement.classList.add('active');
  renderServicesCatalog();
}

function renderServicesCatalog() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  const searchQuery = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const sortOption = document.getElementById('sortSelect')?.value || 'popular';

  let filtered = SERVICES_DATA.filter(s => {
    const matchesCat = activeCategoryFilter === 'all' || s.category === activeCategoryFilter;
    const matchesSearch = !searchQuery || s.title.toLowerCase().includes(searchQuery) || s.categoryName.toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  if (sortOption === 'price-low') filtered.sort((a, b) => a.priceSAR - b.priceSAR);
  else if (sortOption === 'price-high') filtered.sort((a, b) => b.priceSAR - a.priceSAR);
  else if (sortOption === 'rating') filtered.sort((a, b) => b.rating - a.rating);

  let html = '';
  filtered.forEach(service => {
    const formattedPrice = formatPrice(service.priceSAR);
    const formattedOldPrice = service.oldPriceSAR ? formatPrice(service.oldPriceSAR) : null;
    const deliverablesList = service.deliverables.map(d => `<li>${d}</li>`).join('');

    html += `
      <div class="service-card">
        <div class="service-thumb">
          <a href="${service.pageUrl}">
            <img src="${service.image}" alt="${service.title}" loading="lazy">
          </a>
          <span class="service-card-badge">${service.badge}</span>
          <span class="delivery-badge">${service.delivery}</span>
        </div>
        <div class="service-content">
          <div class="service-category">${service.categoryName}</div>
          <h3 class="service-title" onclick="window.location.href='${service.pageUrl}'">${service.title}</h3>
          <div class="service-rating">
            ★ ${service.rating} <span class="rating-count">(${service.reviewsCount} تقييم)</span>
          </div>

          <div class="visual-chip-group">
            <span class="visual-chip">⚡ تسليم سريع</span>
            <span class="visual-chip">🛡️ ضمان رضا 100%</span>
          </div>

          <ul class="service-deliverables">
            ${deliverablesList}
          </ul>
          <div class="service-footer">
            <div class="price-box">
              <span class="price-label">تبدأ من</span>
              <div style="display:flex; align-items:baseline; gap:8px;">
                <span class="price-amount">${formattedPrice}</span>
                ${formattedOldPrice ? `<span class="old-price">${formattedOldPrice}</span>` : ''}
              </div>
            </div>
            <div class="service-actions">
              <button class="btn-icon-quick" onclick="addToCart('${service.id}')" title="إضافة سريعة للسلة">
                🛒
              </button>
              <a class="btn-add-cart" href="${service.pageUrl}">
                👁️ تفاصيل وحجز
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  grid.innerHTML = html;
  setTimeout(() => {
    initScrollAnimations();
    initInteractive3DTilt();
  }, 50);
}

function openCheckoutModal() {
  if (cartState.items.length === 0) { showToast('⚠️ السلة فارغة!', 'danger'); return; }
  closeCartDrawer();
  const totals = calculateTotals();
  const checkoutDisp = document.getElementById('checkoutTotalDisplay');
  if (checkoutDisp) checkoutDisp.innerText = formatPrice(totals.totalSAR);
  document.getElementById('checkoutModal').classList.add('active');
}

function submitOrder(e) {
  e.preventDefault();
  const clientName = document.getElementById('clientName').value.trim();
  const clientPhone = document.getElementById('clientPhone').value.trim();
  if (!clientName || !clientPhone) { showToast('⚠️ يرجى تزويدنا بالاسم ورقم الجوال', 'danger'); return; }

  const orderId = 'COB-' + Math.floor(100000 + Math.random() * 900000);
  closeModal('checkoutModal');

  const idDisp = document.getElementById('orderIdDisplay');
  const clientDisp = document.getElementById('orderClientDisplay');
  if (idDisp) idDisp.innerText = orderId;
  if (clientDisp) clientDisp.innerText = clientName;

  document.getElementById('orderSuccessModal').classList.add('active');

  cartState.items = [];
  cartState.appliedCoupon = null;
  saveCartState();
  renderCart();

  showToast('🎉 تم إرسال طلبك بنجاح!');
}

function closeModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.remove('active');
}

function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toastContainer';
    toastContainer.style.cssText = `
      position: fixed; top: 90px; left: 50%; transform: translateX(-50%);
      z-index: 10000; display: flex; flex-direction: column; gap: 10px;
      align-items: center; pointer-events: none; width: max-content; max-width: 90vw;
    `;
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.style.cssText = `
    background: ${type === 'danger' ? 'rgba(153, 27, 27, 0.96)' : 'rgba(5, 11, 24, 0.96)'};
    color: #FFF; border: 1px solid ${type === 'danger' ? '#EF4444' : '#38BDF8'};
    padding: 12px 22px; border-radius: var(--radius-full);
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.85), 0 0 20px rgba(56, 189, 248, 0.3);
    font-size: 0.92rem; font-weight: 800; opacity: 0; transform: translateY(-20px) scale(0.95);
    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1); backdrop-filter: blur(20px);
    pointer-events: auto; text-align: center;
  `;
  toast.innerText = message;
  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0) scale(1)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-15px) scale(0.95)';
    setTimeout(() => toast.remove(), 350);
  }, 3200);
}

function handleSearchInput(e) {
  const query = e.target.value.trim().toLowerCase();
  const popup = document.getElementById('searchResultsPopup');

  if (!query) {
    if (popup) popup.innerHTML = '';
    renderServicesCatalog();
    return;
  }

  const matches = SERVICES_DATA.filter(s =>
    s.title.toLowerCase().includes(query) || s.categoryName.toLowerCase().includes(query)
  );

  if (popup) {
    if (matches.length > 0) {
      let html = '';
      matches.forEach(m => {
        html += `
          <div class="search-item" onclick="window.location.href='${m.pageUrl}'">
            <img src="${m.image}" class="search-item-img" alt="${m.title}">
            <div class="search-item-info">
              <div class="search-item-title" style="font-weight:800; color:#FFF;">${m.title}</div>
              <div class="search-item-price" style="color:var(--cyan-accent); font-weight:800; font-size:0.85rem;">${formatPrice(m.priceSAR)}</div>
            </div>
          </div>
        `;
      });
      popup.innerHTML = html;
    } else {
      popup.innerHTML = '<div style="padding:16px; text-align:center; font-size:0.85rem; color:var(--text-muted);">لا توجد نتائج مطابقة</div>';
    }
  }

  renderServicesCatalog();
}

function toggleCurrencyDropdown() {
  const dropdown = document.getElementById('currencyDropdown');
  if (dropdown) dropdown.classList.toggle('active');
}

function openSearchModal() {
  const m = document.getElementById('searchModal');
  if (m) {
    m.classList.add('active');
    const input = document.getElementById('searchInput');
    if (input) input.focus();
  }
}

function closeSearchModal() {
  const m = document.getElementById('searchModal');
  if (m) m.classList.remove('active');
}

function toggleMobileNavMenu() {
  let nav = document.getElementById('mobileNavDrawer');
  if (!nav) {
    nav = document.createElement('div');
    nav.id = 'mobileNavDrawer';
    nav.style.cssText = `
      position: fixed; top: 68px; left: 0; right: 0;
      background: rgba(5, 11, 24, 0.96);
      backdrop-filter: blur(24px);
      border-bottom: 1px solid var(--border-active);
      padding: 16px 24px;
      z-index: 999;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.8);
      transform: translateY(-200%);
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    nav.innerHTML = `
      <a href="index.html" class="header-nav-link" onclick="toggleMobileNavMenu()" style="font-size:0.95rem; padding:6px 0; color:#FFF; font-weight:800; border-bottom:1px solid rgba(255,255,255,0.06);">الرئيسية</a>
      <a href="index.html#catalogSection" class="header-nav-link" onclick="toggleMobileNavMenu()" style="font-size:0.95rem; padding:6px 0; color:#FFF; font-weight:800; border-bottom:1px solid rgba(255,255,255,0.06);">الخدمات الرقمية</a>
      <a href="index.html#calculatorSection" class="header-nav-link" onclick="toggleMobileNavMenu()" style="font-size:0.95rem; padding:6px 0; color:#FFF; font-weight:800; border-bottom:1px solid rgba(255,255,255,0.06);">حاسبة الأسعار</a>
      <a href="index.html#bundlesSection" class="header-nav-link" onclick="toggleMobileNavMenu()" style="font-size:0.95rem; padding:6px 0; color:#FFF; font-weight:800; border-bottom:1px solid rgba(255,255,255,0.06);">باقات التوفير</a>
      <a href="index.html#portfolioSection" class="header-nav-link" onclick="toggleMobileNavMenu()" style="font-size:0.95rem; padding:6px 0; color:#FFF; font-weight:800; border-bottom:1px solid rgba(255,255,255,0.06);">معرض الأعمال</a>
      <a href="index.html#reviewsSection" class="header-nav-link" onclick="toggleMobileNavMenu()" style="font-size:0.95rem; padding:6px 0; color:#FFF; font-weight:800;">الآراء والتقييمات</a>
    `;
    document.body.appendChild(nav);
  }

  if (nav.style.transform === 'translateY(0px)') {
    nav.style.transform = 'translateY(-200%)';
  } else {
    nav.style.transform = 'translateY(0px)';
  }
}

function initScrollAnimations() {
  const revealElements = document.querySelectorAll(
    '.reveal-on-scroll, .reveal-fade-up, .reveal-scale, .reveal-slide-right, .reveal-slide-left, ' +
    '.service-card, .feature-card, .step-card, .portfolio-item, .review-card, .calculator-widget, .bundle-card, .price-card, .service-hero, .store-hero, .cta-banner-card'
  );

  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.06,
    rootMargin: '0px 0px -20px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

function initHeaderScrollEffect() {
  const header = document.querySelector('.header');
  if (!header) return;

  let ticking = false;
  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 35) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initButtonRippleEffect() {
  const buttons = document.querySelectorAll('.btn-primary, .btn-outline, .btn-add-cart, .btn-checkout, .btn-icon-quick, .btn-cta-primary, .btn-cta-whatsapp');
  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

function initInteractive3DTilt() {
  const cards = document.querySelectorAll('.service-card, .hero-3d-poster, .step-card, .portfolio-item, .calculator-widget, .feature-card, .bundle-card, .price-card, .cta-banner-card');
  cards.forEach(card => {
    let ticking = false;
    card.addEventListener('mousemove', (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = ((y - centerY) / centerY) * -5;
          const rotateY = ((x - centerX) / centerX) * 5;

          card.style.transition = 'transform 0.15s cubic-bezier(0.2, 0, 0.2, 1), box-shadow 0.3s ease';
          card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px) scale(1.012)`;
          card.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
          card.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
          ticking = false;
        });
        ticking = true;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
    });
  });
}

function initAnimatedCounters() {
  const statElements = document.querySelectorAll('.hero-stat-value, .stat-number');
  if (!statElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const targetText = el.innerText.trim();
        const numericVal = parseFloat(targetText.replace(/[^0-9.]/g, ''));
        const suffix = targetText.replace(/[0-9.]/g, '');

        if (!isNaN(numericVal) && !el.classList.contains('counted')) {
          el.classList.add('counted');
          let current = 0;
          const duration = 1600;
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = numericVal / steps;

          const timer = setInterval(() => {
            current += increment;
            if (current >= numericVal) {
              current = numericVal;
              clearInterval(timer);
            }
            el.innerText = (Number.isInteger(numericVal) ? Math.floor(current) : current.toFixed(1)) + suffix;
          }, stepTime);
        }
      }
    });
  }, { threshold: 0.5 });

  statElements.forEach(el => observer.observe(el));
}

function initExecutiveSideDock() {
  if (document.querySelector('.executive-side-system')) return;

  const container = document.createElement('div');
  container.className = 'executive-side-system';
  container.innerHTML = `
    <!-- Left Margin: Executive Scroll Progress Meter -->
    <div class="executive-progress-wrapper" title="مؤشر إنجاز التصفح">
      <div class="executive-progress-badge" id="execProgressBadge">0%</div>
      <div class="executive-progress-track">
        <div class="executive-progress-bar" id="execProgressBar"></div>
      </div>
    </div>

    <!-- Right Margin: Executive Quick Navigation Dock -->
    <div class="executive-dock-wrapper">
      <div class="executive-dock-track">
        <button class="exec-dock-item active" data-target="top">
          <span class="dock-dot"></span>
          <span class="dock-tooltip">الرئيسية</span>
        </button>
        <button class="exec-dock-item" data-target="catalogSection">
          <span class="dock-dot"></span>
          <span class="dock-tooltip">الخدمات الرقمية</span>
        </button>
        <button class="exec-dock-item" data-target="calculatorSection">
          <span class="dock-dot"></span>
          <span class="dock-tooltip">حاسبة الأسعار</span>
        </button>
        <button class="exec-dock-item" data-target="bundlesSection">
          <span class="dock-dot"></span>
          <span class="dock-tooltip">باقات التأسيس</span>
        </button>
        <button class="exec-dock-item" data-target="portfolioSection">
          <span class="dock-dot"></span>
          <span class="dock-tooltip">معرض الأعمال</span>
        </button>
        <button class="exec-dock-item" data-target="processSection">
          <span class="dock-dot"></span>
          <span class="dock-tooltip">آلية الشراء والتسليم</span>
        </button>
        <button class="exec-dock-item" data-target="guaranteesSection">
          <span class="dock-dot"></span>
          <span class="dock-tooltip">ضمانات الموثوقية</span>
        </button>
        <button class="exec-dock-item" data-target="comparisonSection">
          <span class="dock-dot"></span>
          <span class="dock-tooltip">المقارنة المباشرة</span>
        </button>
        <button class="exec-dock-item" data-target="reviewsSection">
          <span class="dock-dot"></span>
          <span class="dock-tooltip">آراء العملاء</span>
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(container);

  const bar = document.getElementById('execProgressBar');
  const badge = document.getElementById('execProgressBadge');
  const dockItems = container.querySelectorAll('.exec-dock-item');

  let ticking = false;

  const updateScrollState = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));

    if (bar) bar.style.height = `${progress}%`;
    if (badge) badge.innerText = `${Math.round(progress)}%`;

    const sections = ['reviewsSection', 'comparisonSection', 'guaranteesSection', 'processSection', 'portfolioSection', 'bundlesSection', 'calculatorSection', 'catalogSection'];
    let currentActive = 'top';

    for (let secId of sections) {
      const el = document.getElementById(secId);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45) {
          currentActive = secId;
          break;
        }
      }
    }

    dockItems.forEach(item => {
      if (item.getAttribute('data-target') === currentActive) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateScrollState();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  updateScrollState();

  dockItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.location.href = `index.html#${targetId}`;
        }
      }
    });
  });
}

function initHeaderScrollSpy() {
  const navContainer = document.querySelector('.header-nav-links');
  const headerNavLinks = document.querySelectorAll('.header-nav-links .header-nav-link');
  if (!headerNavLinks.length || !navContainer) return;

  let indicator = navContainer.querySelector('.header-nav-indicator');
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.className = 'header-nav-indicator';
    navContainer.appendChild(indicator);
  }

  const isMainPage = !!document.getElementById('catalogSection');

  const moveIndicatorToLink = (targetLink) => {
    if (!targetLink || !indicator) return;
    const parentRect = navContainer.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();
    const leftPos = linkRect.left - parentRect.left;
    
    indicator.style.left = `${leftPos}px`;
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.opacity = '1';
  };

  const sectionMap = [
    { secId: 'reviewsSection', href: '#reviewsSection' },
    { secId: 'comparisonSection', href: '#reviewsSection' },
    { secId: 'guaranteesSection', href: '#reviewsSection' },
    { secId: 'portfolioSection', href: '#portfolioSection' },
    { secId: 'bundlesSection', href: '#bundlesSection' },
    { secId: 'calculatorSection', href: '#calculatorSection' },
    { secId: 'catalogSection', href: '#catalogSection' }
  ];

  const updateActiveHeaderLink = () => {
    let activeLink = headerNavLinks[0];

    if (isMainPage) {
      const scrollY = window.scrollY;
      let activeHref = 'index.html';

      if (scrollY > 160) {
        for (let item of sectionMap) {
          const el = document.getElementById(item.secId);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.45) {
              activeHref = item.href;
              break;
            }
          }
        }
      }

      headerNavLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === activeHref || (activeHref === 'index.html' && (linkHref === 'index.html' || linkHref === '#'))) {
          link.classList.add('active');
          activeLink = link;
        } else {
          link.classList.remove('active');
        }
      });
    } else {
      const currentlyActive = navContainer.querySelector('.header-nav-link.active');
      if (currentlyActive) activeLink = currentlyActive;
    }

    moveIndicatorToLink(activeLink);
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveHeaderLink();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', updateActiveHeaderLink, { passive: true });

  setTimeout(updateActiveHeaderLink, 150);

  headerNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.includes('#')) {
        const hashIndex = href.indexOf('#');
        const hash = href.substring(hashIndex + 1);
        const targetEl = document.getElementById(hash);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
          headerNavLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
          moveIndicatorToLink(link);
        }
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initCartState();
  if (document.getElementById('heroSlideTitle')) initHeroSlider();
  renderServicesCatalog();
  if (document.getElementById('portfolioGridContainer')) filterPortfolio('all', null);

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearchInput);
  }

  setTimeout(() => {
    initScrollAnimations();
    initInteractive3DTilt();
    initAnimatedCounters();
    initHeaderScrollEffect();
    initButtonRippleEffect();
    initExecutiveSideDock();
    initHeaderScrollSpy();
  }, 100);
});

