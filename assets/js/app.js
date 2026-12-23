/* ==========================================================================
   ذوق الدزاير — منطق الموقع المشترك
   ========================================================================== */
(function () {
  'use strict';

  const DZ = window.DZ || {};
  const RECIPES = DZ.RECIPES || [];
  const REGIONS = DZ.REGIONS || [];
  const CATEGORIES = DZ.CATEGORIES || [];
  const DIFFICULTY = DZ.DIFFICULTY || {};
  const byId = (id) => RECIPES.find((r) => r.id === id);
  const regionById = (id) => REGIONS.find((r) => r.id === id);
  const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || '';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- أيقونات SVG ---------- */
  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    'arrow-left': '<path d="M19 12H5m7-7-7 7 7 7"/>',
    'arrow-right': '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    chef: '<path d="M6 17h12v-3a4.5 4.5 0 0 0 1.5-8.5 4.5 4.5 0 0 0-7.5-2 4.5 4.5 0 0 0-7.5 2A4.5 4.5 0 0 0 6 14Z"/><path d="M6 20h12"/>',
    flame: '<path d="M12 22c4 0 7-2.7 7-6.5 0-3-2-5-3.5-6.5C14 7.5 13 5 13 2c-3 2-5 5-5 8.5-1-.5-2-1.5-2.5-3C4.5 9 4 11 4 13.5 4 18.5 8 22 12 22Z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2Z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="m19 16 .6 1.7 1.7.6-1.7.6L19 21l-.6-1.7-1.7-.6 1.7-.6Z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 6-10 16-10 0 10-4 16-9 17Z"/><path d="M4 21c2-5 6-9 11-11"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8Z"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    utensils: '<path d="M4 3v6a2 2 0 0 0 4 0V3M6 9v12M17 3c-2 2-2.5 6-2.5 8H17m0-8v18M17 11h2.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
    facebook: '<path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9a1 1 0 0 1 1-1Z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    pinterest: '<circle cx="12" cy="12" r="9"/><path d="M9 20c.5-2 1.6-6 1.6-6m-.8-2.6c0-1.6 1.4-2.9 3-2.9 1.9 0 3.2 1.2 3.2 3.1 0 2.2-1.3 4-3 4-.9 0-1.6-.7-1.4-1.6"/>'
  };

  function icon(name, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  }

  function hydrateIcons(root) {
    $$('[data-icon]', root || document).forEach((el) => {
      const name = el.getAttribute('data-icon');
      if (!ICONS[name]) return;
      el.innerHTML = icon(name);
      el.classList.add('ico');
      el.removeAttribute('data-icon');
    });
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------- التخزين المحلي ---------- */
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    }
  };
  const FAV_KEY = 'dz_favorites_v1';
  const getFavs = () => store.get(FAV_KEY, []).filter((id) => byId(id));
  const isFav = (id) => getFavs().indexOf(id) !== -1;
  function setFav(id, on) {
    let favs = getFavs();
    if (on && favs.indexOf(id) === -1) favs.push(id);
    if (!on) favs = favs.filter((x) => x !== id);
    store.set(FAV_KEY, favs);
    updateFavUI();
    return on;
  }
  function updateFavUI() {
    const favs = getFavs();
    $$('[data-fav-count]').forEach((el) => {
      el.textContent = favs.length ? String(favs.length) : '';
      el.dataset.count = String(favs.length);
    });
    $$('.fav-btn[data-fav-id]').forEach((btn) => {
      const on = favs.indexOf(btn.dataset.favId) !== -1;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', (on ? 'إزالة ' : 'إضافة ') + (btn.dataset.favTitle || 'الوصفة') + (on ? ' من المفضّلة' : ' إلى المفضّلة'));
      btn.title = on ? 'إزالة من المفضّلة' : 'إضافة إلى المفضّلة';
    });
  }

  /* ---------- التنبيهات ---------- */
  function toast(msg, type) {
    let stack = $('#toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toast-stack';
      stack.className = 'toast-stack';
      stack.setAttribute('role', 'status');
      stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' toast--error' : '');
    el.innerHTML = icon(type === 'error' ? 'info' : 'check-circle') + '<span>' + esc(msg) + '</span>';
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 320);
    }, 2600);
  }

  /* ---------- أدوات مساعدة ---------- */
  function formatQty(n) {
    if (n == null || isNaN(n)) return '';
    const rounded = Math.round(n * 100) / 100;
    const whole = Math.floor(rounded + 1e-9);
    const frac = Math.round((rounded - whole) * 100) / 100;
    const map = { 0.25: '¼', 0.5: '½', 0.75: '¾', 0.33: '⅓', 0.67: '⅔' };
    if (map[frac]) return (whole ? String(whole) : '') + map[frac];
    return String(Number(rounded.toFixed(2)));
  }

  // صيغ الوحدة حسب الكمية (المثنّى، جمع 3–10، المفرد لما فوق 10)
  const UNIT_FORMS = {
    'ملعقة كبيرة': { one: 'ملعقة كبيرة', two: 'ملعقتان كبيرتان', few: 'ملاعق كبيرة', many: 'ملعقة كبيرة' },
    'ملعقة صغيرة': { one: 'ملعقة صغيرة', two: 'ملعقتان صغيرتان', few: 'ملاعق صغيرة', many: 'ملعقة صغيرة' },
    'حبة': { one: 'حبة', two: 'حبتان', few: 'حبات', many: 'حبة' },
    'فصّ': { one: 'فصّ', two: 'فصّان', few: 'فصوص', many: 'فصّ' },
    'عود': { one: 'عود', two: 'عودان', few: 'أعواد', many: 'عود' },
    'ورقة': { one: 'ورقة', two: 'ورقتان', few: 'أوراق', many: 'ورقة' },
    'فخذ': { one: 'فخذ', two: 'فخذان', few: 'أفخاذ', many: 'فخذ' },
    'صدر': { one: 'صدر', two: 'صدران', few: 'صدور', many: 'صدر' },
    'رشة': { one: 'رشة', two: 'رشتان', few: 'رشّات', many: 'رشة' },
    'كوب': { one: 'كوب', two: 'كوبان', few: 'أكواب', many: 'كوب' },
    'حزمة': { one: 'حزمة', two: 'حزمتان', few: 'حزم', many: 'حزمة' }
  };

  // تُرجع نصّ الكمية مع الوحدة بالصيغة العربية الصحيحة: «ملعقتان كبيرتان»، «3 ملاعق كبيرة»، «12 ملعقة كبيرة»
  function formatAmount(qty, unit) {
    const r = Math.round(qty * 100) / 100;
    const n = Math.round(r);
    const isWhole = Math.abs(r - n) < 1e-6;
    const f = UNIT_FORMS[unit];
    if (!f) return formatQty(r) + (unit ? ' ' + unit : '');
    if (isWhole && n === 1) return f.one;
    if (isWhole && n === 2) return f.two;
    if (isWhole && n >= 3 && n <= 10) return n + ' ' + f.few;
    if (isWhole) return n + ' ' + (f.many || f.one);
    return formatQty(r) + ' ' + f.one;
  }

  const AR_NUM = (n) => String(n);

  function recipeMetaLine(r) {
    const region = regionById(r.regions[0]);
    return '<span class="meta-item">' + icon('clock') + '<span>' + (r.prep + r.cook) + ' دقيقة</span></span>' +
      '<span class="meta-item">' + icon('users') + '<span>' + r.servings + ' أشخاص</span></span>' +
      (region ? '<span class="meta-item">' + icon('pin') + '<span>' + esc(region.short) + '</span></span>' : '');
  }

  function recipeCard(r, opts) {
    opts = opts || {};
    const region = regionById(r.regions[0]);
    const fav = isFav(r.id);
    return (
      '<article class="recipe-card"' + (opts.reveal ? ' data-reveal data-delay="' + opts.delay + '"' : '') + '>' +
        '<div class="recipe-card__media">' +
          '<img src="' + r.image + '" alt="' + esc(r.alt) + '" loading="lazy" width="800" height="600">' +
          '<span class="recipe-card__badge">' + esc(r.badge) + '</span>' +
          '<button type="button" class="fav-btn' + (fav ? ' is-active' : '') + '" data-fav-id="' + r.id + '" data-fav-title="' + esc(r.title) + '" aria-pressed="' + (fav ? 'true' : 'false') + '" aria-label="' + (fav ? 'إزالة ' : 'إضافة ') + esc(r.title) + (fav ? ' من المفضّلة' : ' إلى المفضّلة') + '">' + icon('heart') + '</button>' +
          (region ? '<span class="recipe-card__region">' + icon('pin') + esc(region.short) + '</span>' : '') +
        '</div>' +
        '<div class="recipe-card__body">' +
          '<div class="recipe-card__meta">' + recipeMetaLine(r) + '</div>' +
          '<h3 class="recipe-card__title"><a href="recipe.html?id=' + r.id + '">' + esc(r.title) + '</a></h3>' +
          '<p class="recipe-card__desc">' + esc(r.description) + '</p>' +
          '<div class="recipe-card__foot">' +
            '<span class="difficulty" data-level="' + r.difficulty + '">' + esc(DIFFICULTY[r.difficulty] || '') + '</span>' +
            '<span class="card-cta">' + icon('arrow-left') + ' اقرأ الوصفة</span>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function emptyState(opts) {
    return (
      '<div class="empty-state" style="grid-column:1/-1">' +
        '<span class="empty-state__icon">' + icon(opts.icon || 'search') + '</span>' +
        '<h3>' + esc(opts.title) + '</h3>' +
        '<p>' + esc(opts.text) + '</p>' +
        (opts.action && opts.actionLabel ? '<button type="button" class="btn btn--green" data-action="' + opts.action + '">' + esc(opts.actionLabel) + '</button>' : '') +
        (opts.link ? '<a class="btn btn--green" href="' + opts.link + '">' + esc(opts.linkLabel || 'اكتشف المزيد') + '</a>' : '') +
      '</div>'
    );
  }

  /* ==========================================================================
     1) الهيدر، التنقّل، البحث المنبثق، زر الصعود
     ========================================================================== */
  const NAV = [
    { href: 'index.html', label: 'الرئيسية', key: 'home' },
    { href: 'recipes.html', label: 'الوصفات', key: 'recipes' },
    { href: 'regions.html', label: 'ولايات ونكهات', key: 'regions' },
    { href: 'pantry.html', label: 'خزانة المطبخ', key: 'pantry' },
    { href: 'culture.html', label: 'حكاية المطبخ', key: 'culture' },
    { href: 'contact.html', label: 'تواصل معنا', key: 'contact' }
  ];

  function buildOverlays() {
    const page = document.body.dataset.page || '';
    // القائمة الجوّالة
    const mobile = document.createElement('div');
    mobile.className = 'mobile-nav';
    mobile.id = 'mobile-nav';
    mobile.setAttribute('aria-hidden', 'true');
    mobile.innerHTML =
      '<div class="mobile-nav__head">' +
        '<a class="brand" href="index.html" aria-label="ذوق الدزاير — الرئيسية">' +
          '<span class="brand__mark" data-brand-mark></span>' +
          '<span class="brand__text"><span class="brand__name">ذوق الدزاير</span><span class="brand__tag">DHAWQ ED-DZAIR</span></span>' +
        '</a>' +
        '<button type="button" class="icon-btn mobile-nav__close" data-close-nav aria-label="إغلاق القائمة">' + icon('close') + '</button>' +
      '</div>' +
      '<nav class="mobile-nav__links" aria-label="القائمة الرئيسية للهاتف">' +
        NAV.map((n) => '<a href="' + n.href + '"' + (n.key === page || (page === 'recipe' && n.key === 'recipes') ? ' aria-current="page"' : '') + '>' + n.label + icon('arrow-left') + '</a>').join('') +
      '</nav>' +
      '<div class="mobile-nav__foot">' +
        '<a class="btn btn--primary" href="recipes.html">' + icon('utensils') + ' اكتشف الوصفات</a>' +
        '<a class="btn btn--outline" href="favorites.html">' + icon('heart') + ' وصفاتي المفضّلة</a>' +
      '</div>';
    document.body.appendChild(mobile);

    // البحث المنبثق
    const search = document.createElement('div');
    search.className = 'search-overlay';
    search.id = 'search-overlay';
    search.setAttribute('role', 'dialog');
    search.setAttribute('aria-modal', 'true');
    search.setAttribute('aria-label', 'البحث في الوصفات');
    search.setAttribute('aria-hidden', 'true');
    search.innerHTML =
      '<div class="search-panel" role="document">' +
        '<div class="search-panel__top">' +
          icon('search') +
          '<input type="search" class="search-panel__input" id="global-search-input" placeholder="ابحث عن طبق، مكوّن، أو ولاية…" autocomplete="off" aria-label="ابحث في الوصفات" aria-controls="global-search-results">' +
          '<button type="button" class="search-panel__close" data-close-search aria-label="إغلاق البحث">' + icon('close') + '</button>' +
        '</div>' +
        '<div class="search-panel__hint"><span>اكتب اسم الطبق أو المكوّن أو المنطقة</span><span><kbd>Enter</kbd> لعرض كل النتائج في صفحة الوصفات</span></div>' +
        '<div class="search-quick" aria-label="بحث سريع">' +
          ['كسكسي', 'رمضان', 'لحم', 'حلويات', 'شاي', 'قسنطينة'].map((t) => '<button type="button" data-quick="' + t + '">' + t + '</button>').join('') +
        '</div>' +
        '<div class="search-results" id="global-search-results" role="listbox" aria-label="نتائج البحث"></div>' +
      '</div>';
    document.body.appendChild(search);

    // زر العودة للأعلى
    const top = document.createElement('button');
    top.type = 'button';
    top.className = 'to-top';
    top.id = 'to-top';
    top.setAttribute('aria-label', 'العودة إلى أعلى الصفحة');
    top.innerHTML = icon('arrow-right').replace('class="icon"', 'class="icon" style="transform:rotate(-90deg)"');
    document.body.appendChild(top);
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // علامة البراند
    const mark = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8ab3d"/><stop offset="1" stop-color="#bd5a3a"/></linearGradient></defs><rect x="3" y="3" width="58" height="58" rx="18" fill="currentColor"/><path d="M32 9 55 32 32 55 9 32Z" fill="none" stroke="url(#bm)" stroke-width="2" opacity=".85" transform="scale(.86) translate(5.2 5.2)"/><path d="M22 40c0-8 5-15 13-18-1 8-5 15-13 18Z" fill="url(#bm)"/><path d="M22 41c6-3 13-7 18-13-3 7-9 13-15 16-1 .3-2.3.8-3 .8Z" fill="#fbf6ec" opacity=".9"/><path d="M23 42c9-5 15-10 21-19" stroke="#fbf6ec" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
    $$('[data-brand-mark]').forEach((el) => { el.innerHTML = mark; });

    // تفاعلات القائمة
    const navToggle = $('[data-nav-toggle]');
    if (navToggle) navToggle.addEventListener('click', () => openMobile(true));
    $('[data-close-nav]', mobile).addEventListener('click', () => openMobile(false));
    mobile.addEventListener('click', (e) => { if (e.target === mobile) openMobile(false); });

    function openMobile(on) {
      mobile.classList.toggle('is-open', on);
      mobile.setAttribute('aria-hidden', on ? 'false' : 'true');
      document.body.classList.toggle('no-scroll', on);
      if (navToggle) navToggle.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on) { const first = $('a', mobile); if (first) first.focus(); } else if (navToggle) navToggle.focus();
    }

    // البحث
    const overlay = search;
    const input = $('#global-search-input', search);
    const results = $('#global-search-results', search);
    function openSearch() {
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      setTimeout(() => input.focus(), 60);
      renderSearch('');
    }
    function closeSearch() {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    }
    $$('[data-search-open]').forEach((b) => b.addEventListener('click', openSearch));
    $('[data-close-search]', search).addEventListener('click', closeSearch);
    overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) closeSearch(); });

    function searchRecipes(q) {
      const term = q.trim().toLowerCase();
      if (!term) return RECIPES.slice(0, 6);
      return RECIPES.filter((r) => {
        const hay = [r.title, r.subtitle, r.description, r.tags.join(' '), catName(r.category), r.regions.map((id) => { const g = regionById(id); return g ? g.name + ' ' + g.cities.join(' ') : ''; }).join(' '), r.ingredients.map((g) => g.items.map((i) => i.n).join(' ')).join(' ')].join(' ').toLowerCase();
        return term.split(/\s+/).every((w) => hay.indexOf(w) !== -1);
      });
    }
    function renderSearch(q) {
      const list = searchRecipes(q);
      if (!list.length) {
        results.innerHTML = '<div class="search-empty"><strong>لا توجد وصفة بهذا الاسم…</strong>جرّب «كسكسي» أو «شاي» أو «حلويات»، أو استكشف كل الوصفات.</div>';
        return;
      }
      results.innerHTML = list.slice(0, 7).map((r) =>
        '<a class="search-result" href="recipe.html?id=' + r.id + '" role="option">' +
          '<img src="' + r.image + '" alt="" loading="lazy">' +
          '<span><span class="search-result__title">' + esc(r.title) + '</span>' +
          '<span class="search-result__meta"><span>' + esc(catName(r.category)) + '</span><span>·</span><span>' + (r.prep + r.cook) + ' دقيقة</span><span>·</span><span>' + esc(r.badge) + '</span></span></span>' +
        '</a>'
      ).join('') + (q.trim() ? '<a class="search-result" href="recipes.html?q=' + encodeURIComponent(q.trim()) + '"><span class="search-result__title" style="color:var(--terracotta)">عرض كل النتائج في صفحة الوصفات ←</span></a>' : '');
    }
    input.addEventListener('input', () => renderSearch(input.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        window.location.href = 'recipes.html?q=' + encodeURIComponent(input.value.trim());
      }
    });
    $$('[data-quick]', search).forEach((b) => b.addEventListener('click', () => {
      input.value = b.dataset.quick;
      renderSearch(input.value);
      input.focus();
    }));

    // Esc مشترك
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (overlay.classList.contains('is-open')) closeSearch();
        if (mobile.classList.contains('is-open')) openMobile(false);
      }
    });

    // حالة التمرير
    const header = $('.site-header');
    const toTop = $('#to-top');
    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 12);
      if (toTop) toTop.classList.toggle('is-visible', y > 620);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- المفضّلة (تفويض عام) ---------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.fav-btn[data-fav-id]');
    if (!btn) return;
    e.preventDefault();
    if (btn.dataset.favBusy === '1') return;
    const id = btn.dataset.favId;
    const r = byId(id);
    const on = !isFav(id);
    setFav(id, on);
    if (r) toast(on ? 'أُضيفت «' + r.title + '» إلى المفضّلة' : 'أُزيلت «' + r.title + '» من المفضّلة');
    document.dispatchEvent(new CustomEvent('dz:favchange', { detail: { id, on } }));
  });

  /* ==========================================================================
     2) الصفحة الرئيسية
     ========================================================================== */
  function initHome() {
    // الوصفات المميّزة
    const grid = $('#featured-grid');
    if (grid) {
      const featured = RECIPES.filter((r) => r.featured).slice(0, 6);
      grid.innerHTML = featured.map((r, i) => recipeCard(r, { reveal: true, delay: (i % 3) + 1 })).join('');
    }

    // مستكشف الولايات
    const host = $('#home-regions');
    if (host) mountRegionExplorer(host, { compact: true });

    // النشرة البريدية
    const form = $('#newsletter-form');
    if (form) {
      const email = $('#newsletter-email', form);
      const err = $('#newsletter-error', form);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = email.value.trim();
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
        if (!ok) {
          err.textContent = 'المرجو إدخال بريد إلكتروني صحيح، مثل: nour@example.com';
          err.hidden = false;
          email.setAttribute('aria-invalid', 'true');
          email.focus();
          return;
        }
        store.set('dz_newsletter_v1', { email: val, date: new Date().toISOString() });
        form.innerHTML = '<div class="newsletter-form__success" role="status">' + icon('check-circle') + '<span>أهلاً بك على المائدة! ستصلك وصفتنا القادمة على <span dir="ltr">' + esc(val) + '</span>.</span></div>';
      });
      email.addEventListener('input', () => { err.hidden = true; email.removeAttribute('aria-invalid'); });
    }
  }

  /* ---------- مستكشف الولايات (مكوّن مشترك) ---------- */
  function mountRegionExplorer(host, opts) {
    opts = opts || {};
    let current = 0;
    const list = REGIONS;
    host.classList.add('region-explorer');
    if (opts.full) host.classList.add('region-explorer--full');
    host.innerHTML =
      '<div class="region-stage" id="' + host.id + '-stage">' +
        '<img id="' + host.id + '-img" src="' + list[0].image + '" alt="' + esc(list[0].alt) + '" width="1000" height="750">' +
        '<span class="region-stage__top">' + icon('pin') + ' <span>' + esc(list[0].kicker) + '</span></span>' +
        '<div class="region-stage__overlay">' +
          '<span class="region-stage__kicker">' + esc(list[0].kicker) + '</span>' +
          '<h3 class="region-stage__name" id="' + host.id + '-name">' + esc(list[0].name) + '</h3>' +
          '<div class="region-stage__cities" id="' + host.id + '-cities"></div>' +
        '</div>' +
      '</div>' +
      '<div class="region-side">' +
        '<div class="region-tabs" role="tablist" aria-label="اختر ولاية أو منطقة">' +
          list.map((r, i) => '<button type="button" class="region-tab" role="tab" id="' + host.id + '-tab-' + r.id + '" aria-controls="' + host.id + '-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? '0' : '-1') + '" data-r="' + i + '"><span class="region-tab__num">' + ['٠١', '٠٢', '٠٣', '٠٤', '٠٥', '٠٦'][i] + '</span><span class="region-tab__name">' + esc(r.short) + '</span></button>').join('') +
        '</div>' +
        '<div class="region-panel" id="' + host.id + '-panel" role="tabpanel" aria-labelledby="' + host.id + '-tab-' + list[0].id + '" tabindex="0"></div>' +
      '</div>';

    const stage = $('#' + host.id + '-stage');
    const img = $('#' + host.id + '-img');
    const topEl = $('.region-stage__top span', stage);
    const kicker = $('.region-stage__kicker', stage);
    const nameEl = $('#' + host.id + '-name');
    const citiesEl = $('#' + host.id + '-cities');
    const panel = $('#' + host.id + '-panel');
    const tabs = $$('.region-tab', host);

    function paintPanel(r) {
      const dishes = r.dishes.map((d) => '<span class="chip chip--gold">' + esc(d) + '</span>').join('');
      const cities = r.cities.map((c) => '<span class="chip">' + esc(c) + '</span>').join('');
      const recs = r.recipeIds.map((id) => byId(id)).filter(Boolean).slice(0, 3);
      const actionHref = opts.full ? 'recipes.html?cat=all' : 'regions.html#' + r.id;
      panel.innerHTML =
        '<h3 class="region-panel__title">' + esc(r.name) + '</h3>' +
        '<p class="region-panel__desc">' + esc(r.description) + '</p>' +
        '<div class="region-chips" aria-label="أطباق مشهورة">' + dishes + '</div>' +
        '<div class="region-fact">' + icon('bulb') + '<span>' + esc(r.fact) + '</span></div>' +
        '<div class="region-chips" aria-label="مدن وولايات">' + cities + '</div>' +
        '<div class="region-panel__actions">' +
          (recs.length ? '<a class="link-more" href="recipe.html?id=' + recs[0].id + '">' + icon('utensils') + ' وصفة ' + esc(recs[0].title.split(' ')[0]) + '</a>' : '') +
          (recs[1] ? '<a class="link-more" href="recipe.html?id=' + recs[1].id + '">' + icon('utensils') + ' وصفة ' + esc(recs[1].title.split(' ')[0]) + '</a>' : '') +
          (opts.full
            ? '<a class="link-more" href="recipes.html?cat=all">' + icon('arrow-left') + ' كل الوصفات</a>'
            : '<a class="link-more" href="regions.html#' + r.id + '">' + icon('arrow-left') + ' استكشف الولاية</a>') +
        '</div>';
    }

    function paintStage(r) {
      img.src = r.image;
      img.alt = r.alt;
      topEl.textContent = r.kicker;
      kicker.textContent = r.kicker;
      nameEl.textContent = r.name;
      citiesEl.innerHTML = r.cities.slice(0, 5).map((c) => '<span>' + esc(c) + '</span>').join('');
    }

    function select(i, focusPanel) {
      i = (i + list.length) % list.length;
      if (i === current && panel.innerHTML) return;
      current = i;
      const r = list[i];
      tabs.forEach((t, idx) => {
        const on = idx === i;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', host.id + '-tab-' + r.id);
      stage.classList.add('is-switching');
      paintStage(r);
      window.setTimeout(() => stage.classList.remove('is-switching'), 220);
      paintPanel(r);
      if (focusPanel) panel.focus({ preventScroll: true });
    }

    tabs.forEach((t, i) => t.addEventListener('click', () => select(i)));
    $$('.region-tab', host).forEach((t, i) => t.addEventListener('keydown', (e) => {
      const dir = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
      if (e.key === 'Home') { e.preventDefault(); select(0); tabs[0].focus(); return; }
      if (e.key === 'End') { e.preventDefault(); select(list.length - 1); tabs[list.length - 1].focus(); return; }
      if (dir) { e.preventDefault(); select(i + dir); tabs[current].focus(); }
    }));

    // التحديد المسبق عبر الرابط (regions.html#west)
    const hash = (window.location.hash || '').replace('#', '');
    const startIdx = list.findIndex((r) => r.id === hash);
    if (startIdx > 0) { current = -1; select(startIdx); } else { paintPanel(list[0]); }

    host._dzSelect = (i) => select(i);
    if (opts.full) {
      const pager = document.createElement('div');
      pager.className = 'region-pager';
      pager.innerHTML = '<button type="button" data-reg-prev aria-label="الولاية السابقة">' + icon('arrow-right') + '</button><span id="region-pager-label"></span><button type="button" data-reg-next aria-label="الولاية التالية">' + icon('arrow-left') + '</button>';
      host.parentNode.insertBefore(pager, host.nextSibling);
      const label = $('#region-pager-label', pager);
      const sync = () => { label.textContent = 'الولاية ' + (current + 1) + ' من ' + list.length + ' — ' + list[current].name; };
      $('[data-reg-prev]', pager).addEventListener('click', () => { select(current - 1); sync(); });
      $('[data-reg-next]', pager).addEventListener('click', () => { select(current + 1); sync(); });
      tabs.forEach((t) => t.addEventListener('click', sync));
      tabs.forEach((t) => t.addEventListener('keydown', () => window.setTimeout(sync, 0)));
      sync();
      window.addEventListener('hashchange', () => {
        const idx = list.findIndex((r) => '#' + r.id === window.location.hash);
        if (idx >= 0) { select(idx); sync(); }
      });
    }
  }

  /* ==========================================================================
     3) صفحة الوصفات
     ========================================================================== */
  function initRecipes() {
    const grid = $('#recipes-grid');
    if (!grid) return;
    const searchInput = $('#recipe-search');
    const regionSel = $('#recipe-region');
    const sortSel = $('#recipe-sort');
    const pillsHost = $('#category-pills');
    const favToggle = $('#fav-toggle');
    const countEl = $('#results-count');
    const clearBtn = $('#clear-filters');

    // خيارات الولايات
    if (regionSel) {
      regionSel.innerHTML = '<option value="all">كل الولايات</option>' + REGIONS.map((r) => '<option value="' + r.id + '">' + esc(r.name) + '</option>').join('');
    }

    const state = { q: '', cat: 'all', region: 'all', sort: 'default', fav: false };

    // استرجاع الحالة من الرابط
    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) state.q = params.get('q');
    if (params.get('cat') && CATEGORIES.some((c) => c.id === params.get('cat'))) state.cat = params.get('cat');
    if (params.get('region') && regionById(params.get('region'))) state.region = params.get('region');
    if (params.get('sort') && ['default', 'quick', 'quick-desc', 'az'].indexOf(params.get('sort')) !== -1) state.sort = params.get('sort');
    if (params.get('fav') === '1') state.fav = true;

    searchInput.value = state.q;
    if (regionSel) regionSel.value = state.region;
    if (sortSel) sortSel.value = state.sort;

    function matchText(r, term) {
      if (!term) return true;
      const hay = [r.title, r.subtitle, r.description, r.badge, r.tags.join(' '), catName(r.category), DIFFICULTY[r.difficulty] || '', r.regions.map((id) => { const g = regionById(id); return g ? g.name + ' ' + g.short + ' ' + g.cities.join(' ') : ''; }).join(' '), r.ingredients.map((g) => g.items.map((i) => i.n).join(' ')).join(' ')].join(' ').toLowerCase();
      return term.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.indexOf(w) !== -1);
    }

    function baseFilter(r) {
      return matchText(r, state.q.trim()) &&
        (state.cat === 'all' || r.category === state.cat) &&
        (state.region === 'all' || r.regions.indexOf(state.region) !== -1) &&
        (!state.fav || isFav(r.id));
    }

    function renderPills() {
      const favs = getFavs();
      const counts = {};
      RECIPES.forEach((r) => { counts[r.category] = (counts[r.category] || 0) + 1; });
      pillsHost.innerHTML = CATEGORIES.map((c) => {
        const n = c.id === 'all' ? RECIPES.length : (counts[c.id] || 0);
        return '<button type="button" class="pill" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id ? 'true' : 'false') + '">' + esc(c.name) + '<span class="pill__count">' + n + '</span></button>';
      }).join('');
      favToggle.setAttribute('aria-pressed', state.fav ? 'true' : 'false');
      favToggle.innerHTML = icon('heart') + ' المفضّلة فقط' + '<span class="pill__count">' + favs.length + '</span>';
    }

    function filtered() {
      const list = RECIPES.filter(baseFilter);
      if (state.sort === 'quick') list.sort((a, b) => (a.prep + a.cook) - (b.prep + b.cook));
      if (state.sort === 'quick-desc') list.sort((a, b) => (b.prep + b.cook) - (a.prep + a.cook));
      if (state.sort === 'az') list.sort((a, b) => a.title.localeCompare(b.title, 'ar'));
      return list;
    }

    function syncURL() {
      const p = new URLSearchParams();
      if (state.q.trim()) p.set('q', state.q.trim());
      if (state.cat !== 'all') p.set('cat', state.cat);
      if (state.region !== 'all') p.set('region', state.region);
      if (state.sort !== 'default') p.set('sort', state.sort);
      if (state.fav) p.set('fav', '1');
      const qs = p.toString();
      try { window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : '')); } catch (e) { /* تجاهل */ }
    }

    function hasActiveFilters() {
      return !!(state.q.trim() || state.cat !== 'all' || state.region !== 'all' || state.fav || state.sort !== 'default');
    }

    function render() {
      renderPills();
      const list = filtered();
      countEl.innerHTML = 'عرض <strong>' + list.length + '</strong> من أصل <strong>' + RECIPES.length + '</strong> وصفة';
      clearBtn.hidden = !hasActiveFilters();

      if (!list.length) {
        if (state.fav && !getFavs().length) {
          grid.innerHTML = emptyState({ icon: 'heart', title: 'لم تحفظي أي وصفة بعد', text: 'اضغطي على القلب في أي وصفة لتظهر هنا، وتعودي إليها وقتما تشتهين الطبخ.', action: 'reset', actionLabel: 'تصفّحي كل الوصفات' });
        } else {
          grid.innerHTML = emptyState({ icon: 'search', title: 'لم نعثر على وصفة تطابق بحثك', text: 'جرّبي كلمة أبسط، أو امسحي عوامل التصفية لاستكشاف المائدة كاملة.', action: 'reset', actionLabel: 'مسح كل عوامل التصفية' });
        }
      } else {
        grid.innerHTML = list.map((r) => recipeCard(r)).join('');
      }
      syncURL();
    }

    function resetAll() {
      state.q = ''; state.cat = 'all'; state.region = 'all'; state.sort = 'default'; state.fav = false;
      searchInput.value = '';
      if (regionSel) regionSel.value = 'all';
      if (sortSel) sortSel.value = 'default';
      render();
    }

    pillsHost.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      state.cat = b.dataset.cat;
      render();
    });
    favToggle.addEventListener('click', () => { state.fav = !state.fav; render(); });
    searchInput.addEventListener('input', () => { state.q = searchInput.value; render(); });
    if (regionSel) regionSel.addEventListener('change', () => { state.region = regionSel.value; render(); });
    if (sortSel) sortSel.addEventListener('change', () => { state.sort = sortSel.value; render(); });
    clearBtn.addEventListener('click', resetAll);
    grid.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="reset"]')) resetAll();
    });

    document.addEventListener('dz:favchange', () => { render(); });
    // مزامنة عند العودة من صفحة أخرى عبر زر الرجوع (bfcache)
    window.addEventListener('pageshow', (e) => { if (e.persisted) render(); });

    render();
  }

  /* ==========================================================================
     4) صفحة الوصفة
     ========================================================================== */
  function initRecipe() {
    const view = $('#recipe-view');
    if (!view) return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const r = id ? byId(id) : null;

    // العنوان القانوني (Canonical) لكل وصفة على حدة
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (r) {
      const canonicalUrl = 'https://dhawq-eldzair.vercel.app/recipe.html?id=' + encodeURIComponent(r.id);
      if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);
      if (ogUrlEl) ogUrlEl.setAttribute('content', canonicalUrl);
    } else {
      if (canonicalEl) canonicalEl.remove();
      if (ogUrlEl) ogUrlEl.remove();
      const noindex = document.createElement('meta');
      noindex.name = 'robots';
      noindex.content = 'noindex';
      document.head.appendChild(noindex);
    }

    if (!r) {
      document.title = 'الوصفة غير موجودة — ذوق الدزاير';
      view.innerHTML =
        '<div class="container section">' +
          '<nav class="breadcrumb breadcrumb--dark" style="justify-content:center" aria-label="مسار التنقل"><a href="index.html">الرئيسية</a>' + icon('arrow-left') + '<span aria-current="page">وصفة غير موجودة</span></nav>' +
          '<div class="empty-state" style="margin-top:1.5rem">' +
            '<span class="empty-state__icon">' + icon('utensils') + '</span>' +
            '<h3>هذه الوصفة ليست على المائدة</h3>' +
            '<p>قد يكون الرابط قديماً أو أن اسم الوصفة غير صحيح. تصفّحي بقية الأطباق وستجدين ما يشتهيه قلبك.</p>' +
            '<a class="btn btn--green" href="recipes.html">' + icon('utensils') + ' كل الوصفات</a>' +
          '</div>' +
        '</div>';
      return;
    }

    document.title = r.title + ' — ذوق الدزاير';
    const descMeta = $('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', r.description);
    const region = regionById(r.regions[0]);
    const totalTime = r.prep + r.cook;
    const fav = isFav(r.id);
    const credit = (window.DZ.CREDITS || []).find((c) => c.file === r.image.split('/').pop());
    const creditHtml = credit
      ? 'صورة الطبق: <a href="' + esc(credit.page) + '" target="_blank" rel="noopener">' + esc(credit.artist) + '</a> عبر ويكيميديا كومنز (<a href="' + esc(credit.licenseUrl) + '" target="_blank" rel="noopener license">' + esc(credit.license) + '</a>).'
      : '';

    // بناء قائمة المكوّنات مع مفاتيح ثابتة
    const ingKey = (gi, ii) => 'g' + gi + 'i' + ii;
    const ingState = store.get('dz_ing_' + r.id, {});
    const stepState = store.get('dz_steps_' + r.id, []);
    let totalIng = 0;
    const ingHtml = r.ingredients.map((g, gi) => {
      const items = g.items.map((it, ii) => {
        const key = ingKey(gi, ii);
        totalIng++;
        const checked = !!ingState[key];
        return (
          '<label class="ingredient' + (checked ? ' is-checked' : '') + '" data-key="' + key + '">' +
            '<input type="checkbox" data-ing-group="' + gi + '" data-ing-index="' + ii + '"' + (checked ? ' checked' : '') + '>' +
            '<span class="ingredient__text">' +
              (it.q != null ? '<span class="ingredient__amount" data-ing-amount data-q="' + it.q + '" data-u="' + esc(it.u) + '">' + formatAmount(it.q, it.u) + '</span> ' : '') +
              esc(it.n) +
            '</span>' +
          '</label>'
        );
      }).join('');
      return '<div class="ingredient-group"><h3>' + esc(g.group) + '</h3>' + items + '</div>';
    }).join('');

    const stepsHtml = r.steps.map((s, i) => {
      const checked = !!stepState[i];
      return (
        '<label class="step">' +
          '<input type="checkbox" class="step__check" data-step="' + i + '"' + (checked ? ' checked' : '') + '>' +
          '<span class="step__num" aria-hidden="true">' + (i + 1) + '<span class="step__done">' + icon('check') + '</span></span>' +
          '<span class="step__content"><span class="step__title">' + esc(s.title) + '</span><span class="step__text">' + esc(s.text) + '</span></span>' +
        '</label>'
      );
    }).join('');

    const stepsDone = r.steps.filter((_, i) => stepState[i]).length;

    view.innerHTML =
      '<div class="recipe-page">' +
        '<div class="container">' +
          '<nav class="breadcrumb breadcrumb--dark" style="padding-top:1.6rem;margin-bottom:0" aria-label="مسار التنقل">' +
            '<a href="index.html">الرئيسية</a>' + icon('arrow-left') +
            '<a href="recipes.html">الوصفات</a>' + icon('arrow-left') +
            '<a href="recipes.html?cat=' + r.category + '">' + esc(catName(r.category)) + '</a>' + icon('arrow-left') +
            '<span aria-current="page">' + esc(r.title) + '</span>' +
          '</nav>' +
          '<div class="recipe-hero">' +
            '<div class="recipe-hero__grid">' +
              '<div class="recipe-hero__media">' +
                '<img src="' + r.image + '" alt="' + esc(r.alt) + '" width="1000" height="788" fetchpriority="high">' +
                '<button type="button" class="fav-btn fav-btn--lg' + (fav ? ' is-active' : '') + '" data-fav-id="' + r.id + '" data-fav-title="' + esc(r.title) + '" aria-pressed="' + (fav ? 'true' : 'false') + '">' + icon('heart') + '</button>' +
              '</div>' +
              '<div class="recipe-hero__content">' +
                '<span class="recipe-cat">' + esc(catName(r.category)) + ' · ' + esc(r.badge) + '</span>' +
                '<h1 class="recipe-page__title">' + esc(r.title) + '</h1>' +
                '<p class="recipe-page__subtitle">' + esc(r.subtitle) + '</p>' +
                '<p class="recipe-page__desc">' + esc(r.description) + '</p>' +
                '<div class="recipe-meta-grid">' +
                  '<div class="meta-box">' + icon('clock') + '<span>التحضير</span><strong>' + r.prep + ' دقيقة</strong></div>' +
                  '<div class="meta-box">' + icon('flame') + '<span>الطهي</span><strong>' + r.cook + ' دقيقة</strong></div>' +
                  '<div class="meta-box">' + icon('users') + '<span>يكفي</span><strong>' + r.servings + ' أشخاص</strong></div>' +
                  '<div class="meta-box">' + icon('chef') + '<span>الصعوبة</span><strong>' + esc(DIFFICULTY[r.difficulty] || '') + '</strong></div>' +
                '</div>' +
                '<div class="recipe-actions">' +
                  '<button type="button" class="btn btn--primary" id="jump-ingredients">' + icon('utensils') + ' ابدئي الطبخ</button>' +
                  '<button type="button" class="btn btn--outline-green" id="share-btn">' + icon('share') + ' شاركي الوصفة</button>' +
                  '<button type="button" class="btn btn--outline-green" id="print-btn">' + icon('printer') + ' طباعة</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="container">' +
          '<div class="recipe-body">' +
            '<aside class="ingredients-card" aria-label="المكوّنات">' +
              '<div class="ingredients-card__head"><h2>المكوّنات</h2><span class="ingredients-card__count" id="ing-count">' + totalIng + ' عنصراً</span></div>' +
              '<div class="servings-control">' +
                '<span class="servings-control__label">عدد الأشخاص</span>' +
                '<div class="servings-control__buttons">' +
                  '<button type="button" class="servings-btn" id="serv-minus" aria-label="إنقاص عدد الأشخاص">' + icon('minus') + '</button>' +
                  '<span class="servings-value" id="servings-value" aria-live="polite">' + r.servings + ' أشخاص</span>' +
                  '<button type="button" class="servings-btn" id="serv-plus" aria-label="زيادة عدد الأشخاص">' + icon('plus') + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="ingredients-progress" role="progressbar" aria-label="تقدّم تجهيز المكوّنات" aria-valuemin="0" aria-valuemax="' + totalIng + '" aria-valuenow="0" id="ing-progress"><span></span></div>' +
              '<div id="ingredient-list">' + ingHtml + '</div>' +
              '<p class="ingredients-foot">' + icon('info') + '<span>ضعي علامة على المكوّنات التي جهّزتها. تُحفظ علاماتك في هذا الجهاز فقط، وتُعاد الكميات تلقائياً عند تغيير عدد الأشخاص.</span></p>' +
            '</aside>' +
            '<div class="recipe-main">' +
              '<div class="recipe-story">' +
                '<p>' + esc(r.story) + '</p>' +
                '<p>' + esc(r.secondStory) + '</p>' +
              '</div>' +
              '<div class="recipe-block-head">' +
                '<h2>طريقة التحضير</h2>' +
                '<span class="steps-pill" id="steps-pill">' + icon('check-circle') + ' <span id="steps-count" aria-live="polite">' + stepsDone + ' من ' + r.steps.length + ' خطوات</span></span>' +
              '</div>' +
              '<div class="steps-progress" role="progressbar" aria-label="تقدّم خطوات التحضير" aria-valuemin="0" aria-valuemax="' + r.steps.length + '" aria-valuenow="' + stepsDone + '" id="steps-progress"><span></span></div>' +
              '<div class="steps-list" id="steps-list">' + stepsHtml + '</div>' +
              '<div class="steps-complete" id="steps-complete" role="status">' + icon('sparkle') + '<span>صحّة وهناء! أكملتِ كل الخطوات. الآن زيِّني الطبق، صوّريه، وقدّميه لمن تحبّين.</span></div>' +
              '<div class="tips-card">' +
                '<h3>' + icon('bulb') + ' أسرار النجاح</h3>' +
                '<ul>' + r.tips.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' +
              '</div>' +
              '<div class="recipe-tags">' +
                '<span class="recipe-tags__label">وسوم:</span>' +
                r.tags.map((t) => '<span class="chip">#' + esc(t) + '</span>').join('') +
              '</div>' +
              '<p class="recipe-credit">وصفة تحريرية من إعداد فريق «ذوق الدزاير». ' + creditHtml + ' <a href="credits.html">كل الاعتمادات</a></p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<section class="section related-section" aria-labelledby="related-title">' +
        '<div class="container">' +
          '<div class="section-head"><div class="section-head__text"><span class="eyebrow">أطباق قريبة من القلب</span><h2 class="section-title" id="related-title">قد تعجبك <em>أيضاً</em></h2></div></div>' +
          '<div class="recipe-grid" id="related-grid"></div>' +
        '</div>' +
      '</section>';

    // وصفات ذات صلة
    let related = RECIPES.filter((x) => x.id !== r.id && (x.category === r.category || x.regions.some((g) => r.regions.indexOf(g) !== -1)));
    if (related.length < 3) related = related.concat(RECIPES.filter((x) => x.id !== r.id && related.indexOf(x) === -1));
    $('#related-grid').innerHTML = related.slice(0, 3).map((x) => recipeCard(x)).join('');

    // ---- تغيير عدد الأشخاص
    let servings = r.servings;
    const servValue = $('#servings-value');
    const scale = () => {
      const factor = servings / r.servings;
      $$('[data-ing-amount]', view).forEach((el) => {
        const q = parseFloat(el.dataset.q) * factor;
        el.textContent = formatAmount(q, el.dataset.u);
      });
      servValue.textContent = servings + ' أشخاص';
      $('#serv-minus').disabled = servings <= 1;
      $('#serv-plus').disabled = servings >= 16;
    };
    $('#serv-minus').addEventListener('click', () => { if (servings > 1) { servings--; scale(); } });
    $('#serv-plus').addEventListener('click', () => { if (servings < 16) { servings++; scale(); } });
    scale();

    // ---- المكوّنات
    const ingPanel = $('#ingredient-list');
    const ingProgress = $('#ing-progress');
    const listEl = $('.ingredients-progress span', ingProgress);
    function refreshIng() {
      const boxes = $$('input[type="checkbox"]', ingPanel);
      const done = boxes.filter((b) => b.checked).length;
      boxes.forEach((b) => b.closest('.ingredient').classList.toggle('is-checked', b.checked));
      const pct = totalIng ? Math.round((done / totalIng) * 100) : 0;
      listEl.style.width = pct + '%';
      ingProgress.setAttribute('aria-valuenow', String(done));
      $('#ing-count').textContent = done ? done + ' من ' + totalIng + ' جاهزة' : totalIng + ' عنصراً';
    }
    ingPanel.addEventListener('change', (e) => {
      const cb = e.target.closest('input[type="checkbox"]');
      if (!cb) return;
      const key = cb.closest('.ingredient').dataset.key;
      const st = store.get('dz_ing_' + r.id, {});
      if (cb.checked) st[key] = 1; else delete st[key];
      store.set('dz_ing_' + r.id, st);
      refreshIng();
    });
    if (Object.keys(ingState).length) refreshIng();

    // ---- الخطوات
    const stepsList = $('#steps-list');
    function refreshSteps() {
      const boxes = $$('.step__check', stepsList);
      const done = boxes.filter((b) => b.checked).length;
      const total = r.steps.length;
      const pct = Math.round((done / total) * 100);
      $('#steps-count').textContent = done + ' من ' + total + ' خطوات';
      const pill = $('#steps-pill');
      pill.classList.toggle('is-complete', done === total);
      const pr = $('#steps-progress');
      pr.setAttribute('aria-valuenow', String(done));
      $('span', pr).style.width = pct + '%';
      $('#steps-complete').classList.toggle('is-visible', done === total);
      $('#steps-complete').setAttribute('aria-hidden', done === total ? 'false' : 'true');
    }
    stepsList.addEventListener('change', (e) => {
      const cb = e.target.closest('.step__check');
      if (!cb) return;
      const st = r.steps.map((_, i) => !!$( '.step__check[data-step="' + i + '"]', stepsList).checked);
      store.set('dz_steps_' + r.id, st);
      refreshSteps();
      if (st.every(Boolean)) toast('أكملتِ كل خطوات «' + r.title + '» — بالهناء والشفاء!');
    });
    refreshSteps();
    $('#steps-complete').setAttribute('aria-hidden', $('#steps-complete').classList.contains('is-visible') ? 'false' : 'true');

    // ---- أزرار
    $('#jump-ingredients').addEventListener('click', () => {
      const card = $('.ingredients-card');
      const y = card.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
      if (window.innerWidth < 900) {
        window.setTimeout(() => { const first = $('input[type="checkbox"]', ingPanel); if (first) first.focus({ preventScroll: true }); }, 500);
      }
    });
    $('#print-btn').addEventListener('click', () => window.print());
    $('#share-btn').addEventListener('click', async () => {
      const shareData = { title: r.title + ' — ذوق الدزاير', text: r.subtitle, url: window.location.href };
      try {
        if (navigator.share) { await navigator.share(shareData); return; }
        if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(window.location.href); toast('نُسخ رابط الوصفة إلى الحافظة'); return; }
        throw new Error('clipboard unavailable');
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        const tmp = document.createElement('textarea');
        tmp.value = window.location.href;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed'; tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand('copy'); toast('نُسخ رابط الوصفة إلى الحافظة'); } catch (e2) { toast('انسخي الرابط من شريط العنوان لمشاركته', 'error'); }
        tmp.remove();
      }
    });
  }

  /* ==========================================================================
     5) صفحة الولايات
     ========================================================================== */
  function initRegions() {
    const host = $('#regions-explorer');
    if (host) mountRegionExplorer(host, { full: true });
  }

  /* ==========================================================================
     6) صفحة المفضّلة
     ========================================================================== */
  function initFavorites() {
    const host = $('#favorites-grid');
    if (!host) return;
    const count = $('#fav-count-text');
    const clearBtn = $('#clear-favs');
    function render() {
      const favs = getFavs().map(byId).filter(Boolean);
      if (count) count.textContent = favs.length ? 'لديك ' + favs.length + ' وصفة محفوظة على هذا الجهاز.' : '';
      if (clearBtn) clearBtn.hidden = !favs.length;
      if (!favs.length) {
        host.innerHTML = emptyState({ icon: 'heart', title: 'قائمة المفضّلة فارغة… حتى الآن', text: 'أثناء تجوّلك في الوصفات، اضغطي على القلب بجانب أي طبق ليُحفظ هنا. جرّبي البدء بكسكسي الجمعة أو شاي الصحراء.', action: '', actionLabel: '' });
        host.insertAdjacentHTML('beforeend', '<div style="grid-column:1/-1;text-align:center;display:flex;gap:.7rem;justify-content:center;flex-wrap:wrap"><a class="btn btn--green" href="recipes.html">' + icon('utensils') + ' تصفّحي كل الوصفات</a><a class="btn btn--outline-green" href="recipe.html?id=couscous">' + icon('sparkle') + ' ابدئي بكسكسي الجمعة</a></div>');
        return;
      }
      host.innerHTML = favs.map((r) => recipeCard(r)).join('');
    }
    if (clearBtn) clearBtn.addEventListener('click', () => {
      store.set(FAV_KEY, []);
      updateFavUI();
      render();
      toast('أُفرغت قائمة المفضّلة');
    });
    document.addEventListener('dz:favchange', render);
    window.addEventListener('pageshow', (e) => { if (e.persisted) render(); });
    render();
  }

  /* ==========================================================================
     7) صفحة الاعتمادات
     ========================================================================== */
  function initCredits() {
    const host = $('#credits-list');
    if (!host) return;
    const credits = window.DZ.CREDITS || [];
    host.innerHTML = credits.map((c) =>
      '<div class="credit-item">' +
        '<img src="assets/images/' + encodeURIComponent(c.file) + '" alt="" loading="lazy">' +
        '<div class="credit-item__info">' +
          '<div class="credit-item__title" title="' + esc(c.title) + '">' + esc(c.title.replace(/\.(jpe?g|png)$/i, '').replace(/_/g, ' ')) + '</div>' +
          '<div class="credit-item__meta">' + esc(c.artist) + ' — <a href="' + esc(c.licenseUrl) + '" target="_blank" rel="noopener license">' + esc(c.license) + '</a> · <a href="' + esc(c.page) + '" target="_blank" rel="noopener">المصدر الأصلي</a></div>' +
        '</div>' +
      '</div>'
    ).join('');
  }

  /* ==========================================================================
     8) صفحة التواصل
     ========================================================================== */
  function initContact() {
    const form = $('#contact-form');
    if (!form) return;
    const fields = {
      name: { el: $('#cf-name'), err: $('#err-name'), test: (v) => v.trim().length >= 2, msg: 'المرجو كتابة اسمك (حرفان على الأقل).' },
      email: { el: $('#cf-email'), err: $('#err-email'), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: 'المرجو إدخال بريد إلكتروني صحيح.' },
      subject: { el: $('#cf-subject'), err: $('#err-subject'), test: (v) => v !== '', msg: 'اختاري موضوع الرسالة.' },
      message: { el: $('#cf-message'), err: $('#err-message'), test: (v) => v.trim().length >= 10, msg: 'اكتبي رسالة من 10 أحرف على الأقل.' }
    };
    const success = $('#form-success');
    const counter = $('#msg-counter');
    const savedNote = $('#saved-count');

    // اقتراح وصفة عبر الرابط: contact.html?recipe=couscous
    const recipeId = new URLSearchParams(window.location.search).get('recipe');
    const suggested = recipeId ? byId(recipeId) : null;
    if (suggested) {
      fields.subject.el.value = 'suggestion';
      fields.message.el.value = 'أقترح إضافة وصفة «' + suggested.title + '» إلى الموقع، لأنها ';
    }

    function updateCounter() {
      if (counter) counter.textContent = fields.message.el.value.trim().length + ' / 500 حرف';
      if (fields.message.el.value.length > 500) fields.message.el.value = fields.message.el.value.slice(0, 500);
    }
    updateCounter();

    function validateField(key) {
      const f = fields[key];
      const ok = f.test(f.el.value);
      f.err.textContent = ok ? '' : f.msg;
      if (ok) f.el.removeAttribute('aria-invalid'); else f.el.setAttribute('aria-invalid', 'true');
      return ok;
    }

    Object.keys(fields).forEach((key) => {
      const f = fields[key];
      f.el.addEventListener('blur', () => { if (f.el.value !== '' || f.el.getAttribute('aria-invalid') === 'true') validateField(key); });
      f.el.addEventListener('input', () => { if (f.el.getAttribute('aria-invalid') === 'true') validateField(key); });
      if (key === 'message') f.el.addEventListener('input', updateCounter);
      if (key === 'subject') f.el.addEventListener('change', () => validateField(key));
    });

    function refreshSaved() {
      if (!savedNote) return;
      const msgs = store.get('dz_messages_v1', []);
      savedNote.textContent = msgs.length ? 'رسائل محفوظة على هذا الجهاز: ' + msgs.length : '';
    }
    refreshSaved();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstBad = null;
      let allOk = true;
      Object.keys(fields).forEach((key) => {
        const ok = validateField(key);
        if (!ok) { allOk = false; if (!firstBad) firstBad = fields[key].el; }
      });
      if (!allOk) { firstBad.focus(); return; }

      const msgs = store.get('dz_messages_v1', []);
      msgs.push({ name: fields.name.el.value.trim(), email: fields.email.el.value.trim(), subject: fields.subject.el.value, message: fields.message.el.value.trim(), date: new Date().toISOString() });
      store.set('dz_messages_v1', msgs);
      success.hidden = false;
      const name = fields.name.el.value.trim();
      $('[data-success-name]', success).textContent = name;
      form.reset();
      updateCounter();
      Object.keys(fields).forEach((key) => { fields[key].err.textContent = ''; fields[key].el.removeAttribute('aria-invalid'); });
      refreshSaved();
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast('وصلتنا رسالتك — شكراً لك!');
    });

    // زر إرسال طبق للمشاركة
    const shareForm = $('#share-recipe-form');
    if (shareForm) {
      shareForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const dish = $('#sr-dish');
        const who = $('#sr-who');
        const note = $('#sr-note');
        if (dish.value.trim().length < 2) { dish.setAttribute('aria-invalid', 'true'); dish.focus(); toast('اكتبي اسم الطبق أولاً', 'error'); return; }
        dish.removeAttribute('aria-invalid');
        const list = store.get('dz_community_v1', []);
        list.push({ dish: dish.value.trim(), who: who.value.trim() || 'ضيف/ة كريم/ة', note: note.value.trim(), date: new Date().toISOString() });
        store.set('dz_community_v1', list);
        const ok = $('#share-recipe-success');
        ok.hidden = false;
        $('[data-share-dish]', ok).textContent = dish.value.trim();
        shareForm.reset();
        toast('شكراً لمشاركة طبقك معنا!');
      });
    }
  }

  /* ==========================================================================
     التهيئة
     ========================================================================== */
  function init() {
    const page = document.body.dataset.page || '';
    $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
    buildOverlays();
    hydrateIcons();
    updateFavUI();

    if (page === 'home') initHome();
    if (page === 'recipes') initRecipes();
    if (page === 'recipe') initRecipe();
    if (page === 'regions') initRegions();
    if (page === 'favorites') initFavorites();
    if (page === 'credits') initCredits();
    if (page === 'contact') initContact();

    // كشف العناصر عند التمرير
    const revealEls = $$('[data-reveal]');
    if ('IntersectionObserver' in window && revealEls.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
