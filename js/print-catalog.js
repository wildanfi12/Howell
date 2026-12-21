// State management
let currentCategory = 'all';
let currentSearchQuery = '';
let currentLanguage = 'id';

// Comprehensive Multilingual Dictionary for Print Catalog
const PRINT_TRANSLATIONS = {
  id: {
    page_title: "HOWELL Official Product Catalog & Inventory - Cetak / Simpan PDF",
    toolbar_title: "Katalog Resmi Produk HOWELL",
    btn_print: "Cetak / Simpan PDF",
    btn_print_all: "Cetak Semua (10 Kategori)",
    btn_back: "Kembali ke Website",
    filter_label: "Filter Kategori:",
    opt_all: (count) => `Semua Kategori (10 Kategori | ${count} SKU)`,
    chip_all: "Semua Kategori",
    search_ph: "Pencarian cepat SKU, Nama, atau Spesifikasi...",
    search_clear_title: "Hapus pencarian",
    brand_title: "HOWELL INDONESIA",
    doc_subtitle: "KATALOG RESMI PRODUK & SPESIFIKASI TEKNIS (INVENTORY CATALOG)",
    company_meta: `<span><strong>PT Howell Niaga Indonesia</strong> | Distributor Resmi Sejak 2009</span><span>Jl. Pluit Raya Kav 19 Blok G No. 7-8 RT.7/RW.7, Penjaringan, Kecamatan Penjaringan, Jakarta Utara, DKI Jakarta 14440</span><span>WhatsApp CS: +62 811-8803-1976 | Website: howellcable.com</span>`,
    edition_prefix: "EDISI RESMI - ",
    header_summary: (count) => `Total Terpilih: <strong>${count} Produk (${count} SKU)</strong>`,
    col_sku: "SKU",
    col_name: "PRODUCT NAME",
    col_length: "LENGTH",
    col_qty: "QTY/KARTON",
    cat_count: (count) => `${count} Produk (${count} SKU)`,
    no_results_title: "Tidak ada produk yang cocok",
    no_results_desc: (q) => `Tidak ditemukan SKU atau produk yang sesuai dengan pencarian "${q}".`,
    btn_reset_search: "Reset Pencarian",
    footer_left: (year) => `&copy; <span>${year}</span> PT Howell Niaga Indonesia. Seluruh hak cipta dilindungi undang-undang.<br>Dokumen Master Katalog Resmi untuk Keperluan Pengadaan Tender, Proyek B2B, dan Mitra Distribusi.`,
    footer_right: `Customer Support WhatsApp: <strong>+62 811-8803-1976</strong><br>Website Resmi: <strong>howellcable.com</strong>`,
    categories: {
      hdmi: { title: "1. HDMI & VIDEO CABLES", short: "HDMI & Video" },
      dp: { title: "2. DISPLAYPORT (DP) 8K / 16K", short: "DisplayPort" },
      'dvi-vga': { title: "3. DVI & VGA CABLES", short: "DVI & VGA" },
      usb: { title: "4. USB & DATA CABLES", short: "USB & Data" },
      lan: { title: "5. PATCH CABLE & NETWORKING", short: "Patch Cable / LAN" },
      power: { title: "6. POWER & PDU CABLES", short: "Power & PDU" },
      audio: { title: "7. AUDIO & INSTRUMENT CABLES", short: "Audio Cables" },
      adapter: { title: "8. ADAPTERS & CONVERTERS", short: "Adapters & Converters" },
      tws: { title: "9. AUDIO & EARPHONES / TWS", short: "Earphone & TWS" },
      charger: { title: "10. CHARGERS & MOBILE ACCESSORIES", short: "Chargers & Acc" }
    }
  },
  en: {
    page_title: "HOWELL Official Product Catalog & Inventory - Print / Save PDF",
    toolbar_title: "HOWELL Official Inventory & Packaging Catalog",
    btn_print: "Print / Save PDF",
    btn_print_all: "Print All (10 Categories)",
    btn_back: "Back to Website",
    filter_label: "Filter Category:",
    opt_all: (count) => `All Categories (10 Categories | ${count} SKUs)`,
    chip_all: "All Categories",
    search_ph: "Quick search SKU, Name, or Specification...",
    search_clear_title: "Clear search",
    brand_title: "HOWELL INDONESIA",
    doc_subtitle: "OFFICIAL PRODUCT SPECIFICATIONS & INVENTORY CATALOG",
    company_meta: `<span><strong>PT Howell Niaga Indonesia</strong> | Official Distributor Since 2009</span><span>Jl. Pluit Raya Kav 19 Blok G No. 7-8 RT.7/RW.7, Penjaringan, Kecamatan Penjaringan, Jakarta Utara, DKI Jakarta 14440</span><span>WhatsApp Support: +62 811-8803-1976 | Website: howellcable.com</span>`,
    edition_prefix: "OFFICIAL EDITION - ",
    header_summary: (count) => `Total Selected: <strong>${count} Products (${count} SKUs)</strong>`,
    col_sku: "SKU",
    col_name: "PRODUCT NAME",
    col_length: "LENGTH",
    col_qty: "QTY/CARTON",
    cat_count: (count) => `${count} Products (${count} SKUs)`,
    no_results_title: "No matching products found",
    no_results_desc: (q) => `No SKU or product found matching your search "${q}".`,
    btn_reset_search: "Reset Search",
    footer_left: (year) => `&copy; <span>${year}</span> PT Howell Niaga Indonesia. All rights reserved.<br>Official Master Catalog Document for Procurement, B2B Projects, and Distribution Partners.`,
    footer_right: `Customer Support WhatsApp: <strong>+62 811-8803-1976</strong><br>Official Website: <strong>howellcable.com</strong>`,
    categories: {
      hdmi: { title: "1. HDMI & VIDEO CABLES", short: "HDMI & Video" },
      dp: { title: "2. DISPLAYPORT (DP) 8K / 16K", short: "DisplayPort" },
      'dvi-vga': { title: "3. DVI & VGA CABLES", short: "DVI & VGA" },
      usb: { title: "4. USB & DATA CABLES", short: "USB & Data" },
      lan: { title: "5. PATCH CABLE & NETWORKING", short: "Patch Cable / LAN" },
      power: { title: "6. POWER & PDU CABLES", short: "Power & PDU" },
      audio: { title: "7. AUDIO & INSTRUMENT CABLES", short: "Audio Cables" },
      adapter: { title: "8. ADAPTERS & CONVERTERS", short: "Adapters & Converters" },
      tws: { title: "9. AUDIO & EARPHONES / TWS", short: "Earphone & TWS" },
      charger: { title: "10. CHARGERS & MOBILE ACCESSORIES", short: "Chargers & Acc" }
    }
  },
  zh: {
    page_title: "HOWELL 官方产品目录与库存清单 - 打印 / 保存 PDF",
    toolbar_title: "HOWELL 官方产品目录与包装箱规清单",
    btn_print: "打印 / 保存为 PDF",
    btn_print_all: "全部打印 (10 大分类)",
    btn_back: "返回官方网站",
    filter_label: "分类筛选:",
    opt_all: (count) => `全部产品类别 (10 大类 | ${count} 个 SKU)`,
    chip_all: "全部分类",
    search_ph: "快速搜索 SKU、产品名称或规格...",
    search_clear_title: "清除搜索",
    brand_title: "HOWELL INDONESIA (豪威科技)",
    doc_subtitle: "官方产品技术规格与库存清单 (MASTER INVENTORY CATALOG)",
    company_meta: `<span><strong>PT Howell Niaga Indonesia</strong> | 官方独家总代理 (始于 2009 年)</span><span>Jl. Pluit Raya Kav 19 Blok G No. 7-8 RT.7/RW.7, Penjaringan, Kecamatan Penjaringan, Jakarta Utara, DKI Jakarta 14440</span><span>商务咨询 WhatsApp: +62 811-8803-1976 | 官方网址: howellcable.com</span>`,
    edition_prefix: "官方正版发布 - ",
    header_summary: (count) => `当前筛选: <strong>${count} 款产品 (${count} 个 SKU)</strong>`,
    col_sku: "SKU 编码",
    col_name: "产品名称与技术规格",
    col_length: "规格长度",
    col_qty: "装箱数 (QTY/箱)",
    cat_count: (count) => `${count} 款产品 (${count} 个 SKU)`,
    no_results_title: "未找到匹配的产品",
    no_results_desc: (q) => `未找到与搜索词 “${q}” 相关的 SKU 或产品。`,
    btn_reset_search: "重置搜索",
    footer_left: (year) => `&copy; <span>${year}</span> PT Howell Niaga Indonesia. 版权所有 翻印必究。<br>官方正品主目录清单，适用于企业大宗集采、政府采购招投标及渠道分销合作。`,
    footer_right: `专属商务客服 WhatsApp: <strong>+62 811-8803-1976</strong><br>官方网站: <strong>howellcable.com</strong>`,
    categories: {
      hdmi: { title: "1. HDMI 与高清视频线缆", short: "HDMI 与视频" },
      dp: { title: "2. DISPLAYPORT (DP) 8K / 16K 高清线", short: "DisplayPort" },
      'dvi-vga': { title: "3. DVI 与 VGA 工程线缆", short: "DVI & VGA" },
      usb: { title: "4. USB 快充与高速数据线", short: "USB & 数据线" },
      lan: { title: "5. 网络跳线与综合布线", short: "网络跳线 / LAN" },
      power: { title: "6. 重型电源线与 PDU 线缆", short: "电源线 & PDU" },
      audio: { title: "7. 专业音频与乐器线缆", short: "音频线缆" },
      adapter: { title: "8. 转接器与信号转换器", short: "转接器与转换头" },
      tws: { title: "9. TWS 蓝牙耳机与音频外设", short: "耳机 & TWS" },
      charger: { title: "10. 充电器与数码周边配件", short: "充电器与配件" }
    }
  }
};

