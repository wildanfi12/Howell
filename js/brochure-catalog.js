/* ==========================================================================
   HOWELL INDONESIA - INTERACTIVE 3-LEVEL BROCHURE CATALOG CONTROLLER
   Level 1: 13 Categories Grid + Global Search
   Level 2: Category Product Brochure Thumbnails + Filter
   Level 3: Full Single-Page Brochure Viewer (Zoom, Swipe, Single-Page PDF, Print)
   ========================================================================== */

(function () {
  "use strict";

  const WA_CS_NUMBER = "6281188031976";
  const BASE_STAGE_WIDTH = 760;
  const ZOOM_STEPS = [75, 100, 125, 150, 200];
  const IMG_VER = "20261226-hd56";

  const I18N = {
    id: {
      eyebrow: "KATALOG BROSUR RESMI",
      heroTitle: "Download PDF Center",
      heroDesc: "Jelajahi katalog brosur resmi HOWELL berdasarkan kategori, pilih produk, lalu lihat, cetak, atau simpan brosur per halaman.",
      btnFullPdf: "Download PDF Lengkap",
      btnOpenFull: "Buka Katalog Lengkap",
      searchPh: "Cari produk, kode SKU, atau kategori (mis. H0403, HDMI, ADP)...",
      searchInCatPh: "Filter produk atau SKU di kategori ini...",
      quickCover: "Cover",
      quickToc: "Daftar Isi",
      quickAbout: "Profil Perusahaan",
      quickContact: "Kontak",
      catSectionTitle: "Pilih Kategori Brosur",
      catSectionSub: "Klik kategori untuk melihat seluruh halaman brosur produk di dalamnya.",
      allCats: "Semua Kategori",
      viewProducts: "Lihat Produk",
      downloadPdf: "Download PDF",
      downloadCatPdf: "Download PDF Kategori",
      viewCatCover: "Lihat Cover Kategori",
      downloadPagePdf: "Download Halaman Ini (PDF)",
      downloading: "Menyiapkan PDF...",
      printPage: "Cetak",
      askWa: "Tanya via WhatsApp",
      prev: "Sebelumnya",
      next: "Selanjutnya",
      fit: "Fit",
      backToCat: "Kembali ke",
      pageWord: "Hal",
      pagesWord: "hal brosur",
      productPagesWord: "produk",
      searchResultTitle: "Hasil Pencarian Brosur",
      noResultsTitle: "Tidak ditemukan",
      noResultsDesc: "Coba gunakan kata kunci nama produk, kategori, atau kode SKU lain.",
      resetSearch: "Tampilkan Semua Kategori",
      filmstripTitle: "Halaman dalam Kategori Ini",
      filmstripAllTitle: "Navigasi Semua Halaman",
      toastPdfSaved: "PDF halaman berhasil diunduh.",
      toastPdfFail: "Gagal membuat PDF otomatis, membuka tampilan cetak.",
      allSubcats: "Semua",
      downloadSubPdf: "Download PDF",
      toastSubPdfSaved: "PDF sub-kategori berhasil diunduh.",
      toastSubPdfFail: "Gagal membuat PDF sub-kategori. Silakan coba lagi.",
      catCountLabel: n => `${n} kategori`
    },
    en: {
      eyebrow: "OFFICIAL BROCHURE CATALOG",
      heroTitle: "Download PDF Center",
      heroDesc: "Browse the official HOWELL brochure catalog by category, pick a product, then view, print, or save each brochure page as PDF.",
      btnFullPdf: "Download Full PDF",
      btnOpenFull: "Open Full Catalog",
      searchPh: "Search product, SKU, or category (e.g. H0403, HDMI, ADP)...",
      searchInCatPh: "Filter products or SKUs in this category...",
      quickCover: "Cover",
      quickToc: "Contents",
      quickAbout: "Company Profile",
      quickContact: "Contact",
      catSectionTitle: "Choose Brochure Category",
      catSectionSub: "Click any category to browse all product brochure pages inside.",
      allCats: "All Categories",
      viewProducts: "View Products",
      downloadPdf: "Download PDF",
      downloadCatPdf: "Download Category PDF",
      viewCatCover: "View Category Cover",
      downloadPagePdf: "Download This Page (PDF)",
      downloading: "Preparing PDF...",
      printPage: "Print",
      askWa: "Ask via WhatsApp",
      prev: "Previous",
      next: "Next",
      fit: "Fit",
      backToCat: "Back to",
      pageWord: "P",
      pagesWord: "brochure pages",
      productPagesWord: "products",
      searchResultTitle: "Brochure Search Results",
      noResultsTitle: "No matching pages",
      noResultsDesc: "Try searching by product name, category, or SKU code.",
      resetSearch: "Show All Categories",
      filmstripTitle: "Pages in This Category",
      filmstripAllTitle: "All Catalog Pages",
      toastPdfSaved: "Single-page PDF downloaded.",
      toastPdfFail: "Could not build PDF directly, opening print view.",
      allSubcats: "All",
      downloadSubPdf: "Download PDF",
      toastSubPdfSaved: "Sub-category PDF downloaded.",
      toastSubPdfFail: "Could not build sub-category PDF. Please try again.",
      catCountLabel: n => `${n} categories`
    },
    zh: {
      eyebrow: "官方产品画册中心",
      heroTitle: "PDF 画册下载中心",
      heroDesc: "按分类浏览 HOWELL 官方产品画册，选择产品后即可在线查看、打印或保存单页 PDF。",
      btnFullPdf: "下载完整 PDF",
      btnOpenFull: "浏览完整画册",
      searchPh: "搜索产品、SKU 或分类 (如 H0403、HDMI、ADP)...",
      searchInCatPh: "筛选本分类内的产品或 SKU...",
      quickCover: "封面",
      quickToc: "目录",
      quickAbout: "公司简介",
      quickContact: "联系我们",
      catSectionTitle: "选择画册分类",
      catSectionSub: "点击任意分类即可查看该分类下的全部产品画册页。",
      allCats: "全部分类",
      viewProducts: "查看产品",
      downloadPdf: "下载 PDF",
      downloadCatPdf: "下载本分类 PDF",
      viewCatCover: "查看分类封面",
      downloadPagePdf: "下载当前页 (PDF)",
      downloading: "正在生成 PDF...",
      printPage: "打印",
      askWa: "WhatsApp 咨询",
      prev: "上一页",
      next: "下一页",
      fit: "适应",
      backToCat: "返回",
      pageWord: "第",
      pagesWord: "页画册",
      productPagesWord: "款产品",
      searchResultTitle: "画册搜索结果",
      noResultsTitle: "未找到匹配页面",
      noResultsDesc: "请尝试其他产品名称、分类或 SKU 编号。",
      resetSearch: "显示全部分类",
      filmstripTitle: "本分类页面",
      filmstripAllTitle: "全部画册页面",
      toastPdfSaved: "单页 PDF 已开始下载。",
      toastPdfFail: "无法直接生成 PDF，已打开打印窗口。",
      allSubcats: "全部",
      downloadSubPdf: "下载 PDF",
      toastSubPdfSaved: "子分类 PDF 已开始下载。",
      toastSubPdfFail: "无法生成子分类 PDF，请重试。",
      catCountLabel: n => `${n} 个分类`
    }
  };

  const state = {
    level: 1,
    catSlug: "",
    subSlug: "",
    pageNo: 1,
    globalQuery: "",
    catQuery: "",
    zoom: 100,
    lang: getLang()
  };

  function getLang() {
    try {
      const saved = localStorage.getItem("howell_lang");
      if (saved === "en" || saved === "zh" || saved === "id") return saved;
    } catch {}
    const htmlLang = (document.documentElement.lang || "id").toLowerCase();
    if (htmlLang.startsWith("en")) return "en";
    if (htmlLang.startsWith("zh")) return "zh";
    return "id";
  }

  function t() {
    return I18N[state.lang] || I18N.id;
  }

  function getMeta() {
    return window.HOWELL_BROCHURE_META || { totalPages: 143, fullPdfUrl: "assets/catalog-pdf/HOWELL-Product-Catalog.pdf", fullPdfSizeBytes: 0 };
  }

  function getCategories() {
    return Array.isArray(window.HOWELL_BROCHURE_CATEGORIES) ? window.HOWELL_BROCHURE_CATEGORIES : [];
  }

  function getPages() {
    return Array.isArray(window.HOWELL_BROCHURE_PAGES) ? window.HOWELL_BROCHURE_PAGES : [];
  }

  function getCat(slug) {
    return getCategories().find(c => c.slug === slug) || null;
  }

  function getSub(cat, subSlug) {
    if (!cat || !subSlug || !Array.isArray(cat.subcategories)) return null;
    return cat.subcategories.find(s => s.slug === subSlug) || null;
  }

  function subName(sub) {
    if (!sub) return "";
    if (state.lang === "en") return sub.nameEn || sub.name;
    if (state.lang === "zh") return sub.nameZh || sub.name;
    return sub.name;
  }

  function getPage(pno) {
    return getPages().find(p => p.page === Number(pno)) || null;
  }

  function catName(cat) {
    if (!cat) return "";
    if (state.lang === "en") return cat.nameEn || cat.name;
    if (state.lang === "zh") return cat.nameZh || cat.name;
    return cat.name;
  }

  function catDesc(cat) {
    if (!cat) return "";
    if (state.lang === "en") return cat.descEn || cat.desc;
    if (state.lang === "zh") return cat.descZh || cat.desc;
    return cat.desc;
  }

  function pageTitle(p) {
    if (!p) return "";
    if (state.lang === "en" && p.titleEn) return p.titleEn;
    if (state.lang === "zh" && p.titleZh) return p.titleZh;
    return p.title;
  }

  function padPage(pno) {
    return String(pno).padStart(3, "0");
  }

  function pageImgUrl(pno) {
    return `assets/catalog-pdf/pages/p${padPage(pno)}.webp?v=${IMG_VER}`;
  }

  function thumbImgUrl(pno) {
    return `assets/catalog-pdf/thumbs/p${padPage(pno)}.webp?v=${IMG_VER}`;
  }

  function fmtSize(bytes) {
    const b = Number(bytes || 0);
    if (!b) return "";
    if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(1).replace(".", ",") + " MB";
    return Math.max(1, Math.round(b / 1024)) + " KB";
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPageLabel(pno) {
    const dict = t();
    if (state.lang === "zh") return `${dict.pageWord} ${pno} 页`;
    return `${dict.pageWord} ${pno}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("is-visible"), 2800);
  }

  // ── URL Routing (Level 1 / Level 2 / Level 3) ────────────────────────────
  function readUrlState() {
    const params = new URLSearchParams(window.location.search);
    const kat = params.get("kat") || "";
    const sub = params.get("sub") || "";
    const hal = parseInt(params.get("hal") || "", 10);
    const total = getMeta().totalPages || 143;

    if (!isNaN(hal) && hal >= 1 && hal <= total) {
      const p = getPage(hal);
      state.level = 3;
      state.pageNo = hal;
      state.catSlug = kat && getCat(kat) ? kat : (p && p.category ? p.category : "");
      const cObj = getCat(state.catSlug);
      state.subSlug = sub && getSub(cObj, sub) ? sub : "";
      return;
    }
    if (kat && getCat(kat)) {
      const cObj = getCat(kat);
      state.level = 2;
      state.catSlug = kat;
      state.subSlug = sub && getSub(cObj, sub) ? sub : "";
      state.catQuery = "";
      return;
    }
    state.level = 1;
    state.catSlug = "";
    state.subSlug = "";
  }

  function pushUrlState(replace) {
    const params = new URLSearchParams();
    if (state.level === 2 && state.catSlug) {
      params.set("kat", state.catSlug);
      if (state.subSlug) params.set("sub", state.subSlug);
    } else if (state.level === 3) {
      params.set("hal", String(state.pageNo));
      if (state.catSlug) params.set("kat", state.catSlug);
      if (state.subSlug) params.set("sub", state.subSlug);
    }
    const qs = params.toString();
    const nextUrl = "/katalog-pdf/" + (qs ? "?" + qs : "");
    try {
      if (replace) history.replaceState(null, "", nextUrl);
      else history.pushState(null, "", nextUrl);
    } catch {}
  }

  function goLevel1() {
    state.level = 1;
    state.catSlug = "";
    state.subSlug = "";
    state.catQuery = "";
    pushUrlState(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goLevel2(slug, subSlug) {
    const cat = getCat(slug);
    if (!cat) return goLevel1();
    state.level = 2;
    state.catSlug = slug;
    state.subSlug = subSlug && getSub(cat, subSlug) ? subSlug : "";
    state.catQuery = "";
    pushUrlState(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goLevel3(pno, optionalCatSlug) {
    const total = getMeta().totalPages || 143;
    const clamped = Math.max(1, Math.min(total, Number(pno) || 1));
    const pageObj = getPage(clamped);
    state.level = 3;
    state.pageNo = clamped;
    if (optionalCatSlug !== undefined) {
      state.catSlug = optionalCatSlug;
    } else if (pageObj && pageObj.category) {
      state.catSlug = pageObj.category;
    }
    state.zoom = 100;
    pushUrlState(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setPageInViewer(pno) {
    const total = getMeta().totalPages || 143;
    const clamped = Math.max(1, Math.min(total, Number(pno) || 1));
    if (clamped === state.pageNo) return;
    const pageObj = getPage(clamped);
    state.pageNo = clamped;
    if (pageObj && pageObj.category) state.catSlug = pageObj.category;
    pushUrlState(true);
    updateViewerContent();
  }

  // ── Render Orchestrator ──────────────────────────────────────────────────
  function render() {
    const root = document.getElementById("bc-root");
    if (!root) return;
    if (state.level === 2) {
      renderLevel2(root);
    } else if (state.level === 3) {
      renderLevel3(root);
    } else {
      renderLevel1(root);
    }
  }

  // ── Level 1: 13 Categories + Global Search ───────────────────────────────
  function renderLevel1(root) {
    const dict = t();
    const meta = getMeta();
    const cats = getCategories();
    const fullSize = fmtSize(meta.fullPdfSizeBytes);

    root.innerHTML = `
      <section class="bc-hero">
        <div class="container bc-hero-inner">
          <div class="bc-hero-top">
            <div class="bc-hero-copy">
              <span class="bc-eyebrow">${escapeHtml(dict.eyebrow)}</span>
              <h1 class="bc-hero-title">${escapeHtml(dict.heroTitle)}</h1>
              <p class="bc-hero-desc">${escapeHtml(dict.heroDesc)}</p>
            </div>
            <div class="bc-hero-actions">
              <a href="${escapeHtml(meta.fullPdfUrl)}" download="HOWELL-Product-Catalog.pdf" rel="noopener noreferrer" class="bc-btn-yellow">
                ${escapeHtml(dict.btnFullPdf)}
              </a>
              <button type="button" class="bc-btn-outline-light" id="bc-open-cover-btn">
                ${escapeHtml(dict.btnOpenFull)}
              </button>
            </div>
          </div>

          <div class="bc-hero-controls">
            <div class="bc-search-bar">
              <span class="bc-search-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </span>
              <input type="search" id="bc-global-search" class="bc-search-input" placeholder="${escapeHtml(dict.searchPh)}" value="${escapeHtml(state.globalQuery)}" autocomplete="off">
              <button type="button" id="bc-global-clear" class="bc-search-clear" aria-label="Hapus pencarian" ${state.globalQuery ? "" : "hidden"}>×</button>
            </div>
            <div class="bc-quick-strip">
              <button type="button" class="bc-quick-pill" data-open-page="1">${escapeHtml(dict.quickCover)}</button>
              <button type="button" class="bc-quick-pill" data-open-page="2">${escapeHtml(dict.quickToc)}</button>
              <button type="button" class="bc-quick-pill" data-open-page="3">${escapeHtml(dict.quickAbout)}</button>
              <button type="button" class="bc-quick-pill" data-open-page="${meta.totalPages}">${escapeHtml(dict.quickContact)}</button>
            </div>
          </div>
        </div>
      </section>

      <section class="bc-section">
        <div class="container" id="bc-level1-results"></div>
      </section>`;

    renderLevel1Results();

    const coverBtn = document.getElementById("bc-open-cover-btn");
    if (coverBtn) coverBtn.addEventListener("click", () => goLevel3(1, ""));

    root.querySelectorAll("[data-open-page]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pno = Number(btn.getAttribute("data-open-page"));
        goLevel3(pno, "");
      });
    });

    const inp = document.getElementById("bc-global-search");
    const clr = document.getElementById("bc-global-clear");
    if (inp) {
      inp.addEventListener("input", () => {
        state.globalQuery = inp.value;
        if (clr) clr.hidden = !state.globalQuery;
        renderLevel1Results();
      });
    }
    if (clr && inp) {
      clr.addEventListener("click", () => {
        state.globalQuery = "";
        inp.value = "";
        clr.hidden = true;
        renderLevel1Results();
        inp.focus();
      });
    }
  }

  function renderLevel1Results() {
    const wrap = document.getElementById("bc-level1-results");
    if (!wrap) return;
    const dict = t();
    const q = state.globalQuery.trim().toLowerCase();

    if (q.length >= 2) {
      const matches = getPages().filter(p => {
        const hay = `${p.searchText || ""} ${p.title || ""} ${p.titleEn || ""} ${p.titleZh || ""} ${(p.skus || []).join(" ")}`.toLowerCase();
        return hay.includes(q);
      });

      wrap.innerHTML = `
        <div class="bc-section-head">
          <div>
            <h2 class="bc-section-title">${escapeHtml(dict.searchResultTitle)}: "${escapeHtml(state.globalQuery.trim())}"</h2>
            <p class="bc-section-sub">${matches.length} ${escapeHtml(dict.pagesWord)}</p>
          </div>
          <button type="button" class="bc-btn-outline bc-btn-sm" id="bc-reset-search-btn">${escapeHtml(dict.resetSearch)}</button>
        </div>
        ${
          matches.length === 0
            ? `<div class="bc-empty-state"><h3>${escapeHtml(dict.noResultsTitle)}</h3><p>${escapeHtml(dict.noResultsDesc)}</p></div>`
            : `<div class="bc-page-grid">${matches.map(p => buildPageCardHtml(p, true)).join("")}</div>`
        }`;

      document.getElementById("bc-reset-search-btn")?.addEventListener("click", () => {
        state.globalQuery = "";
        const inp = document.getElementById("bc-global-search");
        const clr = document.getElementById("bc-global-clear");
        if (inp) inp.value = "";
        if (clr) clr.hidden = true;
        renderLevel1Results();
      });

      bindPageCardClicks(wrap);
      return;
    }

    const cats = getCategories();
    wrap.innerHTML = `
      <div class="bc-section-head">
        <div>
          <h2 class="bc-section-title">${escapeHtml(dict.catSectionTitle)}</h2>
          <p class="bc-section-sub">${escapeHtml(dict.catSectionSub)}</p>
        </div>
        <span class="bc-count-pill">${escapeHtml(dict.catCountLabel(cats.length))}</span>
      </div>
      <div class="bc-cat-grid">
        ${cats
          .map(c => {
            const name = catName(c);
            const desc = catDesc(c);
            const sizeStr = fmtSize(c.pdfSizeBytes);
            const pdfFileName = `HOWELL-Katalog-${c.slug}.pdf`;
            return `
              <article class="bc-cat-card">
                <button type="button" class="bc-cat-cover-btn" data-open-cat="${escapeHtml(c.slug)}" aria-label="${escapeHtml(name)}">
                  <img src="${thumbImgUrl(c.cover)}" alt="Cover ${escapeHtml(name)}" width="400" height="566" loading="lazy" decoding="async">
                  <span class="bc-cat-pages-tag">${c.productPages} ${escapeHtml(dict.productPagesWord)}</span>
                </button>
                <div class="bc-cat-body">
                  <button type="button" class="bc-cat-name-btn" data-open-cat="${escapeHtml(c.slug)}">${escapeHtml(name)}</button>
                  <p class="bc-cat-desc">${escapeHtml(desc)}</p>
                  <div class="bc-cat-actions">
                    <button type="button" class="bc-btn-yellow" data-open-cat="${escapeHtml(c.slug)}">${escapeHtml(dict.viewProducts)}</button>
                    <a href="${escapeHtml(c.pdfUrl)}" download="${escapeHtml(pdfFileName)}" rel="noopener noreferrer" class="bc-btn-outline" title="${escapeHtml(dict.downloadCatPdf)}">${escapeHtml(dict.downloadPdf)}</a>
                  </div>
                </div>
              </article>`;
          })
          .join("")}
      </div>`;

    wrap.querySelectorAll("[data-open-cat]").forEach(btn => {
      btn.addEventListener("click", () => goLevel2(btn.getAttribute("data-open-cat")));
    });
  }

  // ── Level 2: Category Product Thumbnails ─────────────────────────────────
  function buildPageCardHtml(p, showCatLabel) {
    const dict = t();
    const cat = p.category ? getCat(p.category) : null;
    const title = pageTitle(p);
    const skuText = p.skuRange || "";
    return `
      <button type="button" class="bc-page-card" data-view-page="${p.page}" data-view-cat="${escapeHtml(p.category || "")}">
        <div class="bc-page-thumb">
          <img src="${thumbImgUrl(p.page)}" alt="${escapeHtml(title)}" width="400" height="566" loading="lazy" decoding="async">
        </div>
        <div class="bc-page-info">
          ${showCatLabel && cat ? `<span class="bc-page-cat-label">${escapeHtml(catName(cat))}</span>` : ""}
          <span class="bc-page-title">${escapeHtml(title)}</span>
          ${skuText ? `<span class="bc-page-sku">${escapeHtml(skuText)}</span>` : ""}
        </div>
      </button>`;
  }

  function bindPageCardClicks(container) {
    container.querySelectorAll("[data-view-page]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pno = Number(btn.getAttribute("data-view-page"));
        const catSlug = btn.getAttribute("data-view-cat") || state.catSlug || "";
        goLevel3(pno, catSlug);
      });
    });
  }

  function renderLevel2(root) {
    const dict = t();
    const cat = getCat(state.catSlug);
    if (!cat) return renderLevel1(root);
    const sizeStr = fmtSize(cat.pdfSizeBytes);
    const pdfFileName = `HOWELL-Katalog-${cat.slug}.pdf`;

    root.innerHTML = `
      <section class="bc-level-bar">
        <div class="container">
          <nav class="bc-breadcrumb" aria-label="Breadcrumb">
            <button type="button" id="bc-bc-all">${escapeHtml(dict.allCats)}</button>
            <span aria-hidden="true">/</span>
            <span class="is-current">${escapeHtml(catName(cat))}</span>
          </nav>
          <div class="bc-level-row">
            <div>
              <h1 class="bc-level-title">${escapeHtml(catName(cat))}</h1>
              <p class="bc-level-meta">${escapeHtml(catDesc(cat))} | ${cat.productPages} ${escapeHtml(dict.productPagesWord)}</p>
            </div>
            <div class="bc-level-actions">
              <button type="button" class="bc-btn-outline bc-btn-sm" id="bc-back-all-btn">${escapeHtml(dict.allCats)}</button>
              <button type="button" class="bc-btn-dark bc-btn-sm" id="bc-open-cat-cover-btn">${escapeHtml(dict.viewCatCover)}</button>
              <a href="${escapeHtml(cat.pdfUrl)}" download="${escapeHtml(pdfFileName)}" rel="noopener noreferrer" class="bc-btn-yellow bc-btn-sm">${escapeHtml(dict.downloadCatPdf)}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="bc-section">
        <div class="container">
          <div class="bc-level-toolbar">
            <div class="bc-search-bar" style="max-width:440px;">
              <span class="bc-search-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </span>
              <input type="search" id="bc-cat-search" class="bc-search-input" placeholder="${escapeHtml(dict.searchInCatPh)}" value="${escapeHtml(state.catQuery)}" autocomplete="off">
              <button type="button" id="bc-cat-clear" class="bc-search-clear" aria-label="Hapus filter" ${state.catQuery ? "" : "hidden"}>×</button>
            </div>
            <span class="bc-count-pill" id="bc-cat-count">${cat.productPages} ${escapeHtml(dict.productPagesWord)}</span>
          </div>
          <div id="bc-subcat-bar-wrap"></div>
          <div id="bc-level2-grid-wrap"></div>
        </div>
      </section>`;

    renderSubcatPills();
    renderLevel2Grid();

    document.getElementById("bc-bc-all")?.addEventListener("click", goLevel1);
    document.getElementById("bc-back-all-btn")?.addEventListener("click", goLevel1);
    document.getElementById("bc-open-cat-cover-btn")?.addEventListener("click", () => goLevel3(cat.cover, cat.slug));

    const inp = document.getElementById("bc-cat-search");
    const clr = document.getElementById("bc-cat-clear");
    if (inp) {
      inp.addEventListener("input", () => {
        state.catQuery = inp.value;
        if (clr) clr.hidden = !state.catQuery;
        renderLevel2Grid();
      });
    }
    if (clr && inp) {
      clr.addEventListener("click", () => {
        state.catQuery = "";
        inp.value = "";
        clr.hidden = true;
        renderLevel2Grid();
        inp.focus();
      });
    }
  }

  function renderSubcatPills() {
    const barWrap = document.getElementById("bc-subcat-bar-wrap");
    if (!barWrap) return;
    const cat = getCat(state.catSlug);
    const subs = cat && Array.isArray(cat.subcategories) ? cat.subcategories : [];
    if (subs.length === 0) {
      barWrap.innerHTML = "";
      return;
    }
    const dict = t();
    const allCount = cat.productPages || 0;
    const pillsHtml = [
      `<button type="button" class="bc-subcat-pill${!state.subSlug ? " is-active" : ""}" data-subcat-filter=""><span>${escapeHtml(dict.allSubcats)}</span><span class="bc-subcat-pill-count">(${allCount})</span></button>`
    ];
    for (const s of subs) {
      const cnt = Array.isArray(s.pages) ? s.pages.length : 0;
      const active = state.subSlug === s.slug;
      pillsHtml.push(
        `<button type="button" class="bc-subcat-pill${active ? " is-active" : ""}" data-subcat-filter="${escapeHtml(s.slug)}"><span>${escapeHtml(subName(s))}</span><span class="bc-subcat-pill-count">(${cnt})</span></button>`
      );
    }
    barWrap.innerHTML = `<div class="bc-subcat-bar" role="tablist" aria-label="Filter sub-kategori">${pillsHtml.join("")}</div>`;
    barWrap.querySelectorAll("[data-subcat-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.subSlug = btn.getAttribute("data-subcat-filter") || "";
        pushUrlState(true);
        barWrap.querySelectorAll("[data-subcat-filter]").forEach(b => b.classList.toggle("is-active", b === btn));
        renderLevel2Grid();
      });
    });
  }

  function renderLevel2Grid() {
    const wrap = document.getElementById("bc-level2-grid-wrap");
    const countEl = document.getElementById("bc-cat-count");
    if (!wrap) return;
    const dict = t();
    const cat = getCat(state.catSlug);
    const subs = cat && Array.isArray(cat.subcategories) ? cat.subcategories : [];
    const q = state.catQuery.trim().toLowerCase();

    const catPages = getPages().filter(p => p.category === state.catSlug && p.kind === "product");
    const matchesSearch = p => !q || `${p.searchText || ""} ${p.title || ""} ${(p.skus || []).join(" ")}`.toLowerCase().includes(q);

    if (subs.length === 0) {
      const filtered = catPages.filter(matchesSearch);
      if (countEl) countEl.textContent = `${filtered.length} ${dict.productPagesWord}`;
      if (filtered.length === 0) {
        wrap.innerHTML = `<div class="bc-empty-state"><h3>${escapeHtml(dict.noResultsTitle)}</h3><p>${escapeHtml(dict.noResultsDesc)}</p></div>`;
        return;
      }
      wrap.innerHTML = `<div class="bc-page-grid">${filtered.map(p => buildPageCardHtml(p, false)).join("")}</div>`;
      bindPageCardClicks(wrap);
      return;
    }

    const activeSubs = state.subSlug ? subs.filter(s => s.slug === state.subSlug) : subs;
    let totalShown = 0;
    const sectionHtmls = [];

    for (const s of activeSubs) {
      const subPages = catPages.filter(p => p.subcategory === s.slug && matchesSearch(p));
      if (subPages.length === 0) continue;
      totalShown += subPages.length;
      sectionHtmls.push(`
        <section class="bc-subcat-section" aria-label="${escapeHtml(subName(s))}">
          <div class="bc-subcat-head">
            <div class="bc-subcat-head-left">
              <h3 class="bc-subcat-title">${escapeHtml(subName(s))}</h3>
              <span class="bc-count-pill">${subPages.length} ${escapeHtml(dict.productPagesWord)}</span>
            </div>
            <button type="button" class="bc-btn-outline bc-btn-sm" data-dl-subcat="${escapeHtml(s.slug)}">${escapeHtml(dict.downloadSubPdf)}</button>
          </div>
          <div class="bc-page-grid">${subPages.map(p => buildPageCardHtml(p, false)).join("")}</div>
        </section>`);
    }

    if (countEl) countEl.textContent = `${totalShown} ${dict.productPagesWord}`;

    if (sectionHtmls.length === 0) {
      wrap.innerHTML = `<div class="bc-empty-state"><h3>${escapeHtml(dict.noResultsTitle)}</h3><p>${escapeHtml(dict.noResultsDesc)}</p></div>`;
      return;
    }

    wrap.innerHTML = `<div class="bc-subcat-sections">${sectionHtmls.join("")}</div>`;
    bindPageCardClicks(wrap);
    wrap.querySelectorAll("[data-dl-subcat]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const sSlug = btn.getAttribute("data-dl-subcat");
        const sObj = getSub(cat, sSlug);
        if (!sObj) return;
        const sPages = catPages.filter(p => p.subcategory === sSlug);
        if (sPages.length === 0) return;
        btn.disabled = true;
        btn.textContent = dict.downloading;
        try {
          await downloadSubcategoryPdf(cat, sObj, sPages);
          showToast(dict.toastSubPdfSaved);
        } catch {
          showToast(dict.toastSubPdfFail);
        } finally {
          btn.disabled = false;
          btn.textContent = dict.downloadSubPdf;
        }
      });
    });
  }

  // ── Level 3: Per-Page Brochure Viewer ────────────────────────────────────
  function buildJumpSelectOptions() {
    const dict = t();
    const pages = getPages();
    const front = pages.filter(p => !p.category);
    let html = `<optgroup label="Katalog Utama">`;
    for (const p of front) {
      html += `<option value="${p.page}" ${p.page === state.pageNo ? "selected" : ""}>${escapeHtml(pageTitle(p).slice(0, 42))}</option>`;
    }
    html += `</optgroup>`;
    for (const c of getCategories()) {
      html += `<optgroup label="${escapeHtml(catName(c))}">`;
      for (const p of pages.filter(x => x.category === c.slug)) {
        const shortT = pageTitle(p).slice(0, 40);
        html += `<option value="${p.page}" ${p.page === state.pageNo ? "selected" : ""}>${escapeHtml(shortT)}</option>`;
      }
      html += `</optgroup>`;
    }
    return html;
  }

  function renderLevel3(root) {
    const dict = t();
    const meta = getMeta();
    const pageObj = getPage(state.pageNo);
    const cat = pageObj && pageObj.category ? getCat(pageObj.category) : getCat(state.catSlug);

    const backLabel = cat ? `${dict.backToCat} ${catName(cat)}` : dict.allCats;
    const catPdfBtn = cat
      ? `<a href="${escapeHtml(cat.pdfUrl)}" download="HOWELL-Katalog-${escapeHtml(cat.slug)}.pdf" rel="noopener noreferrer" class="bc-btn-outline bc-btn-sm">${escapeHtml(dict.downloadCatPdf)}</a>`
      : `<a href="${escapeHtml(meta.fullPdfUrl)}" download="HOWELL-Product-Catalog.pdf" rel="noopener noreferrer" class="bc-btn-outline bc-btn-sm">${escapeHtml(dict.btnFullPdf)}</a>`;

    root.innerHTML = `
      <div class="bc-viewer">
        <div class="bc-viewer-topbar">
          <div class="container bc-viewer-bar-inner">
            <div class="bc-viewer-group">
              <button type="button" class="bc-btn-outline bc-btn-sm" id="bc-viewer-back">${escapeHtml(backLabel)}</button>
            </div>

            <div class="bc-viewer-group">
              <button type="button" class="bc-btn-dark bc-btn-sm" id="bc-prev-btn">${escapeHtml(dict.prev)}</button>
              <select id="bc-page-select" class="bc-page-select" aria-label="Pilih halaman">${buildJumpSelectOptions()}</select>
              <button type="button" class="bc-btn-dark bc-btn-sm" id="bc-next-btn">${escapeHtml(dict.next)}</button>
            </div>

            <div class="bc-viewer-group">
              <div class="bc-zoom-group">
                <button type="button" class="bc-zoom-btn" id="bc-zoom-out" aria-label="Perkecil">-</button>
                <span class="bc-zoom-label" id="bc-zoom-label">${state.zoom}%</span>
                <button type="button" class="bc-zoom-btn" id="bc-zoom-in" aria-label="Perbesar">+</button>
                <button type="button" class="bc-zoom-btn" id="bc-zoom-fit">${escapeHtml(dict.fit)}</button>
              </div>
              <button type="button" class="bc-btn-yellow bc-btn-sm" id="bc-dl-page-btn">${escapeHtml(dict.downloadPagePdf)}</button>
              <button type="button" class="bc-btn-outline bc-btn-sm" id="bc-print-btn">${escapeHtml(dict.printPage)}</button>
              ${catPdfBtn}
            </div>
          </div>
        </div>

        <div class="bc-stage-wrap" id="bc-stage-wrap">
          <div class="bc-stage-sheet" id="bc-stage-sheet">
            <img id="bc-stage-img" src="${pageImgUrl(state.pageNo)}" alt="${escapeHtml(pageTitle(pageObj))}" width="1600" height="2263">
          </div>
        </div>

        <div class="bc-viewer-meta">
          <div class="container bc-viewer-meta-inner" id="bc-viewer-meta-inner"></div>
        </div>

        <div class="bc-filmstrip-wrap">
          <div class="container">
            <div class="bc-filmstrip-head">
              <span id="bc-filmstrip-title">${escapeHtml(cat ? dict.filmstripTitle : dict.filmstripAllTitle)}</span>
              <span id="bc-filmstrip-range"></span>
            </div>
            <div class="bc-filmstrip" id="bc-filmstrip"></div>
          </div>
        </div>
      </div>`;

    updateViewerContent();

    document.getElementById("bc-viewer-back")?.addEventListener("click", () => {
      const currentObj = getPage(state.pageNo);
      const targetCat = (currentObj && currentObj.category) || state.catSlug;
      if (targetCat && getCat(targetCat)) goLevel2(targetCat, state.subSlug);
      else goLevel1();
    });

    document.getElementById("bc-prev-btn")?.addEventListener("click", () => setPageInViewer(state.pageNo - 1));
    document.getElementById("bc-next-btn")?.addEventListener("click", () => setPageInViewer(state.pageNo + 1));

    document.getElementById("bc-page-select")?.addEventListener("change", e => {
      setPageInViewer(Number(e.target.value));
    });

    document.getElementById("bc-zoom-out")?.addEventListener("click", () => stepZoom(-1));
    document.getElementById("bc-zoom-in")?.addEventListener("click", () => stepZoom(1));
    document.getElementById("bc-zoom-fit")?.addEventListener("click", () => {
      state.zoom = 100;
      applyZoom();
    });

    document.getElementById("bc-dl-page-btn")?.addEventListener("click", async () => {
      const pObj = getPage(state.pageNo);
      const btn = document.getElementById("bc-dl-page-btn");
      if (!pObj) return;
      if (btn) {
        btn.disabled = true;
        btn.textContent = dict.downloading;
      }
      try {
        await downloadSinglePagePdf(pObj);
        showToast(dict.toastPdfSaved);
      } catch {
        showToast(dict.toastPdfFail);
        printCurrentPage();
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = dict.downloadPagePdf;
        }
      }
    });

    document.getElementById("bc-print-btn")?.addEventListener("click", printCurrentPage);

    // Touch swipe on stage
    const stageWrap = document.getElementById("bc-stage-wrap");
    if (stageWrap) {
      let sx = 0;
      let sy = 0;
      stageWrap.addEventListener("touchstart", e => {
        if (state.zoom > 100 || e.touches.length !== 1) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }, { passive: true });
      stageWrap.addEventListener("touchend", e => {
        if (state.zoom > 100 || !sx || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        sx = 0;
        sy = 0;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          if (dx < 0) setPageInViewer(state.pageNo + 1);
          else setPageInViewer(state.pageNo - 1);
        }
      }, { passive: true });
    }
  }

  function stepZoom(dir) {
    const idx = ZOOM_STEPS.indexOf(state.zoom);
    const nextIdx = idx === -1 ? 1 : Math.max(0, Math.min(ZOOM_STEPS.length - 1, idx + dir));
    state.zoom = ZOOM_STEPS[nextIdx];
    applyZoom();
  }

  function applyZoom() {
    const sheet = document.getElementById("bc-stage-sheet");
    const lbl = document.getElementById("bc-zoom-label");
    if (lbl) lbl.textContent = `${state.zoom}%`;
    if (!sheet) return;
    if (state.zoom === 100) {
      sheet.style.width = `min(${BASE_STAGE_WIDTH}px, 100%)`;
    } else {
      const px = Math.round(BASE_STAGE_WIDTH * (state.zoom / 100));
      sheet.style.width = `${px}px`;
    }
  }

  function updateViewerContent() {
    const dict = t();
    const total = getMeta().totalPages || 143;
    const pObj = getPage(state.pageNo);
    const cat = pObj && pObj.category ? getCat(pObj.category) : null;

    const img = document.getElementById("bc-stage-img");
    if (img) {
      img.src = pageImgUrl(state.pageNo);
      img.alt = pageTitle(pObj);
    }

    const printImg = document.getElementById("bc-print-img");
    if (printImg) {
      printImg.src = pageImgUrl(state.pageNo);
    }

    const sel = document.getElementById("bc-page-select");
    if (sel) sel.value = String(state.pageNo);

    const prevDisabled = state.pageNo <= 1;
    const nextDisabled = state.pageNo >= total;
    const prevEl = document.getElementById("bc-prev-btn");
    if (prevEl) prevEl.disabled = prevDisabled;
    const nextEl = document.getElementById("bc-next-btn");
    if (nextEl) nextEl.disabled = nextDisabled;

    const backBtn = document.getElementById("bc-viewer-back");
    if (backBtn) {
      backBtn.textContent = cat ? `${dict.backToCat} ${catName(cat)}` : dict.allCats;
    }

    // Metadata bar
    const metaWrap = document.getElementById("bc-viewer-meta-inner");
    if (metaWrap && pObj) {
      const skuList = Array.isArray(pObj.skus) ? pObj.skus : [];
      const skuChips = skuList.slice(0, 8).map(s => `<span class="bc-sku-chip">${escapeHtml(s)}</span>`).join("");
      const moreSku = skuList.length > 8 ? `<span>+${skuList.length - 8} SKU</span>` : "";
      const waMsg = `Halo HOWELL, saya ingin menanyakan stok & harga dari Katalog PDF halaman ${pObj.page}: ${pageTitle(pObj)}${skuList.length ? ` (SKU: ${skuList.slice(0, 5).join(", ")})` : ""}.`;
      const subObj = cat && pObj.subcategory ? getSub(cat, pObj.subcategory) : null;
      metaWrap.innerHTML = `
        <div class="bc-viewer-meta-copy">
          <h2>${escapeHtml(pageTitle(pObj))}</h2>
          <div class="bc-viewer-meta-sub">
            ${cat ? `<span>${escapeHtml(catName(cat))}${subObj ? ` / ${escapeHtml(subName(subObj))}` : ""}</span>` : ""}
            ${skuChips}${moreSku}
          </div>
        </div>
        <div>
          <a href="https://wa.me/${WA_CS_NUMBER}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener noreferrer" class="bc-btn-yellow bc-btn-sm">${escapeHtml(dict.askWa)}</a>
        </div>`;
    }

    // Filmstrip
    const strip = document.getElementById("bc-filmstrip");
    const stripTitle = document.getElementById("bc-filmstrip-title");
    const stripRange = document.getElementById("bc-filmstrip-range");
    if (strip) {
      const pagesInStrip = cat
        ? getPages().filter(p => p.category === cat.slug)
        : getPages();
      if (stripTitle) stripTitle.textContent = cat ? `${dict.filmstripTitle} (${catName(cat)})` : dict.filmstripAllTitle;
      if (stripRange) stripRange.textContent = "";
      strip.innerHTML = pagesInStrip
        .map(
          p => `
          <button type="button" class="bc-film-item ${p.page === state.pageNo ? "is-active" : ""}" data-film-page="${p.page}" aria-label="${escapeHtml(pageTitle(p))}">
            <img src="${thumbImgUrl(p.page)}" alt="${escapeHtml(pageTitle(p))}" width="80" height="113" loading="lazy">
          </button>`
        )
        .join("");

      strip.querySelectorAll("[data-film-page]").forEach(btn => {
        btn.addEventListener("click", () => setPageInViewer(Number(btn.getAttribute("data-film-page"))));
      });

      const activeBtn = strip.querySelector(".bc-film-item.is-active");
      if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
        activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }

    applyZoom();

    // Smart preload adjacent pages
    if (state.pageNo > 1) new Image().src = pageImgUrl(state.pageNo - 1);
    if (state.pageNo < total) new Image().src = pageImgUrl(state.pageNo + 1);
  }

  // ── Pure-JS Single-Page A4 PDF Builder (No external dependencies) ────────
  function slugifyFilePart(str) {
    return String(str || "HOWELL")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "Produk";
  }

  function buildMultiImagePdf(items) {
    const pageW = 595.28; // A4 width pt
    const pageH = 841.89; // A4 height pt
    const enc = new TextEncoder();
    const parts = [];
    const offsets = [0];
    let pos = 0;

    function pushBytes(arr) {
      parts.push(arr);
      pos += arr.length;
    }
    function pushStr(s) {
      pushBytes(enc.encode(s));
    }
    function startObj(num) {
      offsets[num] = pos;
      pushStr(`${num} 0 obj\n`);
    }

    const totalObjs = 2 + items.length * 3;
    const kidsRefs = items.map((_, idx) => `${3 + idx * 3} 0 R`).join(" ");

    pushStr("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

    startObj(1);
    pushStr("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    startObj(2);
    pushStr(`<< /Type /Pages /Kids [${kidsRefs}] /Count ${items.length} >>\nendobj\n`);

    items.forEach((it, idx) => {
      const pageObjNum = 3 + idx * 3;
      const imgObjNum = pageObjNum + 1;
      const contentObjNum = pageObjNum + 2;

      startObj(pageObjNum);
      pushStr(`<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 ${imgObjNum} 0 R >> >> /MediaBox [0 0 ${pageW} ${pageH}] /Contents ${contentObjNum} 0 R >>\nendobj\n`);

      startObj(imgObjNum);
      pushStr(`<< /Type /XObject /Subtype /Image /Width ${it.width} /Height ${it.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${it.jpegBytes.length} >>\nstream\n`);
      pushBytes(it.jpegBytes);
      pushStr("\nendstream\nendobj\n");

      const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
      startObj(contentObjNum);
      pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);
    });

    const xrefPos = pos;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr("0000000000 65535 f \n");
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

    const totalLen = parts.reduce((sum, u) => sum + u.length, 0);
    const out = new Uint8Array(totalLen);
    let cursor = 0;
    for (const u of parts) {
      out.set(u, cursor);
      cursor += u.length;
    }
    return out;
  }

  function dataUrlToBytes(dataUrl) {
    const b64 = dataUrl.split(",")[1] || "";
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function renderPageToJpegItem(pno, quality) {
    const url = pageImgUrl(pno);
    const img = await new Promise((resolve, reject) => {
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth || 1600;
    canvas.height = img.naturalHeight || 2263;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const jpegDataUrl = canvas.toDataURL("image/jpeg", quality || 0.92);
    return {
      jpegBytes: dataUrlToBytes(jpegDataUrl),
      width: canvas.width,
      height: canvas.height
    };
  }

  function triggerPdfDownload(pdfBytes, filename) {
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
  }

  async function downloadSinglePagePdf(pageObj) {
    const item = await renderPageToJpegItem(pageObj.page, 0.94);
    const pdfBytes = buildMultiImagePdf([item]);
    triggerPdfDownload(pdfBytes, `HOWELL-Katalog-${slugifyFilePart(pageObj.title)}.pdf`);
  }

  async function downloadSubcategoryPdf(cat, sub, pageObjs) {
    const items = [];
    for (const p of pageObjs) {
      items.push(await renderPageToJpegItem(p.page, 0.9));
    }
    const pdfBytes = buildMultiImagePdf(items);
    triggerPdfDownload(pdfBytes, `HOWELL-Katalog-${slugifyFilePart(sub.slug)}.pdf`);
  }

  function printCurrentPage() {
    const printImg = document.getElementById("bc-print-img");
    const targetSrc = pageImgUrl(state.pageNo);
    if (!printImg) {
      window.print();
      return;
    }
    const doPrint = () => {
      setTimeout(() => window.print(), 80);
    };
    if (printImg.getAttribute("src") === targetSrc && printImg.complete) {
      doPrint();
    } else {
      printImg.onload = doPrint;
      printImg.src = targetSrc;
    }
  }

  // ── Init & Global Events ─────────────────────────────────────────────────
  function init() {
    readUrlState();
    render();

    window.addEventListener("popstate", () => {
      readUrlState();
      render();
    });

    window.addEventListener("howell:langchange", e => {
      const code = e && e.detail && e.detail.lang;
      state.lang = code === "en" || code === "zh" || code === "id" ? code : getLang();
      render();
    });

    document.addEventListener("keydown", e => {
      if (state.level !== 3) return;
      const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "ArrowLeft") setPageInViewer(state.pageNo - 1);
      else if (e.key === "ArrowRight") setPageInViewer(state.pageNo + 1);
      else if (e.key === "Escape") {
        const cur = getPage(state.pageNo);
        const target = (cur && cur.category) || state.catSlug;
        if (target && getCat(target)) goLevel2(target);
        else goLevel1();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
