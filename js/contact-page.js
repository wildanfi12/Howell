/* ==========================================================================
   HOWELL INDONESIA - DEDICATED CONTACT PAGE CONTROLLER (/hubungi-kami/)
   ========================================================================== */

(function () {
  "use strict";

  const WA_CS_NUMBER = "6281188031976";
  const WA_B2B_NUMBER = "6281188031976";
  const STORAGE_KEY = "howell_v2_inquiry";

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

  let inquiry = loadInquiry();

  function getCategories() {
    return typeof HOWELL_CATEGORIES !== "undefined" ? HOWELL_CATEGORIES : [];
  }

  function categoryToPath(catId) {
    if (!catId || catId === "all") return "/produk/";
    return `/kategori/${CATEGORY_SLUGS[catId] || catId}/`;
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiry));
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
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  function renderMenus() {
    const cats = getCategories();
    const mobileCats = document.getElementById("mobile-category-list");
    if (mobileCats) {
      mobileCats.innerHTML = cats
        .map(cat => {
          const cName = window.howellCatName ? window.howellCatName(cat.id, cat.name) : cat.name;
          return `<li><a href="${categoryToPath(cat.id)}" class="cat-sidebar-btn"><span>${escapeHtml(cName)}</span></a></li>`;
        })
        .join("");
    }

    const footerList = document.getElementById("footer-category-links");
    if (footerList) {
      footerList.innerHTML = cats
        .slice(0, 6)
        .map(cat => {
          const cName = window.howellCatName ? window.howellCatName(cat.id, cat.name) : cat.name;
          return `<li><a href="${categoryToPath(cat.id)}" class="footer-link">${escapeHtml(cName)}</a></li>`;
        })
        .join("");
    }
  }

  function updateInquiryBadges() {
    const count = inquiry.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
    ["header-inquiry-count", "mobile-inquiry-count", "bottom-inquiry-count"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(count);
    });
  }

  function renderInquiryDrawer() {
    const body = document.getElementById("inquiry-drawer-body");
    const footer = document.getElementById("inquiry-drawer-footer");
    if (!body || !footer) return;

    if (inquiry.length === 0) {
      body.innerHTML = `
        <div class="empty-drawer-state">
          <p><strong>Keranjang Anda masih kosong.</strong></p>
          <p style="margin-top:6px;">Pilih produk dari katalog untuk menambahkan ke daftar keranjang.</p>
          <a href="/produk/" class="btn-primary-pill" style="margin-top:16px;">Jelajahi Produk</a>
        </div>`;
      footer.innerHTML = "";
      return;
    }

    let total = 0;
    let hasTbd = false;
    body.innerHTML = inquiry
      .map((item, idx) => {
        const unitPrice = Number(item.price) || 0;
        if (unitPrice <= 0) hasTbd = true;
        const sub = unitPrice * (Number(item.qty) || 1);
        total += sub;
        return `
          <div class="inquiry-item">
            <img src="${escapeHtml(encodeAssetPath(item.image))}" alt="${escapeHtml(item.name)}" width="58" height="58" onerror="this.src='assets/brand/howell-logo.png'">
            <div class="inquiry-item-body">
              <div class="inquiry-item-title">${escapeHtml(item.name)}</div>
              <div class="inquiry-item-meta">SKU: ${escapeHtml(item.sku || "-")}${item.variant ? ` | ${escapeHtml(item.variant)}` : ""}</div>
              <div class="inquiry-item-price">${unitPrice > 0 ? formatPrice(unitPrice) : "Konfirmasi WA"}</div>
              <div class="inquiry-item-actions">
                <div class="qty-stepper qty-stepper--sm">
                  <button type="button" data-qty-idx="${idx}" data-qty-delta="-1" aria-label="Kurangi jumlah">-</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-idx="${idx}" data-qty-delta="1" aria-label="Tambah jumlah">+</button>
                </div>
                <button type="button" class="inquiry-remove-btn" data-remove-idx="${idx}">Hapus</button>
              </div>
            </div>
          </div>`;
      })
      .join("");

    const totalLabel = hasTbd ? (total > 0 ? `${formatPrice(total)} + Konfirmasi WA` : "Konfirmasi WA") : formatPrice(total);
    const lines = ["Halo HOWELL Indonesia, saya ingin menanyakan ketersediaan produk berikut:"];
    inquiry.forEach((it, i) => {
      const unitPrice = Number(it.price) || 0;
      const qty = Number(it.qty) || 1;
      lines.push(`${i + 1}. ${it.name} (SKU: ${it.sku || "-"})${it.variant ? ` [${it.variant}]` : ""} x ${qty} - ${unitPrice > 0 ? formatPrice(unitPrice * qty) : "Konfirmasi harga via WA"}`);
    });
    lines.push("", `Estimasi total: ${totalLabel}`);
    const waText = lines.join("\n");

    footer.innerHTML = `
      <div class="inquiry-total-row">
        <span>Estimasi Total</span>
        <span>${escapeHtml(totalLabel)}</span>
      </div>
      <a href="https://wa.me/${WA_CS_NUMBER}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" class="btn-primary-pill" style="width:100%;">Kirim Semua ke WhatsApp</a>
      <button type="button" class="btn-outline-pill" id="inquiry-clear-btn" style="width:100%;">Kosongkan Daftar</button>`;

    body.querySelectorAll("[data-qty-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-qty-idx"));
        const delta = Number(btn.getAttribute("data-qty-delta"));
        if (!inquiry[idx]) return;
        inquiry[idx].qty = (Number(inquiry[idx].qty) || 1) + delta;
        if (inquiry[idx].qty <= 0) inquiry.splice(idx, 1);
        saveInquiry();
        renderInquiryDrawer();
      });
    });

    body.querySelectorAll("[data-remove-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        inquiry.splice(Number(btn.getAttribute("data-remove-idx")), 1);
        saveInquiry();
        renderInquiryDrawer();
      });
    });

    const clearBtn = document.getElementById("inquiry-clear-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        inquiry = [];
        saveInquiry();
        renderInquiryDrawer();
      });
    }
  }

  function openInquiryDrawer() {
    renderInquiryDrawer();
    document.getElementById("inquiry-backdrop")?.classList.add("is-open");
    document.getElementById("inquiry-drawer")?.classList.add("is-open");
    document.body.classList.add("modal-open");
  }

  function closeInquiryDrawer() {
    document.getElementById("inquiry-backdrop")?.classList.remove("is-open");
    document.getElementById("inquiry-drawer")?.classList.remove("is-open");
    document.body.classList.remove("modal-open");
  }

  function openMobileDrawer() {
    document.getElementById("mobile-drawer-backdrop")?.classList.add("is-open");
    document.getElementById("mobile-drawer")?.classList.add("is-open");
    document.getElementById("mobile-menu-trigger")?.setAttribute("aria-expanded", "true");
    document.body.classList.add("modal-open");
  }

  function closeMobileDrawer() {
    document.getElementById("mobile-drawer-backdrop")?.classList.remove("is-open");
    document.getElementById("mobile-drawer")?.classList.remove("is-open");
    document.getElementById("mobile-menu-trigger")?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-open");
  }

  function closeDropdown() {
    document.querySelectorAll(".nav-dropdown-item.is-open").forEach(item => {
      item.classList.remove("is-open");
      item.querySelector(".nav-dropdown-trigger")?.setAttribute("aria-expanded", "false");
    });
  }

  function bindEvents() {
    document.addEventListener("click", e => {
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

    ["header-search-form", "mobile-search-form"].forEach(id => {
      const form = document.getElementById(id);
      if (!form) return;
      form.addEventListener("submit", e => {
        e.preventDefault();
        const inp = form.querySelector("input");
        const q = (inp ? inp.value : "").trim();
        window.location.href = `/produk/${q ? `?q=${encodeURIComponent(q)}` : ""}`;
      });
    });

    ["open-inquiry-btn", "mobile-inquiry-trigger", "mobile-tab-inquiry"].forEach(id => {
      document.getElementById(id)?.addEventListener("click", openInquiryDrawer);
    });
    document.getElementById("close-inquiry-btn")?.addEventListener("click", closeInquiryDrawer);
    document.getElementById("inquiry-backdrop")?.addEventListener("click", closeInquiryDrawer);

    ["mobile-menu-trigger", "mobile-tab-menu"].forEach(id => {
      document.getElementById(id)?.addEventListener("click", openMobileDrawer);
    });
    document.getElementById("close-mobile-drawer-btn")?.addEventListener("click", closeMobileDrawer);
    document.getElementById("mobile-drawer-backdrop")?.addEventListener("click", closeMobileDrawer);

    // Form Hubungi Kami -> WhatsApp CS / B2B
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

    const header = document.getElementById("site-header");
    window.addEventListener(
      "scroll",
      () => {
        header?.classList.toggle("is-scrolled", window.scrollY > 40);
      },
      { passive: true }
    );

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeInquiryDrawer();
        closeMobileDrawer();
        closeDropdown();
      }
    });
  }

  function init() {
    renderMenus();
    updateInquiryBadges();
    bindEvents();
    window.addEventListener("howell:langchange", () => {
      renderMenus();
      renderInquiryDrawer();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
