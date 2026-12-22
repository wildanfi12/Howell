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
      heroTabs: ["Pay Day Sale", "HDMI Cables", "DisplayPort 8K", "Power Solutions", "Kabel LAN"],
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
        wtbOnlineTitle: "Official Marketplace",
        wtbOnlineDesc: "Belanja online dengan jaminan produk asli dan garansi resmi 12 bulan melalui Official Store HOWELL.",
        storyEyebrow: "Kisah Brand HOWELL",
        storyTitle: "Perjalanan Kami Sejak 2009",
        storyDesc: "Mengenal lebih dekat perjalanan PT Howell Niaga Indonesia dalam menghadirkan kabel, adapter, dan solusi konektivitas berstandar profesional dengan garansi resmi hingga 12 bulan untuk rumah, kantor, dan proyek B2B di seluruh Indonesia.",
        storyBtnProducts: "Jelajahi Produk",
        storyBtnContact: "Hubungi Kami",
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
      ui: {
        allChip: "Semua",
        productsCount: n => `${n} produk`,
        detail: "Detail",
        addCartShort: "+ Keranjang",
        newBadge: "BARU",
        viewCat: name => `Lihat ${name} »`,
        sortOpts: ["Paling Relevan", "SKU: A-Z", "Nama: A-Z", "Harga Terendah", "Harga Tertinggi"],
        loadMore: n => `Lihat Lebih Banyak (${n} tersisa)`,
        showAll: n => `Tampilkan Semua (${n})`,
        collapse: "Ringkas Kembali",
        emptyTitle: "Produk tidak ditemukan",
        emptyDesc: "Coba gunakan kata kunci lain atau pilih kategori berbeda untuk melihat koleksi HOWELL.",
        cartEmpty1: "Keranjang Anda masih kosong.",
        cartEmpty2: "Pilih produk lalu klik tombol Keranjang untuk mengirim pesanan atau pertanyaan sekaligus lewat WhatsApp.",
        browseProducts: "Lihat Produk",
        remove: "Hapus",
        sendWa: "Kirim ke WhatsApp",
        filterActive: (notes, n) => `Filter aktif (${notes}) - ${n} hasil ditemukan`,
        cfLabels: ["Nama Lengkap *", "Nomor WhatsApp *", "Email (Opsional)", "Keperluan", "Pesan *"],
        cfTopics: ["Pertanyaan Produk", "Pemesanan & Stok", "Klaim Garansi", "Kerja Sama B2B / Reseller", "Lainnya"],
        footerHours: "Senin - Jumat, 08:30 - 17:30 WIB\nSabtu, 08:30 - 17:00 WIB | Minggu & Libur Tutup",
        copyright: "© 2026 PT Howell Niaga Indonesia. Seluruh Hak Cipta Dilindungi."
      },
      cats: {
        "patch-cable": "Patch Cable & Networking",
        "hdmi-video": "HDMI Cables",
        "displayport": "DisplayPort 8K / 16K",
        "dvi-vga": "DVI & VGA Cables",
        "audio": "Audio Cables",
        "power-cable": "Power & PDU Cables",
        "adapter": "Adapter, Switch & Splitter",
        "gadget-acc": "Gadget Acc",
        "computer-acc": "Computer Acc"
      },
      pdp: {
        relatedEyebrow: "Rekomendasi Serupa",
        tabDesc: "Deskripsi",
        tabSpecs: "Spesifikasi Teknis",
        tabWarranty: "Pengiriman & Garansi",
        relatedTitle: "Produk Terkait",
        seeAll: "Lihat Semua »",
        variantLabel: "Panjang / Varian:",
        share: "Bagikan Produk",
        addToCart: "Tambahkan Ke Keranjang",
        buyWa: "Beli / Tanya via WhatsApp",
        viewPdf: "Lihat Katalog PDF",
        consultB2b: "Konsultasi Sales B2B"
      },
      bot: {
        subtitle: "Tanya produk, SKU & spesifikasi",
        launcher: "Tanya Bot",
        placeholder: "Tulis pertanyaan produk atau SKU...",
        send: "Kirim",
        reset: "Reset",
        close: "Tutup",
        typing: "Sedang mengetik...",
        welcome: "Halo, saya HOWELL Assistant. Ada yang bisa dibantu seputar produk, SKU, spesifikasi kabel, garansi, atau pembelian B2B?",
        quick: ["Rekomendasi HDMI 8K", "Kabel LAN Cat8", "Where to Buy", "Penawaran B2B"]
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
      heroTabs: ["Pay Day Sale", "HDMI Cables", "DisplayPort 8K", "Power Solutions", "LAN Cable"],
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
        wtbOnlineTitle: "Official Marketplace",
        wtbOnlineDesc: "Shop online with authentic quality and up to 12-month official warranty via HOWELL Official Stores.",
        storyEyebrow: "HOWELL Brand Story",
        storyTitle: "Our Journey Since 2009",
        storyDesc: "Get to know PT Howell Niaga Indonesia's journey delivering professional-grade cables, adapters, and connectivity solutions backed by up to 12-month official warranty for homes, offices, and B2B projects across Indonesia.",
        storyBtnProducts: "Explore Products",
        storyBtnContact: "Contact Us",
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
      ui: {
        allChip: "All",
        productsCount: n => `${n} products`,
        detail: "Details",
        addCartShort: "+ Cart",
        newBadge: "NEW",
        viewCat: name => `View ${name} »`,
        sortOpts: ["Most Relevant", "SKU: A-Z", "Name: A-Z", "Lowest Price", "Highest Price"],
        loadMore: n => `Load More (${n} left)`,
        showAll: n => `Show All (${n})`,
        collapse: "Show Less",
        emptyTitle: "No products found",
        emptyDesc: "Try another keyword or choose a different category to browse HOWELL products.",
        cartEmpty1: "Your cart is empty.",
        cartEmpty2: "Select products and click Cart to send your order or inquiry together via WhatsApp.",
        browseProducts: "Browse Products",
        remove: "Remove",
        sendWa: "Send to WhatsApp",
        filterActive: (notes, n) => `Active filter (${notes}) - ${n} results found`,
        cfLabels: ["Full Name *", "WhatsApp Number *", "Email (Optional)", "Inquiry Type", "Message *"],
        cfTopics: ["Product Question", "Order & Stock", "Warranty Claim", "B2B / Reseller Partnership", "Other"],
        footerHours: "Mon - Fri, 08:30 - 17:30 WIB\nSat, 08:30 - 17:00 WIB | Sun & Holidays Closed",
        copyright: "© 2026 PT Howell Niaga Indonesia. All Rights Reserved."
      },
      cats: {
        "patch-cable": "Patch Cable & Networking",
        "hdmi-video": "HDMI Cables",
        "displayport": "DisplayPort 8K / 16K",
        "dvi-vga": "DVI & VGA Cables",
        "audio": "Audio Cables",
        "power-cable": "Power & PDU Cables",
        "adapter": "Adapter, Switch & Splitter",
        "gadget-acc": "Gadget Accessories",
        "computer-acc": "Computer Accessories"
      },
      pdp: {
        relatedEyebrow: "Similar Recommendations",
        tabDesc: "Description",
        tabSpecs: "Technical Specs",
        tabWarranty: "Shipping & Warranty",
        relatedTitle: "Related Products",
        seeAll: "View All »",
        variantLabel: "Length / Variant:",
        share: "Share Product",
        addToCart: "Add to Cart",
        buyWa: "Buy / Ask via WhatsApp",
        viewPdf: "View PDF Catalog",
        consultB2b: "Consult B2B Sales"
      },
      bot: {
        subtitle: "Ask products, SKU & specs",
        launcher: "Ask Bot",
        placeholder: "Ask about a product or SKU...",
        send: "Send",
        reset: "Reset",
        close: "Close",
        typing: "Typing...",
        welcome: "Hello! I am HOWELL Assistant. How can I help you with products, SKU, cable specs, warranty, or B2B orders?",
        quick: ["HDMI 8K Recommendations", "Cat8 LAN Cable", "Where to Buy", "B2B Inquiry"]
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
      heroTabs: ["Pay Day Sale", "HDMI 线缆", "DisplayPort 8K", "充电与电源", "LAN 网线"],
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
        wtbOnlineTitle: "官方线上商城",
        wtbOnlineDesc: "通过 HOWELL 官方商城安心网购，享 12 个月官方质保。",
        storyEyebrow: "HOWELL 品牌故事",
        storyTitle: "始于 2009 的专业之路",
        storyDesc: "深入了解 PT Howell Niaga Indonesia 自 2009 年以来的发展历程，为家庭、办公与 B2B 工程项目提供高品质线缆与连接解决方案，享最长 12 个月官方质保。",
        storyBtnProducts: "浏览全部产品",
        storyBtnContact: "联系我们",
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
      ui: {
        allChip: "全部",
        productsCount: n => `共 ${n} 款产品`,
        detail: "详情",
        addCartShort: "+ 购物车",
        newBadge: "新品",
        viewCat: name => `查看${name} »`,
        sortOpts: ["综合排序", "SKU: A-Z", "名称: A-Z", "价格最低", "价格最高"],
        loadMore: n => `查看更多 (剩余 ${n} 款)`,
        showAll: n => `显示全部 (${n})`,
        collapse: "收起列表",
        emptyTitle: "未找到相关产品",
        emptyDesc: "请尝试其他关键词或切换分类浏览 HOWELL 产品。",
        cartEmpty1: "您的购物车为空。",
        cartEmpty2: "选择产品后点击购物车，即可通过 WhatsApp 一键发送询盘或订单。",
        browseProducts: "浏览产品",
        remove: "删除",
        sendWa: "发送至 WhatsApp",
        filterActive: (notes, n) => `当前筛选 (${notes}) - 找到 ${n} 款产品`,
        cfLabels: ["姓名 *", "WhatsApp 号码 *", "电子邮箱 (选填)", "咨询类型", "留言内容 *"],
        cfTopics: ["产品咨询", "下单与库存", "售后保修", "B2B / 经销合作", "其他"],
        footerHours: "周一至周五 08:30 - 17:30 WIB\n周六 08:30 - 17:00 WIB | 周日及节假日休息",
        copyright: "© 2026 PT Howell Niaga Indonesia. 版权所有。"
      },
      cats: {
        "patch-cable": "网络跳线与布线",
        "hdmi-video": "HDMI 高清线",
        "displayport": "DisplayPort 8K / 16K",
        "dvi-vga": "DVI 与 VGA 线缆",
        "audio": "音频线缆",
        "power-cable": "电源线与 PDU",
        "adapter": "转接器、切换器与分配器",
        "gadget-acc": "数码配件",
        "computer-acc": "电脑配件"
      },
      pdp: {
        relatedEyebrow: "同类推荐",
        tabDesc: "产品详情",
        tabSpecs: "技术规格",
        tabWarranty: "发货与质保",
        relatedTitle: "相关产品推荐",
        seeAll: "查看全部 »",
        variantLabel: "长度 / 规格：",
        share: "分享产品",
        addToCart: "加入购物车",
        buyWa: "通过 WhatsApp 购买 / 咨询",
        viewPdf: "查看 PDF 目录",
        consultB2b: "咨询 B2B 销售"
      },
      bot: {
        subtitle: "咨询产品、SKU 与规格",
        launcher: "在线咨询",
        placeholder: "输入产品或 SKU 问题...",
        send: "发送",
        reset: "重置",
        close: "关闭",
        typing: "正在输入...",
        welcome: "您好！我是 HOWELL 智能助手。请问有什么可以帮您了解产品、SKU、线缆规格、保修或 B2B 采购？",
        quick: ["HDMI 8K 推荐", "Cat8 网线", "购买渠道", "B2B 合作"]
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

    // Hero tabs (prioritize custom labels saved from Admin Dashboard CMS)
    document.querySelectorAll(".hero-ed-tab-label").forEach((el, i) => {
      const cmsLabel = window.HOWELL_CMS_DATA && Array.isArray(window.HOWELL_CMS_DATA.heroBanners)
        && window.HOWELL_CMS_DATA.heroBanners[i] && window.HOWELL_CMS_DATA.heroBanners[i].tabLabel;
      if (cmsLabel) {
        el.textContent = cmsLabel;
      } else if (t.heroTabs[i]) {
        el.textContent = t.heroTabs[i];
      }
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
    setText("#where-to-buy-online .wtb-title", t.sections.wtbOnlineTitle);
    setText("#where-to-buy-online .wtb-desc", t.sections.wtbOnlineDesc);

    setText("#brand-story-section .section-eyebrow", t.sections.storyEyebrow);
    setText("#brand-story-section .section-title", t.sections.storyTitle);
    setText("#brand-story-section .brand-story-desc", t.sections.storyDesc);
    setText('#brand-story-section a[href="/produk/"]', t.sections.storyBtnProducts);
    setText('#brand-story-section a[href="/hubungi-kami/"]', t.sections.storyBtnContact);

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

    // Sort select options
    const sortOpts = document.querySelectorAll("#catalog-sort-select option");
    sortOpts.forEach((opt, i) => {
      if (t.ui.sortOpts[i]) opt.textContent = t.ui.sortOpts[i];
    });

    // Contact form labels & topic options
    document.querySelectorAll("#customer-contact-form label").forEach((lbl, i) => {
      if (t.ui.cfLabels[i]) lbl.textContent = t.ui.cfLabels[i];
    });
    document.querySelectorAll("#cf-topic option").forEach((opt, i) => {
      if (t.ui.cfTopics[i]) opt.textContent = t.ui.cfTopics[i];
    });

    // Footer operating hours & copyright
    const fHours = document.querySelector("#footer-contact .footer-grid > div:first-child .footer-text");
    if (fHours) fHours.innerHTML = t.sections.metaHoursVal.replace(" | ", "<br>");
    const copyP = document.querySelector(".footer-bottom p");
    if (copyP) copyP.textContent = t.ui.copyright;

    // PDP static elements
    setText(".pdp-related-section .section-eyebrow", t.pdp.relatedEyebrow);
    setText('.pdp-tab-btn[data-tab="desc"]', t.pdp.tabDesc);
    setText('.pdp-tab-btn[data-tab="specs"]', t.pdp.tabSpecs);
    setText('.pdp-tab-btn[data-tab="warranty"]', t.pdp.tabWarranty);
    setText("#pdp-more-link", t.pdp.seeAll);
    setText(".pdp-related-section .section-title", t.pdp.relatedTitle);
    // Trust strip on PDP (no #trust-section ID)
    document.querySelectorAll(".trust-strip:not(#trust-section) .trust-item").forEach((item, i) => {
      if (!trustPairs[i]) return;
      const ti = item.querySelector(".trust-title");
      const de = item.querySelector(".trust-desc");
      if (ti) ti.textContent = trustPairs[i][0];
      if (de) de.textContent = trustPairs[i][1];
    });

    // Mobile drawer category heading
    const mobCatHead = document.querySelector("#mobile-drawer .drawer-body > div:not(.mobile-lang-switcher)");
    if (mobCatHead) mobCatHead.textContent = t.mobile.catHeading;

    // Floating Bot (if already mounted)
    setText(".hw-bot-subtitle", t.bot.subtitle);
    setText(".hw-bot-launcher-label", t.bot.launcher);
    setPlaceholder("#hw-bot-input", t.bot.placeholder);
    setText("#hw-bot-send", t.bot.send);
    setText("#hw-bot-reset", t.bot.reset);
    setText("#hw-bot-close", t.bot.close);
    document.querySelectorAll("#hw-bot-quick .hw-bot-chip").forEach((chip, i) => {
      if (t.bot.quick[i]) {
        chip.textContent = t.bot.quick[i];
        chip.setAttribute("data-bot-prompt", t.bot.quick[i]);
      }
    });

    try {
      window.dispatchEvent(new CustomEvent("howell:langchange", { detail: { lang: code, dict: t } }));
    } catch {}
  }

  function init() {
    document.addEventListener("click", e => {
      const btn = e.target.closest("[data-set-lang]");
      if (!btn) return;
      applyLanguage(btn.getAttribute("data-set-lang"));
    });

    const initial = getSavedLang();
    applyLanguage(initial);
    if (initial !== "id") {
      setTimeout(() => applyLanguage(initial), 300);
    }
  }

  window.howellGetLang = getSavedLang;
  window.howellGetDict = () => DICT[getSavedLang()] || DICT.id;
  window.howellCatName = (catId, fallback) => {
    const d = DICT[getSavedLang()] || DICT.id;
    return (d.cats && d.cats[catId]) || fallback || catId;
  };
  window.howellSetLang = applyLanguage;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