// Category Definitions matching ERP & Master Howell Classification
const CATEGORY_DEFS = [
  { id: 'hdmi', key: 'hdmi', filter: r => r.category === 'hdmi' },
  { id: 'dp', key: 'dp', filter: r => r.category === 'dp' },
  { id: 'dvi-vga', key: 'dvi-vga', filter: r => r.category === 'dvi-vga' },
  { id: 'usb', key: 'usb', filter: r => r.category === 'usb' },
  { id: 'lan', key: 'lan', filter: r => r.category === 'lan' },
  { id: 'power', key: 'power', filter: r => r.category === 'power' },
  { id: 'audio', key: 'audio', filter: r => r.category === 'audio' },
  { id: 'adapter', key: 'adapter', filter: r => r.category === 'adapter' },
  { id: 'tws', key: 'tws', filter: r => r.category === 'tws' },
  { id: 'charger', key: 'charger', filter: r => r.category === 'charger' }
];

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getT() {
  return PRINT_TRANSLATIONS[currentLanguage] || PRINT_TRANSLATIONS.id;
}

function getCategoryTitle(catId) {
  const t = getT();
  return (t.categories[catId] && t.categories[catId].title) || catId;
}

function getCategoryShort(catId) {
  const t = getT();
  return (t.categories[catId] && t.categories[catId].short) || catId;
}

