/* ==========================================================================
   HOWELL INDONESIA - ANALYTICS LOADER (GA4 & META PIXEL)
   Mengambil ID tracking dari VPS CMS API (/admin/ -> Bot AI & Akun)
   ========================================================================== */

(function () {
  "use strict";

  let gaLoaded = "";
  let pixelLoaded = "";

  function loadGa4(ga4Id) {
    if (!ga4Id || gaLoaded === ga4Id || !/^G-[A-Z0-9]{4,20}$/.test(ga4Id)) return;
    gaLoaded = ga4Id;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", ga4Id);

    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(s);
  }

  function loadMetaPixel(pixelId) {
    if (!pixelId || pixelLoaded === pixelId || !/^\d{6,20}$/.test(pixelId)) return;
    pixelLoaded = pixelId;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }

  function track(eventName, params) {
    const data = params || {};
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, data);
      }
      if (typeof window.fbq === "function") {
        if (eventName === "add_to_cart") window.fbq("track", "AddToCart", data);
        else if (eventName === "whatsapp_click") window.fbq("track", "Contact", data);
        else window.fbq("trackCustom", eventName, data);
      }
    } catch {}
  }

  function applyAnalytics(cfg) {
    if (!cfg || !cfg.analytics) return;
    if (cfg.analytics.ga4Id) loadGa4(String(cfg.analytics.ga4Id).trim());
    if (cfg.analytics.metaPixelId) loadMetaPixel(String(cfg.analytics.metaPixelId).trim());
  }

  function bindAutoEvents() {
    document.addEventListener(
      "click",
      e => {
        const a = e.target.closest("a[href]");
        if (a) {
          const href = a.getAttribute("href") || "";
          if (/shopee\.co\.id|tokopedia\.com|tiktok\.com/i.test(href)) {
            const mp = /shopee/i.test(href) ? "shopee" : /tokopedia/i.test(href) ? "tokopedia" : "tiktok";
            track("marketplace_click", { marketplace: mp, link_url: href });
          } else if (/wa\.me\//i.test(href)) {
            const isB2b = /B2B/i.test(href) || /B2B/i.test(a.textContent || "");
            track("whatsapp_click", { channel: isB2b ? "b2b" : "cs", page_path: location.pathname });
          } else if (href.includes("/katalog-pdf/")) {
            track("catalog_pdf_click", { page_path: location.pathname });
          }
        }
        const addBtn = e.target.closest("[data-add-inquiry], [data-add-inquiry-id], #pdp-add-inquiry");
        if (addBtn) {
          const prodId = addBtn.getAttribute("data-add-inquiry") || addBtn.getAttribute("data-add-inquiry-id") || "";
          track("add_to_cart", { product_id: prodId, page_path: location.pathname });
        }
      },
      true
    );
  }

  window.howellTrack = track;

  if (window.HOWELL_CMS_DATA) {
    applyAnalytics(window.HOWELL_CMS_DATA);
  }
  window.addEventListener("howell:cmsupdate", e => applyAnalytics(e.detail));

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAutoEvents);
  } else {
    bindAutoEvents();
  }
})();
