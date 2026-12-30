/* ==========================================================================
   Nero / نيرو — Bilingual Interactive Print Storefront Logic
   Supports instant AR (RTL) <-> EN (LTR) switching, dynamic pricing,
   product customizer modal, promo codes, and persistent cart.
   ========================================================================== */

(function () {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 2500;
  const STANDARD_SHIPPING_FEE = 95;
  const PROMO_CODE_VALID = 'NERO10';
  const PROMO_DISCOUNT_RATE = 0.1;

  // ---------- Translations ----------
  const I18N = {
    ar: {
      pageTitle: 'Nero للطباعة | مطبوعات مخصصة بدقة صناعية',
      brandName: 'Nero',
      brandSub: 'نيرو للطباعة',
      navCatalog: 'المنتجات',
      navCalculator: 'حاسبة السعر',
      navSpecs: 'الخامات والمواصفات',
      navWorkflow: 'خطوات التنفيذ',
      navQuote: 'طلبات الشركات',
      heroIndex: 'أوفست وديجيتال • القاهرة',
      heroTitle: 'مطبوعات بدقة صناعية وهوية واضحة',
      heroDesc:
        'ننفّذ المطبوعات المخصصة للشركات والعلامات التجارية والأفراد — من الكروت الفاخرة والكتالوجات إلى علب التغليف والستيكرات بمعايرة ألوان دقيقة وتسليم سريع داخل مصر.',
      heroCtaPrimary: 'تصفح المنتجات',
      heroCtaSecondary: 'احسب تكلفة طلبك',
      metricTurnaround: 'تنفيذ سريع للطلبات العاجلة',
      metricColor: 'دقة معايرة ألوان CMYK',
      metricClients: 'ج.م حد الشحن المجاني',
      heroCaptionLeft: 'SHEET 01 / أرشيف الاستوديو',
      catalogIndex: '01 / كتالوج الطباعة',
      catalogTitle: 'المنتجات والباقات الجاهزة للتخصيص',
      catalogSubtitle:
        'اختر المنتج المناسب، حدّد نوع الورق والتشطيب والكمية، وأضف ملف التصميم أو ملاحظاتك مباشرة قبل إتمام الطلب.',
      searchPlaceholder: 'ابحث عن منتج أو كود...',
      sortFeatured: 'الأكثر طلباً',
      sortLow: 'السعر: من الأقل',
      sortHigh: 'السعر: من الأعلى',
      resultsCount: (n) => `${n} منتج متاح`,
      startingFrom: 'يبدأ من',
      configureBtn: 'تخصيص وإضافة',
      emptySearch: 'لا توجد منتجات مطابقة لبحثك. جرّب كلمة أخرى أو اختر "الكل".',
      resetFilters: 'عرض جميع المنتجات',
      currency: 'ج.م',
      perPack: (qty) => `/ ${qty} قطعة`,
      calcIndex: '02 / التسعير الفوري',
      calcTitle: 'حاسبة التسعير الفوري',
      calcSubtitle:
        'اعرف التكلفة التقديرية فوراً حسب نوع المنتج، الكمية، وزن الخامة، وتقنية التشطيب — مع خصومات تلقائية للكميات الكبيرة.',
      calcProductLabel: 'نوع المنتج',
      calcPaperLabel: 'الخامة / وزن الورق',
      calcQtyLabel: 'الكمية (قطعة / نسخة)',
      calcFinishLabel: 'التشطيب النهائي',
      calcSpeedLabel: 'سرعة التنفيذ',
      summaryTitle: 'ملخص التسعير',
      sumBase: 'التكلفة الأساسية',
      sumStock: 'تعديل الخامة',
      sumFinish: 'التشطيب',
      sumSpeed: 'التنفيذ العاجل',
      sumDiscount: 'خصم الكمية',
      sumEta: 'التسليم المتوقع',
      sumTotalLabel: 'الإجمالي التقديري',
      sumVatNote: 'غير شامل الضريبة',
      sumUnitPrice: (p) => `${p} ج.م / للقطعة`,
      calcAddBtn: 'أضف التكوين إلى السلة',
      calcCustomBtn: 'اطلب عرض سعر لكمية مخصصة',
      included: 'مشمول',
      daysUnit: (d) => `${d} أيام عمل`,
      hoursUnit: (h) => `${h} ساعة`,
      specsIndex: '03 / الخامات والمعايرة',
      specsTitle: 'مواصفات الخامات ومعايير الجودة',
      specsSubtitle:
        'نختار أوراقاً وخامات معتمدة تمنح مطبوعاتك ثباتاً في اللون وملمساً يعكس قيمة علامتك التجارية.',
      specColStock: 'الخامة',
      specColWeight: 'الوزن',
      specColUse: 'الاستخدام المثالي',
      specColRigidity: 'الصلابة',
      calTitle: 'ضبط الألوان والفحص قبل الطباعة',
      calDesc:
        'يمرّ كل ملف تصميم بمراجعة فنية دقيقة (Pre-Press Check) للتأكد من الهوامش، دقة الصور، وتحويل الألوان إلى CMYK قبل بدء التشغيل على ماكينات الأوفست أو الديجيتال.',
      calRes: 'دقة الطباعة',
      calColor: 'نظام الألوان',
      calBleed: 'هامش القص القياسي',
      calFiles: 'الصيغ المدعومة',
      flowIndex: '04 / خطوات العمل',
      flowTitle: 'من الملف إلى باب مكتبك في 4 خطوات',
      inqIndex: '05 / طلبات الشركات',
      inqTitle: 'تحتاج كميات كبيرة أو مقاسات خاصة؟',
      inqSubtitle:
        'فريقنا يتعامل مع عقود الشركات، باقات المعارض، وتصنيع علب التغليف بمقاسات وخطوط تكسير مخصصة بالكامل.',
      inqEmailLabel: 'البريد الإلكتروني:',
      inqPhoneLabel: 'الهاتف / واتساب:',
      inqHoursLabel: 'مواعيد التشغيل:',
      inqHoursVal: 'السبت – الخميس، 9:00 ص – 7:00 م',
      inqNameLabel: 'الاسم الكامل',
      inqNamePlaceholder: 'مثال: أحمد محمود',
      inqContactLabel: 'رقم الهاتف أو البريد',
      inqContactPlaceholder: '010XXXXXXXX / email@domain.eg',
      heroImgAlt: 'مجموعة مطبوعات فاخرة من Nero تشمل كروت شخصية وعلب تغليف وبروشورات ودليل ألوان بانتون',
      inqProjectLabel: 'نوع الطلب',
      inqOptPack: 'تصنيع علب وتغليف مخصص',
      inqOptCorp: 'باقة هوية ومطبوعات شركات',
      inqOptCat: 'كتالوجات ومجلات بكميات',
      inqOptPromo: 'هدايا دعائية ومجات مخصصة',
      inqNotesLabel: 'تفاصيل المقاس والكمية',
      inqNotesPlaceholder: 'اكتب المقاس التقريبي، الكمية المطلوبة، وأي تشطيب خاص...',
      inqSubmit: 'إرسال طلب عرض السعر',
      inqSentToast: 'تم استلام طلبك بنجاح! سيتواصل معك فريق المبيعات خلال ساعات عمل.',
      footerDesc:
        'مطبعة حديثة متخصصة في المطبوعات التجارية، التغليف الفاخر، والهدايا المؤسسية بمعايير جودة دقيقة.',
      footerColShop: 'الأقسام',
      footerColTools: 'أدوات',
      footerColLocation: 'الورشة والتسليم',
      catAll: 'الكل',
      catStationery: 'هوية وقرطاسية',
      catMarketing: 'تسويق وكتالوجات',
      catPackaging: 'تغليف وعلب',
      catPromo: 'هدايا دعائية',
      footerAddr1: 'المنطقة الصناعية، القاهرة الجديدة',
      footerAddr2: 'شحن لجميع محافظات مصر',
      footerCopy: '© 2026 Nero للطباعة. نموذج متجر تفاعلي جاهز للعرض.',
      footerPromoTip: 'كود خصم 10%: NERO10',
      modalPaperLabel: 'الخامة',
      modalFinishLabel: 'التشطيب',
      modalQtyLabel: 'الكمية',
      modalSpeedLabel: 'سرعة التنفيذ',
      modalUploadLabel: 'إرفاق ملف التصميم (اختياري)',
      modalUploadHint: 'اختر ملف PDF / AI / PNG',
      modalNotesLabel: 'ملاحظات الطباعة',
      modalNotesPlaceholder: 'مثال: طباعة وجهين، زوايا دائرية...',
      modalTotalLabel: 'الإجمالي',
      modalAddBtn: 'أضف إلى السلة',
      modalSpecSize: 'المقاس القياسي',
      modalSpecMethod: 'تقنية الطباعة',
      modalSpecMin: 'الحد الأدنى',
      modalSpecEta: 'مدة التنفيذ',
      cartTitle: 'سلة الطلبات',
      cartEmptyTitle: 'سلة الطلبات فارغة حالياً',
      cartEmptyDesc: 'اختر منتجاً من الكتالوج أو احسب تكوينك المخصص وأضفه للسلة.',
      removeItem: 'حذف',
      applyPromo: 'تطبيق',
      promoPlaceholder: 'كود الخصم (NERO10)',
      promoHintText: 'جرّب كود الخصم: NERO10 للحصول على 10%',
      promoAppliedText: 'تم تطبيق كود NERO10 (خصم 10%)',
      promoInvalidToast: 'كود الخصم غير صالح. جرّب NERO10',
      promoAppliedToast: 'تم تطبيق خصم 10% بنجاح',
      freeShipRemaining: (rem) => `أضف ${rem} ج.م للحصول على شحن مجاني`,
      freeShipUnlocked: 'طلبك مؤهل للشحن المجاني داخل مصر ✓',
      cartSubtotal: 'المجموع الفرعي',
      cartDiscount: 'الخصم (10%)',
      cartShipping: 'الشحن',
      freeLabel: 'مجاني',
      cartTotal: 'الإجمالي',
      checkoutBtn: 'إتمام الطلب',
      addedToast: (title) => `تمت إضافة "${title}" إلى السلة`,
      langSwitchedToast: 'تم التحويل إلى اللغة العربية',
      orderSuccessTitle: 'تم تسجيل طلبك بنجاح',
      orderSuccessDesc:
        'ده تأكيد تجريبي للطلب — عند ربط بوابة الدفع والشحن سيتحوّل الطلب مباشرة لفريق التشغيل.',
      orderSummaryLine: (count, total) => `${count} بند — الإجمالي: ${total} ج.م`,
      orderDoneBtn: 'العودة للمتجر',
      specArt: 'ملف التصميم',
    },
    en: {
      pageTitle: 'Nero Print House | Industrial-Grade Custom Printing',
      brandName: 'Nero',
      brandSub: 'PRINT HOUSE • CAIRO',
      navCatalog: 'Products',
      navCalculator: 'Instant Quote',
      navSpecs: 'Materials',
      navWorkflow: 'Workflow',
      navQuote: 'Corporate',
      heroIndex: 'OFFSET & DIGITAL PRESS • CAIRO',
      heroTitle: 'Industrial-grade printing, built for sharp brands',
      heroDesc:
        'Custom print production for businesses, studios, and individuals — from thick embossed business cards and lookbooks to rigid packaging and die-cut vinyl stickers with calibrated color delivery across Egypt.',
      heroCtaPrimary: 'Explore Catalog',
      heroCtaSecondary: 'Instant Price Calculator',
      metricTurnaround: 'Express rush turnaround',
      metricColor: 'CMYK color calibration',
      metricClients: 'EGP free shipping threshold',
      heroCaptionLeft: 'SHEET 01 / STUDIO ARCHIVE',
      catalogIndex: '01 / PRINT CATALOG',
      catalogTitle: 'Customizable Print Products & Kits',
      catalogSubtitle:
        'Choose your product, dial in paper stock, finishing, and run quantity, then attach artwork or production notes directly.',
      searchPlaceholder: 'Search product or SKU...',
      sortFeatured: 'Featured',
      sortLow: 'Price: Low to High',
      sortHigh: 'Price: High to Low',
      resultsCount: (n) => `${n} products`,
      startingFrom: 'From',
      configureBtn: 'Configure & Add',
      emptySearch: 'No matching print items found. Try another keyword or reset to All.',
      resetFilters: 'Show All Products',
      currency: 'EGP',
      perPack: (qty) => `/ ${qty} pcs`,
      calcIndex: '02 / INSTANT ESTIMATOR',
      calcTitle: 'Instant Price Calculator',
      calcSubtitle:
        'Estimate your run cost in real time based on product format, quantity tier, stock weight, and finishing — with automatic volume discounts.',
      calcProductLabel: 'Product Format',
      calcPaperLabel: 'Paper Stock / Material',
      calcQtyLabel: 'Run Quantity (pcs)',
      calcFinishLabel: 'Finishing Technique',
      calcSpeedLabel: 'Turnaround Speed',
      summaryTitle: 'Estimate Sheet',
      sumBase: 'Base Press Run',
      sumStock: 'Stock Adjustment',
      sumFinish: 'Finishing',
      sumSpeed: 'Rush Production',
      sumDiscount: 'Volume Discount',
      sumEta: 'Estimated Dispatch',
      sumTotalLabel: 'Estimated Total',
      sumVatNote: 'Excl. VAT',
      sumUnitPrice: (p) => `${p} EGP / unit`,
      calcAddBtn: 'Add Configuration to Cart',
      calcCustomBtn: 'Request Custom Volume Quote',
      included: 'Included',
      daysUnit: (d) => `${d} business days`,
      hoursUnit: (h) => `${h} hrs`,
      specsIndex: '03 / STOCK & CALIBRATION',
      specsTitle: 'Material Specs & Press Standards',
      specsSubtitle:
        'Certified stocks chosen for tactile weight, crisp edge folding, and repeatable ink fidelity.',
      specColStock: 'Stock',
      specColWeight: 'Weight',
      specColUse: 'Best For',
      specColRigidity: 'Rigidity',
      calTitle: 'Pre-Press Proofing & Color Fidelity',
      calDesc:
        'Every submitted artwork passes a technical pre-press audit covering bleed margins, effective image DPI, and CMYK/Pantone separation before hitting our offset or digital presses.',
      calRes: 'Print Resolution',
      calColor: 'Color Space',
      calBleed: 'Standard Bleed',
      calFiles: 'Accepted Formats',
      flowIndex: '04 / WORKFLOW',
      flowTitle: 'From print-ready file to delivery in 4 steps',
      inqIndex: '05 / CORPORATE ORDERS',
      inqTitle: 'Need custom die-lines or high-volume runs?',
      inqSubtitle:
        'Our account desk handles corporate retainers, exhibition kits, and custom-sized rigid packaging production.',
      inqEmailLabel: 'Email:',
      inqPhoneLabel: 'Phone / WhatsApp:',
      inqHoursLabel: 'Press Hours:',
      inqHoursVal: 'Sat – Thu, 9:00 AM – 7:00 PM',
      inqNameLabel: 'Full Name',
      inqNamePlaceholder: 'e.g. Ahmed Mahmoud',
      inqContactLabel: 'Phone or Email',
      inqContactPlaceholder: '010XXXXXXXX / email@domain.eg',
      heroImgAlt: 'Luxury print showcase from Nero featuring embossed business cards, rigid packaging box, folded brochure, stickers, and Pantone swatches',
      inqProjectLabel: 'Project Type',
      inqOptPack: 'Custom Rigid Packaging & Boxes',
      inqOptCorp: 'Corporate Stationery Suite',
      inqOptCat: 'Bulk Catalogs & Lookbooks',
      inqOptPromo: 'Promotional Mugs & Branded Merch',
      inqNotesLabel: 'Dimensions, Quantity & Notes',
      inqNotesPlaceholder: 'Share approximate size, quantity tier, and finishing preferences...',
      inqSubmit: 'Submit Quote Request',
      inqSentToast: 'Request received! Our production desk will follow up within business hours.',
      footerDesc:
        'Modern commercial print house specializing in business stationery, rigid packaging, and calibrated brand print.',
      footerColShop: 'Departments',
      footerColTools: 'Tools',
      footerColLocation: 'Workshop & Shipping',
      catAll: 'All',
      catStationery: 'Stationery',
      catMarketing: 'Catalogs & Print',
      catPackaging: 'Packaging & Labels',
      catPromo: 'Promo Merch',
      footerAddr1: 'Industrial Zone, New Cairo',
      footerAddr2: 'Nationwide shipping across Egypt',
      footerCopy: '© 2026 Nero Print House. Interactive storefront prototype.',
      footerPromoTip: 'PROMO CODE: NERO10 (-10%)',
      modalPaperLabel: 'Stock',
      modalFinishLabel: 'Finish',
      modalQtyLabel: 'Quantity',
      modalSpeedLabel: 'Turnaround',
      modalUploadLabel: 'Attach Print Artwork (Optional)',
      modalUploadHint: 'Select PDF / AI / PNG',
      modalNotesLabel: 'Production Notes',
      modalNotesPlaceholder: 'e.g. Double-sided print, rounded corners...',
      modalTotalLabel: 'Total',
      modalAddBtn: 'Add to Cart',
      modalSpecSize: 'Standard Size',
      modalSpecMethod: 'Print Method',
      modalSpecMin: 'Minimum Run',
      modalSpecEta: 'Lead Time',
      cartTitle: 'Your Print Cart',
      cartEmptyTitle: 'Your cart is currently empty',
      cartEmptyDesc: 'Pick a product from the catalog or configure an estimate to get started.',
      removeItem: 'Remove',
      applyPromo: 'Apply',
      promoPlaceholder: 'Promo code (NERO10)',
      promoHintText: 'Try promo code NERO10 for 10% off',
      promoAppliedText: 'Code NERO10 applied (10% off)',
      promoInvalidToast: 'Invalid promo code. Try NERO10',
      promoAppliedToast: '10% promo discount applied',
      freeShipRemaining: (rem) => `Add ${rem} EGP more for free shipping`,
      freeShipUnlocked: 'Free shipping across Egypt unlocked ✓',
      cartSubtotal: 'Subtotal',
      cartDiscount: 'Discount (10%)',
      cartShipping: 'Shipping',
      freeLabel: 'Free',
      cartTotal: 'Total',
      checkoutBtn: 'Proceed to Order',
      addedToast: (title) => `Added "${title}" to cart`,
      langSwitchedToast: 'Switched to English',
      orderSuccessTitle: 'Order Registered',
      orderSuccessDesc:
        'Demo confirmation only — once connected to a payment & courier API, orders route directly to production.',
      orderSummaryLine: (count, total) => `${count} item(s) — Total: ${total} EGP`,
      orderDoneBtn: 'Back to Store',
      specArt: 'Artwork',
    },
  };

  // ---------- Domain Data ----------
  const CATEGORIES = [
    { id: 'all', labelKey: 'catAll' },
    { id: 'stationery', labelKey: 'catStationery' },
    { id: 'marketing', labelKey: 'catMarketing' },
    { id: 'packaging', labelKey: 'catPackaging' },
    { id: 'promo', labelKey: 'catPromo' },
  ];

  const PRODUCTS = [
    {
      id: 'cards',
      sku: 'NR-01',
      category: 'stationery',
      image: 'images/cards.jpg',
      baseUnitPrice: 2.6, // EGP per card at qty 100
      defaultPack: 100,
      sizes: { ar: '90 × 55 مم (قياسي)', en: '90 × 55 mm (Standard)' },
      method: { ar: 'أوفست + بصمة غائرة', en: 'Offset + Blind Deboss' },
      leadDays: 3,
      featuredRank: 1,
      title: {
        ar: 'كروت شخصية فاخرة 400 جم',
        en: 'Luxury 400gsm Business Cards',
      },
      specLine: {
        ar: 'ورق قطني أو أسود مصمت • حواف مطلية',
        en: 'Cotton uncoated or obsidian stock • Edge paint',
      },
      desc: {
        ar: 'كروت شخصية بسمك استثنائي وملمس راقٍ مع خيارات السلوفان المطفي المخملي، البصمة الغائرة، أو الحواف المعدنية الفضية.',
        en: 'Ultra-thick double-ply business cards crafted for sharp first impressions, available with soft-touch matte, blind debossing, or metallic edge painting.',
      },
    },
    {
      id: 'brochures',
      sku: 'NR-02',
      category: 'marketing',
      image: 'images/brochures.jpg',
      baseUnitPrice: 14.5,
      defaultPack: 100,
      sizes: { ar: 'A4 مفتوح / مطوي ثلاثي', en: 'A4 Open / Tri-Fold' },
      method: { ar: 'أوفست 4 لون + تجليد', en: '4-Color Offset + Saddle Stitch' },
      leadDays: 4,
      featuredRank: 2,
      title: {
        ar: 'كتالوجات وبروشورات للشركات',
        en: 'Corporate Catalogs & Brochures',
      },
      specLine: {
        ar: 'طيات هندسية دقيقة • سلوفان مطفي',
        en: 'Precision creased folds • Matte laminated cover',
      },
      desc: {
        ar: 'بروشورات ثلاثية الطي وكتالوجات مجلدة بدبوس أو غراء حراري لعرض المنتجات والمشاريع المعمارية بألوان حقيقية ثابتة.',
        en: 'Architectural tri-fold brochures and saddle-stitched corporate lookbooks engineered for crisp photographic color reproduction and durable spine folds.',
      },
    },
    {
      id: 'packaging',
      sku: 'NR-03',
      category: 'packaging',
      image: 'images/packaging.jpg',
      baseUnitPrice: 38.0,
      defaultPack: 100,
      sizes: { ar: 'مقاسات شحن متعددة', en: 'Custom Mailer Formats' },
      method: { ar: 'تكسير ديكات + طباعة UV', en: 'Die-Cut + UV Print' },
      leadDays: 5,
      featuredRank: 3,
      title: {
        ar: 'علب شحن وأكياس تغليف مخصصة',
        en: 'Custom Mailer Boxes & Paper Bags',
      },
      specLine: {
        ar: 'كرتون مقوّى كرافت / أسود • أيادي قطن',
        en: 'Rigid kraft & matte black • Cotton rope handles',
      },
      desc: {
        ar: 'حلول تغليف متكاملة للمتاجر الإلكترونية والبراندات، تشمل علب التكسير بدون غراء، الأكياس الفاخرة، وورق التغليف الداخلي.',
        en: 'Complete unboxing suites for e-commerce and retail brands: tuck-end corrugated mailers, sleeve boxes, and structured paper bags with braided cotton handles.',
      },
    },
    {
      id: 'stickers',
      sku: 'NR-04',
      category: 'packaging',
      image: 'images/stickers.jpg',
      baseUnitPrice: 1.9,
      defaultPack: 250,
      sizes: { ar: 'قص داي-كت / رول لابل', en: 'Die-Cut / Roll Labels' },
      method: { ar: 'طباعة إيكو-سولفنت + ليزر', en: 'Eco-Solvent + Plotter Cut' },
      leadDays: 2,
      featuredRank: 4,
      title: {
        ar: 'ستيكرات فينيل ورولات لابل',
        en: 'Die-Cut Vinyl Stickers & Roll Labels',
      },
      specLine: {
        ar: 'مقاوم للماء والخدش • مطفي أو فويل معدني',
        en: 'Waterproof laminated • Matte or metallic foil',
      },
      desc: {
        ar: 'ستيكرات مقصوصة على شكل الشعار بدقة ملليمترية أو رولات جاهزة لماكينات اللصق وتغليف العبوات والمنتجات الغذائية.',
        en: 'Weatherproof die-cut vinyl stickers and dispenser-ready metallic foil roll labels designed for product jars, boxes, and brand packaging.',
      },
    },
    {
      id: 'mugs',
      sku: 'NR-05',
      category: 'promo',
      image: 'images/mugs.jpg',
      baseUnitPrice: 92.0,
      defaultPack: 50,
      sizes: { ar: 'سعة 325 مل (11 أونصة)', en: '325 ml (11 oz Ceramic)' },
      method: { ar: 'طباعة حرارية / سلك سكرين', en: 'Sublimation / Ceramic Screen' },
      leadDays: 4,
      featuredRank: 5,
      title: {
        ar: 'أكواب سيراميك مطفية مخصصة',
        en: 'Custom Matte Ceramic Mugs',
      },
      specLine: {
        ar: 'مقاومة للغسيل • أسود مطفي أو أوف وايت',
        en: 'Dishwasher-safe • Obsidian matte or stoneware',
      },
      desc: {
        ar: 'مجات سيراميك فاخرة بلمسة مطفية راقية مثالية لهدايا الشركات، المقاهي المتخصصة، وحملات الإطلاق الترويجية.',
        en: 'Minimalist matte stoneware and obsidian mugs with crisp wrap-around screen printing — built for corporate gifting, specialty cafés, and launch kits.',
      },
    },
    {
      id: 'kit',
      sku: 'NR-06',
      category: 'stationery',
      image: 'images/kit.jpg',
      baseUnitPrice: 185.0,
      defaultPack: 25,
      sizes: { ar: 'باقة كاملة داخل علبة صلبة', en: 'Full Kit in Rigid Box' },
      method: { ar: 'أوفست + بصمة فويل + تغليف', en: 'Offset + Foil + Assembly' },
      leadDays: 6,
      featuredRank: 6,
      title: {
        ar: 'باقة الهوية المؤسسية الكاملة',
        en: 'Executive Brand Print Kit',
      },
      specLine: {
        ar: 'علبة صلبة + كروت + بروشور + ستيكرات',
        en: 'Rigid box + cards + brochure + sticker sheet',
      },
      desc: {
        ar: 'مجموعة ترحيب وهوية جاهزة للعملاء الجدد والفرق، تجمع بين الكروت الفاخرة والبروشور والستيكرات داخل علبة سوداء محفورة.',
        en: 'Curated onboarding and client presentation kit bundling embossed business cards, folded brand brochure, and die-cut stickers inside a matte rigid box.',
      },
    },
  ];

  const PAPER_STOCKS = [
    {
      id: 'silk350',
      mult: 1.0,
      name: { ar: 'كوشيه سيلك 350 جم', en: '350gsm Silk Art Card' },
      weight: '350 gsm',
      use: { ar: 'كروت، بروشورات، فلايرات', en: 'Cards, brochures, inserts' },
      rigidity: 72,
    },
    {
      id: 'cotton400',
      mult: 1.24,
      name: { ar: 'ورق قطني طبيعي 400 جم', en: '400gsm Uncoated Cotton' },
      weight: '400 gsm',
      use: { ar: 'هويات فاخرة وبصمة غائرة', en: 'Luxury identity & debossing' },
      rigidity: 84,
    },
    {
      id: 'rigid1200',
      mult: 1.48,
      name: { ar: 'كرتون مقوّى أسود 1200 جم', en: '1200gsm Rigid Greyboard' },
      weight: '1200 gsm',
      use: { ar: 'علب شحن صلبة وباقات VIP', en: 'Rigid boxes & VIP kits' },
      rigidity: 98,
    },
    {
      id: 'vinylMatte',
      mult: 1.15,
      name: { ar: 'فينيل مطفي مقاوم للماء', en: 'Waterproof Matte Vinyl' },
      weight: '120 μm',
      use: { ar: 'ستيكرات عبوات ولاصقات خارجية', en: 'Packaging & outdoor labels' },
      rigidity: 60,
    },
  ];

  const FINISHES = [
    { id: 'standard', mult: 0, label: { ar: 'طباعة قياسية نظيفة', en: 'Standard Press' }, addon: { ar: 'مشمول', en: 'Included' } },
    { id: 'softtouch', mult: 0.12, label: { ar: 'سلوفان مطفي مخملي', en: 'Soft-Touch Matte' }, addon: { ar: '+12%', en: '+12%' } },
    { id: 'spotuv', mult: 0.18, label: { ar: 'سبوت UV بارز جزئي', en: 'Raised Spot UV' }, addon: { ar: '+18%', en: '+18%' } },
    { id: 'foil', mult: 0.28, label: { ar: 'بصمة فويل معدني / غائر', en: 'Foil / Blind Deboss' }, addon: { ar: '+28%', en: '+28%' } },
  ];

  const SPEEDS = [
    { id: 'standard', mult: 0, label: { ar: 'قياسي (4–5 أيام)', en: 'Standard (4–5 days)' }, addon: { ar: 'مشمول', en: 'Included' } },
    { id: 'express', mult: 0.25, label: { ar: 'عاجل (48 ساعة)', en: 'Express (48 hrs)' }, addon: { ar: '+25%', en: '+25%' } },
  ];

  const QTY_TIERS = [100, 250, 500, 1000, 2500];

  const VOLUME_DISCOUNTS = {
    25: 0,
    50: 0,
    100: 0,
    250: 0.08,
    500: 0.15,
    1000: 0.22,
    2500: 0.30,
  };

  const WORKFLOW_STEPS = [
    {
      num: '01',
      title: { ar: 'اختر المنتج والمواصفات', en: 'Configure Specs' },
      desc: {
        ar: 'حدّد الخامة، الوزن، التشطيب والكمية عبر الكتالوج أو حاسبة التسعير الفورية.',
        en: 'Select format, paper weight, finishing, and run quantity with instant transparent pricing.',
      },
    },
    {
      num: '02',
      title: { ar: 'مراجعة فنية للملف', en: 'Pre-Press Audit' },
      desc: {
        ar: 'نفحص الهوامش، دقة الصور، وفصل ألوان CMYK قبل اعتماد التشغيل لتفادي أي خطأ.',
        en: 'We verify bleed margins, image resolution, and color profiles before plate output.',
      },
    },
    {
      num: '03',
      title: { ar: 'الطباعة والتشطيب', en: 'Offset & Finishing' },
      desc: {
        ar: 'تشغيل دقيق على خطوط الأوفست أو الديجيتال متبوعاً بالقص، السلوفان، أو البصمة الحرارية.',
        en: 'Calibrated press run followed by precision die-cutting, lamination, or metallic foiling.',
      },
    },
    {
      num: '04',
      title: { ar: 'فحص الجودة والتسليم', en: 'QC & Delivery' },
      desc: {
        ar: 'تغليف محكم يحمي الحواف وشحن مباشر لمكتبك في القاهرة أو أي محافظة داخل مصر.',
        en: 'Protective edge-safe packing dispatched directly to Cairo and all governorates.',
      },
    },
  ];

  // ---------- App State ----------
  const state = {
    lang: loadStorage('nero_lang', 'ar'),
    category: 'all',
    search: '',
    sort: 'featured',
    calc: {
      productId: 'cards',
      paperId: 'cotton400',
      qty: 500,
      finishId: 'softtouch',
      speedId: 'standard',
    },
    activeModalProductId: null,
    activeModalArtwork: '',
    cart: loadStorage('nero_cart', []),
    promoApplied: false,
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage errors
    }
  }

  function t(key) {
    return I18N[state.lang][key];
  }

  function fmtNum(n) {
    return Math.round(n).toLocaleString('en-US');
  }

  function fmtMoney(n) {
    return `${fmtNum(n)} ${t('currency')}`;
  }

  // ---------- Pricing Engine ----------
  function computePricing(productId, paperId, qty, finishId, speedId) {
    const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
    const paper = PAPER_STOCKS.find((s) => s.id === paperId) || PAPER_STOCKS[0];
    const finish = FINISHES.find((f) => f.id === finishId) || FINISHES[0];
    const speed = SPEEDS.find((sp) => sp.id === speedId) || SPEEDS[0];
    const discountRate = VOLUME_DISCOUNTS[qty] || 0;

    // Smooth per-unit adjustment for kit/mugs when chosen in smaller packs
    const baseRun = product.baseUnitPrice * qty;
    const stockAdd = baseRun * (paper.mult - 1);
    const finishAdd = (baseRun + stockAdd) * finish.mult;
    const subtotalBeforeDiscount = baseRun + stockAdd + finishAdd;
    const discountAmount = subtotalBeforeDiscount * discountRate;
    const afterDiscount = subtotalBeforeDiscount - discountAmount;
    const speedAdd = afterDiscount * speed.mult;
    const total = Math.round(afterDiscount + speedAdd);
    const unitPrice = total / qty;
    const eta =
      speed.id === 'express'
        ? t('hoursUnit')(48)
        : t('daysUnit')(product.leadDays);

    return {
      product,
      paper,
      finish,
      speed,
      qty,
      baseRun,
      stockAdd,
      finishAdd,
      discountRate,
      discountAmount,
      speedAdd,
      total,
      unitPrice,
      eta,
    };
  }

  // ---------- Toast ----------
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ---------- Apply Static Translations & Direction ----------
  function applyLanguage() {
    const lang = state.lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = I18N[lang][key];
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.getElementById('langToggle').textContent = lang === 'ar' ? 'EN' : 'عربي';
    document.getElementById('searchInput').placeholder = t('searchPlaceholder');
    document.getElementById('promoInput').placeholder = t('promoPlaceholder');
    document.getElementById('modalNotesInput').placeholder = t('modalNotesPlaceholder');
    document.getElementById('inqName').placeholder = t('inqNamePlaceholder');
    document.getElementById('inqPhone').placeholder = t('inqContactPlaceholder');
    document.getElementById('inqNotes').placeholder = t('inqNotesPlaceholder');
    const heroImg = document.getElementById('heroImg');
    if (heroImg) heroImg.alt = t('heroImgAlt');

    const promoHint = document.getElementById('promoHint');
    if (state.promoApplied) {
      promoHint.textContent = t('promoAppliedText');
      promoHint.classList.add('promo-applied');
    } else {
      promoHint.textContent = t('promoHintText');
      promoHint.classList.remove('promo-applied');
    }

    renderCategories();
    renderProducts();
    renderCalculatorControls();
    updateCalculatorSummary();
    renderSpecsTable();
    renderWorkflow();
    renderCart();

    if (state.activeModalProductId) {
      populateModal(state.activeModalProductId);
    }
  }

  // ---------- Render Categories ----------
  function renderCategories() {
    const container = document.getElementById('categoryTabs');
    container.innerHTML = CATEGORIES.map((c) => {
      const active = state.category === c.id ? 'active' : '';
      return `<button type="button" role="tab" aria-selected="${state.category === c.id}" class="filter-tab ${active}" data-cat="${c.id}">${t(c.labelKey)}</button>`;
    }).join('');

    container.querySelectorAll('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.getAttribute('data-cat');
        renderCategories();
        renderProducts();
      });
    });
  }

  // ---------- Render Product Grid ----------
  function renderProducts() {
    const grid = document.getElementById('productGrid');
    const q = state.search.trim().toLowerCase();

    let list = PRODUCTS.filter((p) => {
      const matchCat = state.category === 'all' || p.category === state.category;
      const haystack = `${p.sku} ${p.title.ar} ${p.title.en} ${p.specLine.ar} ${p.specLine.en}`.toLowerCase();
      const matchSearch = !q || haystack.includes(q);
      return matchCat && matchSearch;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.baseUnitPrice * a.defaultPack - b.baseUnitPrice * b.defaultPack);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.baseUnitPrice * b.defaultPack - a.baseUnitPrice * a.defaultPack);
    } else {
      list = [...list].sort((a, b) => a.featuredRank - b.featuredRank);
    }

    document.getElementById('resultsCountLabel').textContent = t('resultsCount')(list.length);

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin-bottom:1rem;">${t('emptySearch')}</p>
          <button type="button" class="btn btn-outline-light btn-sm" id="resetFiltersBtn">${t('resetFilters')}</button>
        </div>`;
      const rb = document.getElementById('resetFiltersBtn');
      if (rb) {
        rb.addEventListener('click', () => {
          state.category = 'all';
          state.search = '';
          document.getElementById('searchInput').value = '';
          renderCategories();
          renderProducts();
        });
      }
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const catObj = CATEGORIES.find((c) => c.id === p.category);
        const startPrice = p.baseUnitPrice * p.defaultPack;
        return `
          <article class="product-card" data-product-id="${p.id}">
            <div class="product-media">
              <img src="${p.image}" alt="${p.title[state.lang]}" loading="lazy" />
              <span class="product-sku-tag">${p.sku}</span>
            </div>
            <div class="product-body">
              <div class="product-meta-row">
                <span class="product-cat">${t(catObj.labelKey)}</span>
                <span class="product-turnaround">${t('daysUnit')(p.leadDays)}</span>
              </div>
              <h3 class="product-title">${p.title[state.lang]}</h3>
              <p class="product-spec">${p.specLine[state.lang]}</p>
              <div class="product-footer">
                <div class="price-block">
                  <span class="price-label">${t('startingFrom')}</span>
                  <span class="price-value">${fmtMoney(startPrice)} <span class="price-unit">${t('perPack')(p.defaultPack)}</span></span>
                </div>
                <button type="button" class="btn btn-primary-light btn-sm js-open-product" data-id="${p.id}">${t('configureBtn')}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.js-open-product').forEach((btn) => {
      btn.addEventListener('click', () => openProductModal(btn.getAttribute('data-id')));
    });
  }

  // ---------- Calculator ----------
  function renderCalculatorControls() {
    const prodSel = document.getElementById('calcProduct');
    prodSel.innerHTML = PRODUCTS.map(
      (p) => `<option value="${p.id}" ${p.id === state.calc.productId ? 'selected' : ''}>${p.sku} — ${p.title[state.lang]}</option>`
    ).join('');

    const paperSel = document.getElementById('calcPaper');
    paperSel.innerHTML = PAPER_STOCKS.map(
      (s) => `<option value="${s.id}" ${s.id === state.calc.paperId ? 'selected' : ''}>${s.name[state.lang]}</option>`
    ).join('');

    const qtyPills = document.getElementById('calcQtyPills');
    qtyPills.innerHTML = QTY_TIERS.map(
      (qty) => `<button type="button" class="qty-pill ${state.calc.qty === qty ? 'active' : ''}" data-qty="${qty}">${qty.toLocaleString('en-US')}</button>`
    ).join('');
    qtyPills.querySelectorAll('.qty-pill').forEach((b) => {
      b.addEventListener('click', () => {
        state.calc.qty = Number(b.getAttribute('data-qty'));
        renderCalculatorControls();
        updateCalculatorSummary();
      });
    });

    const finishGrid = document.getElementById('calcFinishGrid');
    finishGrid.innerHTML = FINISHES.map(
      (f) => `<button type="button" class="radio-tile ${state.calc.finishId === f.id ? 'active' : ''}" data-finish="${f.id}">
        <span>${f.label[state.lang]}</span>
        <span class="addon">${f.addon[state.lang]}</span>
      </button>`
    ).join('');
    finishGrid.querySelectorAll('.radio-tile').forEach((b) => {
      b.addEventListener('click', () => {
        state.calc.finishId = b.getAttribute('data-finish');
        renderCalculatorControls();
        updateCalculatorSummary();
      });
    });

    const speedGrid = document.getElementById('calcSpeedGrid');
    speedGrid.innerHTML = SPEEDS.map(
      (sp) => `<button type="button" class="radio-tile ${state.calc.speedId === sp.id ? 'active' : ''}" data-speed="${sp.id}">
        <span>${sp.label[state.lang]}</span>
        <span class="addon">${sp.addon[state.lang]}</span>
      </button>`
    ).join('');
    speedGrid.querySelectorAll('.radio-tile').forEach((b) => {
      b.addEventListener('click', () => {
        state.calc.speedId = b.getAttribute('data-speed');
        renderCalculatorControls();
        updateCalculatorSummary();
      });
    });
  }

  function updateCalculatorSummary() {
    const res = computePricing(
      state.calc.productId,
      state.calc.paperId,
      state.calc.qty,
      state.calc.finishId,
      state.calc.speedId
    );
    document.getElementById('summarySkuTag').textContent = res.product.sku;
    document.getElementById('sumBaseVal').textContent = fmtMoney(res.baseRun);
    document.getElementById('sumStockVal').innerHTML = res.stockAdd > 0 ? `<span class="ltr-num">+${fmtNum(res.stockAdd)}</span> ${t('currency')}` : t('included');
    document.getElementById('sumFinishVal').innerHTML = res.finishAdd > 0 ? `<span class="ltr-num">+${fmtNum(res.finishAdd)}</span> ${t('currency')}` : t('included');
    document.getElementById('sumSpeedVal').innerHTML = res.speedAdd > 0 ? `<span class="ltr-num">+${fmtNum(res.speedAdd)}</span> ${t('currency')}` : t('included');
    document.getElementById('sumDiscountVal').innerHTML =
      res.discountAmount > 0 ? `<span class="ltr-num">-${fmtNum(res.discountAmount)}</span> ${t('currency')} <span class="ltr-num">(${Math.round(res.discountRate * 100)}%)</span>` : '—';
    document.getElementById('sumEtaVal').textContent = res.eta;
    document.getElementById('sumTotalVal').textContent = fmtMoney(res.total);
    document.getElementById('sumUnitPrice').textContent = t('sumUnitPrice')(res.unitPrice.toFixed(2));
  }

  // ---------- Specs Table & Workflow ----------
  function renderSpecsTable() {
    const body = document.getElementById('specsTableBody');
    body.innerHTML = PAPER_STOCKS.map(
      (s) => `
      <div class="spec-row" role="row">
        <div role="cell">
          <span class="spec-stock-name">${s.name[state.lang]}</span>
        </div>
        <div role="cell" class="mono" style="font-size:0.84rem;color:var(--text-on-light-muted);"><span class="ltr-num">${s.weight}</span></div>
        <div role="cell" class="spec-hide-sm" style="font-size:0.86rem;color:var(--text-on-light-muted);">${s.use[state.lang]}</div>
        <div role="cell">
          <div class="rigidity-bar" title="${s.rigidity}%">
            <div class="rigidity-fill" style="width:${s.rigidity}%"></div>
          </div>
        </div>
      </div>`
    ).join('');
  }

  function renderWorkflow() {
    const grid = document.getElementById('workflowGrid');
    grid.innerHTML = WORKFLOW_STEPS.map(
      (step) => `
      <div class="workflow-step">
        <span class="step-num">${step.num}</span>
        <h3 class="step-title">${step.title[state.lang]}</h3>
        <p class="step-desc">${step.desc[state.lang]}</p>
      </div>`
    ).join('');
  }

  // ---------- Product Modal ----------
  function openProductModal(productId) {
    state.activeModalProductId = productId;
    state.activeModalArtwork = '';
    document.getElementById('uploadFileName').textContent = '';
    document.getElementById('artworkFileInput').value = '';
    document.getElementById('modalNotesInput').value = '';
    populateModal(productId);
    document.getElementById('productModalBackdrop').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function populateModal(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    const catObj = CATEGORIES.find((c) => c.id === p.category);

    document.getElementById('modalImg').src = p.image;
    document.getElementById('modalImg').alt = p.title[state.lang];
    document.getElementById('modalCat').textContent = `${p.sku} • ${t(catObj.labelKey)}`;
    document.getElementById('modalTitle').textContent = p.title[state.lang];
    document.getElementById('modalDesc').textContent = p.desc[state.lang];

    document.getElementById('modalMediaSpecs').innerHTML = `
      <div><span>${t('modalSpecSize')}</span><strong>${p.sizes[state.lang]}</strong></div>
      <div><span>${t('modalSpecMethod')}</span><strong>${p.method[state.lang]}</strong></div>
      <div><span>${t('modalSpecMin')}</span><strong>${p.defaultPack} ${state.lang === 'ar' ? 'قطعة' : 'pcs'}</strong></div>
      <div><span>${t('modalSpecEta')}</span><strong>${t('daysUnit')(p.leadDays)}</strong></div>
    `;

    const paperSel = document.getElementById('modalPaperSelect');
    const prevPaper = paperSel.value;
    paperSel.innerHTML = PAPER_STOCKS.map((s) => `<option value="${s.id}">${s.name[state.lang]}</option>`).join('');
    paperSel.value = prevPaper && PAPER_STOCKS.some((s) => s.id === prevPaper) ? prevPaper : p.id === 'packaging' ? 'rigid1200' : p.id === 'stickers' ? 'vinylMatte' : 'cotton400';

    const finishSel = document.getElementById('modalFinishSelect');
    const prevFinish = finishSel.value;
    finishSel.innerHTML = FINISHES.map((f) => `<option value="${f.id}">${f.label[state.lang]} (${f.addon[state.lang]})</option>`).join('');
    if (prevFinish) finishSel.value = prevFinish;

    const qtySel = document.getElementById('modalQtySelect');
    const qtyOptions = Array.from(new Set([p.defaultPack, ...QTY_TIERS])).sort((a, b) => a - b);
    qtySel.innerHTML = qtyOptions.map((q) => `<option value="${q}">${q.toLocaleString('en-US')} ${state.lang === 'ar' ? 'قطعة' : 'pcs'}</option>`).join('');
    qtySel.value = String(p.defaultPack);

    const speedSel = document.getElementById('modalSpeedSelect');
    const prevSpeed = speedSel.value;
    speedSel.innerHTML = SPEEDS.map((sp) => `<option value="${sp.id}">${sp.label[state.lang]}</option>`).join('');
    if (prevSpeed) speedSel.value = prevSpeed;

    updateModalPrice();
  }

  function updateModalPrice() {
    if (!state.activeModalProductId) return;
    const res = computePricing(
      state.activeModalProductId,
      document.getElementById('modalPaperSelect').value,
      Number(document.getElementById('modalQtySelect').value),
      document.getElementById('modalFinishSelect').value,
      document.getElementById('modalSpeedSelect').value
    );
    document.getElementById('modalTotalPrice').textContent = fmtMoney(res.total);
  }

  function closeProductModal() {
    state.activeModalProductId = null;
    document.getElementById('productModalBackdrop').classList.remove('open');
    document.body.style.overflow = '';
  }

  // ---------- Cart ----------
  function addToCart(entry) {
    const existing = state.cart.find((item) => item.key === entry.key);
    if (existing) {
      existing.sets += 1;
    } else {
      state.cart.push({ ...entry, sets: 1 });
    }
    saveStorage('nero_cart', state.cart);
    renderCart();
    const p = PRODUCTS.find((x) => x.id === entry.productId);
    showToast(t('addedToast')(p ? p.title[state.lang] : 'Item'));
  }

  function openCart() {
    document.getElementById('cartBackdrop').classList.add('open');
    document.getElementById('cartDrawer').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    document.getElementById('cartBackdrop').classList.remove('open');
    document.getElementById('cartDrawer').classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');
    const totalSets = state.cart.reduce((acc, i) => acc + i.sets, 0);

    document.getElementById('cartCountBadge').textContent = totalSets;
    document.getElementById('drawerCountBadge').textContent = totalSets;

    if (!state.cart.length) {
      container.innerHTML = `
        <div class="cart-empty">
          <p style="font-weight:700;color:var(--ink-950);margin-bottom:0.35rem;">${t('cartEmptyTitle')}</p>
          <p style="font-size:0.86rem;">${t('cartEmptyDesc')}</p>
        </div>`;
      footer.style.display = 'none';
      return;
    }

    footer.style.display = 'flex';
    container.innerHTML = state.cart
      .map((item, idx) => {
        const p = PRODUCTS.find((x) => x.id === item.productId);
        const s = PAPER_STOCKS.find((x) => x.id === item.paperId);
        const f = FINISHES.find((x) => x.id === item.finishId);
        const lineTotal = item.packPrice * item.sets;
        const artLine = item.artwork ? `<br>${t('specArt')}: <span class="mono">${escapeHtml(item.artwork)}</span>` : '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.title[state.lang]}" />
            <div>
              <div class="cart-item-title">${p.title[state.lang]}</div>
              <div class="cart-item-specs">
                ${item.qty.toLocaleString('en-US')} ${state.lang === 'ar' ? 'قطعة' : 'pcs'} • ${s.name[state.lang]} • ${f.label[state.lang]}${artLine}
              </div>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button type="button" data-action="dec" data-idx="${idx}" aria-label="Decrease">−</button>
                  <span>${item.sets}</span>
                  <button type="button" data-action="inc" data-idx="${idx}" aria-label="Increase">+</button>
                </div>
                <span class="cart-item-price">${fmtMoney(lineTotal)}</span>
                <button type="button" class="remove-item-btn" data-action="rm" data-idx="${idx}">${t('removeItem')}</button>
              </div>
            </div>
          </div>`;
      })
      .join('');

    container.querySelectorAll('button[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-idx'));
        const action = btn.getAttribute('data-action');
        if (action === 'inc') state.cart[idx].sets += 1;
        if (action === 'dec') {
          state.cart[idx].sets -= 1;
          if (state.cart[idx].sets <= 0) state.cart.splice(idx, 1);
        }
        if (action === 'rm') state.cart.splice(idx, 1);
        saveStorage('nero_cart', state.cart);
        renderCart();
      });
    });

    const subtotal = state.cart.reduce((acc, i) => acc + i.packPrice * i.sets, 0);
    const discount = state.promoApplied ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
    const afterDiscount = subtotal - discount;
    const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const grandTotal = afterDiscount + shipping;

    const progress = Math.min(100, Math.round((afterDiscount / FREE_SHIPPING_THRESHOLD) * 100));
    const rem = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
    document.getElementById('freeShipBar').innerHTML = `
      <span>${rem > 0 ? t('freeShipRemaining')(fmtNum(rem)) : t('freeShipUnlocked')}</span>
      <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>`;

    document.getElementById('cartSubtotalVal').textContent = fmtMoney(subtotal);
    document.getElementById('cartDiscountRow').style.display = state.promoApplied ? 'flex' : 'none';
    document.getElementById('cartDiscountVal').innerHTML = `<span class="ltr-num">-${fmtNum(discount)}</span> ${t('currency')}`;
    document.getElementById('cartShippingVal').textContent = shipping === 0 ? t('freeLabel') : fmtMoney(shipping);
    document.getElementById('cartTotalVal').textContent = fmtMoney(grandTotal);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    document.getElementById('langToggle').addEventListener('click', () => {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      saveStorage('nero_lang', state.lang);
      applyLanguage();
      showToast(t('langSwitchedToast'));
    });

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    mobileBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      })
    );

    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderProducts();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    // Footer category jumps
    document.querySelectorAll('[data-cat-jump]').forEach((link) => {
      link.addEventListener('click', () => {
        state.category = link.getAttribute('data-cat-jump');
        renderCategories();
        renderProducts();
      });
    });

    // Calculator bindings
    document.getElementById('calcProduct').addEventListener('change', (e) => {
      state.calc.productId = e.target.value;
      updateCalculatorSummary();
    });
    document.getElementById('calcPaper').addEventListener('change', (e) => {
      state.calc.paperId = e.target.value;
      updateCalculatorSummary();
    });
    document.getElementById('calcAddToCartBtn').addEventListener('click', () => {
      const res = computePricing(
        state.calc.productId,
        state.calc.paperId,
        state.calc.qty,
        state.calc.finishId,
        state.calc.speedId
      );
      addToCart({
        key: `${res.product.id}|${res.paper.id}|${res.qty}|${res.finish.id}|${res.speed.id}|`,
        productId: res.product.id,
        paperId: res.paper.id,
        qty: res.qty,
        finishId: res.finish.id,
        speedId: res.speed.id,
        packPrice: res.total,
        artwork: '',
      });
      openCart();
    });

    // Product modal bindings
    document.getElementById('modalCloseBtn').addEventListener('click', closeProductModal);
    document.getElementById('productModalBackdrop').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeProductModal();
    });
    ['modalPaperSelect', 'modalFinishSelect', 'modalQtySelect', 'modalSpeedSelect'].forEach((id) => {
      document.getElementById(id).addEventListener('change', updateModalPrice);
    });
    document.getElementById('artworkFileInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        state.activeModalArtwork = file.name;
        document.getElementById('uploadFileName').textContent = file.name;
      }
    });
    document.getElementById('modalAddBtn').addEventListener('click', () => {
      if (!state.activeModalProductId) return;
      const paperId = document.getElementById('modalPaperSelect').value;
      const finishId = document.getElementById('modalFinishSelect').value;
      const qty = Number(document.getElementById('modalQtySelect').value);
      const speedId = document.getElementById('modalSpeedSelect').value;
      const res = computePricing(state.activeModalProductId, paperId, qty, finishId, speedId);
      addToCart({
        key: `${res.product.id}|${paperId}|${qty}|${finishId}|${speedId}|${state.activeModalArtwork}`,
        productId: res.product.id,
        paperId,
        qty,
        finishId,
        speedId,
        packPrice: res.total,
        artwork: state.activeModalArtwork,
      });
      closeProductModal();
      openCart();
    });

    // Cart bindings
    document.getElementById('cartOpenBtn').addEventListener('click', openCart);
    document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
    document.getElementById('cartBackdrop').addEventListener('click', closeCart);

    document.getElementById('applyPromoBtn').addEventListener('click', () => {
      const code = document.getElementById('promoInput').value.trim().toUpperCase();
      if (code === PROMO_CODE_VALID) {
        state.promoApplied = true;
        document.getElementById('promoHint').textContent = t('promoAppliedText');
        document.getElementById('promoHint').classList.add('promo-applied');
        showToast(t('promoAppliedToast'));
        renderCart();
      } else {
        showToast(t('promoInvalidToast'));
      }
    });

    document.getElementById('checkoutBtn').addEventListener('click', () => {
      if (!state.cart.length) return;
      const subtotal = state.cart.reduce((acc, i) => acc + i.packPrice * i.sets, 0);
      const discount = state.promoApplied ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
      const afterDiscount = subtotal - discount;
      const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
      const grandTotal = afterDiscount + shipping;
      const itemCount = state.cart.reduce((acc, i) => acc + i.sets, 0);
      const refNum = Math.floor(1000 + Math.random() * 9000);

      document.getElementById('orderRefCode').textContent = `NRO-2026-${refNum}`;
      document.getElementById('orderSummaryLine').textContent = t('orderSummaryLine')(itemCount, fmtNum(grandTotal));

      state.cart = [];
      state.promoApplied = false;
      saveStorage('nero_cart', state.cart);
      document.getElementById('promoInput').value = '';
      renderCart();
      closeCart();
      document.getElementById('orderModalBackdrop').classList.add('open');
    });

    const closeOrderModal = () => document.getElementById('orderModalBackdrop').classList.remove('open');
    document.getElementById('orderModalCloseBtn').addEventListener('click', closeOrderModal);
    document.getElementById('orderDoneBtn').addEventListener('click', closeOrderModal);
    document.getElementById('orderModalBackdrop').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeOrderModal();
    });

    // B2B Inquiry form
    document.getElementById('inquiryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showToast(t('inqSentToast'));
    });

    // Escape closes active overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeCart();
        closeOrderModal();
      }
    });
  }

  // ---------- Boot ----------
  bindEvents();
  applyLanguage();
})();
