/* ==========================================================================
   HOWELL INDONESIA - MULTILANG SWITCHER (ID / EN / 中文)
   Shares localStorage key "howell_lang" with /katalog-pdf/
   ========================================================================== */

(function () {
  "use strict";

  const LANG_KEY = "howell_lang";
  const VALID = new Set(["id", "en", "zh"]);

  const DICT = {
    id: {
      htmlLang: "id",
      nav: {
        home: "Home",
        products: "Produk",
        support: "Dukungan",
        pdfCenter: "Download PDF Center",
        wtb: "Where to Buy",
        wtbOffline: "Offline: Paperclip",
        wtbOnline: "Online: Marketplace",
        partnership: "Kerja Sama",
        b2bTax: "Pengadaan B2B & Faktur Pajak",
        waB2b: "WhatsApp Sales B2B",
        reseller: "Kemitraan Reseller & Distributor",
        contact: "Hubungi Kami",
        about: "Tentang Kami"
      },
      searchPlaceholder: "Cari kabel, SKU, adapter...",
      searchBtn: "Cari",
      cart: "Keranjang",
      heroTabs: ["Jaringan Cat8", "HDMI Cables", "DisplayPort 8K", "Power Solutions"],
      heroCta: "Lihat Hero Produk",
      sections: {
        heroEyebrow: "Pilihan Utama",
        heroTitle: "Hero Produk HOWELL",
        heroSub: "Produk andalan pilihan kami untuk performa harian, display resolusi tinggi, dan instalasi profesional.",
        seeAll: "Lihat Semua Produk »",
        newKicker: "New Arrival",
        newTitle: "Seri Terbaru HOWELL",
        newDesc: "Lini produk terbaru dengan standar bandwidth tinggi, pengisian daya cepat, dan konektor presisi untuk kebutuhan kerja modern.",
        exploreCatalog: "Jelajahi Katalog",
        catEyebrow: "Kategori Resmi",
        catTitle: "Jelajahi Kategori Produk",
        allEyebrow: "Katalog Lengkap",
        allTitle: "Semua Produk HOWELL",
        resetFilter: "Reset Filter",
        b2bEyebrow: "Layanan & Channel Resmi",
        b2bTitle: "Solusi B2B & Official Store",
        b2bCard1Title: "Pengadaan B2B & Faktur Pajak",
        b2bCard1Desc: "Melayani kebutuhan proyek, reseller, kantor, dan penerbitan Faktur Pajak resmi bersama tim sales B2B HOWELL.",
        b2bCard1Btn: "Hubungi Sales B2B",
        b2bCard2Title: "Katalog Inventaris PDF (399 SKU)",
        b2bCard2Desc: "Akses daftar lengkap SKU, panjang kabel, dan jumlah per karton yang siap dicetak atau disimpan sebagai PDF.",
        b2bCard2Btn: "Buka Katalog PDF",
        b2bCard3Title: "Official Marketplace Store",
        b2bCard3Desc: "Beli produk resmi HOWELL langsung melalui akun official store kami di Shopee, Tokopedia, dan TikTok Shop.",
        wtbEyebrow: "Channel Pembelian Resmi",
        wtbTitle: "Where to Buy",
        wtbOfflineDesc: "Dapatkan produk kabel, adapter, dan aksesoris resmi HOWELL secara langsung di gerai offline Paperclip.",
        wtbOfflineBtn: "Tanya Lokasi Gerai Paperclip",
        wtbOnlineTitle: "Official Marketplace",
        wtbOnlineDesc: "Belanja online dengan jaminan produk asli dan garansi resmi 12 bulan melalui Official Store HOWELL.",
        trust1Title: "Distributor Resmi",
        trust1Desc: "PT Howell Niaga Indonesia sejak 2009",
        trust2Title: "Produk Lengkap",
        trust2Desc: "137 produk kabel & konektivitas",
        trust3Title: "Garansi Resmi",
        trust3Desc: "Jaminan garansi hingga 12 bulan",
        trust4Title: "Dukungan Teknis & B2B",
        trust4Desc: "Konsultasi cepat via WhatsApp",
        contactEyebrow: "Layanan Pelanggan & Kerja Sama",
        contactTitle: "Hubungi Kami",
        contactLead: "Isi form di samping untuk menanyakan stok, spesifikasi produk, klaim garansi, atau peluang kerja sama B2B dan reseller bersama tim HOWELL Indonesia.",
        metaWa: "WhatsApp CS",
        metaEmail: "Email",
        metaHours: "Jam Operasional",
        metaHoursVal: "Senin - Jumat, 08:30 - 17:30 WIB | Sabtu, 08:30 - 17:00 WIB | Minggu & Libur Tutup",
        metaAddr: "Alamat Kantor",
        cfNamePh: "Contoh: Budi Santoso",
        cfPhonePh: "Contoh: 0812xxxxxxxx",
        cfMsgPh: "Tuliskan pertanyaan, tipe kabel/SKU, jumlah kebutuhan, atau detail kerja sama...",
        cfSubmit: "Kirim Pesan via WhatsApp"
      },
      footer: {
        contact: "Kontak Kami",
        services: "Layanan & Katalog",
        categories: "Kategori Populer",
        consult: "Konsultasi Cepat",
        consultDesc: "Tulis kebutuhan kabel, panjang, atau SKU yang Anda cari untuk langsung terhubung ke WhatsApp CS HOWELL.",
        consultPh: "Contoh: Kabel HDMI 8K 5M...",
        consultBtn: "Kirim ke WA",
        heroLink: "Hero Produk",
        newLink: "Produk Baru",
        allLink: "Semua Produk",
        pdfLink: "Katalog Cetak PDF",
        b2bLink: "Pengadaan B2B"
      },
      mobile: {
        home: "Beranda",
        category: "Kategori",
        products: "Produk",
        cart: "Keranjang",
        menuTitle: "Menu HOWELL",
        close: "Tutup",
        catHeading: "Kategori Produk",
        cartTitle: "Keranjang"
      },
      pdp: {
        tabDesc: "Deskripsi",
        tabSpecs: "Spesifikasi Teknis",
        tabWarranty: "Pengiriman & Garansi",
        relatedTitle: "Produk Terkait Lainnya",
        seeAll: "Lihat Semua »"
      },
      bot: {
        subtitle: "Tanya produk, SKU & spesifikasi",
        launcher: "Tanya Bot",
        placeholder: "Tulis pertanyaan produk atau SKU...",
        send: "Kirim",
        reset: "Reset",
        close: "Tutup"
      }
    },
    en: {
      htmlLang: "en",
      nav: {
        home: "Home",
        products: "Products",
        support: "Support",
        pdfCenter: "Download PDF Center",
        wtb: "Where to Buy",
        wtbOffline: "Offline: Paperclip",
        wtbOnline: "Online: Marketplace",
        partnership: "Partnership",
        b2bTax: "B2B Procurement & Tax Invoice",
        waB2b: "B2B Sales WhatsApp",
        reseller: "Reseller & Distributor Partnership",
        contact: "Contact Us",
        about: "About Us"
      },
      searchPlaceholder: "Search cables, SKU, adapters...",
      searchBtn: "Search",
      cart: "Cart",
      heroTabs: ["Cat8 Network", "HDMI Cables", "DisplayPort 8K", "Power Solutions"],
      heroCta: "View Hero Products",
      sections: {
        heroEyebrow: "Top Picks",
        heroTitle: "HOWELL Hero Products",
        heroSub: "Our flagship products crafted for daily performance, high-resolution displays, and professional installations.",
        seeAll: "View All Products »",
        newKicker: "New Arrival",
        newTitle: "Latest HOWELL Series",
        newDesc: "Our newest lineup featuring high bandwidth standards, fast charging, and precision connectors for modern workspaces.",
        exploreCatalog: "Explore Catalog",
        catEyebrow: "Official Categories",
        catTitle: "Browse Product Categories",
        allEyebrow: "Complete Catalog",
        allTitle: "All HOWELL Products",
        resetFilter: "Reset Filter",
        b2bEyebrow: "Services & Official Channels",
        b2bTitle: "B2B Solutions & Official Store",
        b2bCard1Title: "B2B Procurement & Tax Invoice",
        b2bCard1Desc: "Serving projects, resellers, corporate orders, and official VAT invoice issuance with HOWELL B2B sales.",
        b2bCard1Btn: "Contact B2B Sales",
        b2bCard2Title: "PDF Inventory Catalog (399 SKUs)",
        b2bCard2Desc: "Access the complete list of SKUs and cable lengths ready to print or save as PDF.",
        b2bCard2Btn: "Open PDF Catalog",
        b2bCard3Title: "Official Marketplace Store",
        b2bCard3Desc: "Buy genuine HOWELL products directly from our official stores on Shopee, Tokopedia, and TikTok Shop.",
        wtbEyebrow: "Official Sales Channels",
        wtbTitle: "Where to Buy",
        wtbOfflineDesc: "Purchase genuine HOWELL cables, adapters, and accessories directly at Paperclip retail stores.",
        wtbOfflineBtn: "Ask Paperclip Store Locations",
        wtbOnlineTitle: "Official Marketplace",
        wtbOnlineDesc: "Shop online with authentic quality and up to 12-month official warranty via HOWELL Official Stores.",
        trust1Title: "Official Distributor",
        trust1Desc: "PT Howell Niaga Indonesia since 2009",
        trust2Title: "Complete Lineup",
        trust2Desc: "137 cable & connectivity products",
        trust3Title: "Official Warranty",
        trust3Desc: "Warranty coverage up to 12 months",
        trust4Title: "Technical & B2B Support",
        trust4Desc: "Fast consultation via WhatsApp",
        contactEyebrow: "Customer Service & Partnership",
        contactTitle: "Contact Us",
        contactLead: "Fill in the form to ask about stock, product specifications, warranty claims, or B2B and reseller partnerships with HOWELL Indonesia.",
        metaWa: "CS WhatsApp",
        metaEmail: "Email",
        metaHours: "Operating Hours",
        metaHoursVal: "Mon - Fri, 08:30 - 17:30 WIB | Sat, 08:30 - 17:00 WIB | Sun & Holidays Closed",
        metaAddr: "Office Address",
        cfNamePh: "Example: John Doe",
        cfPhonePh: "Example: 0812xxxxxxxx",
        cfMsgPh: "Write your question, cable model/SKU, quantity, or partnership details...",
        cfSubmit: "Send Message via WhatsApp"
      },
      footer: {
        contact: "Contact Us",
        services: "Services & Catalog",
        categories: "Popular Categories",
        consult: "Quick Consultation",
        consultDesc: "Enter the cable, length, or SKU you need to connect directly with HOWELL CS on WhatsApp.",
        consultPh: "Example: HDMI 8K 5M Cable...",
        consultBtn: "Send to WA",
        heroLink: "Hero Products",
        newLink: "New Arrivals",
        allLink: "All Products",
        pdfLink: "Print Catalog PDF",
        b2bLink: "B2B Procurement"
      },
      mobile: {
        home: "Home",
        category: "Categories",
        products: "Products",
        cart: "Cart",
        menuTitle: "HOWELL Menu",
        close: "Close",
        catHeading: "Product Categories",
        cartTitle: "Cart"
      },
      pdp: {
        tabDesc: "Description",
        tabSpecs: "Technical Specs",
        tabWarranty: "Shipping & Warranty",
        relatedTitle: "Related Products",
        seeAll: "View All »"
      },
      bot: {
        subtitle: "Ask products, SKU & specs",
        launcher: "Ask Bot",
        placeholder: "Ask about a product or SKU...",
        send: "Send",
        reset: "Reset",
        close: "Close"
      }
    },
    zh: {
      htmlLang: "zh-CN",
      nav: {
        home: "首页",
        products: "产品中心",
        support: "支持服务",
        pdfCenter: "PDF 下载中心",
        wtb: "购买渠道",
        wtbOffline: "线下: Paperclip",
        wtbOnline: "线上: 官方旗舰店",
        partnership: "商务合作",
        b2bTax: "B2B 采购与税务发票",
        waB2b: "B2B 销售 WhatsApp",
        reseller: "经销商与代理合作",
        contact: "联系我们",
        about: "关于我们"
      },
      searchPlaceholder: "搜索线材、SKU、转接器...",
      searchBtn: "搜索",
      cart: "购物车",
      heroTabs: ["Cat8 网线", "HDMI 线缆", "DisplayPort 8K", "充电与电源"],
      heroCta: "查看主打产品",
      sections: {
        heroEyebrow: "主打推荐",
        heroTitle: "HOWELL 主打产品",
        heroSub: "专为日常高效办公、高分辨率显示和专业工程安装打造的精选系列。",
        seeAll: "查看全部产品 »",
        newKicker: "新品上市",
        newTitle: "HOWELL 最新系列",
        newDesc: "搭载高带宽标准、快充技术与精密接口的新一代产品。",
        exploreCatalog: "浏览目录",
        catEyebrow: "官方分类",
        catTitle: "按分类浏览产品",
        allEyebrow: "完整目录",
        allTitle: "HOWELL 全部产品",
        resetFilter: "重置筛选",
        b2bEyebrow: "服务与官方渠道",
        b2bTitle: "B2B 方案与官方商城",
        b2bCard1Title: "B2B 采购与税务发票",
        b2bCard1Desc: "支持工程项目、经销商、企业采购及正规税务发票开具。",
        b2bCard1Btn: "联系 B2B 销售",
        b2bCard2Title: "PDF 产品目录 (399 SKU)",
        b2bCard2Desc: "查看完整 SKU 与规格长度列表，支持直接打印或保存为 PDF。",
        b2bCard2Btn: "打开 PDF 目录",
        b2bCard3Title: "官方线上旗舰店",
        b2bCard3Desc: "通过 Shopee、Tokopedia 与 TikTok Shop 官方店购买正品。",
        wtbEyebrow: "官方购买渠道",
        wtbTitle: "购买渠道",
        wtbOfflineDesc: "前往 Paperclip 线下门店直接选购 HOWELL 正品线缆与配件。",
        wtbOfflineBtn: "咨询 Paperclip 门店",
        wtbOnlineTitle: "官方线上商城",
        wtbOnlineDesc: "通过 HOWELL 官方商城安心网购，享 12 个月官方质保。",
        trust1Title: "官方总代理",
        trust1Desc: "PT Howell Niaga Indonesia 始于 2009",
        trust2Title: "产品齐全",
        trust2Desc: "137 款专业线缆与连接配件",
        trust3Title: "官方质保",
        trust3Desc: "最长 12 个月官方保修",
        trust4Title: "技术与 B2B 支持",
        trust4Desc: "WhatsApp 快速咨询服务",
        contactEyebrow: "客户服务与商务合作",
        contactTitle: "联系我们",
        contactLead: "填写右侧表单，咨询库存、规格、售后保修或 B2B 经销合作。",
        metaWa: "客服 WhatsApp",
        metaEmail: "电子邮箱",
        metaHours: "营业时间",
        metaHoursVal: "周一至周五 08:30 - 17:30 WIB | 周六 08:30 - 17:00 WIB | 周日及节假日休息",
        metaAddr: "公司地址",
        cfNamePh: "例如：张三",
        cfPhonePh: "例如：0812xxxxxxxx",
        cfMsgPh: "请输入您要咨询的产品型号、SKU、数量或合作详情...",
        cfSubmit: "通过 WhatsApp 发送"
      },
      footer: {
        contact: "联系我们",
        services: "服务与目录",
        categories: "热门分类",
        consult: "快速咨询",
        consultDesc: "输入您需要的线材、长度或 SKU，直接跳转 WhatsApp 客服咨询。",
        consultPh: "例如：HDMI 8K 5M 线...",
        consultBtn: "发送至 WA",
        heroLink: "主打产品",
        newLink: "新品上市",
        allLink: "全部产品",
        pdfLink: "打印 PDF 目录",
        b2bLink: "B2B 采购"
      },
      mobile: {
        home: "首页",
        category: "分类",
        products: "产品",
        cart: "购物车",
        menuTitle: "HOWELL 菜单",
        close: "关闭",
        catHeading: "产品分类",
        cartTitle: "购物车"
      },
      pdp: {
        tabDesc: "产品详情",
        tabSpecs: "技术规格",
        tabWarranty: "发货与质保",
        relatedTitle: "相关产品推荐",
        seeAll: "查看全部 »"
      },
      bot: {
        subtitle: "咨询产品、SKU 与规格",
        launcher: "在线咨询",
        placeholder: "输入产品或 SKU 问题...",
        send: "发送",
        reset: "重置",
        close: "关闭"
      }
    }
  };

  function getSavedLang() {
    try {
      const p = new URLSearchParams(window.location.search).get("lang");
      if (p && VALID.has(p)) return p;
      const s = localStorage.getItem(LANG_KEY);
      if (s && VALID.has(s)) return s;
    } catch {}
    return "id";
  }

  function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el && value != null) el.textContent = value;
  }

  function setPlaceholder(selector, value) {
    const el = document.querySelector(selector);
    if (el && value != null) el.setAttribute("placeholder", value);
  }

  function applyLanguage(lang) {
    const code = VALID.has(lang) ? lang : "id";
    const t = DICT[code];
    try { localStorage.setItem(LANG_KEY, code); } catch {}
    document.documentElement.lang = t.htmlLang;

    document.querySelectorAll("[data-set-lang]").forEach(btn => {
      const active = btn.getAttribute("data-set-lang") === code;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Header navigation
    setText('.main-nav-links a[href="/"]', t.nav.home);
    setText('.main-nav-links a[href="/produk/"]', t.nav.products);
    const triggers = document.querySelectorAll(".nav-dropdown-trigger > span");
    if (triggers[0]) triggers[0].textContent = t.nav.support;
    if (triggers[1]) triggers[1].textContent = t.nav.partnership;
    setText('.nav-dropdown-menu a[href="/katalog-pdf/"]', t.nav.pdfCenter);
    setText('.nav-dropdown-menu a[href="/where-to-buy/"]', t.nav.wtb);
    setText('.nav-dropdown-menu a[href="/where-to-buy/offline/"]', t.nav.wtbOffline);
    setText('.nav-dropdown-menu a[href="/where-to-buy/online/"]', t.nav.wtbOnline);
    setText('.nav-dropdown-menu a[href="/kerja-sama/"]', t.nav.b2bTax);
    setText('.nav-dropdown-menu a[href^="https://wa.me/6285771666931"]', t.nav.waB2b);
    setText('.nav-dropdown-menu a[href="/hubungi-kami/"]', t.nav.reseller);
    setText('.main-nav-links > li > a[href="/hubungi-kami/"]', t.nav.contact);
    setText('.main-nav-links > li > a[href="/tentang-kami/"]', t.nav.about);

    // Search & Cart
    setPlaceholder("#header-search-input", t.searchPlaceholder);
    setPlaceholder("#mobile-search-input", t.searchPlaceholder);
    document.querySelectorAll(".header-search-submit").forEach(b => (b.textContent = t.searchBtn));
    const cartSpan = document.querySelector("#open-inquiry-btn > span:not(.badge-count)");
    if (cartSpan) cartSpan.textContent = t.cart;

    // Hero tabs
    document.querySelectorAll(".hero-ed-tab-label").forEach((el, i) => {
      if (t.heroTabs[i]) el.textContent = t.heroTabs[i];
    });
    setText(".hero-ed-cta", t.heroCta);

    // Home sections
    setText("#hero-products-section .section-eyebrow", t.sections.heroEyebrow);
    setText("#hero-products-section .section-title", t.sections.heroTitle);
    setText("#hero-products-section .section-subtitle", t.sections.heroSub);
    setText("#hero-products-section .section-more-link", t.sections.seeAll);

    setText("#new-products-section .new-arrival-kicker", t.sections.newKicker);
    setText("#new-products-section .new-arrival-title", t.sections.newTitle);
    setText("#new-products-section .new-arrival-desc", t.sections.newDesc);
    setText("#new-products-section .btn-primary-pill", t.sections.exploreCatalog);

    setText("#koleksi-section .section-eyebrow", t.sections.catEyebrow);
    setText("#koleksi-section .section-title", t.sections.catTitle);

    setText("#catalog-section .section-eyebrow", t.sections.allEyebrow);
    setText("#catalog-section .section-title", t.sections.allTitle);
    setText("#clear-filter-btn", t.sections.resetFilter);

    setText("#penawaran-section .section-eyebrow", t.sections.b2bEyebrow);
    setText("#penawaran-section .section-title", t.sections.b2bTitle);
    const offerCards = document.querySelectorAll("#penawaran-section .offer-card");
    if (offerCards[0]) {
      offerCards[0].querySelector(".offer-title").textContent = t.sections.b2bCard1Title;
      offerCards[0].querySelector(".offer-desc").textContent = t.sections.b2bCard1Desc;
      offerCards[0].querySelector(".btn-primary-pill").textContent = t.sections.b2bCard1Btn;
    }
    if (offerCards[1]) {
      offerCards[1].querySelector(".offer-title").textContent = t.sections.b2bCard2Title;
      offerCards[1].querySelector(".offer-desc").textContent = t.sections.b2bCard2Desc;
      offerCards[1].querySelector(".btn-dark-pill").textContent = t.sections.b2bCard2Btn;
    }
    if (offerCards[2]) {
      offerCards[2].querySelector(".offer-title").textContent = t.sections.b2bCard3Title;
      offerCards[2].querySelector(".offer-desc").textContent = t.sections.b2bCard3Desc;
    }

    setText("#where-to-buy-section .section-eyebrow", t.sections.wtbEyebrow);
    setText("#where-to-buy-section .section-title", t.sections.wtbTitle);
    setText("#where-to-buy-offline .wtb-desc", t.sections.wtbOfflineDesc);
    setText("#where-to-buy-offline .btn-dark-pill", t.sections.wtbOfflineBtn);
    setText("#where-to-buy-online .wtb-title", t.sections.wtbOnlineTitle);
    setText("#where-to-buy-online .wtb-desc", t.sections.wtbOnlineDesc);

    const trustItems = document.querySelectorAll("#trust-section .trust-item");
    const trustPairs = [
      [t.sections.trust1Title, t.sections.trust1Desc],
      [t.sections.trust2Title, t.sections.trust2Desc],
      [t.sections.trust3Title, t.sections.trust3Desc],
      [t.sections.trust4Title, t.sections.trust4Desc]
    ];
    trustItems.forEach((item, i) => {
      if (!trustPairs[i]) return;
      const ti = item.querySelector(".trust-title");
      const de = item.querySelector(".trust-desc");
      if (ti) ti.textContent = trustPairs[i][0];
      if (de) de.textContent = trustPairs[i][1];
    });

    setText("#hubungi-kami-section .section-eyebrow", t.sections.contactEyebrow);
    setText("#hubungi-kami-section .section-title", t.sections.contactTitle);
    setText("#hubungi-kami-section .contact-lead", t.sections.contactLead);
    const metaLabels = document.querySelectorAll("#hubungi-kami-section .contact-meta-label");
    if (metaLabels[0]) metaLabels[0].textContent = t.sections.metaWa;
    if (metaLabels[1]) metaLabels[1].textContent = t.sections.metaEmail;
    if (metaLabels[2]) metaLabels[2].textContent = t.sections.metaHours;
    if (metaLabels[3]) metaLabels[3].textContent = t.sections.metaAddr;
    const metaVals = document.querySelectorAll("#hubungi-kami-section .contact-meta-value");
    if (metaVals[2]) metaVals[2].textContent = t.sections.metaHoursVal;
    setPlaceholder("#cf-name", t.sections.cfNamePh);
    setPlaceholder("#cf-phone", t.sections.cfPhonePh);
    setPlaceholder("#cf-message", t.sections.cfMsgPh);
    setText(".contact-submit-btn", t.sections.cfSubmit);

    // Footer
    const fHeads = document.querySelectorAll("#footer-contact .footer-heading");
    if (fHeads[0]) fHeads[0].textContent = t.footer.contact;
    if (fHeads[1]) fHeads[1].textContent = t.footer.services;
    if (fHeads[2]) fHeads[2].textContent = t.footer.categories;
    if (fHeads[3]) fHeads[3].textContent = t.footer.consult;
    setText('#footer-contact a[href="/hero-produk/"]', t.footer.heroLink);
    setText('#footer-contact a[href="/produk-baru/"]', t.footer.newLink);
    setText('#footer-contact a[href="/produk/"]', t.footer.allLink);
    setText('#footer-contact a[href="/katalog-pdf/"]', t.footer.pdfLink);
    setText('#footer-contact a[href^="https://wa.me/6285771666931"]', t.footer.b2bLink);
    const consultP = document.querySelector("#footer-contact .footer-grid > div:last-child .footer-text");
    if (consultP) consultP.textContent = t.footer.consultDesc;
    setPlaceholder("#footer-wa-input", t.footer.consultPh);
    setText(".footer-wa-btn", t.footer.consultBtn);

    // Mobile drawer & bottom bar
    setText("#inquiry-drawer .drawer-title", t.mobile.cartTitle);
    setText("#close-inquiry-btn", t.mobile.close);
    setText("#mobile-drawer .drawer-title", t.mobile.menuTitle);
    setText("#close-mobile-drawer-btn", t.mobile.close);
    setText('#mobile-nav-list a[href="/"]', t.nav.home);
    setText('#mobile-nav-list a[href="/produk/"]', t.nav.products);
    setText('#mobile-nav-list a[href="/katalog-pdf/"]', t.nav.pdfCenter);
    setText('#mobile-nav-list a[href="/where-to-buy/"]', t.nav.wtb);
    setText('#mobile-nav-list a[href="/kerja-sama/"]', t.nav.partnership);
    setText('#mobile-nav-list a[href="/hubungi-kami/"]', t.nav.contact);
    setText('#mobile-nav-list a[href="/tentang-kami/"]', t.nav.about);
    const mTabs = document.querySelectorAll(".mobile-bottom-grid .mobile-tab > span:last-child");
    if (mTabs[0]) mTabs[0].textContent = t.mobile.home;
    if (mTabs[1]) mTabs[1].textContent = t.mobile.category;
    if (mTabs[2]) mTabs[2].textContent = t.mobile.products;
    if (mTabs[3]) mTabs[3].textContent = t.mobile.cart;

    // PDP tabs & related
    setText('.pdp-tab-btn[data-tab="desc"]', t.pdp.tabDesc);
    setText('.pdp-tab-btn[data-tab="specs"]', t.pdp.tabSpecs);
    setText('.pdp-tab-btn[data-tab="warranty"]', t.pdp.tabWarranty);
    setText("#pdp-more-link", t.pdp.seeAll);
    setText(".pdp-related-section .section-title", t.pdp.relatedTitle);

    // Floating Bot (if already mounted)
    setText(".hw-bot-subtitle", t.bot.subtitle);
    setText(".hw-bot-launcher-label", t.bot.launcher);
    setPlaceholder("#hw-bot-input", t.bot.placeholder);
    setText("#hw-bot-send", t.bot.send);
    setText("#hw-bot-reset", t.bot.reset);
    setText("#hw-bot-close", t.bot.close);
  }

  function init() {
    document.addEventListener("click", e => {
      const btn = e.target.closest("[data-set-lang]");
      if (!btn) return;
      applyLanguage(btn.getAttribute("data-set-lang"));
    });

    const initial = getSavedLang();
    if (initial !== "id") {
      // Wait briefly so deferred bot widget can mount if present
      applyLanguage(initial);
      setTimeout(() => applyLanguage(initial), 300);
    } else {
      applyLanguage("id");
    }
  }

  window.howellSetLang = applyLanguage;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