// Get catalog dataset from window.HOWELL_PDF_CATALOG (source of truth from PDF)
function getMasterCatalog() {
  if (window.HOWELL_PDF_CATALOG && Array.isArray(window.HOWELL_PDF_CATALOG)) {
    return window.HOWELL_PDF_CATALOG;
  }
  return [];
}

// Set Language handler
function setCatalogLanguage(lang) {
  if (!PRINT_TRANSLATIONS[lang]) return;
  currentLanguage = lang;
  try {
    localStorage.setItem('howell_lang', lang);
  } catch (e) {}

  document.documentElement.lang = lang;

  // Update URL search param without reloading page
  try {
    const url = new URL(window.location);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url);
  } catch (e) {}

  // Update active state on language buttons
  ['id', 'en', 'zh'].forEach(l => {
    const btn = document.getElementById('print-lang-' + l);
    if (btn) {
      if (l === lang) btn.classList.add('active');
      else btn.classList.remove('active');
    }
  });

  const t = getT();

  // Update static toolbar & document elements
  const metaTitle = document.getElementById('doc-meta-title');
  if (metaTitle) metaTitle.textContent = t.page_title;

  const tbTitle = document.getElementById('toolbar-title-text');
  if (tbTitle) tbTitle.textContent = t.toolbar_title;

  const btnPrintLabel = document.getElementById('btn-print-label');
  if (btnPrintLabel) btnPrintLabel.textContent = t.btn_print;

  const btnPrintAllLabel = document.getElementById('btn-print-all-label');
  if (btnPrintAllLabel) btnPrintAllLabel.textContent = t.btn_print_all;

  const btnBackLabel = document.getElementById('btn-back-label');
  if (btnBackLabel) btnBackLabel.textContent = t.btn_back;

  const filterLabel = document.getElementById('filter-label-text');
  if (filterLabel) filterLabel.textContent = t.filter_label;

  const searchInput = document.getElementById('catalog-search-input');
  if (searchInput) searchInput.placeholder = t.search_ph;

  const searchClear = document.getElementById('search-clear-btn');
  if (searchClear) searchClear.title = t.search_clear_title;

  const docBrand = document.getElementById('doc-brand-title');
  if (docBrand) docBrand.textContent = t.brand_title;

  const docSubtitle = document.getElementById('doc-catalog-subtitle');
  if (docSubtitle) docSubtitle.textContent = t.doc_subtitle;

  const docCompany = document.getElementById('doc-company-meta');
  if (docCompany) docCompany.innerHTML = t.company_meta;

  const docFooterLeft = document.getElementById('doc-footer-left');
  const year = new Date().getFullYear();
  if (docFooterLeft) docFooterLeft.innerHTML = t.footer_left(year);

  const docFooterRight = document.getElementById('doc-footer-right');
  if (docFooterRight) docFooterRight.innerHTML = t.footer_right;

  // Update date badge with localized date
  updateDateBadge();

  // Refresh category dropdown, chips and catalog sheet
  updateCategorySelectOptions();
  renderCategoryChips();
  renderCatalog();
}

