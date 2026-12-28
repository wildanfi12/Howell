/* ==========================================================================
   HOWELL INDONESIA - SIGNATURE STOREFRONT CONTROLLER (v4)
   Hero Spotlight | 4 Hero + 1 Slow Moving | New Arrival | 9 Categories
   ========================================================================== */

(function () {
  "use strict";

  const WA_CS_NUMBER = "6281188031976";
  const WA_B2B_NUMBER = "6281188031976";
  const STORAGE_KEY = "howell_v2_inquiry";
  function getPageSize() {
    const w = window.innerWidth || 1440;
    if (w <= 680) return 8;   // HP (2 kolom × 4 baris)
    if (w <= 1080) return 12; // Tablet (3 kolom × 4 baris)
    if (w <= 1280) return 16; // Laptop (4 kolom × 4 baris)
    return 20;                // Desktop lebar (5 kolom × 4 baris)
  }

  // ── Clean URL Routing Maps ────────────────────────────────────────────────
  const CATEGORY_SLUGS = {
    "patch-cable": "patch-cable",
    "hdmi-video": "hdmi-cables",
    "displayport": "displayport",
    "dvi-vga": "dvi-vga",
    "audio": "audio-cables",
    "power-cable": "power-cable",
    "adapter": "adapter",
    "gadget-acc": "gadget-acc",
    "computer-acc": "computer-acc"
  };

  const SLUG_TO_CATEGORY = Object.fromEntries(
    Object.entries(CATEGORY_SLUGS).map(([id, slug]) => [slug, id])
  );

  const SECTION_ROUTES = {
    "/": null,
    "/produk/": "#catalog-section",
    "/hero-produk/": "#hero-products-section",
    "/produk-baru/": "#new-products-section",
    "/kategori/": "#koleksi-section",
    "/kerja-sama/": "#penawaran-section",
    "/where-to-buy/": "#penawaran-section",
    "/where-to-buy/online/": "#penawaran-section"
  };

  const HASH_TO_PATH = {
    "#top": "/",
    "#catalog-section": "/produk/",
    "#hero-products-section": "/hero-produk/",
    "#new-products-section": "/produk-baru/",
    "#koleksi-section": "/kategori/",
    "#penawaran-section": "/kerja-sama/"
  };

  function normalizePath(p) {
    if (!p || p === "/" || p === "/index.html") return "/";
    return p.endsWith("/") ? p : `${p}/`;
  }

  function categoryToPath(catId) {
    if (!catId || catId === "all") return "/produk/";
    return `/kategori/${CATEGORY_SLUGS[catId] || catId}/`;
  }

  function updateBrowserPath(targetPath, replace) {
    try {
      const current = normalizePath(window.location.pathname) + window.location.search;
      if (current === targetPath && !window.location.hash) return;
      if (replace) window.history.replaceState(null, "", targetPath);
      else window.history.pushState(null, "", targetPath);
    } catch {}
  }

  function applyRouteFromPath(pathname, smooth) {
    const norm = normalizePath(pathname);
    if (norm.startsWith("/kategori/") && norm !== "/kategori/") {
      const slug = norm.slice("/kategori/".length).replace(/\/$/, "");
      const catId = SLUG_TO_CATEGORY[slug];
      if (catId) {
        state.activeCategory = catId;
        state.currentPage = 1;
        renderCatalog();
        if (smooth !== null) {
          setTimeout(() => scrollToSection("#catalog-section"), smooth ? 0 : 120);
        }
        return true;
      }
    }
    if (Object.prototype.hasOwnProperty.call(SECTION_ROUTES, norm)) {
      const selector = SECTION_ROUTES[norm];
      if (norm === "/produk/" && state.activeCategory !== "all") {
        state.activeCategory = "all";
        state.currentPage = 1;
        renderCatalog();
      }
      if (!selector) {
        window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
      } else {
        setTimeout(() => scrollToSection(selector), smooth ? 0 : 120);
      }
      return true;
    }
    return false;
  }

  // ── Pengaturan Mudah untuk Tim HOWELL ─────────────────────────────────────
  // 4 Hero Produk + 1 Produk Slow Moving (disisipkan di posisi ke-4 agar natural)
  const HERO_SHOWCASE_SLOTS = [
    { id: "hw-hdmi-8k-gold-h0403", tag: "HDMI 8K" },
    { id: "hw-patch-cat8-flat-yellow", tag: "LAN Cat 8" },
    { id: "hw-dp-16k-dp0403", tag: "DisplayPort" },
    { id: "hw-dvi-fo-20m", tag: "DVI Fiber Optic" }, // 1 produk slow moving (high-value optic B2B)
    { id: "hw-acc-hwc04", tag: "Charger PD 65W" }
  ];

  // Produk Baru / New Arrival
  const NEW_PRODUCT_IDS = [
    "hw-dp-16k-dp0403",
    "hw-hdmi-8k-pro-h2303",
    "hw-acc-hwc04",
    "hw-adp-038"
  ];

  // Slide Produk pada panggung Hero Utama (Obsidian Banner)
  const HERO_STAGE_IDS = [
    "hw-hdmi-8k-gold-h0403",
    "hw-patch-cat8-flat-yellow",
    "hw-dp-16k-dp0403",
    "hw-acc-hwc04"
  ];

  const state = {
    activeCategory: "all",
    activeSpec: "all",
    searchQuery: "",
    sortBy: "relevance",
    currentPage: 1,
    pageSize: getPageSize(),
    stageIndex: 0,
    stagePaused: false,
    inquiry: loadInquiry()
  };

  const SPEC_FILTERS = [
    { id: "all", label: "Semua Spek" },
    { id: "4k", label: "4K", re: /\b4k\b/i },
    { id: "8k", label: "8K", re: /\b8k\b/i },
    { id: "16k", label: "16K", re: /\b16k\b/i },
    { id: "fiber", label: "Fiber Optic", re: /fiber|optic|\bfo\b|\baoc\b/i },
    { id: "usbc", label: "USB-C", re: /type[\s-]?c|usb[\s-]?c|\bcm\b|\bcf\b/i },
    { id: "hdmi", label: "HDMI", re: /\bhdmi\b/i },
    { id: "dp", label: "DisplayPort", re: /displayport|\bdp\b/i },
    { id: "lan", label: "Cat6 / Cat8", re: /cat\s?[68]/i },
    { id: "fastcharge", label: "Fast Charging / GaN", re: /gan|fast charg|pd\s?\d+w|\b\d+w\b|charger/i }
  ];

  const CATEGORY_IMAGES = {
    "patch-cable": "assets/products/patch-cable/N8A02 - N8A08.webp",
    "hdmi-video": "assets/products/hdmi-cable/H0403 - H0408.webp",
    "displayport": "assets/products/dp-cable/DP0403.webp",
    "dvi-vga": "assets/products/dvi-cable/DVI0103.webp",
    "audio": "assets/products/audio-cable/AU0103.webp",
    "power-cable": "assets/products/cable-power/POW-301 - POW-302.webp",
    "adapter": "assets/products/adapter/ADP001.webp",
    "gadget-acc": "assets/products/acc-ponsel/HW-C04.webp",
    "computer-acc": "assets/products/adapter/ADP032.webp"
  };

  function getProducts() {
    return typeof HOWELL_PRODUCTS !== "undefined" ? HOWELL_PRODUCTS : [];
  }

  function getCategories() {
    return typeof HOWELL_CATEGORIES !== "undefined" ? HOWELL_CATEGORIES : [];
  }

  function formatPrice(val) {
    if (typeof window.formatRupiah === "function") return window.formatRupiah(val);
    return "Rp " + Math.round(val || 0).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getHeroShowcaseSlots() {
    const cms = window.HOWELL_CMS_DATA;
    if (cms && Array.isArray(cms.heroShowcaseSlots) && cms.heroShowcaseSlots.length > 0) {
      return cms.heroShowcaseSlots;
    }
    return HERO_SHOWCASE_SLOTS;
  }

  function getNewProductIds() {
    const cms = window.HOWELL_CMS_DATA;
    if (cms && Array.isArray(cms.newProductIds) && cms.newProductIds.length > 0) {
      return cms.newProductIds;
    }
    return NEW_PRODUCT_IDS;
  }

  let heroTimer = null;
  let heroControlsBound = false;

  function encodeAssetPath(p) {
    if (!p) return "assets/brand/howell-logo.png";
    if (/^(https?:|data:|\/)/i.test(p)) return p;
    return p.split("/").map(encodeURIComponent).join("/");
  }

  function loadInquiry() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveInquiry() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.inquiry));
    } catch {}
    updateInquiryBadges();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  function scrollToSection(selector) {
    const el = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (!el) return;
    const header = document.getElementById("site-header");
    const offset = header ? header.offsetHeight + 12 : 90;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  // ── Category Strip, Mobile Menu, Chips & Collections ──────────────────────
  function renderCategoryMenus() {
    const cats = getCategories();

    const mobileCats = document.getElementById("mobile-category-list");
    if (mobileCats) {
      mobileCats.innerHTML = cats
        .map(
          cat =>
            `<li><button type="button" class="cat-sidebar-btn" data-filter-category="${escapeHtml(cat.id)}"><span>${escapeHtml(cat.name)}</span></button></li>`
        )
        .join("");
    }

    const footerList = document.getElementById("footer-category-links");
    if (footerList) {
      footerList.innerHTML = cats
        .slice(0, 6)
        .map(
          cat =>
            `<li><button type="button" class="footer-link" data-filter-category="${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</button></li>`
        )
        .join("");
    }

    renderCategoryChips();
    renderCollectionsGrid();
  }

  function renderCategoryChips() {
    const wrap = document.getElementById("catalog-category-chips");
    if (wrap) {
      const cats = getCategories();
      const isAll = state.activeCategory === "all";
      const d = window.howellGetDict ? window.howellGetDict() : null;
      const catName = (cat) => (window.howellCatName ? window.howellCatName(cat.id, cat.name) : cat.name);
      const allLabel = (d && d.ui && d.ui.allChip) || "Semua";
      wrap.innerHTML =
        `<button type="button" role="tab" aria-selected="${isAll}" class="chip-btn ${isAll ? "is-active" : ""}" data-filter-category="all" data-no-scroll="true">${escapeHtml(allLabel)}</button>` +
        cats
          .map(cat => {
            const active = state.activeCategory === cat.id;
            return `<button type="button" role="tab" aria-selected="${active}" class="chip-btn ${active ? "is-active" : ""}" data-filter-category="${escapeHtml(cat.id)}" data-no-scroll="true">${escapeHtml(catName(cat))}</button>`;
          })
          .join("");
    }

    document.querySelectorAll(".cat-sidebar-btn[data-filter-category]").forEach(btn => {
      btn.classList.toggle("is-active", btn.getAttribute("data-filter-category") === state.activeCategory);
    });
  }

  function renderCollectionsGrid() {
    const grid = document.getElementById("collections-grid");
    if (!grid) return;
    const cats = getCategories();
    const products = getProducts();
    const d = window.howellGetDict ? window.howellGetDict() : null;
    grid.innerHTML = cats
      .map(cat => {
        const catProducts = products.filter(p => p.category === cat.id);
        const count = catProducts.length || cat.count || 0;
        const countLabel = d && d.ui && d.ui.productsCount ? d.ui.productsCount(count) : `${count} produk`;
        const cName = window.howellCatName ? window.howellCatName(cat.id, cat.name) : cat.name;
        const fallbackImg = (catProducts[0] && catProducts[0].image) || "assets/brand/howell-logo.png";
        const imgSrc = encodeAssetPath(CATEGORY_IMAGES[cat.id] || fallbackImg);
        return `
          <button type="button" class="collection-card" data-filter-category="${escapeHtml(cat.id)}">
            <span class="collection-body">
              <span class="collection-meta">${escapeHtml(countLabel)}</span>
              <span class="collection-title">${escapeHtml(cName)}</span>
              <span class="collection-desc">${escapeHtml(cat.desc || "")}</span>
            </span>
            <span class="collection-media" aria-hidden="true">
              <img src="${imgSrc}" alt="" width="140" height="140" loading="lazy" decoding="async" onerror="this.src='assets/brand/howell-logo.png'">
            </span>
          </button>`;
      })
      .join("");
  }

  // ── Product Card Builder ──────────────────────────────────────────────────
  function createProductCardHtml(product) {
    const imgSrc = encodeAssetPath(product.image);
    const safeName = escapeHtml(product.name);
    const safeSku = escapeHtml(product.sku || "-");
    const safeId = escapeHtml(product.id);
    const pdpUrl = `/produk/${encodeURIComponent(product.id)}/`;
    const d = window.howellGetDict ? window.howellGetDict() : null;
    const detailLbl = (d && d.ui && d.ui.detail) || "Detail";
    const addLbl = (d && d.ui && d.ui.addCartShort) || "+ Keranjang";

    return `
      <article class="product-card" data-product-id="${safeId}">
        <div class="product-media">
          <a href="${pdpUrl}" class="product-media-btn" aria-label="Lihat detail ${safeName}">
            <img src="${imgSrc}" alt="${safeName}" width="240" height="240" loading="lazy" decoding="async" onerror="this.src='assets/brand/howell-logo.png'">
          </a>
          <div class="product-hover-actions">
            <button type="button" class="product-icon-btn" data-add-inquiry="${safeId}" aria-label="Tambah ${safeName} ke Keranjang" title="Tambah ke Keranjang">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            </button>
            <button type="button" class="product-icon-btn" data-open-product="${safeId}" aria-label="Lihat cepat ${safeName}" title="Quick View">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div class="product-body">
          <a href="${pdpUrl}" class="product-title-btn">${safeName}</a>
          <div class="product-sku">SKU: ${safeSku}</div>
          <div class="product-price">${formatPrice(product.price)}</div>
          <div class="product-mobile-actions">
            <a href="${pdpUrl}" class="btn-outline-pill">${escapeHtml(detailLbl)}</a>
            <button type="button" class="btn-primary-pill" data-add-inquiry="${safeId}">${escapeHtml(addLbl)}</button>
          </div>
        </div>
      </article>`;
  }

  // ── Full-Bleed Editorial Studio Hero ──────────────────────────────────────
  function applyCmsBanners(data) {
    if (!data) return;

    if (Array.isArray(data.heroBanners) && data.heroBanners.length > 0) {
      const stage = document.getElementById("hero-editorial-stage");
      const tabsWrap = document.querySelector(".hero-ed-tabs");
      if (stage) {
        stage.querySelectorAll(".hero-ed-slide").forEach(el => el.remove());
        const scrim = stage.querySelector(".hero-ed-scrim");
        data.heroBanners.forEach((b, i) => {
          const slide = document.createElement("div");
          slide.className = "hero-ed-slide" + (i === 0 ? " is-active" : "");
          slide.setAttribute("data-ed-slide", String(i));
          const href = b.link && (/^(https?:\/\/|\/)/i.test(b.link)) ? b.link : "/";
          const alt = escapeHtml(b.alt || `Banner HOWELL ${i + 1}`);
          const src = escapeHtml(encodeAssetPath(b.image));
          slide.innerHTML = `<a href="${escapeHtml(href)}" class="hero-ed-link" draggable="false" aria-label="${alt}"><img src="${src}" alt="${alt}" class="hero-ed-img" width="1920" height="1080" draggable="false" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></a>`;
          if (scrim) stage.insertBefore(slide, scrim);
          else stage.appendChild(slide);
        });
      }
      if (tabsWrap) {
        tabsWrap.innerHTML = data.heroBanners
          .map((b, i) => {
            const label = escapeHtml(b.tabLabel || `Slide ${i + 1}`);
            return `<button type="button" class="hero-ed-tab${i === 0 ? " is-active" : ""}" role="tab" aria-selected="${i === 0}" data-ed-tab="${i}"><span class="hero-ed-tab-label">${label}</span></button>`;
          })
          .join("");
      }
      state.stageIndex = 0;
      initEditorialHero();
    }

    if (Array.isArray(data.offerBanners) && data.offerBanners.length > 0) {
      const cards = document.querySelectorAll("#penawaran-section .offer-card");
      cards.forEach((card, i) => {
        const b = data.offerBanners[i];
        if (!b) return;
        const img = card.querySelector(".offer-media img");
        if (img && b.image) {
          img.src = encodeAssetPath(b.image);
          if (b.alt) img.alt = b.alt;
        }
        const titleEl = card.querySelector(".offer-title");
        if (titleEl && b.title) titleEl.textContent = b.title;
        const descEl = card.querySelector(".offer-desc");
        if (descEl && b.desc) descEl.textContent = b.desc;
      });
    }

    if (Array.isArray(data.brandVideos)) {
      const videoGrid = document.getElementById("brand-story-media-grid") || document.querySelector("#brand-story-section .brand-story-media-grid");
      if (videoGrid) {
        const valid = data.brandVideos
          .map(v => {
            const rawEmbed = (v && v.embedUrl && /^https:\/\/(iframe\.mediadelivery\.net|www\.youtube(?:-nocookie)?\.com|drive\.google\.com)\//i.test(v.embedUrl))
              ? v.embedUrl
              : parseVideoEmbed(v && v.url);
            if (!rawEmbed) return null;
            return {
              title: v.title || "Video Brand HOWELL",
              embedUrl: enforceMutedEmbed(rawEmbed),
              orientation: v.orientation === "portrait" ? "portrait" : v.orientation === "banner" ? "banner" : "landscape"
            };
          })
          .filter(Boolean);

        if (valid.length === 0) {
          videoGrid.hidden = true;
          videoGrid.innerHTML = "";
        } else {
          videoGrid.hidden = false;
          videoGrid.classList.toggle("brand-story-media-grid--single", valid.length === 1);
          videoGrid.innerHTML = valid
            .map(v => {
              const cls = v.orientation === "portrait" ? "brand-story-video-frame--portrait" : v.orientation === "banner" ? "brand-story-video-frame--banner" : "brand-story-video-frame--landscape";
              return `<div class="brand-story-video-frame ${cls}"><iframe src="${escapeHtml(v.embedUrl)}" title="${escapeHtml(v.title)}" loading="lazy" allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;" allowfullscreen="true"></iframe></div>`;
            })
            .join("");
          bindMutedVideoPlayers(videoGrid);
        }
      }
    }
  }

  function bindMutedVideoPlayers(container) {
    if (!container) return;
    container.querySelectorAll("iframe").forEach(iframe => {
      if (iframe.dataset.hwMuteBound === "1") return;
      iframe.dataset.hwMuteBound = "1";
      const src = iframe.getAttribute("src") || "";

      if (/mediadelivery\.net/i.test(src)) {
        const sendMuteMsg = () => {
          try {
            iframe.contentWindow.postMessage(
              JSON.stringify({ context: "player.js", version: "0.0.11", method: "mute" }),
              "*"
            );
            iframe.contentWindow.postMessage(
              JSON.stringify({ context: "player.js", version: "0.0.11", method: "setVolume", value: 0 }),
              "*"
            );
          } catch {}
        };
        iframe.addEventListener("load", sendMuteMsg);

        let tries = 0;
        const attachPlayer = () => {
          if (window.playerjs && typeof window.playerjs.Player === "function") {
            try {
              const player = new window.playerjs.Player(iframe);
              player.on("ready", () => {
                try { player.mute(); } catch {}
                try { player.setVolume(0); } catch {}
                try { player.play(); } catch {}
              });
            } catch {}
            return;
          }
          if (tries < 15) {
            tries += 1;
            setTimeout(attachPlayer, 200);
          }
        };
        attachPlayer();
      } else if (/youtube(?:-nocookie)?\.com/i.test(src)) {
        iframe.addEventListener("load", () => {
          try {
            iframe.contentWindow.postMessage(
              JSON.stringify({ event: "command", func: "mute", args: [] }),
              "*"
            );
          } catch {}
        });
      }
    });
  }

  function enforceMutedEmbed(url) {
    try {
      const u = new URL(url);
      if (/mediadelivery\.net$/i.test(u.hostname)) {
        u.searchParams.set("muted", "true");
        u.searchParams.set("autoplay", "true");
        u.searchParams.set("loop", "true");
      } else if (/youtube(?:-nocookie)?\.com$/i.test(u.hostname)) {
        u.searchParams.set("mute", "1");
        u.searchParams.set("autoplay", "1");
        u.searchParams.set("enablejsapi", "1");
      }
      return u.toString();
    } catch {
      return url;
    }
  }

  function parseVideoEmbed(rawUrl) {
    let s = String(rawUrl || "").trim();
    if (!s) return "";
    const iframeSrc = s.match(/<iframe[^>]*\bsrc=["']([^"']+)["']/i);
    if (iframeSrc) s = iframeSrc[1].trim();
    const bunny =
      s.match(/^https?:\/\/(?:player|iframe)\.mediadelivery\.net\/(?:play|embed)\/([a-zA-Z0-9_-]+)\/([a-zA-Z0-9_-]+)/i) ||
      s.match(/^https?:\/\/video\.bunnycdn\.com\/play\/([a-zA-Z0-9_-]+)\/([a-zA-Z0-9_-]+)/i);
    if (bunny) {
      return `https://iframe.mediadelivery.net/embed/${bunny[1]}/${bunny[2]}?autoplay=true&loop=true&muted=true&preload=true&responsive=true`;
    }
    const ytMatch =
      s.match(/^https?:\/\/(?:www\.|m\.)?youtube\.com\/watch\?(?:[^#]*&)?v=([a-zA-Z0-9_-]{6,20})/i) ||
      s.match(/^https?:\/\/youtu\.be\/([a-zA-Z0-9_-]{6,20})/i) ||
      s.match(/^https?:\/\/(?:www\.|m\.)?youtube\.com\/(?:shorts|live)\/([a-zA-Z0-9_-]{6,20})/i) ||
      s.match(/^https?:\/\/(?:www\.|m\.)?youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{6,20})/i);
    if (ytMatch) {
      const id = ytMatch[1];
      return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&rel=0&playsinline=1`;
    }
    const gdMatch =
      s.match(/^https?:\/\/drive\.google\.com\/(?:u\/\d+\/)?file\/d\/([a-zA-Z0-9_-]{10,})/i) ||
      s.match(/^https?:\/\/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([a-zA-Z0-9_-]{10,})/i);
    if (gdMatch) {
      return `https://drive.google.com/file/d/${gdMatch[1]}/preview`;
    }
    return "";
  }

  function initEditorialHero() {
    const hero = document.getElementById("hero-editorial");
    const slides = Array.from(document.querySelectorAll(".hero-ed-slide"));
    const tabs = Array.from(document.querySelectorAll(".hero-ed-tab"));
    if (!hero || slides.length === 0) return;

    const goTo = idx => {
      const curSlides = Array.from(document.querySelectorAll(".hero-ed-slide"));
      const curTabs = Array.from(document.querySelectorAll(".hero-ed-tab"));
      if (curSlides.length === 0) return;
      state.stageIndex = (idx + curSlides.length) % curSlides.length;
      curSlides.forEach((s, i) => s.classList.toggle("is-active", i === state.stageIndex));
      curTabs.forEach((t, i) => {
        const active = i === state.stageIndex;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
    };

    tabs.forEach(t => t.addEventListener("click", () => goTo(Number(t.getAttribute("data-ed-tab")))));

    if (!heroControlsBound) {
      const prev = document.getElementById("hero-prev");
      const next = document.getElementById("hero-next");
      if (prev) prev.addEventListener("click", () => goTo(state.stageIndex - 1));
      if (next) next.addEventListener("click", () => goTo(state.stageIndex + 1));

      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        hero.addEventListener("mouseenter", () => (state.stagePaused = true));
        hero.addEventListener("mouseleave", () => (state.stagePaused = false));
        hero.addEventListener("focusin", () => (state.stagePaused = true));
        hero.addEventListener("focusout", () => (state.stagePaused = false));
      }

      // Mouse drag & touch swipe on hero banner stage
      const stage = document.getElementById("hero-editorial-stage");
      if (stage) {
        let isDragging = false;
        let didSwipe = false;
        let startX = 0;
        let startY = 0;
        let activePointerId = null;
        let swipeTriggeredInGesture = false;
        const SWIPE_THRESHOLD = 45;

        stage.addEventListener("dragstart", e => {
          e.preventDefault();
        });

        stage.addEventListener("pointerdown", e => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          isDragging = true;
          didSwipe = false;
          swipeTriggeredInGesture = false;
          startX = e.clientX;
          startY = e.clientY;
          activePointerId = e.pointerId;
          state.stagePaused = true;
          stage.classList.add("is-dragging");
        });

        stage.addEventListener("pointermove", e => {
          if (!isDragging || e.pointerId !== activePointerId) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (!swipeTriggeredInGesture && Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
            swipeTriggeredInGesture = true;
            didSwipe = true;
            if (dx <= -SWIPE_THRESHOLD) goTo(state.stageIndex + 1);
            else if (dx >= SWIPE_THRESHOLD) goTo(state.stageIndex - 1);
          }
        });

        const endDrag = e => {
          if (!isDragging) return;
          if (e && activePointerId !== null && e.pointerId !== activePointerId) return;
          if (e && !swipeTriggeredInGesture) {
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
              didSwipe = true;
              if (dx <= -SWIPE_THRESHOLD) goTo(state.stageIndex + 1);
              else if (dx >= SWIPE_THRESHOLD) goTo(state.stageIndex - 1);
            }
          }
          isDragging = false;
          activePointerId = null;
          stage.classList.remove("is-dragging");
          state.stagePaused = false;
        };

        stage.addEventListener("pointerup", endDrag);
        stage.addEventListener("pointercancel", endDrag);
        stage.addEventListener("pointerleave", e => {
          if (isDragging && e.pointerType === "mouse") endDrag(e);
        });

        stage.addEventListener(
          "click",
          e => {
            if (didSwipe) {
              e.preventDefault();
              e.stopPropagation();
              didSwipe = false;
            }
          },
          true
        );
      }

      heroControlsBound = true;
    }

    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && slides.length > 1) {
      heroTimer = setInterval(() => {
        if (!state.stagePaused && !document.hidden) goTo(state.stageIndex + 1);
      }, 6000);
    }
  }

  // ── Hero Products (4 Hero + 1 Slow Moving) & New Products ─────────────────
  function renderHeroAndNewSections() {
    const products = getProducts();

    const heroGrid = document.getElementById("hero-products-grid");
    if (heroGrid) {
      const items = getHeroShowcaseSlots()
        .map(slot => {
          const p = products.find(x => x.id === slot.id);
          return p ? { product: p, tag: slot.tag } : null;
        })
        .filter(Boolean);
      heroGrid.innerHTML = items.map(item => createProductCardHtml(item.product, { badgeLabel: item.tag })).join("");
    }

    const newGrid = document.getElementById("new-products-grid");
    if (newGrid) {
      const newItems = getNewProductIds().map(id => products.find(x => x.id === id)).filter(Boolean);
      newGrid.innerHTML = newItems.map(p => createProductCardHtml(p, { badgeLabel: "BARU", badgeVariant: "new" })).join("");
    }
  }

  // ── Catalog Filtering, Sorting & Pagination ───────────────────────────────
  function renderSpecChips() {
    const wrap = document.getElementById("catalog-spec-chips");
    if (!wrap) return;
    wrap.innerHTML = SPEC_FILTERS.map(sf => {
      const active = state.activeSpec === sf.id;
      return `<button type="button" class="spec-chip-btn${active ? " is-active" : ""}" data-filter-spec="${escapeHtml(sf.id)}" aria-pressed="${active}">${escapeHtml(sf.label)}</button>`;
    }).join("");
  }

  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    const specDef = state.activeSpec !== "all" ? SPEC_FILTERS.find(s => s.id === state.activeSpec) : null;
    let list = getProducts().filter(p => {
      if (state.activeCategory !== "all" && p.category !== state.activeCategory) return false;
      if (specDef && specDef.re) {
        const specHay = [p.name, p.sku, p.tagline, p.badge, p.summary, p.description, p.specs && JSON.stringify(p.specs)].join(" ");
        if (!specDef.re.test(specHay)) return false;
      }
      if (!q) return true;
      const hay = [p.name, p.sku, p.tagline, p.categoryName, p.summary, p.badge].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (state.sortBy === "sku") {
      list = [...list].sort((a, b) => (a.sku || "").localeCompare(b.sku || ""));
    } else if (state.sortBy === "name") {
      list = [...list].sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    } else if (state.sortBy === "price-asc") {
      list = [...list].sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (state.sortBy === "price-desc") {
      list = [...list].sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    const countEl = document.getElementById("catalog-count");
    const moreWrap = document.getElementById("catalog-load-more");
    const banner = document.getElementById("active-filter-banner");
    const bannerText = document.getElementById("active-filter-text");
    if (!grid) return;

    const d = window.howellGetDict ? window.howellGetDict() : null;
    const filtered = getFilteredProducts();
    if (countEl) countEl.textContent = d && d.ui ? d.ui.productsCount(filtered.length) : `${filtered.length} produk`;

    if (banner && bannerText) {
      const notes = [];
      if (state.activeCategory !== "all") {
        const cat = getCategories().find(c => c.id === state.activeCategory);
        if (cat) notes.push(`Kategori: ${cat.name}`);
      }
      if (state.activeSpec !== "all") {
        const sf = SPEC_FILTERS.find(s => s.id === state.activeSpec);
        if (sf) notes.push(`Spek: ${sf.label}`);
      }
      if (state.searchQuery.trim()) {
        notes.push(`Pencarian: "${state.searchQuery.trim()}"`);
      }
      if (notes.length > 0) {
        bannerText.textContent = `Filter aktif (${notes.join(" | ")}) - ${filtered.length} hasil ditemukan`;
        banner.classList.add("is-visible");
      } else {
        banner.classList.remove("is-visible");
      }
    }

    renderCategoryChips();
    renderSpecChips();

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="catalog-empty">
          <h3>${escapeHtml((d && d.ui && d.ui.emptyTitle) || "Produk tidak ditemukan")}</h3>
          <p>${escapeHtml((d && d.ui && d.ui.emptyDesc) || "Coba gunakan kata kunci lain atau pilih kategori berbeda untuk melihat koleksi HOWELL.")}</p>
          <button type="button" class="btn-primary-pill" id="empty-reset-btn">${escapeHtml((d && d.sections && d.sections.resetFilter) || "Reset Filter")}</button>
        </div>`;
      if (moreWrap) moreWrap.innerHTML = "";
      const resetBtn = document.getElementById("empty-reset-btn");
      if (resetBtn) resetBtn.addEventListener("click", resetFilters);
      return;
    }

    const pageSize = getPageSize();
    state.pageSize = pageSize;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (state.currentPage > totalPages) state.currentPage = totalPages;
    if (state.currentPage < 1) state.currentPage = 1;

    const startIdx = (state.currentPage - 1) * pageSize;
    const slice = filtered.slice(startIdx, startIdx + pageSize);
    grid.innerHTML = slice.map(p => createProductCardHtml(p)).join("");

    if (moreWrap) {
      if (totalPages <= 1) {
        moreWrap.innerHTML = "";
      } else {
        const windowSize = 5;
        let startPage = Math.max(1, state.currentPage - Math.floor(windowSize / 2));
        let endPage = startPage + windowSize - 1;
        if (endPage > totalPages) {
          endPage = totalPages;
          startPage = Math.max(1, endPage - windowSize + 1);
        }

        const btns = [];
        if (state.currentPage > 1) {
          btns.push(`<button type="button" class="catalog-page-btn catalog-page-btn--nav" data-page="${state.currentPage - 1}" aria-label="Halaman sebelumnya">Prev</button>`);
        }
        for (let p = startPage; p <= endPage; p++) {
          const active = p === state.currentPage;
          btns.push(`<button type="button" class="catalog-page-btn${active ? " is-active" : ""}" data-page="${p}"${active ? ' aria-current="page"' : ""} aria-label="Halaman ${p}">${p}</button>`);
        }
        if (state.currentPage < totalPages) {
          btns.push(`<button type="button" class="catalog-page-btn catalog-page-btn--nav" data-page="${state.currentPage + 1}" aria-label="Halaman berikutnya">Next</button>`);
        }

        moreWrap.innerHTML = `<nav class="catalog-pagination-list" aria-label="Navigasi halaman produk">${btns.join("")}</nav>`;
        moreWrap.querySelectorAll(".catalog-page-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            const next = Number(btn.getAttribute("data-page"));
            if (!next || next === state.currentPage) return;
            state.currentPage = next;
            renderCatalog();
            scrollToSection("#catalog-section");
          });
        });
      }
    }
  }

  function applyCategoryFilter(catId, shouldScroll, skipHistory) {
    state.activeCategory = catId || "all";
    state.currentPage = 1;
    closeDropdown();
    closeMobileDrawer();
    renderCatalog();
    if (!skipHistory) updateBrowserPath(categoryToPath(state.activeCategory), false);
    if (shouldScroll) scrollToSection("#catalog-section");
  }

  function resetFilters() {
    state.activeCategory = "all";
    state.activeSpec = "all";
    state.searchQuery = "";
    state.sortBy = "relevance";
    state.currentPage = 1;
    const headInput = document.getElementById("header-search-input");
    const mobInput = document.getElementById("mobile-search-input");
    const sortSelect = document.getElementById("catalog-sort-select");
    if (headInput) headInput.value = "";
    if (mobInput) mobInput.value = "";
    if (sortSelect) sortSelect.value = "relevance";
    renderCatalog();
  }

  // ── Quick-View Modal ──────────────────────────────────────────────────────
  let lastTriggerEl = null;

  function openProductModal(productId, triggerEl) {
    const product = getProducts().find(p => p.id === productId);
    const modal = document.getElementById("product-detail-modal");
    const dialog = document.getElementById("product-detail-dialog");
    if (!product || !modal || !dialog) return;

    lastTriggerEl = triggerEl || document.activeElement;
    const lengths = (product.variants && product.variants.lengths) || [];
    let activeVariant = lengths.length > 0 ? lengths[0] : "Standard";
    const getSku = () => (product.lengthSkuMap && product.lengthSkuMap[activeVariant]) || product.sku || "-";
    const getPrice = () => {
      if (product.lengthPriceMap && Number(product.lengthPriceMap[activeVariant]) > 0) {
        return Number(product.lengthPriceMap[activeVariant]);
      }
      if (activeVariant === "Standard" || lengths.length <= 1 || activeVariant === lengths[0]) {
        return Number(product.price || 0);
      }
      return null;
    };

    const specsRows = product.specs
      ? Object.entries(product.specs)
          .map(([k, v]) => `<tr><th scope="row">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
          .join("")
      : "";

    const variantHtml =
      lengths.length > 0
        ? `<div class="variant-group">
            <div class="variant-label">Pilih Panjang / Varian</div>
            <div class="variant-pills">
              ${lengths
                .map(
                  (len, idx) =>
                    `<button type="button" class="variant-pill ${idx === 0 ? "is-active" : ""}" data-variant="${escapeHtml(len)}">${escapeHtml(len)}</button>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    dialog.innerHTML = `
      <div class="modal-grid">
        <div class="modal-img-box">
          <img src="${encodeAssetPath(product.image)}" alt="${escapeHtml(product.name)}" width="380" height="380" onerror="this.src='assets/brand/howell-logo.png'">
        </div>
        <div>
          ${product.badge ? `<span class="modal-badge">${escapeHtml(product.badge)}</span>` : ""}
          <h2 class="modal-title" id="modal-product-title">${escapeHtml(product.name)}</h2>
          <div class="modal-sku">SKU: <span id="modal-sku-value">${escapeHtml(getSku())}</span> | ${escapeHtml(product.categoryName || "")}</div>
          <div class="modal-price" id="modal-price-value">${getPrice() !== null ? formatPrice(getPrice()) : "Konfirmasi Harga via WA"}</div>
          <p class="modal-desc">${escapeHtml(product.description || product.summary || "")}</p>
          ${variantHtml}
          ${specsRows ? `<table class="specs-table" aria-label="Spesifikasi produk"><tbody>${specsRows}</tbody></table>` : ""}
          <div class="modal-actions">
            <button type="button" class="btn-primary-pill" id="modal-add-inquiry-btn">+ Tambah ke Keranjang</button>
            <a href="/produk/${encodeURIComponent(product.id)}/" class="btn-dark-pill">Halaman Lengkap</a>
          </div>
          <p class="modal-hint">Klik di luar kotak atau tekan Esc untuk kembali.</p>
        </div>
      </div>`;

    dialog.querySelectorAll(".variant-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        activeVariant = btn.getAttribute("data-variant") || "Standard";
        dialog.querySelectorAll(".variant-pill").forEach(b => b.classList.toggle("is-active", b === btn));
        const skuEl = document.getElementById("modal-sku-value");
        if (skuEl) skuEl.textContent = getSku();
        const priceEl = document.getElementById("modal-price-value");
        if (priceEl) {
          const vp = getPrice();
          priceEl.textContent = vp !== null ? formatPrice(vp) : "Konfirmasi Harga via WA";
        }
      });
    });

    const addBtn = document.getElementById("modal-add-inquiry-btn");
    if (addBtn) {
      addBtn.addEventListener("click", () => addToInquiry(product.id, activeVariant, getSku(), getPrice()));
    }

    modal.classList.add("is-open");
    document.body.classList.add("modal-open");
    if (addBtn) addBtn.focus();
  }

  function closeProductModal() {
    const modal = document.getElementById("product-detail-modal");
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") lastTriggerEl.focus();
  }

  // ── Inquiry Drawer ────────────────────────────────────────────────────────
  function addToInquiry(productId, variant, skuOverride, unitPrice) {
    const product = getProducts().find(p => p.id === productId);
    if (!product) return;
    const v = variant || ((product.variants && product.variants.lengths && product.variants.lengths[0]) || "Standard");
    const sku = skuOverride || (product.lengthSkuMap && product.lengthSkuMap[v]) || product.sku || "-";
    const resolvedPrice =
      typeof unitPrice === "number" && unitPrice > 0
        ? unitPrice
        : unitPrice === null
          ? 0
          : (product.lengthPriceMap && Number(product.lengthPriceMap[v]) > 0
              ? Number(product.lengthPriceMap[v])
              : Number(product.price || 0));
    const existing = state.inquiry.find(item => item.id === product.id && item.variant === v);
    if (existing) {
      existing.qty += 1;
      if (resolvedPrice > 0) existing.price = resolvedPrice;
    } else {
      state.inquiry.push({ id: product.id, name: product.name, price: resolvedPrice, image: product.image, variant: v, sku, qty: 1 });
    }
    saveInquiry();
    showToast(`${product.name} (${v}) ditambahkan ke Keranjang`);
  }

  function updateInquiryBadges() {
    const totalQty = state.inquiry.reduce((s, item) => s + item.qty, 0);
    ["header-inquiry-count", "mobile-inquiry-count", "bottom-inquiry-count"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(totalQty);
    });
  }

  function renderInquiryDrawer() {
    const body = document.getElementById("inquiry-drawer-body");
    const footer = document.getElementById("inquiry-drawer-footer");
    if (!body || !footer) return;

    if (state.inquiry.length === 0) {
      body.innerHTML = `<div class="drawer-empty"><p>Keranjang Anda masih kosong.</p><p style="margin-top:8px;font-size:13px;">Pilih produk lalu klik tombol Keranjang untuk mengirim pesanan atau pertanyaan sekaligus lewat WhatsApp.</p></div>`;
      footer.innerHTML = `<button type="button" class="btn-outline-pill" id="inquiry-browse-btn">Lihat Produk</button>`;
      document.getElementById("inquiry-browse-btn").addEventListener("click", () => {
        closeInquiryDrawer();
        scrollToSection("#catalog-section");
      });
      return;
    }

    body.innerHTML = state.inquiry
      .map(
        (item, idx) => `
        <div class="inquiry-item">
          <img src="${encodeAssetPath(item.image)}" alt="${escapeHtml(item.name)}" width="60" height="60" onerror="this.src='assets/brand/howell-logo.png'">
          <div class="inquiry-item-info">
            <div class="inquiry-item-name">${escapeHtml(item.name)}</div>
            <div class="inquiry-item-meta">SKU: ${escapeHtml(item.sku)} | ${escapeHtml(item.variant)} | ${item.price > 0 ? formatPrice(item.price) : "Konfirmasi WA"}</div>
            <div class="qty-row">
              <button type="button" class="qty-btn" data-qty-idx="${idx}" data-qty-delta="-1" aria-label="Kurangi jumlah">-</button>
              <span aria-label="Jumlah">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-idx="${idx}" data-qty-delta="1" aria-label="Tambah jumlah">+</button>
              <button type="button" class="qty-remove" data-remove-idx="${idx}">Hapus</button>
            </div>
          </div>
        </div>`
      )
      .join("");

    const total = state.inquiry.reduce((s, item) => s + item.price * item.qty, 0);
    const hasTbd = state.inquiry.some(item => !item.price || item.price <= 0);
    const totalLabel = hasTbd ? (total > 0 ? `${formatPrice(total)} + Konfirmasi WA` : "Konfirmasi WA") : formatPrice(total);
    const waLines = state.inquiry.map(
      (item, i) => `${i + 1}. ${item.name} (SKU: ${item.sku}, Varian: ${item.variant}) x${item.qty} - ${item.price > 0 ? formatPrice(item.price * item.qty) : "Konfirmasi harga via WA"}`
    );
    const waText = `Halo HOWELL, saya ingin menanyakan stok dan penawaran untuk produk berikut:\n\n${waLines.join("\n")}\n\nEstimasi total: ${totalLabel}`;

    footer.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-weight:800;font-size:15px;color:#111318;">
        <span>Estimasi Total</span>
        <span>${escapeHtml(totalLabel)}</span>
      </div>
      <a href="https://wa.me/${WA_CS_NUMBER}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" class="btn-primary-pill" style="width:100%;">Kirim Semua ke WhatsApp</a>
      <button type="button" class="btn-outline-pill" id="inquiry-clear-btn" style="width:100%;">Kosongkan Daftar</button>`;

    body.querySelectorAll("[data-qty-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-qty-idx"));
        const delta = Number(btn.getAttribute("data-qty-delta"));
        if (!state.inquiry[idx]) return;
        state.inquiry[idx].qty += delta;
        if (state.inquiry[idx].qty <= 0) state.inquiry.splice(idx, 1);
        saveInquiry();
        renderInquiryDrawer();
      });
    });

    body.querySelectorAll("[data-remove-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.inquiry.splice(Number(btn.getAttribute("data-remove-idx")), 1);
        saveInquiry();
        renderInquiryDrawer();
      });
    });

    const clearBtn = document.getElementById("inquiry-clear-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.inquiry = [];
        saveInquiry();
        renderInquiryDrawer();
      });
    }
  }

  function openInquiryDrawer() {
    renderInquiryDrawer();
    document.getElementById("inquiry-backdrop").classList.add("is-open");
    document.getElementById("inquiry-drawer").classList.add("is-open");
    document.body.classList.add("modal-open");
  }

  function closeInquiryDrawer() {
    document.getElementById("inquiry-backdrop").classList.remove("is-open");
    document.getElementById("inquiry-drawer").classList.remove("is-open");
    if (!document.getElementById("product-detail-modal").classList.contains("is-open")) {
      document.body.classList.remove("modal-open");
    }
  }

  function closeDropdown() {
    document.querySelectorAll(".nav-dropdown-item.is-open").forEach(item => {
      item.classList.remove("is-open");
      const btn = item.querySelector(".nav-dropdown-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function openMobileDrawer() {
    document.getElementById("mobile-drawer-backdrop").classList.add("is-open");
    document.getElementById("mobile-drawer").classList.add("is-open");
    document.getElementById("mobile-menu-trigger").setAttribute("aria-expanded", "true");
    document.body.classList.add("modal-open");
  }

  function closeMobileDrawer() {
    document.getElementById("mobile-drawer-backdrop").classList.remove("is-open");
    document.getElementById("mobile-drawer").classList.remove("is-open");
    document.getElementById("mobile-menu-trigger").setAttribute("aria-expanded", "false");
    if (!document.getElementById("product-detail-modal").classList.contains("is-open")) {
      document.body.classList.remove("modal-open");
    }
  }

  // ── Events ────────────────────────────────────────────────────────────────
  function initSearchAutocomplete(formEl, inputEl) {
    if (!formEl || !inputEl) return;
    const box = document.createElement("div");
    box.className = "search-suggest";
    box.setAttribute("role", "listbox");
    box.hidden = true;
    formEl.appendChild(box);

    let activeIdx = -1;

    function getMatches(raw) {
      const q = raw.trim().toLowerCase();
      if (!q) return { total: 0, items: [] };
      const scored = [];
      for (const p of getProducts()) {
        const sku = String(p.sku || "").toLowerCase();
        const name = String(p.name || "").toLowerCase();
        const tag = `${p.tagline || ""} ${p.categoryName || ""} ${p.badge || ""}`.toLowerCase();
        let score = 0;
        if (sku === q) score = 100;
        else if (sku.startsWith(q)) score = 80;
        else if (name.startsWith(q)) score = 70;
        else if (sku.includes(q)) score = 60;
        else if (name.includes(q)) score = 50;
        else if (tag.includes(q)) score = 25;
        if (score > 0) scored.push({ p, score });
      }
      scored.sort((a, b) => b.score - a.score || (a.p.name || "").localeCompare(b.p.name || ""));
      return { total: scored.length, items: scored.slice(0, 6).map(x => x.p) };
    }

    function close() {
      box.hidden = true;
      box.innerHTML = "";
      activeIdx = -1;
    }

    function updateHighlight(els) {
      els.forEach((el, i) => el.classList.toggle("is-highlighted", i === activeIdx));
    }

    function render() {
      const raw = inputEl.value;
      if (!raw.trim()) {
        close();
        return;
      }
      const { total, items } = getMatches(raw);
      activeIdx = -1;
      if (total === 0) {
        box.innerHTML = `<div class="search-suggest-empty">Tidak ada produk cocok untuk "${escapeHtml(raw.trim())}"</div>`;
        box.hidden = false;
        return;
      }
      const listHtml = items
        .map(p => {
          const img = encodeAssetPath(p.image);
          const url = `/produk/${encodeURIComponent(p.id)}/`;
          return `
            <a href="${url}" class="search-suggest-item" role="option">
              <img src="${img}" alt="" class="search-suggest-thumb" width="44" height="44" loading="lazy" onerror="this.src='assets/brand/howell-logo.png'">
              <span class="search-suggest-info">
                <span class="search-suggest-name">${escapeHtml(p.name)}</span>
                <span class="search-suggest-meta">SKU: ${escapeHtml(p.sku || "-")} | ${escapeHtml(formatPrice(p.price))}</span>
              </span>
            </a>`;
        })
        .join("");
      const moreHtml = `<button type="button" class="search-suggest-all">Lihat semua ${total} hasil untuk "${escapeHtml(raw.trim())}"</button>`;
      box.innerHTML = listHtml + moreHtml;
      box.hidden = false;

      const allBtn = box.querySelector(".search-suggest-all");
      if (allBtn) {
        allBtn.addEventListener("click", () => {
          state.searchQuery = raw;
          state.currentPage = 1;
          close();
          renderCatalog();
          scrollToSection("#catalog-section");
        });
      }
    }

    inputEl.addEventListener("input", render);
    inputEl.addEventListener("focus", () => {
      if (inputEl.value.trim()) render();
    });
    inputEl.addEventListener("keydown", e => {
      if (box.hidden) return;
      const els = Array.from(box.querySelectorAll(".search-suggest-item, .search-suggest-all"));
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (els.length === 0) return;
        activeIdx = (activeIdx + 1) % els.length;
        updateHighlight(els);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (els.length === 0) return;
        activeIdx = (activeIdx - 1 + els.length) % els.length;
        updateHighlight(els);
      } else if (e.key === "Enter" && activeIdx >= 0 && els[activeIdx]) {
        e.preventDefault();
        els[activeIdx].click();
      } else if (e.key === "Escape") {
        close();
      }
    });
    formEl.addEventListener("submit", close);
    document.addEventListener("click", e => {
      if (!formEl.contains(e.target)) close();
    });
  }

  function bindEvents() {
    document.addEventListener("click", e => {
      const catBtn = e.target.closest("[data-filter-category]");
      if (catBtn) {
        applyCategoryFilter(catBtn.getAttribute("data-filter-category"), catBtn.getAttribute("data-no-scroll") !== "true");
        return;
      }

      const specBtn = e.target.closest("[data-filter-spec]");
      if (specBtn) {
        const nextSpec = specBtn.getAttribute("data-filter-spec") || "all";
        state.activeSpec = state.activeSpec === nextSpec ? "all" : nextSpec;
        state.currentPage = 1;
        renderCatalog();
        return;
      }

      const routeLink = e.target.closest("a[href]");
      if (routeLink && !routeLink.hasAttribute("target") && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        const href = routeLink.getAttribute("href") || "";
        if (href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/katalog-pdf/") && !href.startsWith("/produk/")) {
          const cleanPath = normalizePath(href.split("?")[0]);
          if (Object.prototype.hasOwnProperty.call(SECTION_ROUTES, cleanPath) || cleanPath.startsWith("/kategori/")) {
            e.preventDefault();
            closeDropdown();
            closeMobileDrawer();
            updateBrowserPath(cleanPath, false);
            applyRouteFromPath(cleanPath, true);
            return;
          }
        }
        if (href === "/produk/") {
          e.preventDefault();
          closeDropdown();
          closeMobileDrawer();
          updateBrowserPath("/produk/", false);
          applyRouteFromPath("/produk/", true);
          return;
        }
      }

      const prodBtn = e.target.closest("[data-open-product]");
      if (prodBtn) {
        openProductModal(prodBtn.getAttribute("data-open-product"), prodBtn);
        return;
      }

      const addBtn = e.target.closest("[data-add-inquiry]");
      if (addBtn) {
        addToInquiry(addBtn.getAttribute("data-add-inquiry"));
        return;
      }

      const scrollBtn = e.target.closest("[data-scroll-target]");
      if (scrollBtn) {
        scrollToSection(scrollBtn.getAttribute("data-scroll-target"));
        return;
      }

      if (!e.target.closest(".nav-dropdown-item")) closeDropdown();
    });

    document.querySelectorAll(".nav-dropdown-trigger").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const item = btn.closest(".nav-dropdown-item");
        if (!item) return;
        const willOpen = !item.classList.contains("is-open");
        closeDropdown();
        if (willOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    // Search: NO auto-scroll on focus/click; typing filters live; submit scrolls to catalog
    const headForm = document.getElementById("header-search-form");
    const headInput = document.getElementById("header-search-input");
    const mobForm = document.getElementById("mobile-search-form");
    const mobInput = document.getElementById("mobile-search-input");

    let searchTimer = null;
    const syncSearch = val => {
      state.searchQuery = val;
      state.currentPage = 1;
      if (headInput && document.activeElement !== headInput) headInput.value = val;
      if (mobInput && document.activeElement !== mobInput) mobInput.value = val;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(renderCatalog, 150);
    };

    if (headInput) headInput.addEventListener("input", () => syncSearch(headInput.value));
    if (mobInput) mobInput.addEventListener("input", () => syncSearch(mobInput.value));

    initSearchAutocomplete(headForm, headInput);
    initSearchAutocomplete(mobForm, mobInput);

    if (headForm) {
      headForm.addEventListener("submit", e => {
        e.preventDefault();
        state.searchQuery = headInput ? headInput.value : "";
        state.currentPage = 1;
        renderCatalog();
        scrollToSection("#catalog-section");
      });
    }

    if (mobForm) {
      mobForm.addEventListener("submit", e => {
        e.preventDefault();
        state.searchQuery = mobInput ? mobInput.value : "";
        state.currentPage = 1;
        renderCatalog();
        scrollToSection("#catalog-section");
      });
    }

    const sortSelect = document.getElementById("catalog-sort-select");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sortBy = sortSelect.value;
        renderCatalog();
      });
    }
    const clearBtn = document.getElementById("clear-filter-btn");
    if (clearBtn) clearBtn.addEventListener("click", resetFilters);

    const modal = document.getElementById("product-detail-modal");
    if (modal) modal.addEventListener("click", e => { if (e.target === modal) closeProductModal(); });

    ["open-inquiry-btn", "mobile-inquiry-trigger", "mobile-tab-inquiry"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", openInquiryDrawer);
    });
    document.getElementById("close-inquiry-btn").addEventListener("click", closeInquiryDrawer);
    document.getElementById("inquiry-backdrop").addEventListener("click", closeInquiryDrawer);

    ["mobile-menu-trigger", "mobile-tab-menu"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", openMobileDrawer);
    });
    document.getElementById("close-mobile-drawer-btn").addEventListener("click", closeMobileDrawer);
    document.getElementById("mobile-drawer-backdrop").addEventListener("click", closeMobileDrawer);
    document.querySelectorAll(".mobile-nav-link").forEach(a => a.addEventListener("click", closeMobileDrawer));

    const waForm = document.getElementById("footer-wa-form");
    const waInput = document.getElementById("footer-wa-input");
    if (waForm && waInput) {
      waForm.addEventListener("submit", e => {
        e.preventDefault();
        const text = waInput.value.trim();
        const msg = text
          ? `Halo HOWELL, saya ingin berkonsultasi mengenai: ${text}`
          : "Halo HOWELL, saya ingin berkonsultasi mengenai produk kabel dan konektivitas.";
        window.open(`https://wa.me/${WA_CS_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
        showToast("Membuka WhatsApp CS HOWELL...");
      });
    }

    const contactForm = document.getElementById("customer-contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", e => {
        e.preventDefault();
        const name = (document.getElementById("cf-name")?.value || "").trim();
        const phone = (document.getElementById("cf-phone")?.value || "").trim();
        const email = (document.getElementById("cf-email")?.value || "").trim();
        const topic = (document.getElementById("cf-topic")?.value || "Pertanyaan Produk").trim();
        const message = (document.getElementById("cf-message")?.value || "").trim();
        if (!name || !phone || !message) {
          showToast("Mohon lengkapi nama, nomor WhatsApp, dan pesan.");
          return;
        }
        const targetWa = topic.includes("B2B") ? WA_B2B_NUMBER : WA_CS_NUMBER;
        const lines = [
          "Halo HOWELL Indonesia,",
          `Nama: ${name}`,
          `WhatsApp: ${phone}`,
          ...(email ? [`Email: ${email}`] : []),
          `Keperluan: ${topic}`,
          `Pesan: ${message}`
        ];
        window.open(`https://wa.me/${targetWa}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
        showToast("Pesan siap dikirim via WhatsApp!");
        contactForm.reset();
      });
    }

    const header = document.getElementById("site-header");
    const backBtn = document.getElementById("back-to-top-btn");
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (header) header.classList.toggle("is-scrolled", y > 40);
        if (backBtn) backBtn.classList.toggle("is-visible", y > 420);
      },
      { passive: true }
    );
    if (backBtn) backBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeProductModal();
        closeInquiryDrawer();
        closeMobileDrawer();
        closeDropdown();
      }
    });
  }

  function cleanupLegacyCache() {
    try {
      ["howell_cart", "howell_wishlist", "howell_v1_cache", "howell_inquiry"].forEach(k => localStorage.removeItem(k));
    } catch {}
    if ("serviceWorker" in navigator && typeof navigator.serviceWorker.getRegistrations === "function") {
      navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister())).catch(() => {});
    }
    if ("caches" in window && typeof caches.keys === "function") {
      caches.keys().then(keys => keys.forEach(k => caches.delete(k))).catch(() => {});
    }
  }

  function init() {
    cleanupLegacyCache();
    renderCategoryMenus();
    if (window.HOWELL_CMS_DATA) {
      applyCmsBanners(window.HOWELL_CMS_DATA);
    } else {
      initEditorialHero();
      bindMutedVideoPlayers(document.getElementById("brand-story-media-grid"));
    }
    renderHeroAndNewSections();

    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("category");
    const paramQ = params.get("q");
    if (paramCat) {
      state.activeCategory = paramCat;
      updateBrowserPath(categoryToPath(paramCat), true);
    }
    if (paramQ) {
      state.searchQuery = paramQ;
      const headInput = document.getElementById("header-search-input");
      const mobInput = document.getElementById("mobile-search-input");
      if (headInput) headInput.value = paramQ;
      if (mobInput) mobInput.value = paramQ;
    }

    if (!paramCat && window.location.hash && HASH_TO_PATH[window.location.hash]) {
      updateBrowserPath(HASH_TO_PATH[window.location.hash], true);
    }

    renderCatalog();
    updateInquiryBadges();
    bindEvents();

    window.addEventListener("howell:langchange", () => {
      renderCategoryMenus();
      renderHeroAndNewSections();
      renderCatalog();
      renderInquiryDrawer();
    });

    window.addEventListener("howell:cmsupdate", e => {
      applyCmsBanners(e.detail);
      renderCategoryMenus();
      renderHeroAndNewSections();
      renderCatalog();
    });

    window.addEventListener("popstate", () => {
      applyRouteFromPath(window.location.pathname, true);
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const nextSize = getPageSize();
        if (nextSize !== state.pageSize) {
          state.pageSize = nextSize;
          renderCatalog();
        }
      }, 200);
    }, { passive: true });

    const initialNorm = normalizePath(window.location.pathname);
    if (initialNorm !== "/" && !paramQ) {
      applyRouteFromPath(initialNorm, false);
    } else if (paramCat || paramQ) {
      setTimeout(() => scrollToSection("#catalog-section"), 120);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
