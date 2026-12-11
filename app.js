/* المذاق الملكي — storefront logic (frontend only, no backend) */
(function () {
  'use strict';

  /* ---------------- data ---------------- */
  var SHOP = {
    name: 'المذاق الملكي',
    whatsapp: '201119346488',
    phone: '+201119346488',
    area: 'مغاغة، المنيا',
    deliveryFee: 25,
    freeDeliveryOver: 350,
    minOrder: 100,
    currency: 'ج.م'
  };

  var CATS = [
    { id: 'bread', name: 'خبز', kicker: 'من الفرن', theme: 'paper', note: 'فينو بيتخبز كل ساعة، وخبز تخمير بطيء بيدخل الفرن على دفعات صغيرة طول اليوم.', img: 'photos/cat-bread2.webp' },
    { id: 'pastry', name: 'معجنات', kicker: 'زبدة وطبقات', theme: 'tint', note: 'زبدة طبيعية ١٠٠٪ وطبقات بتتعمل بالإيد، من الكرواسون للفطير المشلتت.', img: 'photos/cat-pastry.webp' },
    { id: 'torte', name: 'تورت وجاتو', kicker: 'بيتعمل على الطلب', theme: 'paper', note: 'تورت كاملة وجاتو بالكريمة، بالاسم والتصميم، بحجز ٢٤ ساعة قبل الميعاد.', img: 'photos/cat-cake.webp' },
    { id: 'sweets', name: 'حلويات', kicker: 'شرقية وبيتي فور', theme: 'tint', note: 'بقلاوة وبسبوسة بالفستق والقشطة، وبيتي فور مشكل بيتعلب للزيارات.', img: 'photos/p-baklava.webp' },
    { id: 'honey', name: 'عسل ومكسرات', kicker: 'من المنحل والمحمصة', theme: 'dark', note: 'عسل نحل وأبيض من المنحل، ومكسرات بتتحمص عندنا كل يوم على النار.', img: 'photos/cat-honey.webp' }
  ];

  var PRODUCTS = [
    /* خبز */
    { id: 'fino', cat: 'bread', name: 'عيش فينو', unit: 'القطعة', price: 2, perPiece: true, min: 5, img: 'photos/p-fino.webp', featured: true, best: true,
      desc: 'فينو طري بيتخبز كل ساعة، قشرة دهبية وقلب ناعم. ده اللي بنعمله كل يوم أكتر من أي حاجة.' },
    { id: 'finosand', cat: 'bread', name: 'فينو ساندوتش', unit: '١٠ قطع', price: 45, img: 'photos/p-fino-sandwich.webp', best: true,
      desc: 'شكل مستطيل مخصوص للساندوتشات، بيتقطع من غير ما يتفتت.' },
    { id: 'finosesame', cat: 'bread', name: 'فينو بالسمسم', unit: '٦ قطع', price: 35,
      desc: 'نفس عجينة الفينو بسمسم محمص على الوش.' },
    { id: 'finomilk', cat: 'bread', name: 'فينو باللبن', unit: '٦ قطع', price: 40,
      desc: 'عجينة باللبن البودرة، أطرى وأغنى، مناسبة للفطار.' },
    { id: 'oats', cat: 'bread', name: 'خبز شوفان بالعسل', unit: 'رغيف ٥٠٠ جم', price: 45, img: 'photos/p-oats.webp', best: true,
      desc: 'شوفان وعسل نحل طبيعي، حلو خفيف ومناسب للفطار.' },
    { id: 'whole', cat: 'bread', name: 'خبز قمح كامل', unit: 'رغيف ٦٠٠ جم', price: 35,
      desc: 'دقيق قمح كامل ١٠٠٪، قشرة مقرمشة وقلب طري.' },
    { id: 'olive', cat: 'bread', name: 'خبز زيتون وروزماري', unit: 'رغيف ٥٠٠ جم', price: 55,
      desc: 'زيتون أسود وروزماري طازج جوه العجين.' },
    { id: 'cheesebread', cat: 'bread', name: 'خبز بالجبنة الرومي', unit: 'رغيف ٤٥٠ جم', price: 60,
      desc: 'جبنة رومي قديمة ولبن بودرة، بيتقدم سخن.' },
    { id: 'toast', cat: 'bread', name: 'توست بيتي', unit: 'رغيف', price: 40,
      desc: 'توست بلدي من غير مواد حافظة، بيتقطع حسب الطلب.' },

    /* معجنات */
    { id: 'croissant', cat: 'pastry', name: 'كرواسون بالزبدة', unit: 'قطعة', price: 40, img: 'photos/p-croissant.webp', featured: true, best: true,
      desc: 'زبدة طبيعية ١٠٠٪ و٢٧ طبقة، بيتخبز على دفعات طول اليوم.' },
    { id: 'chocroissant', cat: 'pastry', name: 'كرواسون شوكولاتة', unit: 'قطعة', price: 45,
      desc: 'شوكولاتة داكنة جوه كرواسون الزبدة.' },
    { id: 'almond', cat: 'pastry', name: 'كرواسون لوز', unit: 'قطعة', price: 50,
      desc: 'كريمة اللوز وشرائح لوز محمصة على الوش.' },
    { id: 'feteer', cat: 'pastry', name: 'فطير مشلتت سادة', unit: 'حجم وسط', price: 70, img: 'photos/p-feteer.webp', best: true,
      desc: 'فطير مشلتت بطبقات زبدة، يتقدم مع العسل أو الجبنة.' },
    { id: 'feteermeat', cat: 'pastry', name: 'فطير باللحمة المفرومة', unit: 'حجم وسط', price: 110,
      desc: 'لحمة مفرومة متبلة وبصل جوه طبقات الفطير.' },
    { id: 'donut', cat: 'pastry', name: 'دونات سكر', unit: '٣ قطع', price: 30,
      desc: 'دونات طرية مغطاة بالسكر البودرة.' },
    { id: 'minipizza', cat: 'pastry', name: 'ميني بيتزا', unit: '٤ قطع', price: 65,
      desc: 'عجينة مخبوزة وصلصة طماطم وموتزريلا وزيتون.' },

    /* تورت وجاتو */
    { id: 'tortechoc', cat: 'torte', name: 'تورتة شوكولاتة', unit: '١ كجم', price: 720, img: 'photos/p-torte-choc.webp', featured: true, best: true,
      desc: 'ثلاث طبقات كيك شوكولاتة و ganache داكن ورقائق شوكولاتة. بتتعمل بالطلب.' },
    { id: 'tortefruit', cat: 'torte', name: 'تورتة فواكه', unit: '١ كجم', price: 680,
      desc: 'كريمة خفق وفواكه طازجة على وش التورتة، بحجز ٢٤ ساعة.' },
    { id: 'gateau', cat: 'torte', name: 'جاتو فانيليا وكريمة', unit: '١ كجم', price: 620, img: 'photos/p-gateau-fruit.webp',
      desc: 'جاتو كلاسيك بطبقات كريمة وفانيليا، مناسب للمناسبات الصغيرة.' },
    { id: 'redvelvet', cat: 'torte', name: 'تورتة ريد فيلفيت', unit: '١ كجم', price: 780,
      desc: 'كيك أحمر بكريم تشيز، بحجز ٢٤ ساعة.' },
    { id: 'birthday', cat: 'torte', name: 'كيك عيد ميلاد', unit: '١ كجم', price: 650,
      desc: 'بالاسم والتصميم اللي تختاره، بحجز ٢٤ ساعة.' },
    { id: 'cheesecake', cat: 'torte', name: 'تشيز كيك', unit: 'قطعة', price: 75, img: 'photos/p-cheesecake.webp', best: true,
      desc: 'كريم تشيز على قاعدة بسكويت بالزبدة، مع صوص توت.' },
    { id: 'cheesecakewhole', cat: 'torte', name: 'تشيز كيك كامل', unit: '١ كجم', price: 690,
      desc: 'نفس التشيز كيك بالحجم الكامل، بيتقطع ١٢ قطعة.' },
    { id: 'chocoslice', cat: 'torte', name: 'كيك شوكولاتة (قطعة)', unit: 'قطعة', price: 65,
      desc: 'قطعة من كيك الشوكولاتة بالـ ganache.' },
    { id: 'brownie', cat: 'torte', name: 'براوني فادج', unit: 'قطعة', price: 55,
      desc: 'براوني طري بقلب شوكولاتة سايحة.' },

    /* حلويات */
    { id: 'baklava', cat: 'sweets', name: 'بقلاوة بالفستق', unit: 'نص كيلو', price: 220, img: 'photos/p-baklava.webp', featured: true, best: true,
      desc: 'طبقات فيلو بالسمنة وفستق حلبي مجروش، بشيرة خفيفة. بتتعلب هدية.' },
    { id: 'basbousa', cat: 'sweets', name: 'بسبوسة بالقشطة', unit: '٤ قطع', price: 90, img: 'photos/p-basbousa.webp',
      desc: 'سميد وجوز هند وقشطة في النص، بشيرة دافية.' },
    { id: 'konafa', cat: 'sweets', name: 'كنافة بالقشطة', unit: 'قطعة', price: 65,
      desc: 'كنافة ناعمة بالسمنة وقشطة طازجة.' },
    { id: 'petitfour', cat: 'sweets', name: 'بيتي فور مشكل', unit: 'نص كيلو', price: 180, img: 'photos/p-petitfour.webp',
      desc: 'تشكيلة بيتي فور بالشوكولاتة والفانيليا، بتتعلب للزيارات والمناسبات.' },
    { id: 'ghoriba', cat: 'sweets', name: 'غريبة', unit: 'نص كيلو', price: 120,
      desc: 'غريبة بالسمنة البلدي والسكر البودرة، بتسيح في البوق.' },
    { id: 'balah', cat: 'sweets', name: 'بلح الشام', unit: 'نص كيلو', price: 140,
      desc: 'بلح الشام مقرمش من بره وطري من جوه، بالشيرة.' },
    { id: 'cookie', cat: 'sweets', name: 'كوكيز شوكولاتة', unit: '٦ قطع', price: 90, img: 'photos/p-cookie.webp', best: true,
      desc: 'كوكيز طري بقطع شوكولاتة كبيرة، بيتخبز يوميًا.' },
    { id: 'honeycake', cat: 'sweets', name: 'كيك عسل وجوز', unit: 'قطعة', price: 70,
      desc: 'طبقات عسل وجوز، من غير سكر مضاف.' },

    /* عسل ومكسرات */
    { id: 'honeynatural', cat: 'honey', name: 'عسل نحل طبيعي', unit: 'نص كيلو', price: 260, img: 'photos/p-honey.webp', featured: true, best: true,
      desc: 'عسل نحل من منحل في الفيوم، من غير تسخين ولا سكر. لونه غامق وطعمه قوي.' },
    { id: 'honeywhite', cat: 'honey', name: 'عسل أبيض', unit: 'نص كيلو', price: 190,
      desc: 'عسل زهور فاتح اللون، حلاوة هادية ومناسب للعيال وللتحلية.' },
    { id: 'halva', cat: 'honey', name: 'حلاوة طحينية بالمكسرات', unit: 'نص كيلو', price: 165, img: 'photos/p-halva.webp', best: true,
      desc: 'طحينة سمسم بلدي محمص، بفستق ولوز مجروش على الوش. بتتقطع من الطحينة الطازة.' },
    { id: 'mixednuts', cat: 'honey', name: 'مكسرات مشكل', unit: 'نص كيلو', price: 340, img: 'photos/p-mixednuts.webp',
      desc: 'لوز وبندق وكاجو وفستق، محمصين على النار وبيخلطوا قدامك.' },
    { id: 'peanut', cat: 'honey', name: 'فولية سوداني محمص', unit: 'نص كيلو', price: 140,
      desc: 'سوداني محمص بالملح الخفيف، بيتحمص عندنا كل يوم.' },
    { id: 'hazelnut', cat: 'honey', name: 'بندق محمص', unit: 'نص كيلو', price: 430,
      desc: 'بندق تركي محمص، مقشر وجاهز للأكل أو للحلويات.' },
    { id: 'almonds', cat: 'honey', name: 'لوز مقشر', unit: 'نص كيلو', price: 380, img: 'photos/p-almonds.webp',
      desc: 'لوز مقشر ومحمص تحميص خفيف، بينزل في الحلويات وفي الفطار.' },
    { id: 'walnut', cat: 'honey', name: 'عين جمل (جوز)', unit: 'نص كيلو', price: 470,
      desc: 'جوز مقشر، أنصاف كاملة، من غير قشر ولا كسر.' }
  ];

  var LOGO_LOCKUP = '<span class="lockup"><svg class="lockup-mark" viewBox="0 0 64 64" aria-hidden="true"><path d="M19 33V21l6.5 6L32 13l6.5 14L45 21v12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M15 48a17 17 0 0 1 34 0Z" fill="currentColor"/><path d="M25 40.5h14M22.5 45h19" stroke="var(--cream,#FAF6EF)" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg><span class="lockup-text"><span class="lockup-name">المذاق الملكي</span><span class="lockup-sub">مخبز · من ٢٠٢٦</span></span></span>';
  var LOGO_MARK = '<svg class="band-mark" viewBox="0 0 64 64" aria-hidden="true"><path d="M19 33V21l6.5 6L32 13l6.5 14L45 21v12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M15 48a17 17 0 0 1 34 0Z" fill="currentColor"/><path d="M25 40.5h14M22.5 45h19" stroke="var(--cream,#FAF6EF)" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg>';

  var AREAS = ['مغاغة', 'بني مزار', 'مطاي', 'سمالوط', 'المنيا', 'العدوة', 'دير مواس'];

  var TRACK_STEPS = [
    { key: 'placed', title: 'تم استلام الطلب', desc: 'طلبك وصل للفرع واتسجل.' },
    { key: 'baking', title: 'في الفرن', desc: 'بنجهز الأصناف وبنخبزها طازة.' },
    { key: 'ready', title: 'جاهز للتسليم', desc: 'الطلب اتغلف ومستني المندوب.' },
    { key: 'way', title: 'في الطريق إليك', desc: 'المندوب استلم الطلب وطالع.' },
    { key: 'done', title: 'تم التسليم', desc: 'ألف هنا وشفا.' }
  ];
  /* demo timeline in minutes after the order was placed */
  var TRACK_AT = [0, 3, 12, 22, 40];

  var ICON = {
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    wheat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 11c-2.6-.6-4.2-2.3-4.6-4.6 2.5.1 4.1 1.6 4.6 4.6Zm0 0c2.6-.6 4.2-2.3 4.6-4.6-2.5.1-4.1 1.6-4.6 4.6Z" fill="currentColor"/><path d="M12 16c-2.6-.6-4.2-2.3-4.6-4.6 2.5.1 4.1 1.6 4.6 4.6Zm0 0c2.6-.6 4.2-2.3 4.6-4.6-2.5.1-4.1 1.6-4.6 4.6Z" fill="currentColor" opacity=".7"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.6V12l3 1.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h10v8H3zM13 10h4l3 3v2h-7z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="7" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    cake: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h16v-6a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6Z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 11V8M12 5.6v.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    cart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 7V6a3 3 0 0 1 6 0v1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 11v5.5M12 7.8v.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h3l1.5 4-2 1.4a11 11 0 0 0 5.6 5.6l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5 5.7 2 2 0 0 1 7 3.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6a8.3 8.3 0 0 0-7 12.6L4 20.4l4.3-1a8.3 8.3 0 1 0 3.7-15.8Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9.4 8.6c.3-.1.6 0 .8.4l.6 1.2c.1.3 0 .5-.2.7l-.5.5c.5 1 1.4 1.8 2.4 2.3l.5-.6c.2-.2.5-.3.7-.1l1.2.6c.3.2.4.5.3.8-.3.9-1.2 1.4-2.1 1.3-2.6-.3-4.6-2.3-4.9-4.9-.1-.9.4-1.7 1.2-2.2Z" fill="currentColor"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6.4-6 6.4-10.4A6.4 6.4 0 0 0 5.6 10.6C5.6 15 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10.4" r="2.3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6 8 12l6.5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ---------------- helpers ---------------- */
  var ROUTE_RE = /\/(menu|cart|checkout|track|about|contact)\/?$/;
  var BASE = (function () {
    var p = location.pathname;
    if (/index\.html$/.test(p)) p = p.replace(/index\.html$/, '');
    p = p.replace(ROUTE_RE, '/');
    if (!p.endsWith('/')) p += '/';
    return p;
  })();

  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function money(n) {
    return Number(n).toLocaleString('en-US') + ' ' + SHOP.currency;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function product(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function store(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  /* cart: { productId: qty } */
  var cart = store('mzm.cart', {});
  var orders = store('mzm.orders', []);

  function cartCount() {
    var n = 0;
    for (var k in cart) if (cart[k] > 0) n += cart[k];
    return n;
  }
  function cartLines() {
    var lines = [];
    for (var k in cart) {
      var p = product(k);
      if (p && cart[k] > 0) lines.push({ p: p, qty: cart[k], total: p.price * cart[k] });
    }
    return lines;
  }
  function cartSubtotal() {
    return cartLines().reduce(function (s, l) { return s + l.total; }, 0);
  }
  function deliveryFee() {
    var sub = cartSubtotal();
    if (sub <= 0) return 0;
    return sub >= SHOP.freeDeliveryOver ? 0 : SHOP.deliveryFee;
  }

  function setQty(id, qty) {
    var pMin = product(id);
    var mn = pMin && pMin.min ? pMin.min : 1;
    if (qty <= 0) delete cart[id]; else cart[id] = Math.min(Math.max(qty, mn), 60);
    save('mzm.cart', cart);
    paintCart();
    var onCartView = document.body.getAttribute('data-route') === 'cart' || document.body.getAttribute('data-route') === 'checkout';
    if (onCartView) render();
  }

  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.setAttribute('data-show', 'true');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.removeAttribute('data-show'); }, 2200);
  }

  function paintCart() {
    var n = cartCount();
    var badge = document.getElementById('cartCount');
    badge.textContent = n;
    badge.setAttribute('data-empty', n === 0 ? 'true' : 'false');
    paintDrawer();
  }

  /* ---------------- drawer ---------------- */
  function paintDrawer() {
    var body = document.getElementById('drawerBody');
    var foot = document.getElementById('drawerFoot');
    if (!body) return;
    var lines = cartLines();
    if (!lines.length) {
      body.innerHTML = '<div class="drawer-empty">' + ICON.cart +
        '<p>السلة فاضية لسه.</p><p style="font-size:13px;color:var(--ink-3);margin-top:6px">اختار من المنيو وابدأ طلبك.</p></div>';
      foot.innerHTML = '<a class="btn btn-primary btn-block" href="/menu" data-link>شوف المنيو</a>';
      return;
    }
    body.innerHTML = lines.map(function (l) {
      return '<div class="cart-line">' +
        '<h3>' + esc(l.p.name) + ' <span class="line-meta">· ' + (l.p.perPiece ? money(l.p.price) + ' للقطعة' : esc(l.p.unit)) + '</span></h3>' +
        (l.p.min ? '<p class="line-note">الحد الأدنى ' + l.p.min + ' قطع · ' + money(l.p.price) + ' للقطعة</p>' : '') +
        '<span class="line-price">' + money(l.total) + '</span>' +
        '<div class="line-actions">' +
          '<div class="qty">' +
            '<button type="button" data-dec="' + l.p.id + '" aria-label="تقليل الكمية">−</button>' +
            '<span aria-label="الكمية">' + l.qty + '</span>' +
            '<button type="button" data-inc="' + l.p.id + '" aria-label="زيادة الكمية">+</button>' +
          '</div>' +
          '<button type="button" class="remove-btn" data-remove="' + l.p.id + '">شيل</button>' +
        '</div>' +
      '</div>';
    }).join('');
    var sub = cartSubtotal();
    var fee = deliveryFee();
    foot.innerHTML =
      '<div class="sum-row"><span>المجموع الفرعي</span><span>' + money(sub) + '</span></div>' +
      '<div class="sum-row"><span>التوصيل</span><span>' + (fee === 0 ? 'مجاني' : money(fee)) + '</span></div>' +
      '<div class="sum-row total"><span>الإجمالي</span><span>' + money(sub + fee) + '</span></div>' +
      (sub < SHOP.freeDeliveryOver ? '<p class="sum-note">التوصيل مجاني للطلبات فوق ' + money(SHOP.freeDeliveryOver) + '.</p>' : '') +
      '<a class="btn btn-primary btn-block" href="/checkout" data-link style="margin-top:12px">كمل الطلب</a>';
  }

  function openDrawer() {
    document.getElementById('drawer').setAttribute('data-open', 'true');
    document.getElementById('drawerOverlay').setAttribute('data-open', 'true');
    document.body.style.overflow = 'hidden';
    var c = document.getElementById('drawerClose');
    if (c) c.focus();
  }
  function closeDrawer() {
    document.getElementById('drawer').removeAttribute('data-open');
    document.getElementById('drawerOverlay').removeAttribute('data-open');
    document.body.style.overflow = '';
  }

  /* ---------------- views ---------------- */
  var HOME_BEST = ['fino', 'croissant', 'tortechoc', 'baklava', 'feteer', 'cheesecake'];

  function priceHTML(p, cls) {
    var c = 'price' + (cls ? ' ' + cls : '');
    if (p.perPiece) return '<span class="' + c + '">' + money(p.price) + '<small>/ القطعة</small></span>';
    return '<span class="' + c + '">' + money(p.price) + '</span>';
  }
  function minChip(p) {
    if (!p.min) return '';
    return '<span class="min-chip">من ' + p.min + ' قطع · ' + money(p.price * p.min) + '</span>';
  }
  function addBtn(p, cls) {
    var lbl = p.min ? 'ضيف ' + p.min : 'ضيف';
    return '<button type="button" class="add-btn ' + (cls || '') + '" data-add="' + p.id + '" data-label="' + lbl + '">' +
      '<span class="add-ico">' + ICON.plus + '</span><span class="add-label">' + lbl + '</span></button>';
  }

  function photoCard(p, delay) {
    return '<article class="photo-card" data-reveal style="--d:' + (delay || 0) + 'ms">' +
      '<a class="photo-card-media" href="/menu" data-link data-noop="1" tabindex="-1" aria-hidden="true">' +
        '<img src="' + p.img + '" width="760" height="570" alt="' + esc(p.name) + '" loading="lazy" decoding="async">' +
      '</a>' +
      '<div class="photo-card-body">' +
        '<div class="photo-card-top"><h3>' + esc(p.name) + '</h3><span class="unit">' + esc(p.unit) + '</span></div>' +
        '<p>' + esc(p.desc) + '</p>' +
        '<div class="photo-card-foot">' + priceHTML(p) + addBtn(p) + '</div>' + minChip(p) +
      '</div>' +
    '</article>';
  }

  function featCard(p) {
    return '<article class="feat-card" data-reveal>' +
      '<div class="feat-media"><img src="' + p.img + '" width="760" height="760" alt="' + esc(p.name) + '" loading="lazy" decoding="async">' +
        '<span class="feat-badge">' + (p.cat === 'bread' ? 'بيتخبز كل ساعة' : 'توصية الفرن') + '</span></div>' +
      '<div class="feat-body">' +
        '<span class="kicker">' + esc(p.unit) + '</span>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(p.desc) + '</p>' +
        '<div class="feat-foot">' + priceHTML(p, 'price-lg') + addBtn(p, 'btn-lg') + '</div>' + minChip(p) +
      '</div>' +
    '</article>';
  }

  function counterRow(p, i) {
    return '<div class="counter-row" data-reveal style="--d:' + (i % 4) * 40 + 'ms">' +
      '<div class="counter-main"><h3>' + esc(p.name) + '<span class="unit">' + esc(p.unit) + '</span></h3>' +
        '<p>' + esc(p.desc) + '</p></div>' +
      '<div class="counter-foot">' + priceHTML(p) + addBtn(p) + '</div>' +
    '</div>';
  }

  function catOpener(c, count) {
    return '<header class="cat-open cat-open--' + c.id + '" data-reveal>' +
      '<div class="cat-open-media"><img src="' + c.img + '" width="720" height="540" alt="' + esc(c.name) + '" loading="lazy" decoding="async"></div>' +
      '<div class="cat-open-text">' +
        '<span class="kicker">' + esc(c.kicker) + '</span>' +
        '<h2>' + esc(c.name) + '</h2>' +
        '<p>' + esc(c.note) + '</p>' +
        '<span class="cat-open-count">' + count + ' صنف</span>' +
      '</div>' +
    '</header>';
  }

  function viewHome() {
    var best = HOME_BEST.map(product).filter(Boolean);
    return '' +
    '<section class="hero"><div class="wrap"><div class="hero-grid">' +
      '<div class="hero-copy">' +
        '<span class="eyebrow"><span class="dot"></span>فينو طازج كل ساعة · من ٦ الصبح</span>' +
        '<h1>فينو طري وجاتو،<br>من <em>فرننا</em> لبيتك</h1>' +
        '<p class="hero-lead">فينو بيتخبز على دفعات طول اليوم، معجنات بزبدة طبيعية، وتورت وجاتو بيتعملوا على الطلب. من غير مواد حافظة.</p>' +
        '<div class="hero-cta">' +
          '<a class="btn btn-primary" href="/menu" data-link>اطلب دلوقتي</a>' +
          '<a class="btn btn-ghost" href="#best">شوف الأكثر طلبًا</a>' +
        '</div>' +
        '<ul class="hero-trust">' +
          '<li>' + ICON.wheat + 'مخبوز كل ساعة</li>' +
          '<li>' + ICON.truck + 'توصيل خلال ٦٠ دقيقة</li>' +
          '<li>' + ICON.cake + 'تورت وجاتو بالطلب</li>' +
        '</ul>' +
      '</div>' +
      '<div class="hero-media">' +
        '<img src="photos/fino-hero.webp" width="1400" height="933" alt="صينية عيش فينو طازج من فرن المذاق الملكي" fetchpriority="high" decoding="async">' +
        '<div class="hero-badge"><div><strong>+٤٠ صنف</strong><span>خبز ومعجنات وتورت وحلويات</span></div></div>' +
      '</div>' +
    '</div></div></section>' +

    '<section class="section"><div class="wrap">' +
      '<div class="section-head"><div><h2>الأقسام</h2><p>خمس أقسام، كل واحد بيتخبز في وقته.</p></div>' +
        '<a class="section-link" href="/menu" data-link>كل المنيو ' + ICON.arrow + '</a></div>' +
      '<div class="cat-grid">' + CATS.map(function (c, i) {
        var n = PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
        return '<a class="cat-card" href="/menu" data-link data-cat-jump="' + c.id + '" data-reveal style="--d:' + i * 60 + 'ms">' +
          '<img src="' + c.img + '" width="720" height="540" alt="' + esc(c.name) + '" loading="lazy" decoding="async">' +
          '<div class="cat-card-body"><span class="kicker kicker-light">' + esc(c.kicker) + '</span>' +
          '<strong>' + esc(c.name) + '</strong><span class="cat-card-count">' + n + ' أصناف</span></div>' +
        '</a>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="section best-section" id="best"><div class="wrap">' +
      '<div class="section-head"><div><h2>الأكثر طلبًا</h2><p>اللي الزباين بيرجعوا له كل أسبوع.</p></div>' +
        '<a class="section-link" href="/menu" data-link>المنيو كامل ' + ICON.arrow + '</a></div>' +
      '<div class="best-grid">' + best.map(function (p, i) {
        return '<article class="best-card' + (i === 0 ? ' is-lead' : '') + '" data-reveal style="--d:' + i * 60 + 'ms">' +
          '<div class="best-media"><img src="' + p.img + '" width="760" height="570" alt="' + esc(p.name) + '" loading="lazy" decoding="async">' +
            (i === 0 ? '<span class="best-flag">الأكثر طلبًا</span>' : '') + '</div>' +
          '<div class="best-body">' +
            '<h3>' + esc(p.name) + '</h3>' +
            '<p>' + esc(p.desc) + '</p>' +
            '<div class="best-foot">' + priceHTML(p) + addBtn(p) + '</div>' +
          '</div>' +
        '</article>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="section why"><div class="wrap">' +
      '<div class="section-head"><div><h2>ليه المذاق الملكي؟</h2><p>مخبز صغير، بس كل حاجة فيه بتتعمل على مهل.</p></div></div>' +
      '<div class="why-grid">' +
        '<div class="why-item" data-reveal><div class="why-ico">' + ICON.wheat + '</div><h3>دفعات صغيرة طول اليوم</h3><p>الفينو بيتخبز كل ساعة، والخبز بيتخمر ١٨ ساعة، عشان توصلك سخن مش من إمبارح.</p></div>' +
        '<div class="why-item" data-reveal style="--d:80ms"><div class="why-ico">' + ICON.truck + '</div><h3>توصيل في نفس اليوم</h3><p>طلبات الخبز والمعجنات بتوصل خلال ٦٠ دقيقة داخل مغاغة والمنيا.</p></div>' +
        '<div class="why-item" data-reveal style="--d:160ms"><div class="why-ico">' + ICON.cake + '</div><h3>تورت وحلويات بالطلب</h3><p>تورت عيد ميلاد وجاتو بالاسم والتصميم، وبقلاوة وبيتي فور بيتعلبوا للزيارات.</p></div>' +
      '</div>' +
    '</div></section>' +

    '<section class="band"><div class="wrap band-grid">' +
      '<div>' + LOGO_MARK + '<h2>بنفتح بدري، وبنقفل متأخر</h2><p>تقدر تستلم من الفرع أو تطلب توصيل. الحد الأدنى للطلب ' + money(SHOP.minOrder) + '، والتوصيل مجاني فوق ' + money(SHOP.freeDeliveryOver) + '.</p></div>' +
      '<div class="band-item"><strong>مواعيد العمل</strong><span>يوميًا ٦:٠٠ ص — ١١:٠٠ م</span></div>' +
      '<div class="band-item"><strong>الفرع</strong><span>' + esc(SHOP.area) + '</span></div>' +
    '</div></section>';
  }

  function viewMenu() {
    return '' +
    '<section class="page-head"><div class="wrap">' +
      '<div class="breadcrumb"><a href="/" data-link>الرئيسية</a><span>/</span><span>المنيو</span></div>' +
      '<h1>المنيو</h1>' +
      '<p>كل قسم بيفتح بصنفه المميز، وبعده باقي الأصناف على الكاونتر. الأسعار بالجنيه المصري، واللي عليه «بالطلب» بيحتاج حجز ٢٤ ساعة.</p>' +
    '</div></section>' +
    '<div class="menu-tabs"><div class="wrap"><div class="menu-tabs-inner" id="menuTabs">' +
      CATS.map(function (c, i) {
        return '<button type="button" class="tab" data-tab="' + c.id + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + esc(c.name) + '</button>';
      }).join('') +
    '</div></div></div>' +
    '<div class="wrap">' + CATS.map(function (c) {
      var items = PRODUCTS.filter(function (p) { return p.cat === c.id; });
      var feat = items.filter(function (p) { return p.featured; })[0];
      var rest = items.filter(function (p) { return p !== feat; });
      var photos = rest.filter(function (p) { return p.img; }).slice(0, 3);
      var rows = rest.filter(function (p) { return photos.indexOf(p) === -1; });
      return '<section class="cat-section cat-section--' + (c.theme || 'paper') + '" id="cat-' + c.id + '">' +
        catOpener(c, items.length) +
        (feat ? featCard(feat) : '') +
        (photos.length ? '<div class="photo-grid" data-count="' + photos.length + '">' + photos.map(function (p, i) { return photoCard(p, i * 70); }).join('') + '</div>' : '') +
        (rows.length ? '<div class="counter"><div class="counter-head"><span>على الكاونتر</span><span>' + rows.length + ' أصناف</span></div>' +
          '<div class="counter-grid">' + rows.map(counterRow).join('') + '</div></div>' : '') +
      '</section>';
    }).join('') + '</div>';
  }

  function viewCheckout() {
    var lines = cartLines();
    if (!lines.length) {
      return '<section class="page-head"><div class="wrap">' +
        '<h1>الطلب</h1><p>السلة فاضية. اختار حاجة من المنيو الأول.</p>' +
        '<p style="margin-top:18px"><a class="btn btn-primary" href="/menu" data-link>شوف المنيو</a></p>' +
      '</div></section>';
    }
    var sub = cartSubtotal();
    var fee = deliveryFee();
    return '' +
    '<section class="page-head"><div class="wrap">' +
      '<div class="breadcrumb"><a href="/" data-link>الرئيسية</a><span>/</span><a href="/menu" data-link>المنيو</a><span>/</span><span>الطلب</span></div>' +
      '<h1>بيانات الطلب</h1>' +
    '</div></section>' +
    '<div class="wrap"><form class="form-grid" id="checkoutForm" novalidate>' +
      '<div>' +
        '<div class="card">' +
          '<h2>طريقة الاستلام</h2>' +
          '<div class="seg" style="margin-bottom:18px">' +
            '<label><input type="radio" name="type" value="delivery" checked> توصيل للعنوان</label>' +
            '<label><input type="radio" name="type" value="pickup"> استلام من الفرع</label>' +
          '</div>' +
          '<div class="field"><label for="fName">الاسم</label>' +
            '<input class="input" id="fName" name="name" autocomplete="name" placeholder="اسمك بالكامل" required>' +
            '<div class="field-error" data-err="name"></div></div>' +
          '<div class="field-row">' +
            '<div class="field"><label for="fPhone">الموبايل</label>' +
              '<input class="input" id="fPhone" name="phone" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" required dir="ltr">' +
              '<div class="field-error" data-err="phone"></div></div>' +
            '<div class="field"><label for="fArea">المنطقة</label>' +
              '<select id="fArea" name="area">' + AREAS.map(function (a) { return '<option>' + esc(a) + '</option>'; }).join('') + '</select></div>' +
          '</div>' +
          '<div class="field" data-delivery-only><label for="fAddress">العنوان <span class="hint">الشارع، رقم العمارة، الدور</span></label>' +
            '<textarea id="fAddress" name="address" placeholder="مثال: شارع ٢٤، عمارة ٧، الدور التالت، شقة ١٢"></textarea>' +
            '<div class="field-error" data-err="address"></div></div>' +
          '<div class="field"><label for="fNotes">ملاحظات <span class="hint">اختياري</span></label>' +
            '<textarea id="fNotes" name="notes" placeholder="مثال: من غير سكر، اتصل قبل الوصول"></textarea></div>' +
        '</div>' +
        '<div class="card" style="margin-top:16px">' +
          '<h2>طريقة الدفع</h2>' +
          '<p>الموقع تجريبي، فمفيش دفع إلكتروني حقيقي.</p>' +
          '<div class="seg">' +
            '<label><input type="radio" name="payment" value="cash" checked> كاش عند الاستلام</label>' +
            '<label><input type="radio" name="payment" value="instapay"> إنستاباي (تجريبي)</label>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<div class="card">' +
          '<h2>ملخص الطلب</h2>' +
          '<div class="summary-lines">' +
            lines.map(function (l) {
              return '<div class="summary-item"><span>' + esc(l.p.name) + ' × ' + l.qty + (l.p.perPiece ? ' <small>(' + money(l.p.price) + ' للقطعة)</small>' : '') + '</span><b>' + money(l.total) + '</b></div>';
            }).join('') +
          '</div>' +
          '<div class="sum-row" style="margin-top:10px"><span>المجموع الفرعي</span><span>' + money(sub) + '</span></div>' +
          '<div class="sum-row" data-fee-row><span>التوصيل</span><span>' + (fee === 0 ? 'مجاني' : money(fee)) + '</span></div>' +
          '<div class="sum-row total"><span>الإجمالي</span><span>' + money(sub + fee) + '</span></div>' +
          '<button class="btn btn-primary btn-block" type="submit" style="margin-top:14px">أكد الطلب</button>' +
          '<div class="demo-note">' + ICON.info +
            '<span>ده طلب تجريبي: مفيش دفع ولا حجز حقيقي، والطلب بيتبعتلك على واتساب المخبز عشان تتأكد من الشكل النهائي.</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</form></div>';
  }

  function viewTrack() {
    var list = orders.slice().reverse();
    return '' +
    '<section class="page-head"><div class="wrap">' +
      '<div class="breadcrumb"><a href="/" data-link>الرئيسية</a><span>/</span><span>تتبع الطلب</span></div>' +
      '<h1>تتبع طلبك</h1>' +
      '<p>حالة الطلب بتتحاكى على الموقع نفسه للتجربة، فبتتقدم تلقائيًا مع الوقت من لحظة تأكيد الطلب.</p>' +
    '</div></section>' +
    '<div class="wrap">' +
      (list.length ? '<div class="track-list">' + list.map(orderCard).join('') + '</div>'
        : '<div class="track-empty"><p>مفيش طلبات متسجلة على الجهاز ده لسه.</p>' +
          '<p style="margin-top:14px"><a class="btn btn-primary" href="/menu" data-link>ابدأ طلب</a></p></div>') +
    '</div>';
  }

  function orderCard(o) {
    var mins = Math.max(0, Math.floor((Date.now() - o.createdAt) / 60000));
    var idx = 0;
    for (var i = 0; i < TRACK_AT.length; i++) if (mins >= TRACK_AT[i]) idx = i;
    var when = new Date(o.createdAt).toLocaleString('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    var eta = o.type === 'pickup' ? 'جاهز للاستلام بعد ٢٥ دقيقة' : 'التوصيل المتوقع خلال ٤٥–٦٠ دقيقة';
    return '<article class="track-card">' +
      '<div class="track-card-head"><div><h3>طلب ' + esc(o.id) + '</h3>' +
        '<div class="track-meta">' + esc(when) + ' · ' + (o.type === 'pickup' ? 'استلام من الفرع' : 'توصيل') + '</div>' +
        '<div class="track-meta">' + esc(o.items.map(function (i) { return i.name + ' × ' + i.qty; }).join('، ')) + '</div></div>' +
        '<span class="status-pill">' + TRACK_STEPS[idx].title + '</span></div>' +
      '<div class="steps">' + TRACK_STEPS.map(function (s, i) {
        var state = i < idx ? 'done' : (i === idx ? 'active' : 'todo');
        return '<div class="step" data-state="' + state + '">' +
          '<span class="step-dot">' + (i <= idx ? ICON.check : '') + '</span>' +
          '<div><div class="step-title">' + esc(s.title) + '</div><div class="step-desc">' + esc(s.desc) + '</div></div>' +
        '</div>';
      }).join('') + '</div>' +
      '<div class="sum-row total" style="margin-top:6px"><span>الإجمالي</span><span>' + money(o.total) + '</span></div>' +
      '<div class="sum-note">' + esc(eta) + ' · حالة تجريبية للعرض</div>' +
    '</article>';
  }

  function viewAbout() {
    return '' +
    '<section class="page-head"><div class="wrap">' +
      '<div class="breadcrumb"><a href="/" data-link>الرئيسية</a><span>/</span><span>عن المخبز</span></div>' +
      '<h1>عن المذاق الملكي</h1>' +
    '</div></section>' +
    '<section class="section" style="padding-top:14px"><div class="wrap two-col">' +
      '<div class="about-media"><img src="photos/hero-counter.webp" width="1200" height="800" alt="كاونتر المذاق الملكي: صواني فينو وكرواسون وكيك" loading="lazy"></div>' +
      '<div><h2 style="font-size:clamp(1.5rem,2.6vw,2rem);color:var(--deep)">مخبز صغير بيعمل حاجة واحدة كويس</h2>' +
        '<p style="margin-top:12px;color:var(--ink-2)">بدأنا بعجين بسيط: دقيق، مية، ملح، وخميرة. الفينو بيتخبز كل ساعة على دفعات صغيرة، والخبز بيتخمر ١٨ ساعة، عشان اللي بيوصل بيتك يكون لسه سخن.</p>' +
        '<p style="margin-top:12px;color:var(--ink-2)">المعجنات بالزبدة الطبيعية، والتورت والجاتو بيتعملوا على الطلب بالاسم والتصميم. بنخبز من غير مواد حافظة، فالأفضل تتاكل في يومها.</p>' +
        '<div class="facts">' +
          '<div class="fact">' + ICON.clock + '<span>١٨ ساعة تخمير للخبز البلدي والساوردو</span></div>' +
          '<div class="fact">' + ICON.truck + '<span>توصيل داخل مغاغة والمنيا خلال ٦٠ دقيقة</span></div>' +
          '<div class="fact">' + ICON.cake + '<span>طلبات المناسبات بحجز ٢٤ ساعة</span></div>' +
        '</div></div>' +
    '</div></section>';
  }

  function viewContact() {
    return '' +
    '<section class="page-head"><div class="wrap">' +
      '<div class="breadcrumb"><a href="/" data-link>الرئيسية</a><span>/</span><span>تواصل</span></div>' +
      '<h1>تواصل معانا</h1>' +
      '<p>لو عندك سؤال عن طلب أو عايز تحجز كيك لمناسبة، كلمنا على واتساب أو على التليفون.</p>' +
    '</div></section>' +
    '<section class="section" style="padding-top:16px"><div class="wrap two-col">' +
      '<div class="card"><h2>بيانات التواصل</h2><div class="contact-list">' +
        '<a href="https://wa.me/' + SHOP.whatsapp + '" target="_blank" rel="noopener">' + ICON.whatsapp + 'واتساب الطلبات</a>' +
        '<a href="tel:' + SHOP.phone + '">' + ICON.phone + '<span dir="ltr">0111 934 6488</span></a>' +
        '<div>' + ICON.pin + esc(SHOP.area) + '</div>' +
        '<div>' + ICON.clock + 'يوميًا ٦:٠٠ ص — ١١:٠٠ م</div>' +
      '</div></div>' +
      '<div class="card"><h2>أسئلة متكررة</h2>' +
        '<div class="facts">' +
          '<div class="fact">' + ICON.info + '<span><b>التوصيل بياخد قد إيه؟</b><br>من ٤٥ لـ ٦٠ دقيقة جوه مغاغة والمنيا.</span></div>' +
          '<div class="fact">' + ICON.info + '<span><b>أقدر أحجز كيك؟</b><br>أيوه، بحجز ٢٤ ساعة، والطلب بيتبعت على واتساب.</span></div>' +
          '<div class="fact">' + ICON.info + '<span><b>الموقع ده حقيقي؟</b><br>ده موقع تجريبي للعرض، مفيش دفع أو طلبات حقيقية.</span></div>' +
        '</div>' +
      '</div>' +
    '</div></section>';
  }

  /* ---------------- scroll reveal ---------------- */
  var revealObserver = null;
  function initReveal() {
    var nodes = document.querySelectorAll('[data-reveal]:not(.in)');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            revealObserver.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    nodes.forEach(function (n) { revealObserver.observe(n); });
  }

  /* ---------------- routing ---------------- */
  var lastOrder = null;

  function currentRoute() {
    var p = location.pathname;
    if (p.indexOf(BASE) === 0) p = p.slice(BASE.length);
    p = p.replace(/index\.html$/, '').replace(/^\/+|\/+$/g, '');
    return p;
  }
  function nav(path) {
    var url = BASE + String(path).replace(/^\/+/, '');
    history.pushState({}, '', url);
    lastOrder = null;
    closeDrawer();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function render() {
    var route = currentRoute();
    var view = viewHome;
    if (route === 'menu') view = viewMenu;
    else if (route === 'checkout') view = viewCheckout;
    else if (route === 'track') view = viewTrack;
    else if (route === 'about') view = viewAbout;
    else if (route === 'contact') view = viewContact;
    else if (route === 'cart') { view = viewCheckout; }

    var main = document.getElementById('main');
    if (route === 'checkout' && lastOrder) {
      main.innerHTML = viewSuccess(lastOrder);
    } else {
      main.innerHTML = view();
    }
    document.body.setAttribute('data-route', route || 'home');

    document.querySelectorAll('.nav a[data-nav]').forEach(function (a) {
      var target = a.getAttribute('href').replace(/^\//, '') || 'home';
      if (target === (route || 'home')) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.getElementById('mobileNav').hidden = true;
    document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
    paintCart();
    if (route === 'checkout' || route === 'cart') bindCheckout();
    initReveal();
  }

  /* ---------------- order ---------------- */
  function newId() {
    return 'MZ-' + Date.now().toString(36).slice(-5).toUpperCase();
  }

  function whatsappText(o) {
    var lines = ['طلب جديد من موقع ' + SHOP.name, 'رقم الطلب: ' + o.id, ''];
    o.items.forEach(function (i) {
      lines.push('• ' + i.name + ' × ' + i.qty + ' — ' + money(i.price * i.qty));
    });
    lines.push('', 'المجموع الفرعي: ' + money(o.subtotal));
    lines.push('التوصيل: ' + (o.delivery === 0 ? 'مجاني' : money(o.delivery)));
    lines.push('الإجمالي: ' + money(o.total));
    lines.push('', 'الاسم: ' + o.customer.name);
    lines.push('الموبايل: ' + o.customer.phone);
    lines.push('الاستلام: ' + (o.type === 'pickup' ? 'استلام من الفرع' : 'توصيل — ' + o.customer.area + '، ' + o.customer.address));
    if (o.customer.notes) lines.push('ملاحظات: ' + o.customer.notes);
    lines.push('الدفع: ' + (o.payment === 'instapay' ? 'إنستاباي (تجريبي)' : 'كاش عند الاستلام'));
    return lines.join('\n');
  }

  function viewSuccess(o) {
    return '<section class="success"><div class="wrap">' +
      '<div class="success-logo">' + LOGO_LOCKUP + '</div>' +
      '<div class="success-ico">' + ICON.check + '</div>' +
      '<h1>تم تسجيل الطلب</h1>' +
      '<p>ده طلب تجريبي اتسجل على الجهاز، ورقمه:</p>' +
      '<div class="order-code">' + esc(o.id) + '</div>' +
      '<p>عشان الطلب يوصل فعليًا، ابعت التفاصيل على واتساب المخبز من الزرار اللي تحت.</p>' +
      '<div class="success-actions">' +
        '<a class="btn btn-primary" id="waSend" href="https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(whatsappText(o)) + '" target="_blank" rel="noopener">' + ICON.whatsapp + 'ابعت الطلب على واتساب</a>' +
        '<a class="btn btn-ghost" href="/track" data-link>تتبع الطلب</a>' +
        '<a class="btn btn-ghost" href="/menu" data-link>اطلب حاجة تانية</a>' +
      '</div>' +
      '<div class="demo-note" style="text-align:start;margin-top:24px">' + ICON.info +
        '<span>الموقع تجريبي: مفيش دفع إلكتروني، ومفيش طلب بيوصل لأي مطبخ. حالة التتبع على صفحة «تتبع الطلب» بتتحاكى للعرض بس.</span>' +
      '</div>' +
    '</div></section>';
  }

  function bindCheckout() {
    var form = document.getElementById('checkoutForm');
    if (!form) return;
    var deliveryOnly = form.querySelectorAll('[data-delivery-only]');
    var feeRow = form.querySelector('[data-fee-row]');
    function syncType() {
      var type = form.querySelector('input[name="type"]:checked').value;
      deliveryOnly.forEach(function (f) { f.style.display = type === 'pickup' ? 'none' : ''; });
      if (feeRow) {
        var sub = cartSubtotal();
        var fee = type === 'pickup' ? 0 : deliveryFee();
        feeRow.lastElementChild.textContent = fee === 0 ? 'مجاني' : money(fee);
        var totalRow = form.querySelector('.sum-row.total');
        if (totalRow) totalRow.lastElementChild.textContent = money(sub + fee);
      }
    }
    form.querySelectorAll('input[name="type"]').forEach(function (r) { r.addEventListener('change', syncType); });
    syncType();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = String(data.get('name') || '').trim();
      var phone = String(data.get('phone') || '').replace(/\s|-/g, '');
      var type = data.get('type');
      var address = String(data.get('address') || '').trim();
      var ok = true;
      function err(field, msg) {
        var box = form.querySelector('[data-err="' + field + '"]');
        var input = form.querySelector('[name="' + field + '"]');
        if (box) box.textContent = msg || '';
        if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (msg) ok = false;
      }
      err('name', name.length < 3 ? 'اكتب الاسم بالكامل (٣ حروف على الأقل).' : '');
      err('phone', /^01\d{9}$/.test(phone) ? '' : 'رقم الموبايل لازم يبقى ١١ رقم ويبدأ بـ 01.');
      if (type === 'delivery') err('address', address.length < 8 ? 'اكتب العنوان بالتفصيل (الشارع ورقم العمارة).' : '');
      if (!ok) {
        var first = form.querySelector('[aria-invalid="true"]');
        if (first) first.focus();
        return;
      }
      var lines = cartLines();
      var sub = cartSubtotal();
      var fee = type === 'pickup' ? 0 : deliveryFee();
      var order = {
        id: newId(),
        createdAt: Date.now(),
        items: lines.map(function (l) { return { id: l.p.id, name: l.p.name, price: l.p.price, qty: l.qty }; }),
        subtotal: sub,
        delivery: fee,
        total: sub + fee,
        type: type,
        payment: data.get('payment'),
        customer: { name: name, phone: phone, area: data.get('area'), address: address, notes: String(data.get('notes') || '').trim() }
      };
      orders.push(order);
      save('mzm.orders', orders);
      cart = {};
      save('mzm.cart', cart);
      lastOrder = order;
      if (currentRoute() === 'cart') history.pushState({}, '', BASE + 'checkout');
      render();
      window.scrollTo({ top: 0 });
    });
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-link]');
    if (link) {
      var href = link.getAttribute('href');
      if (href && href.charAt(0) === '/') {
        e.preventDefault();
        var jump = link.getAttribute('data-cat-jump');
        nav(href);
        if (jump) setTimeout(function () {
          var sec = document.getElementById('cat-' + jump);
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
        return;
      }
    }
    var add = e.target.closest('[data-add]');
    if (add) {
      var id = add.getAttribute('data-add');
      var p = product(id);
      var curQ = cart[id] || 0;
      setQty(id, curQ + (curQ === 0 && p && p.min ? p.min : 1));
      if (!add.classList.contains('is-added')) {
        add.classList.add('is-added');
        var label = add.querySelector('.add-label');
        if (label) label.textContent = 'اتضاف';
        setTimeout(function () {
          add.classList.remove('is-added');
          if (label) label.textContent = add.getAttribute('data-label') || 'ضيف';
        }, 1400);
      }
      var badge = document.getElementById('cartCount');
      badge.classList.remove('pop');
      void badge.offsetWidth;
      badge.classList.add('pop');
      return;
    }
    var inc = e.target.closest('[data-inc]');
    if (inc) { var i2 = inc.getAttribute('data-inc'); setQty(i2, (cart[i2] || 0) + 1); return; }
    var dec = e.target.closest('[data-dec]');
    if (dec) { var d2 = dec.getAttribute('data-dec'); setQty(d2, (cart[d2] || 0) - 1); return; }
    var rem = e.target.closest('[data-remove]');
    if (rem) { setQty(rem.getAttribute('data-remove'), 0); return; }
    if (e.target.closest('#cartBtn')) { openDrawer(); return; }
    if (e.target.closest('#drawerClose') || e.target.closest('#drawerOverlay')) { closeDrawer(); return; }
    var tab = e.target.closest('[data-tab]');
    if (tab) {
      document.querySelectorAll('[data-tab]').forEach(function (t) { t.setAttribute('aria-pressed', 'false'); });
      tab.setAttribute('aria-pressed', 'true');
      var sec = document.getElementById('cat-' + tab.getAttribute('data-tab'));
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    var toggle = e.target.closest('#menuToggle');
    if (toggle) {
      var navEl = document.getElementById('mobileNav');
      var open = navEl.hidden;
      navEl.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  window.addEventListener('popstate', function () {
    lastOrder = null;
    render();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  render();
})();
