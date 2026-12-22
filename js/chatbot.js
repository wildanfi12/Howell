/* ==========================================================================
   HOWELL INDONESIA - FLOATING ASSISTANT BOT (VPS-READY)
   Konfigurasi koneksi VPS cukup ubah BOT_CONFIG.apiUrl di bawah ini
   atau override lewat window.HOWELL_BOT_CONFIG sebelum script ini dimuat.
   ========================================================================== */

(function () {
  "use strict";

  const DEFAULT_CONFIG = {
    // Isi URL endpoint POST VPS Anda di sini, contoh:
    // apiUrl: "https://bot.howellcable.com/api/chat",
    apiUrl: "https://inventory.howellcable.site/bot-api/chat",
    apiKey: "",
    timeoutMs: 15000,
    botName: "HOWELL Assistant",
    botSubtitle: "Tanya produk, SKU & spesifikasi",
    waCsNumber: "6281188031976",
    waB2bNumber: "6285771666931",
    maxHistory: 30
  };

  const CONFIG = Object.assign({}, DEFAULT_CONFIG, window.HOWELL_BOT_CONFIG || {});
  const SID_KEY = "howell_bot_sid";
  const HIST_KEY = "howell_bot_history";

  const QUICK_PROMPTS = [
    "Rekomendasi HDMI 8K",
    "Kabel LAN Cat8",
    "Where to Buy",
    "Penawaran B2B"
  ];

  const STOP_WORDS = new Set([
    "apa", "apakah", "ada", "yang", "dan", "atau", "untuk", "buat", "di", "ke", "dari",
    "saya", "aku", "kami", "mau", "cari", "butuh", "tanya", "rekomendasi", "dong", "ya",
    "kak", "min", "admin", "bot", "halo", "hai", "hi", "hello", "selamat", "pagi", "siang",
    "sore", "malam", "berapa", "harga", "info", "produk", "barang", "howell", "kabel", "cable"
  ]);

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPrice(val) {
    if (typeof window.formatRupiah === "function") return window.formatRupiah(val);
    return "Rp " + Math.round(val || 0).toLocaleString("id-ID");
  }

  function encodeAssetPath(p) {
    if (!p) return "assets/brand/howell-logo.png";
    if (/^(https?:|data:|\/)/i.test(p)) return p;
    return p.split("/").map(encodeURIComponent).join("/");
  }

  function getSessionId() {
    try {
      let sid = sessionStorage.getItem(SID_KEY);
      if (!sid) {
        sid = "hw-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
        sessionStorage.setItem(SID_KEY, sid);
      }
      return sid;
    } catch {
      return "hw-temp-" + Date.now().toString(36);
    }
  }

  function loadHistory() {
    try {
      const raw = sessionStorage.getItem(HIST_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      const trimmed = list.slice(-CONFIG.maxHistory);
      sessionStorage.setItem(HIST_KEY, JSON.stringify(trimmed));
    } catch {}
  }

  function labelForBareUrl(url) {
    if (/shopee\.co\.id/i.test(url)) return "Shopee";
    if (/tokopedia\.com/i.test(url)) return "Tokopedia";
    if (/tiktok\.com/i.test(url)) return "TikTok Shop";
    if (/instagram\.com/i.test(url)) return "Instagram";
    if (/share\.google|maps\.google|goo\.gl/i.test(url)) return "Google Maps";
    if (/wa\.me|whatsapp\.com/i.test(url)) return "WhatsApp";
    if (/howellcable\.com/i.test(url)) return "Website HOWELL";
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "Buka Link";
    }
  }

  function formatBotBubbleHtml(rawText) {
    const escaped = escapeHtml(rawText);
    const makeLink = (label, rawHref) => {
      const href = sanitizeHref(String(rawHref || "").replace(/&amp;/g, "&"));
      const isExt = /^https?:\/\//i.test(href);
      const attrs = isExt ? ` target="_blank" rel="noopener noreferrer"` : "";
      return `<a href="${escapeHtml(href)}" class="hw-bot-inline-link"${attrs}>${label}</a>`;
    };

    // 1. Replace markdown links [Label](url) using placeholders so bare-URL pass doesn't touch them
    const tokens = [];
    let out = escaped.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, (_, label, url) => {
      const idx = tokens.push(makeLink(label.trim(), url.trim())) - 1;
      return `@@HWLINK_${idx}@@`;
    });

    // 2. Replace any stray bare https:// URLs with short labeled buttons
    out = out.replace(/https?:\/\/[^\s<>,)]+/g, match => {
      let cleanUrl = match;
      let trail = "";
      while (/[.;!?]$/.test(cleanUrl)) {
        trail = cleanUrl.slice(-1) + trail;
        cleanUrl = cleanUrl.slice(0, -1);
      }
      const rawUrl = cleanUrl.replace(/&amp;/g, "&");
      const idx = tokens.push(makeLink(escapeHtml(labelForBareUrl(rawUrl)), rawUrl)) - 1;
      return `@@HWLINK_${idx}@@${trail}`;
    });

    // 3. Render simple **bold** safely
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

    // 4. Restore link button HTML
    return out.replace(/@@HWLINK_(\d+)@@/g, (_, i) => tokens[Number(i)] || "");
  }

  function sanitizeHref(href) {
    if (!href) return "/";
    if (href.startsWith("/") && !href.startsWith("//")) return href;
    if (/^https?:\/\//i.test(href)) return href;
    return "/";
  }

  // ── Local Product Knowledge Fallback (aktif sebelum VPS dihubungkan) ──────
  function getLocalProducts() {
    return typeof HOWELL_PRODUCTS !== "undefined" && Array.isArray(HOWELL_PRODUCTS)
      ? HOWELL_PRODUCTS
      : [];
  }

  function findMatchingProducts(query) {
    const clean = query.toLowerCase().replace(/[^a-z0-9\s/-]/g, " ");
    const tokens = clean
      .split(/\s+/)
      .filter(t => t.length >= 2 && !STOP_WORDS.has(t));

    // Also keep raw alphanumeric terms for exact SKU lookups (e.g. "h0403", "dp0403")
    const skuTerms = clean.split(/\s+/).filter(t => /[0-9]/.test(t) && t.length >= 3);
    const searchTerms = Array.from(new Set([...tokens, ...skuTerms]));

    if (searchTerms.length === 0) return [];

    const scored = [];
    for (const p of getLocalProducts()) {
      const name = String(p.name || "").toLowerCase();
      const sku = String(p.sku || "").toLowerCase();
      const cat = String(p.categoryName || "").toLowerCase();
      const tagline = String(p.tagline || "").toLowerCase();
      const summary = String(p.summary || "").toLowerCase();
      const specs = p.specs ? Object.values(p.specs).join(" ").toLowerCase() : "";
      const hay = `${name} ${sku} ${cat} ${tagline} ${summary} ${specs}`;

      let score = 0;
      for (const t of searchTerms) {
        if (sku.includes(t)) score += 12;
        if (name.includes(t)) score += 6;
        if (cat.includes(t)) score += 4;
        if (tagline.includes(t) || summary.includes(t)) score += 2;
        if (specs.includes(t)) score += 2;
        if (!hay.includes(t)) score -= 1;
      }

      if (score >= 4) {
        scored.push({ p, score });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map(item => ({
      id: item.p.id,
      name: item.p.name,
      sku: item.p.sku || "-",
      price: item.p.price || 0,
      image: item.p.image || "",
      url: `/produk/${encodeURIComponent(item.p.id)}/`
    }));
  }

  function localKnowledgeReply(text) {
    const q = text.toLowerCase();

    if (/^(halo|hai|hi|hello|pagi|siang|sore|malam|tes|test)[\s!?.]*$/.test(q.trim())) {
      return {
        text: "Halo, selamat datang di HOWELL Indonesia. Silakan tanyakan produk, SKU, panjang kabel, garansi, lokasi pembelian, atau penawaran B2B.",
        products: []
      };
    }

    if (/(where to buy|beli dimana|beli di mana|toko|offline|paperclip|marketplace|shopee|tokopedia|tiktok)/.test(q)) {
      return {
        text: "Saat ini produk resmi HOWELL hanya tersedia secara online melalui Official Store kami di Shopee, Tokopedia, dan TikTok Shop.\n\nSilakan buka halaman Where to Buy untuk tautan lengkap.",
        link: { label: "Buka Where to Buy", href: "/where-to-buy/" },
        products: []
      };
    }

    if (/(garansi|warranty|rusak|klaim|retur)/.test(q)) {
      return {
        text: "Seluruh produk resmi PT Howell Niaga Indonesia dilindungi garansi resmi 12 & 24 bulan (sesuai seri produk). Untuk bantuan klaim garansi, silakan hubungi CS WhatsApp +62 811-8803-1976 atau isi form Hubungi Kami.",
        link: { label: "Isi Form Hubungi Kami", href: "/hubungi-kami/" },
        products: []
      };
    }

    if (/(pdf|katalog|catalog|karton|qty|download)/.test(q)) {
      return {
        text: "Daftar lengkap 399 SKU beserta panjang kabel dan isi per karton tersedia di Download PDF Center dan dapat langsung dicetak atau disimpan sebagai PDF.",
        link: { label: "Buka Download PDF Center", href: "/katalog-pdf/" },
        products: []
      };
    }

    if (/(b2b|grosir|reseller|distributor|kerja sama|kerjasama|faktur pajak|proyek|tender|pengadaan)/.test(q)) {
      return {
        text: "HOWELL melayani pengadaan B2B, reseller, proyek, dan penerbitan Faktur Pajak resmi. Hubungi Sales B2B kami di WhatsApp +62 857-7166-6931 atau kirim detail kebutuhan lewat form Hubungi Kami.",
        link: { label: "Chat Sales B2B", href: `https://wa.me/${CONFIG.waB2bNumber}?text=${encodeURIComponent("Halo Sales B2B Howell, saya ingin menanyakan penawaran kerja sama / pengadaan B2B.")}` },
        products: []
      };
    }

    if (/(alamat|lokasi|kantor|jam|buka|operasional|kontak|telepon|email|whatsapp|wa)/.test(q)) {
      return {
        text: "PT Howell Niaga Indonesia\nAlamat: Jl. Pluit Raya Kav 19 Blok G No. 7-8, Penjaringan, Jakarta Utara 14440\nJam operasional: Senin - Sabtu, 07:00 - 20:00 WIB\nWhatsApp CS: +62 811-8803-1976\nEmail: nick@howellcable.com",
        link: { label: "Halaman Hubungi Kami", href: "/hubungi-kami/" },
        products: []
      };
    }

    const matches = findMatchingProducts(text);
    if (matches.length > 0) {
      return {
        text: `Saya menemukan ${matches.length} produk HOWELL yang sesuai dengan "${text.trim()}":`,
        products: matches
      };
    }

    return {
      text: "Saat ini saya belum menemukan jawaban pasti untuk pertanyaan tersebut. Anda bisa jelajahi semua produk di katalog atau langsung hubungi CS WhatsApp kami (+62 811-8803-1976).",
      link: { label: "Chat CS WhatsApp", href: `https://wa.me/${CONFIG.waCsNumber}?text=${encodeURIComponent(`Halo HOWELL, saya ingin bertanya: ${text.trim()}`)}` },
      products: []
    };
  }

  // ── VPS API Connector ─────────────────────────────────────────────────────
  async function askBotBackend(userText, history) {
    if (!CONFIG.apiUrl) {
      return localKnowledgeReply(userText);
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CONFIG.timeoutMs);

    try {
      const headers = { "Content-Type": "application/json" };
      if (CONFIG.apiKey) headers["x-api-key"] = CONFIG.apiKey;

      const payload = {
        sessionId: getSessionId(),
        lang: (window.howellGetLang ? window.howellGetLang() : localStorage.getItem("howell_lang")) || "id",
        message: userText,
        history: history.slice(-10).map(m => ({ role: m.role, text: m.text })),
        page: {
          path: window.location.pathname,
          title: document.title
        }
      };

      const res = await fetch(CONFIG.apiUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      const replyText = data.reply || data.answer || data.message || data.response || data.text || "";
      if (!replyText) throw new Error("Empty reply");

      const products = Array.isArray(data.products)
        ? data.products.slice(0, 4).map(p => ({
            id: p.id || "",
            name: p.name || p.title || "Produk HOWELL",
            sku: p.sku || "-",
            price: Number(p.price || 0),
            image: p.image || "",
            url: sanitizeHref(p.url || (p.id ? `/produk/${encodeURIComponent(p.id)}/` : "/produk/"))
          }))
        : [];

      const link =
        data.link && data.link.href && data.link.label
          ? { label: String(data.link.label), href: sanitizeHref(String(data.link.href)) }
          : null;

      return { text: String(replyText), products, link };
    } catch {
      const fallback = localKnowledgeReply(userText);
      fallback.text = fallback.text + "\n\n(Koneksi ke server assistant sedang sibuk, menampilkan informasi dari katalog.)";
      return fallback;
    } finally {
      clearTimeout(timer);
    }
  }

  // ── DOM Builder & Interactions ────────────────────────────────────────────
  function buildWidget() {
    if (document.getElementById("hw-bot-root")) return;

    const root = document.createElement("div");
    root.id = "hw-bot-root";
    root.className = "hw-bot-root";
    root.innerHTML = `
      <div class="hw-bot-panel" id="hw-bot-panel" role="dialog" aria-modal="false" aria-label="${escapeHtml(CONFIG.botName)}" aria-hidden="true">
        <div class="hw-bot-header">
          <div class="hw-bot-head-info">
            <div class="hw-bot-title">${escapeHtml(CONFIG.botName)}</div>
            <div class="hw-bot-subtitle">${escapeHtml(CONFIG.botSubtitle)}</div>
          </div>
          <div class="hw-bot-head-actions">
            <button type="button" class="hw-bot-head-btn" id="hw-bot-reset" title="Mulai ulang percakapan">Reset</button>
            <button type="button" class="hw-bot-head-btn" id="hw-bot-close">Tutup</button>
          </div>
        </div>
        <div class="hw-bot-messages" id="hw-bot-messages" aria-live="polite"></div>
        <div class="hw-bot-quick" id="hw-bot-quick">
          ${QUICK_PROMPTS.map(q => `<button type="button" class="hw-bot-chip" data-bot-prompt="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join("")}
        </div>
        <form class="hw-bot-form" id="hw-bot-form">
          <label for="hw-bot-input" class="sr-only">Tulis pertanyaan Anda</label>
          <input type="text" id="hw-bot-input" class="hw-bot-input" placeholder="Tulis pertanyaan produk atau SKU..." autocomplete="off">
          <button type="submit" class="hw-bot-send" id="hw-bot-send">Kirim</button>
        </form>
      </div>
      <button type="button" class="hw-bot-launcher" id="hw-bot-launcher" aria-expanded="false" aria-controls="hw-bot-panel" aria-label="Buka ${escapeHtml(CONFIG.botName)}">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <span class="hw-bot-launcher-label">Tanya Bot</span>
      </button>
    `;
    document.body.appendChild(root);

    const panel = document.getElementById("hw-bot-panel");
    const launcher = document.getElementById("hw-bot-launcher");
    const messagesEl = document.getElementById("hw-bot-messages");
    const form = document.getElementById("hw-bot-form");
    const input = document.getElementById("hw-bot-input");
    const sendBtn = document.getElementById("hw-bot-send");
    const closeBtn = document.getElementById("hw-bot-close");
    const resetBtn = document.getElementById("hw-bot-reset");

    let history = loadHistory();
    let isBusy = false;

    function renderMessageNode(msg) {
      const wrap = document.createElement("div");
      wrap.className = `hw-bot-msg hw-bot-msg--${msg.role === "user" ? "user" : "bot"}`;

      const bubble = document.createElement("div");
      bubble.className = "hw-bot-bubble";
      if (msg.role === "user") {
        bubble.textContent = msg.text;
      } else {
        bubble.innerHTML = formatBotBubbleHtml(msg.text);
      }
      wrap.appendChild(bubble);

      if (msg.role !== "user" && Array.isArray(msg.products) && msg.products.length > 0) {
        const list = document.createElement("div");
        list.className = "hw-bot-products";
        list.innerHTML = msg.products
          .map(
            p => `
              <a href="${escapeHtml(sanitizeHref(p.url))}" class="hw-bot-product-card">
                ${p.image ? `<img src="${escapeHtml(encodeAssetPath(p.image))}" alt="${escapeHtml(p.name)}" width="44" height="44" loading="lazy" onerror="this.style.display='none'">` : ""}
                <div class="hw-bot-product-meta">
                  <div class="hw-bot-product-name">${escapeHtml(p.name)}</div>
                  <div class="hw-bot-product-sub">SKU: ${escapeHtml(p.sku)}${p.price ? ` | ${formatPrice(p.price)}` : ""}</div>
                </div>
              </a>`
          )
          .join("");
        wrap.appendChild(list);
      }

      if (msg.role !== "user" && msg.link && msg.link.href && msg.link.label) {
        const a = document.createElement("a");
        a.className = "hw-bot-action-link";
        a.href = sanitizeHref(msg.link.href);
        if (/^https?:\/\//i.test(a.href)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.textContent = msg.link.label;
        wrap.appendChild(a);
      }

      return wrap;
    }

    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function ensureWelcome() {
      if (history.length === 0) {
        history = [
          {
            role: "bot",
            text: "Halo, saya HOWELL Assistant. Ada yang bisa dibantu seputar produk, SKU, spesifikasi kabel, garansi, atau pembelian B2B?",
            products: []
          }
        ];
      }
    }

    function renderAll() {
      ensureWelcome();
      messagesEl.innerHTML = "";
      history.forEach(m => messagesEl.appendChild(renderMessageNode(m)));
      scrollToBottom();
    }

    function openPanel() {
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      launcher.setAttribute("aria-expanded", "true");
      root.classList.add("is-open");
      renderAll();
      setTimeout(() => input.focus(), 80);
    }

    function closePanel() {
      if (!panel.classList.contains("is-open")) return;
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
      launcher.setAttribute("aria-expanded", "false");
      root.classList.remove("is-open");
    }

    async function handleSend(rawText) {
      const text = String(rawText || "").trim();
      if (!text || isBusy) return;

      isBusy = true;
      sendBtn.disabled = true;
      input.value = "";

      const userMsg = { role: "user", text };
      history.push(userMsg);
      saveHistory(history);
      messagesEl.appendChild(renderMessageNode(userMsg));

      const typing = document.createElement("div");
      typing.className = "hw-bot-msg hw-bot-msg--bot hw-bot-typing";
      const typingText = (window.howellGetDict && window.howellGetDict().bot && window.howellGetDict().bot.typing) || "Sedang mengetik...";
      typing.innerHTML = `<div class="hw-bot-bubble">${escapeHtml(typingText)}</div>`;
      messagesEl.appendChild(typing);
      scrollToBottom();

      const reply = await askBotBackend(text, history);
      typing.remove();

      const botMsg = {
        role: "bot",
        text: reply.text,
        products: reply.products || [],
        link: reply.link || null
      };
      history.push(botMsg);
      saveHistory(history);
      messagesEl.appendChild(renderMessageNode(botMsg));
      scrollToBottom();

      isBusy = false;
      sendBtn.disabled = false;
      input.focus();
    }

    launcher.addEventListener("click", () => {
      if (panel.classList.contains("is-open")) closePanel();
      else openPanel();
    });

    closeBtn.addEventListener("click", closePanel);

    resetBtn.addEventListener("click", () => {
      history = [];
      saveHistory(history);
      renderAll();
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      handleSend(input.value);
    });

    root.querySelectorAll("[data-bot-prompt]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!panel.classList.contains("is-open")) openPanel();
        handleSend(btn.getAttribute("data-bot-prompt"));
      });
    });

    document.addEventListener("click", e => {
      if (panel.classList.contains("is-open") && !root.contains(e.target)) {
        closePanel();
      }
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        closePanel();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildWidget);
  } else {
    buildWidget();
  }
})();
