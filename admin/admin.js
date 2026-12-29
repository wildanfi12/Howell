/* ==========================================================================
   HOWELL INDONESIA - ADMIN DASHBOARD CONTROLLER
   Terhubung langsung ke VPS CMS API (https://inventory.howellcable.site/cms-api)
   ========================================================================== */

(function () {
  "use strict";

  const API_BASE = "https://inventory.howellcable.site/cms-api";
  const TOKEN_KEY = "howell_admin_token";

  const state = {
    token: localStorage.getItem(TOKEN_KEY) || "",
    username: "",
    activeTab: "overview",
    siteConfig: {
      heroBanners: [],
      offerBanners: [],
      heroShowcaseSlots: [],
      newProductIds: [],
      brandVideos: [],
      updatedAt: ""
    },
    categories: [],
    products: [],
    knowledge: [],
    editingProductId: null,
    editingGallery: [],
    crop: {
      img: null,
      targetW: 1920,
      targetH: 1080,
      prefix: "banner",
      onUploaded: null
    }
  };

  const TAB_META = {
    overview: ["Ringkasan", "Perubahan langsung aktif di website dan Bot AI."],
    banners: ["Banner Website (3680×1152)", "Edit dan crop banner hero (rasio 3680×1152) serta banner penawaran B2B."],
    videos: ["Video Brand", "Tambahkan atau ganti video website dari link Bunny Stream, YouTube, atau Google Drive."],
    products: ["Kelola Produk", "Tambah, edit, hapus produk beserta foto (auto-sync ke Bot AI)."],
    showcase: ["Produk Unggulan & Produk Baru", "Atur produk unggulan dan baris Produk Baru di halaman depan."],
    bot: ["Bot AI & Akun Admin", "Perbarui pengetahuan Bot AI serta keamanan akun admin."]
  };

  // ── Utilities ─────────────────────────────────────────────────────────────
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRupiah(n) {
    return "Rp " + Math.round(Number(n || 0)).toLocaleString("id-ID");
  }

  function resolveImgUrl(p) {
    if (!p) return "../assets/brand/howell-logo.png";
    if (/^(https?:|data:|\/)/i.test(p)) return p;
    return "../" + p.split("/").map(encodeURIComponent).join("/");
  }

  let toastTimer = null;
  function showToast(msg, isError) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.style.borderLeftColor = isError ? "#ef4444" : "#ffc700";
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3000);
  }

  async function apiFetch(path, opts) {
    const options = Object.assign({ method: "GET" }, opts || {});
    const headers = Object.assign({ "Content-Type": "application/json" }, options.headers || {});
    if (state.token) {
      headers.Authorization = `Bearer ${state.token}`;
    }
    const res = await fetch(`${API_BASE}${path}`, {
      method: options.method,
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store"
    });
    const data = await res.json().catch(() => ({ ok: false, error: `HTTP ${res.status}` }));
    if (res.status === 401 && path !== "/auth/login") {
      clearSession();
      showLogin("Sesi berakhir, silakan masuk kembali.");
      throw new Error("Unauthorized");
    }
    if (!res.ok || !data.ok) {
      throw new Error(data.error || `Request gagal (HTTP ${res.status})`);
    }
    return data;
  }

  function clearSession() {
    state.token = "";
    state.username = "";
    localStorage.removeItem(TOKEN_KEY);
  }

  function showLogin(errMsg) {
    $("login-screen").hidden = false;
    $("app-shell").hidden = true;
    const errEl = $("login-error");
    if (errMsg) {
      errEl.textContent = errMsg;
      errEl.hidden = false;
    } else {
      errEl.hidden = true;
    }
  }

  function showApp() {
    $("login-screen").hidden = true;
    $("app-shell").hidden = false;
    $("sidebar-username").textContent = state.username || "admin";
    $("pw-username").value = state.username || "admin";
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("is-active", btn.getAttribute("data-tab") === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach(panel => {
      panel.hidden = panel.id !== `tab-${tabId}`;
      panel.classList.toggle("is-active", panel.id === `tab-${tabId}`);
    });
    const meta = TAB_META[tabId] || TAB_META.overview;
    $("page-title").textContent = meta[0];
    $("page-subtitle").textContent = meta[1];
    $("sidebar").classList.remove("is-open");
  }

  // ── Load Data ─────────────────────────────────────────────────────────────
  async function loadOverview() {
    const data = await apiFetch("/admin/overview");
    state.siteConfig = data.siteConfig || state.siteConfig;
    state.categories = data.categories || [];
    state.products = data.products || [];
    state.knowledge = data.knowledge || [];

    // Clear storefront session cache on same browser so changes appear right away
    try { sessionStorage.removeItem("hw_cms_cache_v1"); sessionStorage.removeItem("hw_cms_cache_v2"); } catch {}

    renderOverview();
    renderBannersEditor();
    renderVideosEditor();
    renderCategoryOptions();
    renderProductsTable();
    renderShowcaseEditor();
    renderKnowledgeEditor();
    const an = state.siteConfig.analytics || {};
    if ($("an-ga4")) $("an-ga4").value = an.ga4Id || "";
    if ($("an-pixel")) $("an-pixel").value = an.metaPixelId || "";
  }

  function renderOverview() {
    $("kpi-products").textContent = String(state.products.length);
    $("kpi-categories").textContent = String(state.categories.length);
    $("kpi-banners").textContent = String((state.siteConfig.heroBanners || []).length);
    $("kpi-knowledge").textContent = String(state.knowledge.length);
    const ts = state.siteConfig.updatedAt;
    $("last-updated-label").textContent = ts
      ? `Pembaruan terakhir: ${new Date(ts).toLocaleString("id-ID")}`
      : "";
  }

  // ── Image Encoding Helper (WebP with JPEG fallback) ───────────────────────
  function canvasToDataUrl(canvas, quality) {
    const webp = canvas.toDataURL("image/webp", quality || 0.88);
    if (webp.startsWith("data:image/webp")) return webp;
    return canvas.toDataURL("image/jpeg", quality || 0.88);
  }

  async function uploadDataUrl(dataUrl, prefix) {
    const res = await apiFetch("/admin/upload", {
      method: "POST",
      body: { dataUrl, prefix }
    });
    return res.url;
  }

  // ── Banner Cropper Modal (1920x1080 or 1200x675) ──────────────────────────
  function openCropModal(file, targetW, targetH, prefix, onUploaded) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        state.crop = { img, targetW, targetH, prefix, onUploaded };
        const canvas = $("crop-canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        if (canvas.parentElement) {
          canvas.parentElement.style.aspectRatio = `${targetW} / ${targetH}`;
        }
        $("crop-modal-title").textContent =
          targetW === 1840 && targetH === 576
            ? "Crop Banner 3680×1152 (Rasio Lebar)"
            : `Crop Banner ${targetW}×${targetH} (16:9)`;
        $("crop-mode").value = "cover";
        $("crop-zoom").value = "100";
        $("crop-zoom-val").textContent = "100%";
        $("crop-x").value = "0";
        $("crop-y").value = "0";
        drawCropCanvas();
        $("crop-modal").hidden = false;
      };
      img.onerror = () => showToast("File gambar tidak dapat dibaca.", true);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function closeCropModal() {
    $("crop-modal").hidden = true;
    state.crop.img = null;
  }

  function drawCropCanvas() {
    const { img, targetW, targetH } = state.crop;
    if (!img) return;
    const canvas = $("crop-canvas");
    const ctx = canvas.getContext("2d");
    const mode = $("crop-mode").value;
    const zoom = Number($("crop-zoom").value) / 100;
    const posX = Number($("crop-x").value) / 100;
    const posY = Number($("crop-y").value) / 100;

    $("crop-zoom-val").textContent = `${Math.round(zoom * 100)}%`;

    ctx.fillStyle = "#111318";
    ctx.fillRect(0, 0, targetW, targetH);

    const baseScale =
      mode === "contain"
        ? Math.min(targetW / img.width, targetH / img.height)
        : Math.max(targetW / img.width, targetH / img.height);
    const scale = baseScale * zoom;
    const drawW = img.width * scale;
    const drawH = img.height * scale;

    const shiftX = drawW > targetW ? (drawW - targetW) / 2 : targetW * 0.35;
    const shiftY = drawH > targetH ? (drawH - targetH) / 2 : targetH * 0.35;
    const x = (targetW - drawW) / 2 + posX * shiftX;
    const y = (targetH - drawH) / 2 + posY * shiftY;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, x, y, drawW, drawH);
  }

  async function applyCropAndUpload() {
    const btn = $("crop-apply-btn");
    btn.disabled = true;
    btn.textContent = "Mengunggah...";
    try {
      const dataUrl = canvasToDataUrl($("crop-canvas"), 0.88);
      const url = await uploadDataUrl(dataUrl, state.crop.prefix || "banner");
      if (typeof state.crop.onUploaded === "function") {
        state.crop.onUploaded(url);
      }
      closeCropModal();
      showToast("Banner berhasil di-upload! Klik 'Simpan Semua Banner' untuk menerapkan.");
    } catch (err) {
      showToast(err.message || "Gagal mengunggah banner.", true);
    } finally {
      btn.disabled = false;
      btn.textContent = "Terapkan & Upload";
    }
  }

  // ── Banners Editor ────────────────────────────────────────────────────────
  function renderBannersEditor() {
    const heroWrap = $("hero-banners-list");
    const heroList = state.siteConfig.heroBanners || [];
    heroWrap.innerHTML = heroList
      .map(
        (b, i) => `
        <div class="banner-row" data-hero-idx="${i}">
          <div class="banner-preview">
            <img src="${escapeHtml(resolveImgUrl(b.image))}" alt="${escapeHtml(b.alt || "")}">
            <span class="banner-num-badge">${i === 0 ? "01 - Event / Promo" : String(i + 1).padStart(2, "0")}</span>
          </div>
          <div class="banner-controls">
            <div class="grid-2">
              <label class="field">
                <span>${i === 0 ? "Nama Event / Judul Tab (bisa diganti)" : "Judul Tab (bisa diganti)"}</span>
                <input type="text" data-hero-field="tabLabel" value="${escapeHtml(b.tabLabel || "")}" maxlength="40" placeholder="${i === 0 ? "Contoh: Pay Day Sale / 1.1 Mega Sale" : "Masukkan judul tab banner"}">
              </label>
              <label class="field">
                <span>Link Tujuan saat Diklik</span>
                <input type="text" data-hero-field="link" value="${escapeHtml(b.link || "/")}" placeholder="/produk/...">
              </label>
            </div>
            <label class="field">
              <span>Teks Alt (SEO & Aksesibilitas)</span>
              <input type="text" data-hero-field="alt" value="${escapeHtml(b.alt || "")}" maxlength="200">
            </label>
            <label class="field">
              <span>URL Gambar (3680×1152)</span>
              <input type="text" data-hero-field="image" value="${escapeHtml(b.image || "")}">
            </label>
            <div class="banner-actions-bar">
              <label class="btn btn-primary btn-sm upload-label">
                Upload & Crop 3680×1152
                <input type="file" data-hero-upload="${i}" accept="image/png,image/jpeg,image/webp" hidden>
              </label>
              <button type="button" class="btn btn-outline btn-sm" data-hero-move="up" data-idx="${i}" ${i === 0 ? "disabled" : ""}>Naik</button>
              <button type="button" class="btn btn-outline btn-sm" data-hero-move="down" data-idx="${i}" ${i === heroList.length - 1 ? "disabled" : ""}>Turun</button>
              <button type="button" class="btn btn-danger btn-sm" data-hero-delete="${i}" ${heroList.length <= 1 ? "disabled" : ""}>Hapus</button>
            </div>
          </div>
        </div>`
      )
      .join("");

    const offerWrap = $("offer-banners-list");
    const offerList = state.siteConfig.offerBanners || [];
    offerWrap.innerHTML = offerList
      .map(
        (b, i) => `
        <div class="offer-editor-card" data-offer-idx="${i}">
          <div class="banner-preview">
            <img src="${escapeHtml(resolveImgUrl(b.image))}" alt="${escapeHtml(b.alt || "")}">
            <span class="banner-num-badge">Kartu ${i + 1}</span>
          </div>
          <label class="btn btn-outline btn-sm btn-block upload-label">
            Upload & Crop 1200×675
            <input type="file" data-offer-upload="${i}" accept="image/png,image/jpeg,image/webp" hidden>
          </label>
          <label class="field">
            <span>Judul</span>
            <input type="text" data-offer-field="title" value="${escapeHtml(b.title || "")}" maxlength="120">
          </label>
          <label class="field">
            <span>Deskripsi</span>
            <textarea rows="3" data-offer-field="desc" maxlength="400">${escapeHtml(b.desc || "")}</textarea>
          </label>
          <label class="field">
            <span>URL Gambar</span>
            <input type="text" data-offer-field="image" value="${escapeHtml(b.image || "")}">
          </label>
        </div>`
      )
      .join("");
  }

  function syncBannerInputsToState() {
    document.querySelectorAll("[data-hero-idx]").forEach(row => {
      const idx = Number(row.getAttribute("data-hero-idx"));
      const item = state.siteConfig.heroBanners[idx];
      if (!item) return;
      row.querySelectorAll("[data-hero-field]").forEach(inp => {
        item[inp.getAttribute("data-hero-field")] = inp.value.trim();
      });
    });
    document.querySelectorAll("[data-offer-idx]").forEach(card => {
      const idx = Number(card.getAttribute("data-offer-idx"));
      const item = state.siteConfig.offerBanners[idx];
      if (!item) return;
      card.querySelectorAll("[data-offer-field]").forEach(inp => {
        item[inp.getAttribute("data-offer-field")] = inp.value.trim();
      });
    });
  }

  async function saveBanners() {
    syncBannerInputsToState();
    const btns = [$("save-banners-btn"), $("save-banners-btn-2")];
    btns.forEach(b => { if (b) b.disabled = true; });
    try {
      const res = await apiFetch("/admin/banners", {
        method: "PUT",
        body: {
          heroBanners: state.siteConfig.heroBanners,
          offerBanners: state.siteConfig.offerBanners
        }
      });
      state.siteConfig = res.siteConfig;
      try { sessionStorage.removeItem("hw_cms_cache_v1"); sessionStorage.removeItem("hw_cms_cache_v2"); } catch {}
      renderOverview();
      renderBannersEditor();
      showToast("Semua banner berhasil disimpan & langsung live!");
    } catch (err) {
      showToast(err.message || "Gagal menyimpan banner.", true);
    } finally {
      btns.forEach(b => { if (b) b.disabled = false; });
    }
  }

  // ── Brand Videos Editor (Bunny Stream / YouTube / Google Drive) ───────────
  function parseVideoUrl(rawUrl) {
    let s = String(rawUrl || "").trim();
    if (!s) return null;
    const iframeSrc = s.match(/<iframe[^>]*\bsrc=["']([^"']+)["']/i);
    if (iframeSrc) s = iframeSrc[1].trim();

    const bunny =
      s.match(/^https?:\/\/(?:player|iframe)\.mediadelivery\.net\/(?:play|embed)\/([a-zA-Z0-9_-]+)\/([a-zA-Z0-9_-]+)/i) ||
      s.match(/^https?:\/\/video\.bunnycdn\.com\/play\/([a-zA-Z0-9_-]+)\/([a-zA-Z0-9_-]+)/i);
    if (bunny) {
      return {
        provider: "bunny",
        providerLabel: "Bunny Stream",
        url: s,
        embedUrl: `https://iframe.mediadelivery.net/embed/${bunny[1]}/${bunny[2]}?autoplay=true&loop=true&muted=true&preload=true&responsive=true`
      };
    }
    const ytMatch =
      s.match(/^https?:\/\/(?:www\.|m\.)?youtube\.com\/watch\?(?:[^#]*&)?v=([a-zA-Z0-9_-]{6,20})/i) ||
      s.match(/^https?:\/\/youtu\.be\/([a-zA-Z0-9_-]{6,20})/i) ||
      s.match(/^https?:\/\/(?:www\.|m\.)?youtube\.com\/(?:shorts|live)\/([a-zA-Z0-9_-]{6,20})/i) ||
      s.match(/^https?:\/\/(?:www\.|m\.)?youtube(?:-nocookie)?\.com\/embed\/([a-zA-Z0-9_-]{6,20})/i);
    if (ytMatch) {
      const id = ytMatch[1];
      return {
        provider: "youtube",
        providerLabel: "YouTube",
        url: s,
        embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&rel=0&playsinline=1`
      };
    }
    const gdMatch =
      s.match(/^https?:\/\/drive\.google\.com\/(?:u\/\d+\/)?file\/d\/([a-zA-Z0-9_-]{10,})/i) ||
      s.match(/^https?:\/\/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([a-zA-Z0-9_-]{10,})/i);
    if (gdMatch) {
      return {
        provider: "gdrive",
        providerLabel: "Google Drive",
        url: s,
        embedUrl: `https://drive.google.com/file/d/${gdMatch[1]}/preview`
      };
    }
    return null;
  }

  function toAdminPreviewUrl(embedUrl) {
    try {
      const u = new URL(embedUrl);
      if (/mediadelivery\.net$/i.test(u.hostname)) {
        u.searchParams.set("autoplay", "false");
        u.searchParams.set("muted", "true");
      } else if (/youtube(?:-nocookie)?\.com$/i.test(u.hostname)) {
        u.searchParams.set("autoplay", "0");
        u.searchParams.set("mute", "1");
      }
      return u.toString();
    } catch {
      return embedUrl;
    }
  }

  function renderVideosEditor() {
    const wrap = $("videos-editor-list");
    if (!wrap) return;
    const list = Array.isArray(state.siteConfig.brandVideos) ? state.siteConfig.brandVideos : [];
    if (list.length === 0) {
      wrap.innerHTML = `<div class="video-row" style="grid-template-columns:1fr;text-align:center;color:#5b6374;">Belum ada video. Klik <strong>+ Tambah Video</strong> untuk menambahkan link Bunny Stream, YouTube, atau Google Drive.</div>`;
      return;
    }
    wrap.innerHTML = list
      .map((v, i) => {
        const parsed = parseVideoUrl(v.url);
        const ori = v.orientation === "portrait" ? "portrait" : v.orientation === "banner" ? "banner" : "landscape";
        const previewCls = ori === "portrait" ? " video-preview--portrait" : ori === "banner" ? " video-preview--banner" : "";
        const badgeHtml = parsed
          ? `<span class="video-provider-badge">${escapeHtml(parsed.providerLabel)}</span>`
          : `<span class="video-provider-badge is-invalid">URL belum dikenali</span>`;
        const previewInner = parsed
          ? `<iframe src="${escapeHtml(toAdminPreviewUrl(parsed.embedUrl))}" title="${escapeHtml(v.title || `Video ${i + 1}`)}" loading="lazy" allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;" allowfullscreen="true"></iframe>`
          : `<div class="video-preview-empty">Tempel link valid dari Bunny Stream, YouTube, atau Google Drive untuk melihat preview.</div>`;
        return `
          <div class="video-row" data-video-idx="${i}">
            <div class="video-preview${previewCls}" data-video-preview>${previewInner}</div>
            <div class="banner-controls">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <strong>Video #${i + 1}</strong>
                <span data-video-badge>${badgeHtml}</span>
              </div>
              <div class="grid-2">
                <label class="field">
                  <span>Judul Video</span>
                  <input type="text" data-video-field="title" value="${escapeHtml(v.title || "")}" maxlength="140" placeholder="Video Profil Brand HOWELL">
                </label>
                <div class="field">
                  <span>Ukuran / Orientasi Frame</span>
                  <input type="hidden" data-video-field="orientation" value="${ori}">
                  <div class="video-size-pills" role="group" aria-label="Pilih ukuran video">
                    <button type="button" class="video-size-pill${ori === "landscape" ? " is-active" : ""}" data-video-ori="landscape">Landscape (16:9)</button>
                    <button type="button" class="video-size-pill${ori === "banner" ? " is-active" : ""}" data-video-ori="banner">Banner Lebar (3680×1152)</button>
                    <button type="button" class="video-size-pill${ori === "portrait" ? " is-active" : ""}" data-video-ori="portrait">Portrait (9:16)</button>
                  </div>
                </div>
              </div>
              <label class="field">
                <span>Link URL Video (Bunny Stream / YouTube / Google Drive)</span>
                <input type="url" data-video-field="url" value="${escapeHtml(v.url || "")}" placeholder="https://player.mediadelivery.net/play/... atau https://youtu.be/... atau https://drive.google.com/file/d/...">
              </label>
              <div class="banner-actions-bar">
                <button type="button" class="btn btn-outline btn-sm" data-video-move="up" data-idx="${i}" ${i === 0 ? "disabled" : ""}>Naik</button>
                <button type="button" class="btn btn-outline btn-sm" data-video-move="down" data-idx="${i}" ${i === list.length - 1 ? "disabled" : ""}>Turun</button>
                <button type="button" class="btn btn-danger btn-sm" data-video-delete="${i}">Hapus</button>
              </div>
            </div>
          </div>`;
      })
      .join("");
  }

  function syncVideosToState() {
    document.querySelectorAll("[data-video-idx]").forEach(row => {
      const idx = Number(row.getAttribute("data-video-idx"));
      const item = state.siteConfig.brandVideos[idx];
      if (!item) return;
      row.querySelectorAll("[data-video-field]").forEach(inp => {
        item[inp.getAttribute("data-video-field")] = inp.value.trim();
      });
    });
  }

  async function saveVideos() {
    syncVideosToState();
    const filled = (state.siteConfig.brandVideos || []).filter(v => String(v && v.url || "").trim() !== "");
    for (let i = 0; i < filled.length; i++) {
      const parsed = parseVideoUrl(filled[i].url);
      if (!parsed) {
        showToast(`Video #${i + 1}: link URL belum valid. Gunakan link Bunny Stream, YouTube, atau Google Drive.`, true);
        return;
      }
      filled[i].url = parsed.url || filled[i].url;
    }
    const btn = $("save-videos-btn");
    if (btn) btn.disabled = true;
    try {
      const res = await apiFetch("/admin/videos", {
        method: "PUT",
        body: { brandVideos: filled }
      });
      state.siteConfig = res.siteConfig || state.siteConfig;
      state.siteConfig.brandVideos = res.brandVideos || [];
      try { sessionStorage.removeItem("hw_cms_cache_v1"); sessionStorage.removeItem("hw_cms_cache_v2"); } catch {}
      renderVideosEditor();
      showToast(`${state.siteConfig.brandVideos.length} video berhasil disimpan & langsung live di website!`);
    } catch (err) {
      showToast(err.message || "Gagal menyimpan daftar video.", true);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  // ── Products Manager ──────────────────────────────────────────────────────
  function renderCategoryOptions() {
    const filter = $("product-cat-filter");
    const modalSel = $("prod-category");
    const curFilter = filter.value || "all";

    filter.innerHTML =
      `<option value="all">Semua Kategori (${state.products.length})</option>` +
      state.categories
        .map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} (${c.count || 0})</option>`)
        .join("");
    filter.value = state.categories.some(c => c.id === curFilter) ? curFilter : "all";

    modalSel.innerHTML = state.categories
      .map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`)
      .join("");
  }

  function renderProductsTable() {
    const q = ($("product-search").value || "").trim().toLowerCase();
    const cat = $("product-cat-filter").value || "all";

    const filtered = state.products.filter(p => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!q) return true;
      return `${p.name || ""} ${p.sku || ""} ${p.id || ""} ${p.badge || ""}`.toLowerCase().includes(q);
    });

    $("product-table-count").textContent = `${filtered.length} produk`;

    const tbody = $("products-tbody");
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#5b6374;padding:24px;">Tidak ada produk yang cocok.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map(
        p => `
        <tr>
          <td>
            <div class="prod-cell">
              <img class="prod-thumb" src="${escapeHtml(resolveImgUrl(p.image))}" alt="" loading="lazy" onerror="this.src='../assets/brand/howell-logo.png'">
              <div>
                <div class="prod-name">${escapeHtml(p.name)}</div>
                <div class="prod-id">${escapeHtml(p.id)}</div>
              </div>
            </div>
          </td>
          <td><strong>${escapeHtml(p.sku || "-")}</strong></td>
          <td>${escapeHtml(p.categoryName || p.category || "-")}</td>
          <td>${formatRupiah(p.price)}</td>
          <td>${p.badge ? `<span class="pill-badge">${escapeHtml(p.badge)}</span>` : "-"}</td>
          <td class="col-actions">
            <div class="row-actions">
              <button type="button" class="btn btn-outline btn-sm" data-edit-prod="${escapeHtml(p.id)}">Edit</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-prod="${escapeHtml(p.id)}">Hapus</button>
            </div>
          </td>
        </tr>`
      )
      .join("");
  }

  function renderProductGalleryEditor() {
    const wrap = $("prod-gallery-list");
    if (!wrap) return;
    const list = Array.isArray(state.editingGallery) ? state.editingGallery : [];
    if (list.length === 0) {
      wrap.innerHTML = `<div class="prod-gallery-empty">Belum ada foto galeri tambahan. Upload atau tempel URL foto untuk menambah.</div>`;
      return;
    }
    wrap.innerHTML = list
      .map(
        (url, i) => `
        <div class="prod-gallery-item" data-gal-idx="${i}">
          <div class="prod-gallery-thumb">
            <img src="${escapeHtml(resolveImgUrl(url))}" alt="Galeri ${i + 1}" loading="lazy" onerror="this.src='../assets/brand/howell-logo.png'">
            <span class="prod-gallery-num">${i + 1}</span>
          </div>
          <div class="prod-gallery-actions">
            <button type="button" class="btn btn-outline btn-xs" data-gal-move="prev" data-idx="${i}" title="Geser kiri" ${i === 0 ? "disabled" : ""}>Kiri</button>
            <button type="button" class="btn btn-outline btn-xs" data-gal-move="next" data-idx="${i}" title="Geser kanan" ${i === list.length - 1 ? "disabled" : ""}>Kanan</button>
            <button type="button" class="btn btn-outline btn-xs" data-gal-setmain="${i}" title="Jadikan foto utama">Utama</button>
            <button type="button" class="btn btn-danger btn-xs" data-gal-del="${i}" title="Hapus foto">Hapus</button>
          </div>
        </div>`
      )
      .join("");
  }

  function openProductModal(product) {
    state.editingProductId = product ? product.id : null;
    state.editingGallery = product && Array.isArray(product.gallery) ? product.gallery.filter(Boolean).slice(0, 12) : [];
    $("product-modal-title").textContent = product ? `Edit Produk: ${product.name}` : "Tambah Produk Baru";

    $("prod-name").value = product ? product.name || "" : "";
    $("prod-category").value = product ? product.category || (state.categories[0]?.id || "") : (state.categories[0]?.id || "");
    $("prod-sku").value = product ? product.sku || "" : "";
    $("prod-price").value = product ? Number(product.price || 0) : "";
    $("prod-badge").value = product ? product.badge || "" : "";
    $("prod-lengths").value = product && product.variants?.lengths ? product.variants.lengths.join(", ") : "";
    $("prod-colors").value = product && product.variants?.colors ? product.variants.colors.join(", ") : "";
    $("prod-tagline").value = product ? product.tagline || "" : "";
    $("prod-summary").value = product ? product.summary || "" : "";
    $("prod-description").value = product ? product.description || "" : "";
    $("prod-image").value = product ? product.image || "" : "";
    $("prod-img-preview").src = resolveImgUrl(product ? product.image : "");

    const mp = product && product.marketplaceLinks && typeof product.marketplaceLinks === "object" ? product.marketplaceLinks : {};
    if ($("prod-mp-shopee")) $("prod-mp-shopee").value = mp.shopee || "";
    if ($("prod-mp-tokopedia")) $("prod-mp-tokopedia").value = mp.tokopedia || "";
    if ($("prod-mp-tiktok")) $("prod-mp-tiktok").value = mp.tiktok || "";
    if ($("prod-gallery-url-input")) $("prod-gallery-url-input").value = "";
    renderProductGalleryEditor();

    const specsObj = product && product.specs ? product.specs : {};
    $("prod-specs").value = Object.entries(specsObj)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");

    $("product-modal").hidden = false;
  }

  function closeProductModal() {
    $("product-modal").hidden = true;
    state.editingProductId = null;
    state.editingGallery = [];
  }

  function compressAndUploadProductFile(file, prefix) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("File gambar tidak dapat dibaca."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Format gambar tidak dapat diproses."));
        img.onload = async () => {
          const maxDim = 900;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, w, h);
          try {
            const dataUrl = canvasToDataUrl(canvas, 0.88);
            const url = await uploadDataUrl(dataUrl, prefix || "prod");
            resolve(url);
          } catch (err) {
            reject(err);
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleProductImageUpload(file) {
    try {
      const url = await compressAndUploadProductFile(file, "prod");
      $("prod-image").value = url;
      $("prod-img-preview").src = url;
      showToast("Foto produk berhasil di-upload.");
    } catch (err) {
      showToast(err.message || "Gagal upload foto produk.", true);
    }
  }

  async function handleProductGalleryUpload(files) {
    const fileList = Array.from(files || []);
    if (fileList.length === 0) return;
    const remaining = 12 - state.editingGallery.length;
    if (remaining <= 0) {
      showToast("Maksimal 12 foto galeri tambahan.", true);
      return;
    }
    const batch = fileList.slice(0, remaining);
    let uploaded = 0;
    for (const f of batch) {
      try {
        const url = await compressAndUploadProductFile(f, "prod-gal");
        if (url && !state.editingGallery.includes(url)) {
          state.editingGallery.push(url);
          uploaded += 1;
        }
      } catch (err) {
        showToast(err.message || `Gagal upload ${f.name}.`, true);
      }
    }
    renderProductGalleryEditor();
    if (uploaded > 0) {
      const skipped = fileList.length > remaining ? ` (dibatasi maks 12)` : "";
      showToast(`${uploaded} foto galeri berhasil di-upload${skipped}. Klik 'Simpan Produk' untuk menerapkan.`);
    }
  }

  function parseSpecsText(text) {
    const specs = {};
    String(text || "")
      .split(/\r?\n/)
      .forEach(line => {
        const idx = line.indexOf(":");
        if (idx === -1) return;
        const k = line.slice(0, idx).trim();
        const v = line.slice(idx + 1).trim();
        if (k && v) specs[k] = v;
      });
    return specs;
  }

  async function submitProductForm(e) {
    e.preventDefault();
    const btn = $("product-save-btn");
    btn.disabled = true;
    btn.textContent = "Menyimpan...";
    try {
      const mainImg = $("prod-image").value.trim();
      const payload = {
        name: $("prod-name").value.trim(),
        category: $("prod-category").value,
        sku: $("prod-sku").value.trim(),
        price: Number($("prod-price").value || 0),
        badge: $("prod-badge").value.trim(),
        image: mainImg,
        gallery: state.editingGallery.filter(u => u && u !== mainImg).slice(0, 12),
        marketplaceLinks: {
          shopee: ($("prod-mp-shopee") ? $("prod-mp-shopee").value : "").trim(),
          tokopedia: ($("prod-mp-tokopedia") ? $("prod-mp-tokopedia").value : "").trim(),
          tiktok: ($("prod-mp-tiktok") ? $("prod-mp-tiktok").value : "").trim()
        },
        tagline: $("prod-tagline").value.trim(),
        summary: $("prod-summary").value.trim(),
        description: $("prod-description").value.trim(),
        variants: {
          lengths: $("prod-lengths").value.split(",").map(s => s.trim()).filter(Boolean),
          colors: $("prod-colors").value.split(",").map(s => s.trim()).filter(Boolean)
        },
        specs: parseSpecsText($("prod-specs").value)
      };

      if (state.editingProductId) {
        const res = await apiFetch(`/admin/products/${encodeURIComponent(state.editingProductId)}`, {
          method: "PUT",
          body: payload
        });
        const idx = state.products.findIndex(p => p.id === state.editingProductId);
        if (idx !== -1) state.products[idx] = res.product;
        state.categories = res.categories || state.categories;
        showToast("Produk diperbarui & otomatis sinkron ke Bot AI.");
      } else {
        const res = await apiFetch("/admin/products", {
          method: "POST",
          body: payload
        });
        state.products.unshift(res.product);
        state.categories = res.categories || state.categories;
        showToast("Produk baru ditambahkan & otomatis sinkron ke Bot AI.");
      }

      try { sessionStorage.removeItem("hw_cms_cache_v1"); sessionStorage.removeItem("hw_cms_cache_v2"); } catch {}
      closeProductModal();
      renderOverview();
      renderCategoryOptions();
      renderProductsTable();
      renderShowcaseEditor();
    } catch (err) {
      showToast(err.message || "Gagal menyimpan produk.", true);
    } finally {
      btn.disabled = false;
      btn.textContent = "Simpan Produk";
    }
  }

  async function deleteProduct(prodId) {
    const prod = state.products.find(p => p.id === prodId);
    if (!prod) return;
    if (!confirm(`Hapus produk "${prod.name}" (SKU: ${prod.sku}) dari website dan Bot AI?`)) return;
    try {
      const res = await apiFetch(`/admin/products/${encodeURIComponent(prodId)}`, { method: "DELETE" });
      state.products = state.products.filter(p => p.id !== prodId);
      state.categories = res.categories || state.categories;
      if (res.siteConfig) state.siteConfig = res.siteConfig;
      try { sessionStorage.removeItem("hw_cms_cache_v1"); sessionStorage.removeItem("hw_cms_cache_v2"); } catch {}
      renderOverview();
      renderCategoryOptions();
      renderProductsTable();
      renderShowcaseEditor();
      showToast("Produk berhasil dihapus.");
    } catch (err) {
      showToast(err.message || "Gagal menghapus produk.", true);
    }
  }

  // ── Showcase Editor (Hero Produk & New Products) ──────────────────────────
  function productOptionsHtml(selectedId) {
    return state.products
      .map(
        p =>
          `<option value="${escapeHtml(p.id)}" ${p.id === selectedId ? "selected" : ""}>${escapeHtml(p.name)} (${escapeHtml(p.sku)})</option>`
      )
      .join("");
  }

  function renderShowcaseEditor() {
    const heroSlots = state.siteConfig.heroShowcaseSlots || [];
    $("hero-slots-list").innerHTML = heroSlots
      .map(
        (s, i) => `
        <div class="slot-row" data-slot-idx="${i}">
          <span class="slot-num">${i + 1}</span>
          <select class="input" data-slot-field="id">${productOptionsHtml(s.id)}</select>
          <input type="text" class="input" data-slot-field="tag" value="${escapeHtml(s.tag || "")}" placeholder="Label badge (mis. HDMI 8K)">
          <div class="row-actions">
            <button type="button" class="btn btn-outline btn-sm" data-slot-move="up" data-idx="${i}" ${i === 0 ? "disabled" : ""}>Naik</button>
            <button type="button" class="btn btn-outline btn-sm" data-slot-move="down" data-idx="${i}" ${i === heroSlots.length - 1 ? "disabled" : ""}>Turun</button>
            <button type="button" class="btn btn-danger btn-sm" data-slot-del="${i}">Hapus</button>
          </div>
        </div>`
      )
      .join("");

    $("new-product-picker").innerHTML = productOptionsHtml("");

    const newIds = state.siteConfig.newProductIds || [];
    $("new-products-list").innerHTML = newIds
      .map((id, i) => {
        const p = state.products.find(x => x.id === id);
        return `
          <div class="slot-row slot-row--simple">
            <span class="slot-num">${i + 1}</span>
            <div><strong>${escapeHtml(p ? p.name : id)}</strong> <span class="muted">${escapeHtml(p ? `(${p.sku})` : "(tidak ditemukan)")}</span></div>
            <button type="button" class="btn btn-danger btn-sm" data-new-del="${i}">Hapus</button>
          </div>`;
      })
      .join("");
  }

  function syncHeroSlotsToState() {
    document.querySelectorAll("[data-slot-idx]").forEach(row => {
      const idx = Number(row.getAttribute("data-slot-idx"));
      const slot = state.siteConfig.heroShowcaseSlots[idx];
      if (!slot) return;
      slot.id = row.querySelector('[data-slot-field="id"]').value;
      slot.tag = row.querySelector('[data-slot-field="tag"]').value.trim();
    });
  }

  async function saveShowcase() {
    syncHeroSlotsToState();
    const btns = [$("save-showcase-btn"), $("save-showcase-btn-2")];
    btns.forEach(b => { if (b) b.disabled = true; });
    try {
      const res = await apiFetch("/admin/showcase", {
        method: "PUT",
        body: {
          heroShowcaseSlots: state.siteConfig.heroShowcaseSlots,
          newProductIds: state.siteConfig.newProductIds
        }
      });
      state.siteConfig = res.siteConfig;
      try { sessionStorage.removeItem("hw_cms_cache_v1"); sessionStorage.removeItem("hw_cms_cache_v2"); } catch {}
      showToast("Tampilan Produk Unggulan & Produk Baru berhasil disimpan!");
    } catch (err) {
      showToast(err.message || "Gagal menyimpan tampilan.", true);
    } finally {
      btns.forEach(b => { if (b) b.disabled = false; });
    }
  }

  // ── Knowledge Editor (Bot AI) ─────────────────────────────────────────────
  function renderKnowledgeEditor() {
    $("kb-list").innerHTML = state.knowledge
      .map(
        (e, i) => `
        <div class="kb-item" data-kb-idx="${i}">
          <div class="kb-item-head">
            <strong>#${i + 1} ${escapeHtml(e.title || "FAQ Baru")}</strong>
            <button type="button" class="btn btn-danger btn-sm" data-kb-del="${i}">Hapus</button>
          </div>
          <div class="grid-2">
            <label class="field">
              <span>Judul Topik</span>
              <input type="text" data-kb-field="title" value="${escapeHtml(e.title || "")}">
            </label>
            <label class="field">
              <span>Kata Kunci Pemicu (pisah koma)</span>
              <input type="text" data-kb-field="keywords" value="${escapeHtml(Array.isArray(e.keywords) ? e.keywords.join(", ") : e.keywords || "")}">
            </label>
          </div>
          <label class="field">
            <span>Jawaban Bot AI</span>
            <textarea rows="4" data-kb-field="answer">${escapeHtml(e.answer || "")}</textarea>
          </label>
          <div class="grid-2">
            <label class="field">
              <span>Label Tombol Link (opsional)</span>
              <input type="text" data-kb-field="linkLabel" value="${escapeHtml(e.link?.label || "")}" placeholder="Contoh: Buka Where to Buy">
            </label>
            <label class="field">
              <span>URL Tombol Link (opsional)</span>
              <input type="text" data-kb-field="linkHref" value="${escapeHtml(e.link?.href || "")}" placeholder="/where-to-buy/ atau https://...">
            </label>
          </div>
        </div>`
      )
      .join("");
  }

  function syncKnowledgeToState() {
    document.querySelectorAll("[data-kb-idx]").forEach(item => {
      const idx = Number(item.getAttribute("data-kb-idx"));
      const e = state.knowledge[idx];
      if (!e) return;
      e.title = item.querySelector('[data-kb-field="title"]').value.trim();
      e.keywords = item
        .querySelector('[data-kb-field="keywords"]')
        .value.split(",")
        .map(k => k.trim())
        .filter(Boolean);
      e.answer = item.querySelector('[data-kb-field="answer"]').value.trim();
      const label = item.querySelector('[data-kb-field="linkLabel"]').value.trim();
      const href = item.querySelector('[data-kb-field="linkHref"]').value.trim();
      if (label && href) {
        e.link = { label, href };
      } else {
        delete e.link;
      }
    });
  }

  async function saveKnowledge() {
    syncKnowledgeToState();
    const btn = $("save-kb-btn");
    btn.disabled = true;
    try {
      const res = await apiFetch("/admin/knowledge", {
        method: "PUT",
        body: { entries: state.knowledge }
      });
      state.knowledge = res.knowledge || state.knowledge;
      renderOverview();
      renderKnowledgeEditor();
      showToast("Pengetahuan Bot AI berhasil disimpan & langsung aktif!");
    } catch (err) {
      showToast(err.message || "Gagal menyimpan pengetahuan bot.", true);
    } finally {
      btn.disabled = false;
    }
  }

  // ── Event Bindings ────────────────────────────────────────────────────────
  function bindEvents() {
    $("login-form").addEventListener("submit", async e => {
      e.preventDefault();
      const btn = $("login-submit");
      btn.disabled = true;
      $("login-error").hidden = true;
      try {
        const res = await apiFetch("/auth/login", {
          method: "POST",
          body: {
            username: $("login-username").value.trim(),
            password: $("login-password").value
          }
        });
        state.token = res.token;
        state.username = res.username;
        localStorage.setItem(TOKEN_KEY, res.token);
        showApp();
        await loadOverview();
        showToast("Berhasil masuk ke Admin Dashboard.");
      } catch (err) {
        $("login-error").textContent = err.message || "Login gagal.";
        $("login-error").hidden = false;
      } finally {
        btn.disabled = false;
      }
    });

    $("logout-btn").addEventListener("click", () => {
      clearSession();
      $("login-password").value = "";
      showLogin();
    });

    $("refresh-btn").addEventListener("click", async () => {
      try {
        await loadOverview();
        showToast("Data terbaru berhasil dimuat.");
      } catch (err) {
        showToast(err.message || "Gagal memuat ulang data.", true);
      }
    });

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    document.querySelectorAll("[data-goto-tab]").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-goto-tab")));
    });

    $("mobile-menu-btn").addEventListener("click", () => $("sidebar").classList.add("is-open"));
    $("sidebar-close").addEventListener("click", () => $("sidebar").classList.remove("is-open"));
    $("sidebar-backdrop").addEventListener("click", () => $("sidebar").classList.remove("is-open"));

    // Banners
    $("add-hero-banner-btn").addEventListener("click", () => {
      syncBannerInputsToState();
      state.siteConfig.heroBanners.push({
        id: `hero-${Date.now()}`,
        image: "assets/banners/lan/13.webp",
        alt: "Banner Baru HOWELL",
        link: "/produk/",
        tabLabel: "Banner Baru"
      });
      renderBannersEditor();
    });
    $("save-banners-btn").addEventListener("click", saveBanners);
    $("save-banners-btn-2").addEventListener("click", saveBanners);

    // Brand Videos
    const addVideoBtn = $("add-video-btn");
    if (addVideoBtn) {
      addVideoBtn.addEventListener("click", () => {
        syncVideosToState();
        if (!Array.isArray(state.siteConfig.brandVideos)) state.siteConfig.brandVideos = [];
        if (state.siteConfig.brandVideos.length >= 6) {
          showToast("Maksimal 6 video yang dapat ditampilkan.", true);
          return;
        }
        state.siteConfig.brandVideos.push({
          id: `brand-video-${Date.now()}`,
          title: `Video Brand HOWELL ${state.siteConfig.brandVideos.length + 1}`,
          url: "",
          embedUrl: "",
          provider: "",
          orientation: "landscape"
        });
        renderVideosEditor();
      });
    }
    const saveVideosBtn = $("save-videos-btn");
    if (saveVideosBtn) saveVideosBtn.addEventListener("click", saveVideos);

    const videosListEl = $("videos-editor-list");
    if (videosListEl) {
      const refreshVideoRowPreview = row => {
        const urlInp = row.querySelector('[data-video-field="url"]');
        const oriSel = row.querySelector('[data-video-field="orientation"]');
        const titleInp = row.querySelector('[data-video-field="title"]');
        const badgeWrap = row.querySelector("[data-video-badge]");
        const previewWrap = row.querySelector("[data-video-preview]");
        const parsed = parseVideoUrl(urlInp ? urlInp.value : "");
        const oriVal = oriSel ? oriSel.value : "landscape";
        if (previewWrap) {
          previewWrap.classList.toggle("video-preview--portrait", oriVal === "portrait");
          previewWrap.classList.toggle("video-preview--banner", oriVal === "banner");
          previewWrap.innerHTML = parsed
            ? `<iframe src="${escapeHtml(toAdminPreviewUrl(parsed.embedUrl))}" title="${escapeHtml((titleInp && titleInp.value) || "Preview Video")}" loading="lazy" allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;" allowfullscreen="true"></iframe>`
            : `<div class="video-preview-empty">Tempel link valid dari Bunny Stream, YouTube, atau Google Drive untuk melihat preview.</div>`;
        }
        if (badgeWrap) {
          badgeWrap.innerHTML = parsed
            ? `<span class="video-provider-badge">${escapeHtml(parsed.providerLabel)}</span>`
            : `<span class="video-provider-badge is-invalid">URL belum dikenali</span>`;
        }
      };

      videosListEl.addEventListener("click", e => {
        const oriBtn = e.target.closest("[data-video-ori]");
        if (oriBtn) {
          const row = oriBtn.closest("[data-video-idx]");
          const val = oriBtn.getAttribute("data-video-ori");
          if (row && val) {
            const hiddenInp = row.querySelector('[data-video-field="orientation"]');
            if (hiddenInp) hiddenInp.value = val;
            row.querySelectorAll("[data-video-ori]").forEach(b => b.classList.toggle("is-active", b === oriBtn));
            syncVideosToState();
            refreshVideoRowPreview(row);
          }
          return;
        }
        const del = e.target.closest("[data-video-delete]");
        if (del) {
          syncVideosToState();
          state.siteConfig.brandVideos.splice(Number(del.getAttribute("data-video-delete")), 1);
          renderVideosEditor();
          return;
        }
        const mv = e.target.closest("[data-video-move]");
        if (mv) {
          syncVideosToState();
          const i = Number(mv.getAttribute("data-idx"));
          const dir = mv.getAttribute("data-video-move") === "up" ? -1 : 1;
          const arr = state.siteConfig.brandVideos;
          const j = i + dir;
          if (j >= 0 && j < arr.length) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            renderVideosEditor();
          }
        }
      });

      let previewDebounce = null;
      const updateVideoBadgeOnly = row => {
        const urlInp = row.querySelector('[data-video-field="url"]');
        const badgeWrap = row.querySelector("[data-video-badge]");
        const parsed = parseVideoUrl(urlInp ? urlInp.value : "");
        if (badgeWrap) {
          badgeWrap.innerHTML = parsed
            ? `<span class="video-provider-badge">${escapeHtml(parsed.providerLabel)}</span>`
            : `<span class="video-provider-badge is-invalid">URL belum dikenali</span>`;
        }
      };

      videosListEl.addEventListener("input", e => {
        const row = e.target.closest("[data-video-idx]");
        if (!row) return;
        syncVideosToState();
        if (e.target.matches('[data-video-field="url"]')) {
          updateVideoBadgeOnly(row);
          clearTimeout(previewDebounce);
          previewDebounce = setTimeout(() => refreshVideoRowPreview(row), 350);
        }
      });

      videosListEl.addEventListener("change", e => {
        const row = e.target.closest("[data-video-idx]");
        if (!row) return;
        if (e.target.matches('[data-video-field="url"], [data-video-field="orientation"]')) {
          syncVideosToState();
          refreshVideoRowPreview(row);
        }
      });
    }

    $("hero-banners-list").addEventListener("click", e => {
      const del = e.target.closest("[data-hero-delete]");
      if (del) {
        syncBannerInputsToState();
        state.siteConfig.heroBanners.splice(Number(del.getAttribute("data-hero-delete")), 1);
        renderBannersEditor();
        return;
      }
      const mv = e.target.closest("[data-hero-move]");
      if (mv) {
        syncBannerInputsToState();
        const i = Number(mv.getAttribute("data-idx"));
        const dir = mv.getAttribute("data-hero-move") === "up" ? -1 : 1;
        const arr = state.siteConfig.heroBanners;
        const j = i + dir;
        if (j >= 0 && j < arr.length) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          renderBannersEditor();
        }
      }
    });

    $("hero-banners-list").addEventListener("change", e => {
      const input = e.target.closest("[data-hero-upload]");
      if (!input || !input.files?.[0]) return;
      const idx = Number(input.getAttribute("data-hero-upload"));
      syncBannerInputsToState();
      openCropModal(input.files[0], 1840, 576, `hero-${idx + 1}`, url => {
        if (state.siteConfig.heroBanners[idx]) {
          state.siteConfig.heroBanners[idx].image = url;
          renderBannersEditor();
        }
      });
      input.value = "";
    });

    $("offer-banners-list").addEventListener("change", e => {
      const input = e.target.closest("[data-offer-upload]");
      if (!input || !input.files?.[0]) return;
      const idx = Number(input.getAttribute("data-offer-upload"));
      syncBannerInputsToState();
      openCropModal(input.files[0], 1200, 675, `offer-${idx + 1}`, url => {
        if (state.siteConfig.offerBanners[idx]) {
          state.siteConfig.offerBanners[idx].image = url;
          renderBannersEditor();
        }
      });
      input.value = "";
    });

    // Crop modal
    document.querySelectorAll("[data-close-crop]").forEach(el => el.addEventListener("click", closeCropModal));
    ["crop-mode", "crop-zoom", "crop-x", "crop-y"].forEach(id => {
      $(id).addEventListener("input", drawCropCanvas);
      $(id).addEventListener("change", drawCropCanvas);
    });
    const resetCropBtn = $("crop-reset-btn");
    if (resetCropBtn) {
      resetCropBtn.addEventListener("click", () => {
        $("crop-zoom").value = "100";
        $("crop-x").value = "0";
        $("crop-y").value = "0";
        drawCropCanvas();
      });
    }
    const cropCanvas = $("crop-canvas");
    if (cropCanvas) {
      let dragging = false;
      let startClientX = 0;
      let startClientY = 0;
      let startXVal = 0;
      let startYVal = 0;
      cropCanvas.addEventListener("pointerdown", e => {
        if (!state.crop.img) return;
        dragging = true;
        startClientX = e.clientX;
        startClientY = e.clientY;
        startXVal = Number($("crop-x").value) || 0;
        startYVal = Number($("crop-y").value) || 0;
        cropCanvas.setPointerCapture?.(e.pointerId);
      });
      cropCanvas.addEventListener("pointermove", e => {
        if (!dragging) return;
        const rect = cropCanvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dxPct = ((e.clientX - startClientX) / rect.width) * 200;
        const dyPct = ((e.clientY - startClientY) / rect.height) * 200;
        $("crop-x").value = String(Math.max(-100, Math.min(100, Math.round(startXVal + dxPct))));
        $("crop-y").value = String(Math.max(-100, Math.min(100, Math.round(startYVal + dyPct))));
        drawCropCanvas();
      });
      const stopDrag = () => { dragging = false; };
      cropCanvas.addEventListener("pointerup", stopDrag);
      cropCanvas.addEventListener("pointercancel", stopDrag);
    }
    $("crop-apply-btn").addEventListener("click", applyCropAndUpload);

    // Products
    $("add-product-btn").addEventListener("click", () => openProductModal(null));
    $("product-search").addEventListener("input", renderProductsTable);
    $("product-cat-filter").addEventListener("change", renderProductsTable);
    $("products-tbody").addEventListener("click", e => {
      const ed = e.target.closest("[data-edit-prod]");
      if (ed) {
        const p = state.products.find(x => x.id === ed.getAttribute("data-edit-prod"));
        if (p) openProductModal(p);
        return;
      }
      const del = e.target.closest("[data-del-prod]");
      if (del) deleteProduct(del.getAttribute("data-del-prod"));
    });

    document.querySelectorAll("[data-close-product]").forEach(el => el.addEventListener("click", closeProductModal));
    $("product-form").addEventListener("submit", submitProductForm);
    $("prod-img-file").addEventListener("change", e => {
      if (e.target.files?.[0]) handleProductImageUpload(e.target.files[0]);
      e.target.value = "";
    });
    $("prod-image").addEventListener("input", e => {
      $("prod-img-preview").src = resolveImgUrl(e.target.value.trim());
    });

    const galFileInp = $("prod-gallery-file");
    if (galFileInp) {
      galFileInp.addEventListener("change", e => {
        if (e.target.files?.length) handleProductGalleryUpload(e.target.files);
        e.target.value = "";
      });
    }
    const galUrlAdd = $("prod-gallery-url-add");
    if (galUrlAdd) {
      galUrlAdd.addEventListener("click", () => {
        const inp = $("prod-gallery-url-input");
        const val = (inp ? inp.value : "").trim();
        if (!val) return;
        if (!/^(https?:\/\/|assets\/|\/(?!\/))/i.test(val)) {
          showToast("URL foto galeri harus diawali https://, http://, assets/, atau /.", true);
          return;
        }
        if (state.editingGallery.length >= 12) {
          showToast("Maksimal 12 foto galeri tambahan.", true);
          return;
        }
        if (state.editingGallery.includes(val) || val === $("prod-image").value.trim()) {
          showToast("Foto tersebut sudah ada di produk ini.", true);
          return;
        }
        state.editingGallery.push(val);
        inp.value = "";
        renderProductGalleryEditor();
      });
    }
    const galListEl = $("prod-gallery-list");
    if (galListEl) {
      galListEl.addEventListener("click", e => {
        const del = e.target.closest("[data-gal-del]");
        if (del) {
          state.editingGallery.splice(Number(del.getAttribute("data-gal-del")), 1);
          renderProductGalleryEditor();
          return;
        }
        const mv = e.target.closest("[data-gal-move]");
        if (mv) {
          const i = Number(mv.getAttribute("data-idx"));
          const dir = mv.getAttribute("data-gal-move") === "prev" ? -1 : 1;
          const j = i + dir;
          if (j >= 0 && j < state.editingGallery.length) {
            [state.editingGallery[i], state.editingGallery[j]] = [state.editingGallery[j], state.editingGallery[i]];
            renderProductGalleryEditor();
          }
          return;
        }
        const sm = e.target.closest("[data-gal-setmain]");
        if (sm) {
          const i = Number(sm.getAttribute("data-gal-setmain"));
          const chosen = state.editingGallery[i];
          if (!chosen) return;
          const prevMain = $("prod-image").value.trim();
          $("prod-image").value = chosen;
          $("prod-img-preview").src = resolveImgUrl(chosen);
          if (prevMain) {
            state.editingGallery[i] = prevMain;
          } else {
            state.editingGallery.splice(i, 1);
          }
          renderProductGalleryEditor();
          showToast("Foto dipindahkan menjadi foto utama. Klik 'Simpan Produk' untuk menyimpan.");
        }
      });
    }

    // Showcase
    $("add-hero-slot-btn").addEventListener("click", () => {
      syncHeroSlotsToState();
      const firstProd = state.products[0];
      if (!firstProd) return;
      state.siteConfig.heroShowcaseSlots.push({ id: firstProd.id, tag: firstProd.badge || "Unggulan" });
      renderShowcaseEditor();
    });
    $("hero-slots-list").addEventListener("click", e => {
      const del = e.target.closest("[data-slot-del]");
      if (del) {
        syncHeroSlotsToState();
        state.siteConfig.heroShowcaseSlots.splice(Number(del.getAttribute("data-slot-del")), 1);
        renderShowcaseEditor();
        return;
      }
      const mv = e.target.closest("[data-slot-move]");
      if (mv) {
        syncHeroSlotsToState();
        const i = Number(mv.getAttribute("data-idx"));
        const dir = mv.getAttribute("data-slot-move") === "up" ? -1 : 1;
        const arr = state.siteConfig.heroShowcaseSlots;
        const j = i + dir;
        if (j >= 0 && j < arr.length) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          renderShowcaseEditor();
        }
      }
    });
    $("add-new-product-btn").addEventListener("click", () => {
      const id = $("new-product-picker").value;
      if (!id) return;
      if (!state.siteConfig.newProductIds.includes(id)) {
        state.siteConfig.newProductIds.push(id);
        renderShowcaseEditor();
      }
    });
    $("new-products-list").addEventListener("click", e => {
      const del = e.target.closest("[data-new-del]");
      if (del) {
        state.siteConfig.newProductIds.splice(Number(del.getAttribute("data-new-del")), 1);
        renderShowcaseEditor();
      }
    });
    $("save-showcase-btn").addEventListener("click", saveShowcase);
    $("save-showcase-btn-2").addEventListener("click", saveShowcase);

    // Bot AI Knowledge
    $("add-kb-btn").addEventListener("click", () => {
      syncKnowledgeToState();
      state.knowledge.push({
        id: `faq-${Date.now()}`,
        title: "Topik FAQ Baru",
        keywords: [],
        answer: ""
      });
      renderKnowledgeEditor();
    });
    $("kb-list").addEventListener("click", e => {
      const del = e.target.closest("[data-kb-del]");
      if (del) {
        syncKnowledgeToState();
        state.knowledge.splice(Number(del.getAttribute("data-kb-del")), 1);
        renderKnowledgeEditor();
      }
    });
    $("save-kb-btn").addEventListener("click", saveKnowledge);

    // Analytics (GA4 & Meta Pixel)
    const anForm = $("analytics-form");
    if (anForm) {
      anForm.addEventListener("submit", async e => {
        e.preventDefault();
        const btn = $("an-save-btn");
        btn.disabled = true;
        try {
          const ga4Id = $("an-ga4").value.trim().toUpperCase();
          const metaPixelId = $("an-pixel").value.trim();
          const res = await apiFetch("/admin/analytics", {
            method: "PUT",
            body: { ga4Id, metaPixelId }
          });
          state.siteConfig.analytics = res.analytics || { ga4Id, metaPixelId };
          try { sessionStorage.removeItem("hw_cms_cache_v1"); sessionStorage.removeItem("hw_cms_cache_v2"); } catch {}
          showToast("Pengaturan Analytics berhasil disimpan & langsung aktif!");
        } catch (err) {
          showToast(err.message || "Gagal menyimpan pengaturan Analytics.", true);
        } finally {
          btn.disabled = false;
        }
      });
    }

    // Change Password
    $("password-form").addEventListener("submit", async e => {
      e.preventDefault();
      const newUsername = $("pw-username").value.trim();
      const currentPassword = $("pw-current").value;
      const newPassword = $("pw-new").value;
      const confirmPw = $("pw-confirm").value;
      if (newPassword !== confirmPw) {
        showToast("Konfirmasi password baru tidak sama.", true);
        return;
      }
      try {
        const res = await apiFetch("/auth/change-password", {
          method: "POST",
          body: { newUsername, currentPassword, newPassword }
        });
        state.token = res.token;
        state.username = res.username;
        localStorage.setItem(TOKEN_KEY, res.token);
        $("sidebar-username").textContent = res.username;
        $("pw-current").value = "";
        $("pw-new").value = "";
        $("pw-confirm").value = "";
        showToast("Username & password admin berhasil diperbarui.");
      } catch (err) {
        showToast(err.message || "Gagal memperbarui password.", true);
      }
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        if (!$("crop-modal").hidden) closeCropModal();
        else if (!$("product-modal").hidden) closeProductModal();
      }
    });
  }

  // ── Boot ──────────────────────────────────────────────────────────────────
  async function boot() {
    bindEvents();
    if (!state.token) {
      showLogin();
      return;
    }
    try {
      const me = await apiFetch("/auth/me");
      state.username = me.username;
      showApp();
      await loadOverview();
    } catch {
      clearSession();
      showLogin();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
