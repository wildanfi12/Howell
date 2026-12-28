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
        guides: "Panduan & Tips",
        warranty: "Klaim Garansi & FAQ",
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
      heroCta: "Lihat Produk Unggulan",
      sections: {
        heroEyebrow: "Pilihan Utama",
        heroTitle: "Produk Unggulan",
        heroSub: "Produk andalan pilihan kami untuk performa harian, display resolusi tinggi, dan instalasi profesional.",
        seeAll: "Lihat Semua Produk",
        newKicker: "New Arrival",
        newTitle: "Seri Terbaru",
        newDesc: "Lini produk terbaru dengan standar bandwidth tinggi, pengisian daya cepat, dan konektor presisi untuk kebutuhan kerja modern.",
        exploreCatalog: "Jelajahi Katalog",
        catEyebrow: "Kategori Resmi",
        catTitle: "Jelajahi Kategori Produk",
        allEyebrow: "Katalog Lengkap",
        allTitle: "Semua Produk",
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
        wtbOnlineDesc: "Belanja online dengan jaminan produk asli dan garansi resmi 12 & 24 bulan melalui Official Store HOWELL.",
        storyEyebrow: "Kisah Brand HOWELL",
        storyTitle: "Perjalanan Kami Sejak 2009",
        storyDesc: "Mengenal lebih dekat perjalanan PT Howell Niaga Indonesia dalam menghadirkan kabel, adapter, dan solusi konektivitas berstandar profesional dengan garansi resmi 12 & 24 bulan untuk rumah, kantor, dan proyek B2B di seluruh Indonesia.",
        storyBtnProducts: "Jelajahi Produk",
        storyBtnContact: "Hubungi Kami",
        trust1Title: "Distributor Resmi",
        trust1Desc: "PT Howell Niaga Indonesia sejak 2009",
        trust2Title: "Produk Lengkap",
        trust2Desc: "183 produk kabel & konektivitas",
        trust3Title: "Garansi Resmi",
        trust3Desc: "Jaminan garansi resmi 12 & 24 bulan",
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
        heroLink: "Produk Unggulan",
        newLink: "Produk Baru",
        allLink: "Semua Produk",
        pdfLink: "Katalog Cetak PDF",
        guides: "Panduan & Tips",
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
        viewCat: name => `Lihat ${name}`,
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
        seeAll: "Lihat Semua",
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
      },
      about: {
        bcHome: "Beranda",
        bcCur: "Tentang Kami",
        eyebrow: "TENTANG KAMI",
        trustBadge: "Mitra Solusi Terpercaya Sejak 2009",
        narrative: "Didirikan pada tahun 2009, Howell telah bertransformasi dari pedagang tradisional menjadi mitra solusi terpercaya yang mencakup sektor B2B (Business to Business), B2C (Business to Consumer), hingga B2G (Business to Government).",
        conclusion: "Kami berkomitmen untuk memberikan produk dan layanan terbaik kepada pelanggan dengan mengutamakan keunggulan mutu, integritas layanan, dan kepercayaan, sehingga mampu menjangkau berbagai kebutuhan bisnis di seluruh lini industri.",
        pillarsEyebrow: "FILOSOFI PERUSAHAAN",
        pillarsTitle: "Filosofi layanan kami dijalin oleh tiga pilar utama yang kokoh:",
        p1Title: "Kualitas Cermat",
        p1Desc: "Sebagai fondasi utama setiap produk.",
        p2Title: "Integritas",
        p2Desc: "Sebagai panduan moral dan etika bisnis terpercaya.",
        p3Title: "Kepercayaan",
        p3Desc: "Sebagai landasan kokoh bagi setiap hubungan jangka panjang.",
        visiEyebrow: "ARAH & TUJUAN STRATEGIS",
        visiTitle: "VISI",
        visiQuote: "“Menjadi perusahaan trading terdepan di Indonesia dengan reputasi yang unggul, terpercaya, dan berstandar internasional.”",
        visiSub1Title: "Reputasi Unggul & Terpercaya",
        visiSub1Desc: "Dibangun sejak 2009 melalui integritas pasokan, jaminan produk asli bergaransi resmi 12 & 24 bulan, dan kepercayaan mitra ritel, korporasi, serta institusi pemerintah.",
        visiSub2Title: "Standar Kualitas Internasional",
        visiSub2Desc: "Mengadopsi spesifikasi ketat sertifikasi internasional (HDMI ATC, DisplayPort VESA, CE, RoHS) dengan bahan tembaga murni untuk transmisi optimal.",
        misiEyebrow: "KOMITMEN OPERASIONAL",
        misiTitle: "MISI",
        m1: "Menyediakan produk berkualitas tinggi dengan harga kompetitif.",
        m2: "Memberikan pelayanan yang cepat, tepat, dan profesional.",
        m3: "Menjalin hubungan jangka panjang dengan mitra bisnis dan pelanggan.",
        m4: "Terus berinovasi mengikuti perkembangan pasar dan teknologi.",
        ctaTitle: "Siap Bermitra dengan HOWELL Indonesia?",
        ctaDesc: "Jelajahi 183 produk kabel dan konektivitas resmi kami atau hubungi tim kami untuk kebutuhan proyek dan B2B.",
        btnProducts: "Jelajahi Produk",
        btnContact: "Hubungi Kami",
        facts: [["Berdiri", "2009"], ["Cakupan", "B2B, B2C, B2G"], ["Katalog", "183 Produk"], ["Garansi", "12 & 24 Bulan"]]
      },
      garansi: {
        bcHome: "Beranda",
        bcCur: "Klaim Garansi & FAQ",
        eyebrow: "GARANSI RESMI",
        title: "Klaim Garansi & FAQ",
        lead: "Seluruh produk resmi PT Howell Niaga Indonesia dilindungi garansi resmi 12 & 24 bulan sesuai masing-masing seri produk. Halaman ini merangkum alur klaim, ketentuan wajib, dan jawaban pertanyaan teknis yang paling sering ditanyakan.",
        facts: [["Masa Garansi", "12 & 24 Bulan"], ["Jam Layanan CS", "Sen-Jum 08:30-17:30 | Sab 08:30-17:00"], ["Faktur Pajak", "Gratis (B2B)"]],
        stepsEyebrow: "ALUR KLAIM",
        stepsTitle: "4 Langkah Mudah Klaim Garansi",
        steps: [
          ["Pengajuan", "Hubungi WhatsApp CS dengan menyertakan nomor pesanan, SKU produk, video unboxing, dan foto kendala."],
          ["Verifikasi", "Tim CS memeriksa kelengkapan kemasan asli, masa garansi, dan penyebab kerusakan teknis."],
          ["Proses Servis", "Unit diproses untuk pengecekan, perbaikan, atau penggantian sesuai syarat & ketentuan seri produk."],
          ["Selesai", "Produk dikirim kembali ke alamat pembeli setelah pengujian fungsi dinyatakan lolos."]
        ],
        termsEyebrow: "SYARAT & KETENTUAN",
        termsTitle: "Ketentuan Klaim Garansi",
        terms: [
          "Wajib menyertakan video unboxing paket sejak kondisi sebelum dibuka.",
          "Kemasan asli wajib disertakan dalam kondisi baik saat pengajuan klaim.",
          "Kerusakan fisik akibat pemakaian, tertekuk parah, terkena cairan, atau modifikasi menghanguskan garansi.",
          "Pengajuan klaim dan kelengkapan data pengiriman sepenuhnya menjadi tanggung jawab pembeli.",
          "Setiap klaim berhak diproses sesuai syarat dan ketentuan resmi yang berlaku pada masing-masing seri produk."
        ],
        faqEyebrow: "FAQ TEKNIS",
        faqTitle: "Pertanyaan yang Sering Diajukan",
        faqs: [
          ["Kabel HDMI mana yang cocok untuk PS5 / Xbox Series X (4K 120Hz)?", "Gunakan seri HDMI 8K 48Gbps (HDMI 2.1) HOWELL seperti H0403 - H0408, H0503 - H0508, H2303, H3003, atau H3303 agar fitur 4K 120Hz, VRR, dan Dynamic HDR berjalan penuh."],
          ["Apakah kabel HDMI HOWELL mendukung eARC untuk TV dan Soundbar?", "Ya. Seluruh seri HDMI 8K (HDMI 2.1) HOWELL mendukung eARC untuk menyalurkan audio resolusi tinggi antara TV dan soundbar maupun AV receiver."],
          ["Kapan harus memakai kabel HDMI Fiber Optic (AOC)?", "Untuk instalasi jarak panjang di atas 10 meter hingga 100 meter, gunakan HDMI Active Optical Fiber (AOC) agar sinyal tetap jernih tanpa drop. Pastikan arah colokan Source dan Display tidak terbalik."],
          ["Bagaimana membedakan masalah ada di port perangkat atau kabel?", "Coba pindahkan kabel ke port lain atau uji di perangkat berbeda. Jika normal di perangkat lain, kendala berasal dari port atau pengaturan perangkat asal. Jika tetap bermasalah di beberapa perangkat, ajukan klaim garansi ke CS WhatsApp."],
          ["Kapan batas jam pengiriman Instant dan Reguler?", "Operasional Senin - Jumat 08:30 - 17:30 WIB dan Sabtu 08:30 - 17:00 WIB (Minggu & libur tutup). Pengiriman Reguler maksimal 15:30 WIB, sedangkan Instant mengikuti jam tutup operasional."]
        ],
        ctaTitle: "Butuh Bantuan Klaim Garansi atau Cek Kompatibilitas?",
        ctaDesc: "Tim CS HOWELL siap membantu pengecekan teknis dan proses klaim selama jam operasional resmi.",
        btnWa: "Ajukan via WhatsApp CS",
        btnForm: "Isi Form Hubungi Kami"
      }
    },
    en: {
      htmlLang: "en",
      nav: {
        home: "Home",
        products: "Products",
        support: "Support",
        pdfCenter: "Download PDF Center",
        guides: "Guides & Tips",
        warranty: "Warranty & FAQ",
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
      heroCta: "View Featured Products",
      sections: {
        heroEyebrow: "Top Picks",
        heroTitle: "Featured Products",
        heroSub: "Our flagship products crafted for daily performance, high-resolution displays, and professional installations.",
        seeAll: "View All Products",
        newKicker: "New Arrival",
        newTitle: "Latest Series",
        newDesc: "Our newest lineup featuring high bandwidth standards, fast charging, and precision connectors for modern workspaces.",
        exploreCatalog: "Explore Catalog",
        catEyebrow: "Official Categories",
        catTitle: "Browse Product Categories",
        allEyebrow: "Complete Catalog",
        allTitle: "All Products",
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
        wtbOnlineDesc: "Shop online with authentic quality and 12 & 24-month official warranty via HOWELL Official Stores.",
        storyEyebrow: "HOWELL Brand Story",
        storyTitle: "Our Journey Since 2009",
        storyDesc: "Get to know PT Howell Niaga Indonesia's journey delivering professional-grade cables, adapters, and connectivity solutions backed by 12 & 24-month official warranty for homes, offices, and B2B projects across Indonesia.",
        storyBtnProducts: "Explore Products",
        storyBtnContact: "Contact Us",
        trust1Title: "Official Distributor",
        trust1Desc: "PT Howell Niaga Indonesia since 2009",
        trust2Title: "Complete Lineup",
        trust2Desc: "183 cable & connectivity products",
        trust3Title: "Official Warranty",
        trust3Desc: "Official warranty 12 & 24 months",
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
        heroLink: "Featured Products",
        newLink: "New Arrivals",
        allLink: "All Products",
        pdfLink: "Print Catalog PDF",
        guides: "Guides & Tips",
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
        viewCat: name => `View ${name}`,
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
        seeAll: "View All",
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
      },
      about: {
        bcHome: "Home",
        bcCur: "About Us",
        eyebrow: "ABOUT US",
        trustBadge: "Trusted Solution Partner Since 2009",
        narrative: "Established in 2009, Howell has evolved from a traditional distributor into a trusted connectivity solutions partner serving B2B (Business-to-Business), B2C (Consumer), and B2G (Government) sectors.",
        conclusion: "We are committed to delivering exceptional products and services by prioritizing quality, performance, and trust, serving diverse enterprise needs across all industry sectors.",
        pillarsEyebrow: "COMPANY PHILOSOPHY",
        pillarsTitle: "Our service philosophy is built upon three unwavering pillars:",
        p1Title: "Precision Quality",
        p1Desc: "As the foundational cornerstone of every product.",
        p2Title: "Integrity",
        p2Desc: "As our moral compass in all business and professional ethics.",
        p3Title: "Trust",
        p3Desc: "As the enduring bedrock for lasting partnerships.",
        visiEyebrow: "STRATEGIC VISION & PURPOSE",
        visiTitle: "VISION",
        visiQuote: "“To become the leading trading and connectivity solutions enterprise in Indonesia, recognized for outstanding reputation, integrity, and international quality standards.”",
        visiSub1Title: "Outstanding & Trusted Reputation",
        visiSub1Desc: "Built since 2009 through supply integrity, 12 & 24-month official warranty on genuine products, and the trust of retail, corporate, and government partners.",
        visiSub2Title: "International Quality Standards",
        visiSub2Desc: "Adopting strict international certifications (HDMI ATC, DisplayPort VESA, CE, RoHS) with pure copper conductors for optimal transmission.",
        misiEyebrow: "OPERATIONAL COMMITMENT",
        misiTitle: "MISSION",
        m1: "Deliver high-quality products at competitive wholesale pricing.",
        m2: "Provide rapid, accurate, and professional technical support.",
        m3: "Foster lasting long-term relationships with business partners and clients.",
        m4: "Continuously innovate alongside market trends and emerging technologies.",
        ctaTitle: "Ready to Partner with HOWELL Indonesia?",
        ctaDesc: "Explore our 183 official cable and connectivity products or contact our team for project and B2B needs.",
        btnProducts: "Explore Products",
        btnContact: "Contact Us",
        facts: [["Established", "2009"], ["Coverage", "B2B, B2C, B2G"], ["Catalog", "183 Products"], ["Warranty", "12 & 24 Months"]]
      },
      garansi: {
        bcHome: "Home",
        bcCur: "Warranty & FAQ",
        eyebrow: "OFFICIAL WARRANTY",
        title: "Warranty Claim & FAQ",
        lead: "All official PT Howell Niaga Indonesia products are covered by a 12 & 24-month official warranty depending on the series. Here is the claim workflow, mandatory terms, and technical FAQs.",
        facts: [["Warranty Period", "12 & 24 Months"], ["CS Hours", "Mon-Fri 08:30-17:30 | Sat 08:30-17:00"], ["Tax Invoice", "Free (B2B)"]],
        stepsEyebrow: "CLAIM WORKFLOW",
        stepsTitle: "4 Easy Warranty Claim Steps",
        steps: [
          ["Submit", "Contact CS WhatsApp with your order number, SKU, unboxing video, and photos of the issue."],
          ["Verification", "Our CS team checks the original packaging, warranty period, and technical cause."],
          ["Processing", "The unit is inspected, repaired, or replaced according to the series terms and conditions."],
          ["Completed", "The product is shipped back once all function checks pass."]
        ],
        termsEyebrow: "TERMS & CONDITIONS",
        termsTitle: "Warranty Claim Requirements",
        terms: [
          "An unboxing video recorded from before opening the package is required.",
          "Original packaging must be included in good condition when submitting a claim.",
          "Physical damage from misuse, severe bending, liquid contact, or modification voids the warranty.",
          "Claim submission and complete shipping details are the buyer's responsibility.",
          "Every claim is processed under the official terms applicable to each product series."
        ],
        faqEyebrow: "TECHNICAL FAQ",
        faqTitle: "Frequently Asked Questions",
        faqs: [
          ["Which HDMI cable supports PS5 / Xbox Series X (4K 120Hz)?", "Choose HOWELL HDMI 8K 48Gbps (HDMI 2.1) series such as H0403 - H0408, H0503 - H0508, H2303, H3003, or H3303 for full 4K 120Hz, VRR, and Dynamic HDR."],
          ["Do HOWELL HDMI cables support eARC for TV and Soundbar?", "Yes. All HOWELL HDMI 8K (HDMI 2.1) series support eARC for high-resolution audio transmission between TV and soundbar or AV receiver."],
          ["When should I use an HDMI Fiber Optic (AOC) cable?", "For runs longer than 10 meters up to 100 meters, use HDMI Active Optical Fiber (AOC) to prevent signal drop. Make sure Source and Display ends are connected in the right direction."],
          ["How can I tell if the issue is the device port or the cable?", "Test the cable on another port or device. If it works normally elsewhere, the issue is the original port or display setting. If it still fails across devices, submit a warranty claim via WhatsApp CS."],
          ["What are the daily Instant and Regular shipping cutoffs?", "Operating hours are Mon - Fri 08:30 - 17:30 WIB and Sat 08:30 - 17:00 WIB (Sun & holidays closed). Regular shipping cutoff is 15:30 WIB, while Instant follows closing time."]
        ],
        ctaTitle: "Need Help with a Warranty Claim or Compatibility Check?",
        ctaDesc: "HOWELL CS is ready to assist with technical checks and warranty claims during operating hours.",
        btnWa: "Submit via WhatsApp CS",
        btnForm: "Open Contact Form"
      }
    },
    zh: {
      htmlLang: "zh-CN",
      nav: {
        home: "首页",
        products: "产品中心",
        support: "支持服务",
        pdfCenter: "PDF 下载中心",
        guides: "选购指南",
        warranty: "质保与常见问题",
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
      heroCta: "查看精选产品",
      sections: {
        heroEyebrow: "主打推荐",
        heroTitle: "精选产品",
        heroSub: "专为日常高效办公、高分辨率显示和专业工程安装打造的精选系列。",
        seeAll: "查看全部产品",
        newKicker: "新品上市",
        newTitle: "最新系列",
        newDesc: "搭载高带宽标准、快充技术与精密接口的新一代产品。",
        exploreCatalog: "浏览目录",
        catEyebrow: "官方分类",
        catTitle: "按分类浏览产品",
        allEyebrow: "完整目录",
        allTitle: "全部产品",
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
        wtbOnlineDesc: "通过 HOWELL 官方商城安心网购，享 12 及 24 个月官方质保。",
        storyEyebrow: "HOWELL 品牌故事",
        storyTitle: "始于 2009 的专业之路",
        storyDesc: "深入了解 PT Howell Niaga Indonesia 自 2009 年以来的发展历程，为家庭、办公与 B2B 工程项目提供高品质线缆与连接解决方案，享 12 及 24 个月官方质保。",
        storyBtnProducts: "浏览全部产品",
        storyBtnContact: "联系我们",
        trust1Title: "官方总代理",
        trust1Desc: "PT Howell Niaga Indonesia 始于 2009",
        trust2Title: "产品齐全",
        trust2Desc: "183 款专业线缆与连接配件",
        trust3Title: "官方质保",
        trust3Desc: "12 及 24 个月官方保修",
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
        heroLink: "精选产品",
        newLink: "新品上市",
        allLink: "全部产品",
        pdfLink: "打印 PDF 目录",
        guides: "选购指南",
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
        viewCat: name => `查看${name}`,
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
        seeAll: "查看全部",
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
      },
      about: {
        bcHome: "首页",
        bcCur: "关于我们",
        eyebrow: "关于我们",
        trustBadge: "始于 2009 年的值得信赖伙伴",
        narrative: "Howell 创立于 2009 年，已从传统渠道商转型为备受信赖的综合连接解决方案合作伙伴，业务全面覆盖企业级 B2B、消费级 B2C 及政府政企采购 B2G。",
        conclusion: "我们始终坚持以严苛品质与诚挚信誉为核心，致力于为各行业客户提供高规格、高稳定性的线缆硬件及全方位配套服务。",
        pillarsEyebrow: "企业理念",
        pillarsTitle: "我们的企业服务理念建立在三大坚实支柱之上：",
        p1Title: "精工品质",
        p1Desc: "作为每一款产品的核心基石。",
        p2Title: "诚信经营",
        p2Desc: "作为企业道德与商务往来的最高准则。",
        p3Title: "长久信任",
        p3Desc: "作为构筑长期互利共赢关系的根本。",
        visiEyebrow: "企业愿景与发展战略",
        visiTitle: "企业愿景",
        visiQuote: "“成为印尼领先的综合贸易与技术连接企业，以卓越信誉、诚信合作与国际化专业品质享誉业界。”",
        visiSub1Title: "卓越信誉与深受信赖",
        visiSub1Desc: "始于 2009 年，凭借严苛供应链、100% 原装正品与 12 及 24 个月官方质保，赢得了零售伙伴、企业及政府机构的深度信赖。",
        visiSub2Title: "国际权威品质标准",
        visiSub2Desc: "严格遵循国际标准认证（HDMI ATC、DisplayPort VESA、CE、RoHS），采用高纯度导体，确保极佳的信号稳定性与耐用度。",
        misiEyebrow: "运营承诺",
        misiTitle: "企业使命",
        m1: "以极具竞争力的商业价格提供卓越品质的线缆产品。",
        m2: "提供迅速、准确且专业的技术支持与商务服务。",
        m3: "与合作伙伴及各界客户建立长期互信的稳固共赢关系。",
        m4: "持续紧随全球前沿技术发展与市场需求推陈出新。",
        ctaTitle: "准备与 HOWELL 合作了吗？",
        ctaDesc: "浏览我们 183 款官方认证线缆与连接配件，或联系我们洽谈工程项目与 B2B 采购。",
        btnProducts: "浏览全部产品",
        btnContact: "联系我们",
        facts: [["创立年份", "2009"], ["业务覆盖", "B2B, B2C, B2G"], ["产品目录", "183 款产品"], ["官方质保", "12 及 24 个月"]]
      },
      garansi: {
        bcHome: "首页",
        bcCur: "质保与常见问题",
        eyebrow: "官方质保",
        title: "质保申请与常见问题",
        lead: "PT Howell Niaga Indonesia 全部官方产品均享 12 及 24 个月官方质保（依产品系列而定）。本页汇总申请流程、必备条款及常见技术解答。",
        facts: [["质保期限", "12 及 24 个月"], ["客服时间", "周一至五 08:30-17:30 | 周六 08:30-17:00"], ["税务发票", "免费 (B2B)"]],
        stepsEyebrow: "申请流程",
        stepsTitle: "4 步轻松申请质保",
        steps: [
          ["提交申请", "联系 WhatsApp 客服并提供订单号、产品 SKU、开箱视频与故障照片。"],
          ["核实检查", "客服核对原包装完整性、质保期限及故障技术原因。"],
          ["检测处理", "根据对应产品系列条款进行检测、维修或更换。"],
          ["寄回完成", "功能测试通过后寄回买家地址。"]
        ],
        termsEyebrow: "条款与条件",
        termsTitle: "质保申请须知",
        terms: [
          "必须提供包裹未拆封前开始录制的完整开箱视频。",
          "申请质保时须附带保存完好的原厂包装。",
          "因使用不当、严重弯折、进水或自行改装造成的物理损坏不在质保范围内。",
          "提交申请及收发信息完整性由买家自行负责。",
          "每项质保申请均依对应产品系列的官方条款进行处理。"
        ],
        faqEyebrow: "技术 FAQ",
        faqTitle: "常见问题解答",
        faqs: [
          ["PS5 / Xbox Series X (4K 120Hz) 应选哪款 HDMI 线？", "建议选择 HOWELL HDMI 8K 48Gbps (HDMI 2.1) 系列，如 H0403 - H0408、H0503 - H0508、H2303、H3003 或 H3303，完整支持 4K 120Hz、VRR 与 Dynamic HDR。"],
          ["HOWELL HDMI 线支持电视与音响 eARC 吗？", "支持。所有 HOWELL HDMI 8K (HDMI 2.1) 系列均支持 eARC 高清音频回传。"],
          ["什么时候需要使用光纤 HDMI (AOC) 线材？", "长距离布线超过 10 米至 100 米时建议使用有源光纤 HDMI (AOC) 以防信号衰减，请注意 Source 与 Display 接口方向切勿插反。"],
          ["如何区分是设备接口问题还是线材故障？", "请尝试更换其他接口或设备测试。若在其他设备正常，则为原设备接口或分辨率设置问题；若均异常，请联系 WhatsApp 客服申请质保。"],
          ["Instant 与普通快递的每日截单时间是几点？", "营业时间为周一至周五 08:30 - 17:30 WIB 及周六 08:30 - 17:00 WIB（周日及节假日休息）。普通快递 15:30 WIB 截单，Instant 遵循营业结束时间。"]
        ],
        ctaTitle: "需要质保协助或兼容性咨询？",
        ctaDesc: "HOWELL 客服团队将在官方营业时间内为您提供技术排查与质保服务。",
        btnWa: "通过 WhatsApp 客服申请",
        btnForm: "填写联系表单"
      }
    }
  };

  function getProductCount() {
    if (typeof HOWELL_PRODUCTS !== "undefined" && Array.isArray(HOWELL_PRODUCTS) && HOWELL_PRODUCTS.length > 0) {
      return HOWELL_PRODUCTS.length;
    }
    return 183;
  }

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
    setText('.nav-dropdown-menu a[href="/panduan/"]', t.nav.guides);
    setText('.nav-dropdown-menu a[href="/garansi/"]', t.nav.warranty);
    setText('.nav-dropdown-menu a[href="/where-to-buy/"]', t.nav.wtb);
    setText('.nav-dropdown-menu a[href="/where-to-buy/online/"]', t.nav.wtbOnline);
    setText('.nav-dropdown-menu a[href="/kerja-sama/"]', t.nav.b2bTax);
    setText('.nav-dropdown-menu a[href^="https://wa.me/6281188031976"]', t.nav.waB2b);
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

    const prodCount = getProductCount();
    const trust2Dynamic =
      code === "en"
        ? `${prodCount} cable & connectivity products`
        : code === "zh"
          ? `${prodCount} 款专业线缆与连接配件`
          : `${prodCount} produk kabel & konektivitas`;
    const trustItems = document.querySelectorAll("#trust-section .trust-item");
    const trustPairs = [
      [t.sections.trust1Title, t.sections.trust1Desc],
      [t.sections.trust2Title, trust2Dynamic],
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
    setText('#footer-contact a[href="/panduan/"]', t.footer.guides);
    setText('#footer-contact a[href="/garansi/"]', t.nav.warranty);
    setText('#footer-contact a[href^="https://wa.me/6281188031976"]', t.footer.b2bLink);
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
    setText('#mobile-nav-list a[href="/panduan/"]', t.nav.guides);
    setText('#mobile-nav-list a[href="/garansi/"]', t.nav.warranty);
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

    // About Us standalone page (/tentang-kami/)
    if (t.about && document.getElementById("about-hero-section")) {
      setText("#about-bc-home", t.about.bcHome);
      setText("#about-bc-cur", t.about.bcCur);
      setText("#about-eyebrow", t.about.eyebrow);
      if (Array.isArray(t.about.facts)) {
        const dynFactVal = code === "en" ? `${prodCount} Products` : code === "zh" ? `${prodCount} 款产品` : `${prodCount} Produk`;
        t.about.facts.forEach((pair, idx) => {
          setText(`#about-fact-${idx + 1}-k`, pair[0]);
          setText(`#about-fact-${idx + 1}-v`, idx === 2 ? dynFactVal : pair[1]);
        });
      }
      setText("#about-narrative", t.about.narrative);
      setText("#about-conclusion", t.about.conclusion);
      setText("#about-pillars-eyebrow", t.about.pillarsEyebrow);
      setText("#about-pillars-title", t.about.pillarsTitle);
      setText("#pillar-1-title", t.about.p1Title);
      setText("#pillar-1-desc", t.about.p1Desc);
      setText("#pillar-2-title", t.about.p2Title);
      setText("#pillar-2-desc", t.about.p2Desc);
      setText("#pillar-3-title", t.about.p3Title);
      setText("#pillar-3-desc", t.about.p3Desc);
      setText("#visi-eyebrow", t.about.visiEyebrow);
      setText("#visi-title", t.about.visiTitle);
      setText("#visi-quote", t.about.visiQuote);
      setText("#visi-sub1-title", t.about.visiSub1Title);
      setText("#visi-sub1-desc", t.about.visiSub1Desc);
      setText("#visi-sub2-title", t.about.visiSub2Title);
      setText("#visi-sub2-desc", t.about.visiSub2Desc);
      setText("#misi-eyebrow", t.about.misiEyebrow);
      setText("#misi-title", t.about.misiTitle);
      setText("#misi-item-1", t.about.m1);
      setText("#misi-item-2", t.about.m2);
      setText("#misi-item-3", t.about.m3);
      setText("#misi-item-4", t.about.m4);
      setText("#about-cta-title", t.about.ctaTitle);
      const dynAboutCta =
        code === "en"
          ? `Explore our ${prodCount} official cable and connectivity products or contact our team for project and B2B needs.`
          : code === "zh"
            ? `浏览我们 ${prodCount} 款官方认证线缆与连接配件，或联系我们洽谈工程项目与 B2B 采购。`
            : `Jelajahi ${prodCount} produk kabel dan konektivitas resmi kami atau hubungi tim kami untuk kebutuhan proyek dan B2B.`;
      setText("#about-cta-desc", dynAboutCta);
      setText("#about-btn-products", t.about.btnProducts);
      setText("#about-btn-contact", t.about.btnContact);
    }

    // Warranty & FAQ standalone page (/garansi/)
    if (t.garansi && document.getElementById("garansi-hero-section")) {
      setText("#garansi-bc-home", t.garansi.bcHome);
      setText("#garansi-bc-cur", t.garansi.bcCur);
      setText("#garansi-eyebrow", t.garansi.eyebrow);
      setText("#garansi-title", t.garansi.title);
      setText("#garansi-lead", t.garansi.lead);
      if (Array.isArray(t.garansi.facts)) {
        t.garansi.facts.forEach((pair, idx) => {
          setText(`#garansi-f${idx + 1}-k`, pair[0]);
          setText(`#garansi-f${idx + 1}-v`, pair[1]);
        });
      }
      setText("#garansi-steps-eyebrow", t.garansi.stepsEyebrow);
      setText("#garansi-steps-title", t.garansi.stepsTitle);
      t.garansi.steps.forEach((pair, idx) => {
        setText(`#wstep-${idx + 1}-title`, pair[0]);
        setText(`#wstep-${idx + 1}-desc`, pair[1]);
      });
      setText("#garansi-terms-eyebrow", t.garansi.termsEyebrow);
      setText("#garansi-terms-title", t.garansi.termsTitle);
      t.garansi.terms.forEach((txt, idx) => {
        setText(`#wterm-${idx + 1}`, txt);
      });
      setText("#faq-eyebrow", t.garansi.faqEyebrow);
      setText("#faq-title", t.garansi.faqTitle);
      document.querySelectorAll("#faq-section .faq-item").forEach((det, idx) => {
        const pair = t.garansi.faqs[idx];
        if (!pair) return;
        const sum = det.querySelector("summary");
        const p = det.querySelector("p");
        if (sum) sum.textContent = pair[0];
        if (p) p.textContent = pair[1];
      });
      setText("#garansi-cta-title", t.garansi.ctaTitle);
      setText("#garansi-cta-desc", t.garansi.ctaDesc);
      setText("#garansi-btn-wa", t.garansi.btnWa);
      setText("#garansi-btn-form", t.garansi.btnForm);
    }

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
    window.addEventListener("howell:cmsupdate", () => applyLanguage(getSavedLang()));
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
