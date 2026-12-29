/* ==========================================================================
   HOWELL INDONESIA - LIVE CMS HYDRATION LOADER
   Menyinkronkan Banner, Produk, Hero/New Produk dari VPS CMS API
   ========================================================================== */

(function () {
  "use strict";

  const CMS_URL = "https://inventory.howellcable.site/cms-api/site-data";
  const CACHE_KEY = "hw_cms_cache_v2";
  try { sessionStorage.removeItem("hw_cms_cache_v1"); } catch {}
  const CACHE_TTL_MS = 2 * 60 * 1000;
  const FETCH_TIMEOUT_MS = 5000;

  window.HOWELL_CMS_DATA = null;
  window.HOWELL_CMS_READY = false;

  function applyData(data, emitEvent) {
    if (!data || !data.ok) return false;

    if (Array.isArray(data.products) && data.products.length > 0 && typeof HOWELL_PRODUCTS !== "undefined") {
      const localVariantMeta = {};
      for (let i = 0; i < HOWELL_PRODUCTS.length; i++) {
        const lp = HOWELL_PRODUCTS[i];
        if (lp && lp.id) {
          localVariantMeta[lp.id] = {
            lengthPriceMap: lp.lengthPriceMap || null,
            lengthSkuMap: lp.lengthSkuMap || null
          };
        }
      }
      HOWELL_PRODUCTS.length = 0;
      for (let i = 0; i < data.products.length; i++) {
        const cp = data.products[i];
        const meta = cp && cp.id ? localVariantMeta[cp.id] : null;
        if (meta) {
          if (!cp.lengthPriceMap && meta.lengthPriceMap) cp.lengthPriceMap = meta.lengthPriceMap;
          if (!cp.lengthSkuMap && meta.lengthSkuMap) cp.lengthSkuMap = meta.lengthSkuMap;
        }
        HOWELL_PRODUCTS.push(cp);
      }
    }

    if (Array.isArray(data.categories) && typeof HOWELL_CATEGORIES !== "undefined") {
      const countMap = {};
      for (const c of data.categories) {
        if (c && c.id) countMap[c.id] = c.count;
      }
      for (const localCat of HOWELL_CATEGORIES) {
        if (localCat && Object.prototype.hasOwnProperty.call(countMap, localCat.id)) {
          localCat.count = countMap[localCat.id];
        }
      }
    }

    window.HOWELL_CMS_DATA = data;
    if (emitEvent) {
      window.dispatchEvent(new CustomEvent("howell:cmsupdate", { detail: data }));
    }
    return true;
  }

  function loadSessionCache() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.savedAt && Date.now() - parsed.savedAt < CACHE_TTL_MS && parsed.data) {
        applyData(parsed.data, false);
      }
    } catch {}
  }

  function saveSessionCache(data) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
    } catch {}
  }

  async function fetchLiveCms() {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS) : null;
    try {
      const res = await fetch(`${CMS_URL}?t=${Date.now()}`, {
        method: "GET",
        cache: "no-store",
        signal: controller ? controller.signal : undefined
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (data && data.ok) {
        saveSessionCache(data);
        applyData(data, true);
      }
    } catch {
      // Tetap gunakan data statis bawaan jika CMS sementara tidak terjangkau
    } finally {
      if (timer) clearTimeout(timer);
      window.HOWELL_CMS_READY = true;
      window.dispatchEvent(new CustomEvent("howell:cmsready"));
    }
  }

  // Terapkan cache cepat agar minim flicker, lalu selalu ambil data live terbaru
  loadSessionCache();
  fetchLiveCms();
})();