function updateDateBadge() {
  const dateBadge = document.getElementById('catalog-date-badge');
  if (!dateBadge) return;
  const t = getT();
  const now = new Date();
  let formattedDate = '';
  if (currentLanguage === 'zh') {
    formattedDate = now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
  } else if (currentLanguage === 'en') {
    formattedDate = now.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  } else {
    formattedDate = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  dateBadge.textContent = t.edition_prefix + formattedDate.toUpperCase();
}

// Update Category Select Dropdown with accurate counts and localized titles
function updateCategorySelectOptions() {
  const select = document.getElementById('category-select');
  if (!select) return;

  const allRows = getMasterCatalog();
  const totalCount = allRows.length;
  const t = getT();

  let optionsHtml = `<option value="all">${t.opt_all(totalCount)}</option>`;

  CATEGORY_DEFS.forEach(cat => {
    const catRows = allRows.filter(cat.filter);
    const localizedTitle = getCategoryTitle(cat.id);
    optionsHtml += `<option value="${cat.id}">${escapeHtml(localizedTitle)} (${catRows.length} SKU)</option>`;
  });

  select.innerHTML = optionsHtml;
  select.value = currentCategory;
}

// Render Quick Filter Chips
function renderCategoryChips() {
  const bar = document.getElementById('category-chips-bar');
  if (!bar) return;

  const t = getT();
  const chipsHtml = [
    `<button type="button" class="chip-btn ${currentCategory === 'all' ? 'active' : ''}" onclick="onCategorySelectChange('all')">${escapeHtml(t.chip_all)}</button>`
  ];

  CATEGORY_DEFS.forEach(cat => {
    const isActive = currentCategory === cat.id ? 'active' : '';
    const shortName = getCategoryShort(cat.id);
    chipsHtml.push(
      `<button type="button" class="chip-btn ${isActive}" onclick="onCategorySelectChange('${cat.id}')">${escapeHtml(shortName)}</button>`
    );
  });

  bar.innerHTML = chipsHtml.join('');
}

// Main Render Function
function renderCatalog() {
  const allRows = getMasterCatalog();
  const container = document.getElementById('catalog-content-container');
  const summaryMeta = document.getElementById('catalog-summary-meta');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const t = getT();

  if (searchClearBtn) {
    searchClearBtn.style.display = currentSearchQuery ? 'block' : 'none';
  }

  // Filter categories to display
  let activeCategoryDefs = CATEGORY_DEFS;
  if (currentCategory !== 'all') {
    activeCategoryDefs = CATEGORY_DEFS.filter(c => c.id === currentCategory);
  }

  const q = currentSearchQuery.trim().toLowerCase();
  let totalDisplayedRows = 0;
  let outputHtml = '';

  activeCategoryDefs.forEach(cat => {
    const catRows = allRows.filter(cat.filter);
    if (catRows.length === 0) return;

    // Apply live search filter if query is present
    let matchedCatRows = [];
    catRows.forEach(r => {
      if (!q || 
          r.sku.toLowerCase().includes(q) || 
          r.name.toLowerCase().includes(q) || 
          r.description.toLowerCase().includes(q) || 
          r.length.toLowerCase().includes(q)) {
        matchedCatRows.push(r);
      }
    });

    if (matchedCatRows.length === 0) return;

    matchedCatRows.sort((a, b) =>
      String(a.sku || "").localeCompare(String(b.sku || ""), "en", { numeric: true, sensitivity: "base" })
    );

    totalDisplayedRows += matchedCatRows.length;
    const localizedCatTitle = getCategoryTitle(cat.id);

    // Render Section & Table (clean 3-column layout: SKU | PRODUCT NAME | LENGTH)
    outputHtml += `
      <div class="category-section">
        <div class="category-header">
          <div class="category-title">
            <span class="category-bullet">■</span>
            <span>${escapeHtml(localizedCatTitle)}</span>
          </div>
          <div class="category-count">${t.cat_count(matchedCatRows.length)}</div>
        </div>
        <table class="catalog-table">
          <thead>
            <tr>
              <th class="col-sku">${escapeHtml(t.col_sku)}</th>
              <th class="col-desc">${escapeHtml(t.col_name)}</th>
              <th class="col-len">${escapeHtml(t.col_length)}</th>
            </tr>
          </thead>
          <tbody>
            ${matchedCatRows.map((row, idx) => {
              const rowClass = idx % 2 === 0 ? 'row-odd' : 'row-even';
              const cleanName = String(row.name || '').replace(/\s*\(SKU\s*:\s*[^)]+\)\s*$/i, '').trim();
              const specRaw = (row.description && row.description.trim()) ? row.description.trim() : '';
              const showSpec = specRaw && specRaw.toLowerCase() !== String(row.length || '').trim().toLowerCase() && specRaw !== '-';
              return `
                <tr class="${rowClass}">
                  <td class="col-sku">${escapeHtml(row.sku)}</td>
                  <td class="col-desc">
                    <div class="product-name">${escapeHtml(cleanName)}</div>
                    ${showSpec ? `<div class="product-spec">${escapeHtml(specRaw)}</div>` : ''}
                  </td>
                  <td class="col-len">${escapeHtml(row.length || '-')}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  });

  if (totalDisplayedRows === 0) {
    outputHtml = `
      <div class="no-results">
        <p style="font-size:14px; font-weight:700; color:#1e293b; margin-bottom:6px;">${escapeHtml(t.no_results_title)}</p>
        <p>${escapeHtml(t.no_results_desc(currentSearchQuery))}</p>
        <button type="button" class="btn-action btn-print-primary" style="margin-top:14px;" onclick="clearSearch()">${escapeHtml(t.btn_reset_search)}</button>
      </div>
    `;
  }

  container.innerHTML = outputHtml;

  // Update metadata & stats
  if (summaryMeta) {
    summaryMeta.innerHTML = t.header_summary(totalDisplayedRows);
  }

  renderCategoryChips();
}

// Category selector change
function onCategorySelectChange(val) {
  currentCategory = val;
  const select = document.getElementById('category-select');
  if (select && select.value !== val) {
    select.value = val;
  }
  renderCatalog();
}

// Live search input
function onSearchInput(val) {
  currentSearchQuery = val;
  renderCatalog();
}

function clearSearch() {
  currentSearchQuery = '';
  const input = document.getElementById('catalog-search-input');
  if (input) input.value = '';
  renderCatalog();
}

// Trigger Print
function triggerPrint() {
  window.print();
}

// Print all categories
function printAllCategories() {
  currentCategory = 'all';
  currentSearchQuery = '';
  const select = document.getElementById('category-select');
  if (select) select.value = 'all';
  const input = document.getElementById('catalog-search-input');
  if (input) input.value = '';
  renderCatalog();
  setTimeout(() => {
    window.print();
  }, 300);
}

// Initialization on Page Load
window.addEventListener('DOMContentLoaded', () => {
  // Check language from URL params, or localStorage, or default to 'id'
  const urlParams = new URLSearchParams(window.location.search);
  const langParam = urlParams.get('lang');
  let initialLang = 'id';
  if (langParam && ['id', 'en', 'zh'].includes(langParam)) {
    initialLang = langParam;
  } else {
    try {
      const stored = localStorage.getItem('howell_lang');
      if (stored && ['id', 'en', 'zh'].includes(stored)) {
        initialLang = stored;
      }
    } catch (e) {}
  }

  // Check URL filter parameters (e.g. ?cat=hdmi or ?q=H0103 or ?autoprint=1)
  const catParam = urlParams.get('cat');
  const qParam = urlParams.get('q');
  const autoPrint = urlParams.get('autoprint');

  if (catParam && (catParam === 'all' || CATEGORY_DEFS.some(c => c.id === catParam))) {
    currentCategory = catParam;
  }

  if (qParam) {
    currentSearchQuery = qParam;
    const input = document.getElementById('catalog-search-input');
    if (input) input.value = qParam;
  }

  // Apply initial language & render
  setCatalogLanguage(initialLang);

  if (autoPrint === '1' || autoPrint === 'true') {
    setTimeout(() => {
      window.print();
    }, 600);
  }
});
