/* ==========================================================================
   HOWELL INDONESIA - DEDICATED PRODUCT DETAIL PAGE CONTROLLER (Cabletime-style)
   Uses real HOWELL_CATEGORIES, HOWELL_PRODUCTS & HOWELL_SKU_CARTON
   ========================================================================== */

(function () {
  "use strict";

  const WA_CS_NUMBER = "6281188031976";
  const WA_B2B_NUMBER = "6281188031976";
  const STORAGE_KEY = "howell_v2_inquiry";

  let state = {
    product: null,
    variant: "Standard",
    qty: 1,
    activeImgIdx: 0,
    gallery: [],
    inquiry: loadInquiry()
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

  function getCurrentSku() {
    const p = state.product;
    if (!p) return "-";
    if (p.lengthSkuMap && p.lengthSkuMap[state.variant]) return p.lengthSkuMap[state.variant];
    return p.sku || "-";
  }

  function getCurrentPrice() {
    const p = state.product;
    if (!p) return 0;
    const lengths = (p.variants && p.variants.lengths) || [];
    if (p.lengthPriceMap && Number(p.lengthPriceMap[state.variant]) > 0) {
      return Number(p.lengthPriceMap[state.variant]);
    }
    if (state.variant === "Standard" || lengths.length <= 1 || state.variant === lengths[0]) {
      return Number(p.price || 0);
    }
    return null;
  }

  function getCartonQty(sku) {
    if (typeof HOWELL_SKU_CARTON === "undefined" || !sku) return null;
    const val = HOWELL_SKU_CARTON[sku];
    return val && val !== "0" ? val : null;
  }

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

  function categoryToPath(catId) {
    if (!catId || catId === "all") return "/produk/";
    return `/kategori/${CATEGORY_SLUGS[catId] || catId}/`;
  }

  // ── Menus & Navigation ────────────────────────────────────────────────────
  function renderMenus() {
    const cats = getCategories();

    const mobileCats = document.getElementById("mobile-category-list");
    if (mobileCats) {
      mobileCats.innerHTML = cats
        .map(
          cat => {
            const cName = window.howellCatName ? window.howellCatName(cat.id, cat.name) : cat.name;
            return `<li><a href="${categoryToPath(cat.id)}" class="cat-sidebar-btn"><span>${escapeHtml(cName)}</span></a></li>`;
          }
        )
        .join("");
    }

    const footerList = document.getElementById("footer-category-links");
    if (footerList) {
      footerList.innerHTML = cats
        .slice(0, 6)
        .map(
          cat => {
            const cName = window.howellCatName ? window.howellCatName(cat.id, cat.name) : cat.name;
            return `<li><a href="${categoryToPath(cat.id)}" class="footer-link">${escapeHtml(cName)}</a></li>`;
          }
        )
        .join("");
    }
  }

  // ── PDP Rendering ─────────────────────────────────────────────────────────
  function renderProductPage() {
    const products = getProducts();
    const pathMatch = window.location.pathname.match(/^\/produk\/([^/]+)\/?$/);
    const params = new URLSearchParams(window.location.search);
    const reqId = (pathMatch && decodeURIComponent(pathMatch[1])) || params.get("id");
    const matched = reqId ? products.find(p => p.id === reqId) : null;
    if (reqId && !matched && !window.HOWELL_CMS_READY) {
      return;
    }
    const product = matched || products[0];
    if (!product) return;

    const canonicalUrl = `https://howellcable.com/produk/${encodeURIComponent(product.id)}/`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.href = canonicalUrl;

    state.product = product;
    const lengths = (product.variants && product.variants.lengths) || [];
    state.variant = lengths.length > 0 ? lengths[0] : "Standard";
    state.qty = 1;
    state.activeImgIdx = 0;

    // Only display genuine photo(s) belonging to this exact product (never mix in other banners)
    const ownImages = [];
    if (product.image) ownImages.push(product.image);
    const extraList = Array.isArray(product.gallery) ? product.gallery : (Array.isArray(product.images) ? product.images : []);
    for (const img of extraList) {
      if (img && !ownImages.includes(img)) ownImages.push(img);
    }
    state.gallery = ownImages.map((src, idx) => ({ src, isCover: idx > 0 }));

    const pageTitle = `${product.name} | HOWELL Indonesia`;
    const pageDesc = String(product.summary || product.description || `${product.name} resmi PT Howell Niaga Indonesia bergaransi resmi 12 & 24 bulan.`).slice(0, 180);
    const rawImg = ownImages[0] || "assets/banners/og-share.jpg";
    const absImg = /^https?:\/\//i.test(rawImg)
      ? rawImg
      : `https://howellcable.com/${encodeAssetPath(rawImg).replace(/^\/+/, "")}`;

    document.title = pageTitle;

    const setMetaProp = (attr, key, val) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", val);
    };
    setMetaProp("name", "description", pageDesc);
    setMetaProp("property", "og:title", pageTitle);
    setMetaProp("property", "og:description", pageDesc);
    setMetaProp("property", "og:url", canonicalUrl);
    setMetaProp("property", "og:image", absImg);
    setMetaProp("name", "twitter:title", pageTitle);
    setMetaProp("name", "twitter:description", pageDesc);
    setMetaProp("name", "twitter:image", absImg);

    const ldData = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      sku: product.sku || product.id,
      image: [absImg],
      description: String(product.description || product.summary || pageDesc),
      brand: {
        "@type": "Brand",
        name: "HOWELL"
      },
      offers: {
        "@type": "Offer",
        url: canonicalUrl,
        priceCurrency: "IDR",
        price: Math.round(Number(product.price || 0)),
        availability: "https://schema.org/InStock",
        seller: {
          "@type": "Organization",
          name: "PT Howell Niaga Indonesia"
        }
      }
    };
    let ldEl = document.getElementById("pdp-product-ldjson");
    if (!ldEl) {
      ldEl = document.createElement("script");
      ldEl.type = "application/ld+json";
      ldEl.id = "pdp-product-ldjson";
      document.head.appendChild(ldEl);
    }
    ldEl.textContent = JSON.stringify(ldData);

    // Breadcrumb
    const bc = document.getElementById("pdp-breadcrumb");
    const d = window.howellGetDict ? window.howellGetDict() : null;
    const pbcHome = (d && d.mobile && d.mobile.home) || "Beranda";
    const pbcProd = (d && d.mobile && d.mobile.products) || "Produk";
    const pbcCat = window.howellCatName ? window.howellCatName(product.category, product.categoryName || "Produk") : (product.categoryName || "Produk");
    if (bc) {
      bc.innerHTML = `
        <a href="/">${escapeHtml(pbcHome)}</a>
        <span aria-hidden="true">/</span>
        <a href="/produk/">${escapeHtml(pbcProd)}</a>
        <span aria-hidden="true">/</span>
        <a href="${categoryToPath(product.category)}">${escapeHtml(pbcCat)}</a>
        <span aria-hidden="true">/</span>
        <span class="pdp-bc-current">${escapeHtml(product.name)}</span>`;
    }

    const moreLink = document.getElementById("pdp-more-link");
    if (moreLink) {
      moreLink.href = categoryToPath(product.category);
    }

    // Main PDP Hero
    const hero = document.getElementById("pdp-hero");
    if (hero) {
      const hasMultiplePhotos = state.gallery.length > 1;
      const thumbsHtml = hasMultiplePhotos
        ? state.gallery
            .map(
              (item, i) => `
          <button type="button" class="pdp-thumb ${i === 0 ? "is-active" : ""} ${item.isCover ? "is-cover" : ""}" data-thumb-idx="${i}" aria-label="Lihat gambar ${i + 1}">
            <img src="${encodeAssetPath(item.src)}" alt="${escapeHtml(product.name)} tampilan ${i + 1}" width="78" height="78" onerror="this.src='assets/brand/howell-logo.png'">
          </button>`
            )
            .join("")
        : "";

      const variantHtml =
        lengths.length > 0
          ? `<div class="pdp-variant-block">
              <div class="pdp-variant-label">Panjang / Varian: <span id="pdp-variant-selected" style="font-weight:500;color:#555555;">${escapeHtml(state.variant)}</span></div>
              <div class="pdp-variant-grid">
                ${lengths
                  .map(
                    (len, i) =>
                      `<button type="button" class="pdp-variant-btn ${i === 0 ? "is-active" : ""}" data-variant="${escapeHtml(len)}">${escapeHtml(len)}</button>`
                  )
                  .join("")}
              </div>
            </div>`
          : "";

      const carton = getCartonQty(getCurrentSku());

      hero.innerHTML = `
        <div class="pdp-gallery ${hasMultiplePhotos ? "" : "pdp-gallery--single"}">
          ${hasMultiplePhotos ? `<div class="pdp-thumbs" id="pdp-thumbs">${thumbsHtml}</div>` : ""}
          <div class="pdp-main-media" id="pdp-main-media">
            <img id="pdp-main-img" src="${encodeAssetPath(product.image)}" alt="${escapeHtml(product.name)}" width="580" height="580" fetchpriority="high" onerror="this.src='assets/brand/howell-logo.png'">
            <button type="button" class="pdp-zoom-btn" id="pdp-zoom-trigger" aria-label="Perbesar gambar produk" title="Perbesar gambar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            </button>
          </div>
        </div>

        <div class="pdp-info">
          ${product.badge ? `<span class="pdp-badge">${escapeHtml(product.badge)}</span>` : ""}
          <h1 class="pdp-title">${escapeHtml(product.name)}</h1>
          <div class="pdp-meta-row">
            <span>SKU: <strong id="pdp-sku-val">${escapeHtml(getCurrentSku())}</strong></span>
            <span>Kategori: <strong>${escapeHtml(product.categoryName || "-")}</strong></span>
            <span id="pdp-carton-wrap" ${carton ? "" : 'style="display:none;"'}>Isi/Karton: <strong id="pdp-carton-val">${carton ? `${escapeHtml(carton)} pcs` : ""}</strong></span>
          </div>
          <div class="pdp-price" id="pdp-price-val">${getCurrentPrice() !== null ? formatPrice(getCurrentPrice()) : "Konfirmasi Harga via WhatsApp"}</div>
          <div class="pdp-price-note" id="pdp-price-note"></div>
          <p class="pdp-description">${escapeHtml(product.description || product.summary || "")}</p>

          ${variantHtml}

          <div class="pdp-share-row">
            <button type="button" class="pdp-share-btn" id="pdp-share-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              <span>Bagikan Produk</span>
            </button>
          </div>

          <div class="pdp-cta-stack">
            <div class="pdp-cta-row">
              <div class="pdp-qty-stepper" aria-label="Pilih jumlah produk">
                <button type="button" class="pdp-qty-btn" id="pdp-qty-minus" aria-label="Kurangi jumlah">-</button>
                <span class="pdp-qty-value" id="pdp-qty-val">1</span>
                <button type="button" class="pdp-qty-btn" id="pdp-qty-plus" aria-label="Tambah jumlah">+</button>
              </div>
              <button type="button" class="pdp-btn-black" id="pdp-add-inquiry">Tambahkan Ke Keranjang</button>
            </div>
            <a href="#" target="_blank" rel="noopener noreferrer" class="pdp-btn-yellow" id="pdp-wa-now">Beli / Tanya via WhatsApp</a>
          </div>

          ${buildMarketplaceLinksHtml(product)}

          <div class="pdp-utility-links">
            <a href="/katalog-pdf/" class="pdp-utility-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              <span>Lihat Katalog PDF (Qty/Karton)</span>
            </a>
            <a href="https://wa.me/${WA_B2B_NUMBER}?text=${encodeURIComponent(`Halo Sales B2B Howell, saya ingin penawaran proyek untuk ${product.name}.`)}" target="_blank" rel="noopener noreferrer" class="pdp-utility-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              <span>Konsultasi Sales B2B</span>
            </a>
          </div>
        </div>`;

      syncDynamicMeta();
      bindPdpInteractions();
    }

    // Tabs Content
    const descPanel = document.getElementById("tab-panel-desc");
    if (descPanel) {
      descPanel.innerHTML = `
        <p style="font-weight:700;color:#111111;margin-bottom:8px;">${escapeHtml(product.name)}</p>
        ${product.tagline ? `<p style="color:#555555;margin-bottom:12px;">${escapeHtml(product.tagline)}</p>` : ""}
        <p>${escapeHtml(product.description || product.summary || "Produk konektivitas resmi dari PT Howell Niaga Indonesia.")}</p>`;
    }

    const specsPanel = document.getElementById("tab-panel-specs");
    if (specsPanel) {
      const entries = product.specs ? Object.entries(product.specs) : [];
      const rows = entries
        .map(([k, v]) => `<tr><th scope="row">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
        .join("");
      const colors = product.variants && product.variants.colors ? product.variants.colors.join(", ") : "";
      const extraRows =
        (colors ? `<tr><th scope="row">Warna</th><td>${escapeHtml(colors)}</td></tr>` : "") +
        `<tr><th scope="row">Kategori</th><td>${escapeHtml(product.categoryName || "-")}</td></tr>`;
      specsPanel.innerHTML = `<table class="specs-table" aria-label="Tabel spesifikasi produk"><tbody>${rows}${extraRows}</tbody></table>`;
    }

    // Related Products
    const relatedGrid = document.getElementById("pdp-related-grid");
    if (relatedGrid) {
      const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 6);
      const fallback = related.length >= 4 ? related : [...related, ...products.filter(p => p.id !== product.id && p.category !== product.category).slice(0, 6 - related.length)];
      relatedGrid.innerHTML = fallback.map(createProductCardHtml).join("");
    }
  }

  function buildMarketplaceLinksHtml(product) {
    const mp = product && product.marketplaceLinks && typeof product.marketplaceLinks === "object" ? product.marketplaceLinks : null;
    if (!mp) return "";
    const channels = [
      { key: "shopee", label: "Shopee", cls: "pdp-mp-btn--shopee" },
      { key: "tokopedia", label: "Tokopedia", cls: "pdp-mp-btn--tokopedia" },
      { key: "tiktok", label: "TikTok Shop", cls: "pdp-mp-btn--tiktok" }
    ].filter(c => typeof mp[c.key] === "string" && /^https?:\/\//i.test(mp[c.key].trim()));
    if (channels.length === 0) return "";
    const lang = (document.documentElement.lang || "id").toLowerCase();
    const heading =
      lang.startsWith("en")
        ? "Buy directly on Official Store"
        : lang.startsWith("zh")
          ? "前往官方店铺直接购买"
          : "Beli langsung di Official Store";
    const buttons = channels
      .map(
        c =>
          `<a href="${escapeHtml(mp[c.key].trim())}" target="_blank" rel="noopener noreferrer" class="pdp-mp-btn ${c.cls}">${escapeHtml(c.label)}</a>`
      )
      .join("");
    return `
      <div class="pdp-marketplace-box">
        <div class="pdp-marketplace-label">${escapeHtml(heading)}</div>
        <div class="pdp-mp-links">${buttons}</div>
      </div>`;
  }

  function createProductCardHtml(product) {
    const url = `/produk/${encodeURIComponent(product.id)}/`;
    const imgSrc = encodeAssetPath(product.image);
    const safeName = escapeHtml(product.name);
    const safeSku = escapeHtml(product.sku || "-");
    const safeId = escapeHtml(product.id);
    const d = window.howellGetDict ? window.howellGetDict() : null;
    const detailLbl = (d && d.ui && d.ui.detail) || "Detail";
    const addLbl = (d && d.ui && d.ui.addCartShort) || "+ Keranjang";

    return `
      <article class="product-card">
        <div class="product-media">
          <a href="${url}" class="product-media-btn" aria-label="Lihat detail ${safeName}">
            <img src="${imgSrc}" alt="${safeName}" width="240" height="240" loading="lazy" decoding="async" onerror="this.src='assets/brand/howell-logo.png'">
          </a>
          <div class="product-hover-actions">
            <button type="button" class="product-icon-btn" data-add-inquiry-id="${safeId}" aria-label="Tambah ${safeName} ke Keranjang" title="Tambah ke Keranjang">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            </button>
          </div>
        </div>
        <div class="product-body">
          <a href="${url}" class="product-title-btn">${safeName}</a>
          <div class="product-sku">SKU: ${safeSku}</div>
          <div class="product-price">${formatPrice(product.price)}</div>
          <div class="product-mobile-actions">
            <a href="${url}" class="btn-outline-pill">${escapeHtml(detailLbl)}</a>
            <button type="button" class="btn-primary-pill" data-add-inquiry-id="${safeId}">${escapeHtml(addLbl)}</button>
          </div>
        </div>
      </article>`;
  }

  function syncDynamicMeta() {
    const p = state.product;
    if (!p) return;
    const sku = getCurrentSku();
    const curPrice = getCurrentPrice();
    const lengths = (p.variants && p.variants.lengths) || [];
    const skuEl = document.getElementById("pdp-sku-val");
    const varEl = document.getElementById("pdp-variant-selected");
    const priceEl = document.getElementById("pdp-price-val");
    const priceNoteEl = document.getElementById("pdp-price-note");
    const cartonWrap = document.getElementById("pdp-carton-wrap");
    const cartonVal = document.getElementById("pdp-carton-val");
    const waEl = document.getElementById("pdp-wa-now");
    const qtyEl = document.getElementById("pdp-qty-val");

    if (skuEl) skuEl.textContent = sku;
    if (varEl) varEl.textContent = state.variant;
    if (qtyEl) qtyEl.textContent = String(state.qty);
    if (priceEl) {
      priceEl.textContent = curPrice !== null ? formatPrice(curPrice) : "Konfirmasi Harga via WhatsApp";
      priceEl.classList.toggle("is-inquiry-price", curPrice === null);
    }
    if (priceNoteEl) {
      if (lengths.length > 1) {
        priceNoteEl.textContent =
          curPrice !== null
            ? `Harga khusus varian ${state.variant} (SKU ${sku})`
            : `Varian ${state.variant} (SKU ${sku}) - tanya harga resmi via WhatsApp`;
        priceNoteEl.style.display = "block";
      } else {
        priceNoteEl.textContent = "";
        priceNoteEl.style.display = "none";
      }
    }

    const carton = getCartonQty(sku);
    if (cartonWrap && cartonVal) {
      cartonWrap.style.display = carton ? "" : "none";
      cartonVal.textContent = carton ? `${carton} pcs` : "";
    }

    if (waEl) {
      const estLine = curPrice !== null ? formatPrice(curPrice * state.qty) : "Konfirmasi harga via WhatsApp";
      const msg = `Halo HOWELL, saya ingin menanyakan stok dan pemesanan:\n- Produk: ${p.name}\n- SKU: ${sku}${state.variant !== "Standard" ? `\n- Varian: ${state.variant}` : ""}\n- Jumlah: ${state.qty} pcs\n- Estimasi: ${estLine}`;
      waEl.href = `https://wa.me/${WA_CS_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
  }

  function bindPdpInteractions() {
    // Thumbnails
    const mainMedia = document.getElementById("pdp-main-media");
    const mainImg = document.getElementById("pdp-main-img");
    document.querySelectorAll(".pdp-thumb").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-thumb-idx"));
        const item = state.gallery[idx];
        if (!item || !mainImg || !mainMedia) return;
        state.activeImgIdx = idx;
        mainImg.src = encodeAssetPath(item.src);
        mainMedia.classList.toggle("is-cover", !!item.isCover);
        document.querySelectorAll(".pdp-thumb").forEach(t => t.classList.toggle("is-active", t === btn));
      });
    });

    // Zoom Lightbox
    const openZoom = () => {
      const item = state.gallery[state.activeImgIdx];
      const modal = document.getElementById("pdp-zoom-modal");
      const zImg = document.getElementById("pdp-zoom-img");
      if (!item || !modal || !zImg) return;
      zImg.src = encodeAssetPath(item.src);
      zImg.alt = state.product ? state.product.name : "Foto produk";
      modal.classList.add("is-open");
      document.body.classList.add("modal-open");
    };
    const zoomTrigger = document.getElementById("pdp-zoom-trigger");
    if (zoomTrigger) zoomTrigger.addEventListener("click", openZoom);
    if (mainImg) mainImg.addEventListener("click", openZoom);

    // Variant selector
    document.querySelectorAll(".pdp-variant-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.variant = btn.getAttribute("data-variant") || "Standard";
        document.querySelectorAll(".pdp-variant-btn").forEach(b => b.classList.toggle("is-active", b === btn));
        syncDynamicMeta();
      });
    });

    // Qty stepper
    document.getElementById("pdp-qty-minus").addEventListener("click", () => {
      if (state.qty > 1) {
        state.qty -= 1;
        syncDynamicMeta();
      }
    });
    document.getElementById("pdp-qty-plus").addEventListener("click", () => {
      state.qty += 1;
      syncDynamicMeta();
    });

    // Add to Inquiry List
    document.getElementById("pdp-add-inquiry").addEventListener("click", () => {
      addToInquiry(state.product, state.variant, getCurrentSku(), state.qty, getCurrentPrice());
    });

    // Share link
    document.getElementById("pdp-share-btn").addEventListener("click", () => {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => showToast("Link produk berhasil disalin")).catch(() => fallbackCopy(url));
      } else {
        fallbackCopy(url);
      }
    });
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast("Link produk berhasil disalin"); } catch {}
    document.body.removeChild(ta);
  }

  // ── Inquiry Drawer (Shared localStorage with index.html) ──────────────────
  function addToInquiry(product, variant, sku, qtyToAdd, unitPrice) {
    if (!product) return;
    const v = variant || ((product.variants && product.variants.lengths && product.variants.lengths[0]) || "Standard");
    const s = sku || (product.lengthSkuMap && product.lengthSkuMap[v]) || product.sku || "-";
    const addQty = Math.max(1, Number(qtyToAdd) || 1);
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
      existing.qty += addQty;
      if (resolvedPrice > 0) existing.price = resolvedPrice;
    } else {
      state.inquiry.push({ id: product.id, name: product.name, price: resolvedPrice, image: product.image, variant: v, sku: s, qty: addQty });
    }
    saveInquiry();
    showToast(`${product.name} (${v}, x${addQty}) ditambahkan ke Keranjang`);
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
      body.innerHTML = `<div class="drawer-empty"><p>Keranjang Anda masih kosong.</p><p style="margin-top:8px;font-size:13px;">Klik Tambahkan Ke Keranjang untuk mengumpulkan produk lalu kirim sekaligus ke WhatsApp.</p></div>`;
      footer.innerHTML = `<a href="/produk/" class="btn-outline-pill" style="width:100%;">Lihat Semua Produk</a>`;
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
      <div style="display:flex;justify-content:space-between;font-weight:800;font-size:15px;color:#111111;">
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
    document.body.classList.remove("modal-open");
  }

  function closeZoomModal() {
    const modal = document.getElementById("pdp-zoom-modal");
    if (modal) modal.classList.remove("is-open");
    if (!document.getElementById("inquiry-drawer").classList.contains("is-open") && !document.getElementById("mobile-drawer").classList.contains("is-open")) {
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
    document.body.classList.remove("modal-open");
  }

  function bindGlobalEvents() {
    // Delegated add-inquiry on related products
    document.addEventListener("click", e => {
      const addBtn = e.target.closest("[data-add-inquiry-id]");
      if (addBtn) {
        const p = getProducts().find(x => x.id === addBtn.getAttribute("data-add-inquiry-id"));
        if (p) addToInquiry(p, null, null, 1);
        return;
      }
      if (!e.target.closest(".nav-dropdown-item")) closeDropdown();
    });

    // Navbar dropdowns (Dukungan, Hubungi Kami) click toggle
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

    // Tabs
    document.querySelectorAll(".pdp-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-tab");
        document.querySelectorAll(".pdp-tab-btn").forEach(b => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".pdp-tab-panel").forEach(p => {
          p.classList.toggle("is-active", p.id === `tab-panel-${tab}`);
        });
      });
    });

    // Header search redirects cleanly to /produk/?q=...
    const headForm = document.getElementById("header-search-form");
    if (headForm) {
      headForm.addEventListener("submit", e => {
        e.preventDefault();
        const q = (document.getElementById("header-search-input").value || "").trim();
        window.location.href = `/produk/${q ? `?q=${encodeURIComponent(q)}` : ""}`;
      });
    }

    const mobForm = document.getElementById("mobile-search-form");
    if (mobForm) {
      mobForm.addEventListener("submit", e => {
        e.preventDefault();
        const q = (document.getElementById("mobile-search-input").value || "").trim();
        window.location.href = `/produk/${q ? `?q=${encodeURIComponent(q)}` : ""}`;
      });
    }

    // Zoom backdrop click closes lightbox
    const zoomModal = document.getElementById("pdp-zoom-modal");
    if (zoomModal) {
      zoomModal.addEventListener("click", e => {
        if (e.target === zoomModal) closeZoomModal();
      });
    }

    // Inquiry drawer controls
    ["open-inquiry-btn", "mobile-inquiry-trigger", "mobile-tab-inquiry"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", openInquiryDrawer);
    });
    document.getElementById("close-inquiry-btn").addEventListener("click", closeInquiryDrawer);
    document.getElementById("inquiry-backdrop").addEventListener("click", closeInquiryDrawer);

    // Mobile drawer controls
    ["mobile-menu-trigger", "mobile-tab-menu"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", openMobileDrawer);
    });
    document.getElementById("close-mobile-drawer-btn").addEventListener("click", closeMobileDrawer);
    document.getElementById("mobile-drawer-backdrop").addEventListener("click", closeMobileDrawer);

    // Footer WA form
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

    // Scroll shadow & back to top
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
        closeZoomModal();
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
    renderMenus();
    renderProductPage();
    updateInquiryBadges();
    bindGlobalEvents();
    window.addEventListener("howell:langchange", () => {
      renderMenus();
      renderProductPage();
      renderInquiryDrawer();
    });
    window.addEventListener("howell:cmsupdate", () => {
      renderMenus();
      renderProductPage();
    });
    window.addEventListener("howell:cmsready", () => {
      if (!state.product) {
        renderMenus();
        renderProductPage();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
