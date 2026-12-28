/* ==========================================================================
   HOWELL INDONESIA - MULTI-LANGUAGE CONTENT FOR /panduan/ (ID / EN / ZH)
   Keeps static Indonesian HTML intact for SEO while translating on switch.
   ========================================================================== */

(function () {
  "use strict";

  const LANG_KEY = "howell_lang";
  const mainEl = document.getElementById("main-content");
  if (!mainEl) return;

  const originalHtml = mainEl.innerHTML;
  const originalTitle = document.title;

  function normPath() {
    let p = window.location.pathname || "/panduan/";
    if (!p.endsWith("/")) p += "/";
    return p;
  }

  function ctaBox(title, desc, waText, waBtn, pdfBtn) {
    return `
          <div class="guide-cta-box">
            <div>
              <h3>${title}</h3>
              <p>${desc}</p>
            </div>
            <div class="guide-cta-actions">
              <a href="https://wa.me/6281188031976?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" class="btn-primary-pill">${waBtn}</a>
              <a href="/katalog-pdf/" class="btn-outline-pill" style="border-color:#5A6270;color:#FFFFFF;background:transparent;">${pdfBtn}</a>
            </div>
          </div>`;
  }

  const PAGES = {
    "/panduan/": {
      en: {
        title: "Connectivity Guides & Tips | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span>Guides &amp; Tips</span>
        </nav>
        <span class="guide-kicker">Technical Guides</span>
        <h1 class="guide-hero-title">Cable &amp; Connectivity Buying Guides</h1>
        <p class="guide-hero-lead">Clear technical summaries so you can choose the right HDMI, DisplayPort, LAN cable, or B2B project specification with confidence.</p>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <div class="guide-grid">
          <a href="/panduan/perbedaan-hdmi-4k-8k-16k-fiber-optic/" class="guide-card">
            <div class="guide-card-media">
              <img src="assets/products/hdmi-cable/H0403 - H0408.webp" alt="HDMI 4K, 8K, 16K, and Fiber Optic cable guide" width="260" height="180" loading="lazy">
            </div>
            <div class="guide-card-body">
              <span class="guide-card-tag">Display &amp; Video | 4 min read</span>
              <h2 class="guide-card-title">HDMI 4K, 8K, 16K &amp; Fiber Optic Cables: How to Choose</h2>
              <p class="guide-card-desc">Understand bandwidth from 18 Gbps to 96 Gbps, refresh rates for PS5 and TVs, and when you need Active Optical Fiber (AOC) HDMI for long runs.</p>
              <span class="guide-card-cta">Read Guide</span>
            </div>
          </a>
          <a href="/panduan/cara-pilih-kabel-lan-cat6-vs-cat8/" class="guide-card">
            <div class="guide-card-media">
              <img src="assets/products/patch-cable/N8A02 - N8A08.webp" alt="Cat6 vs Cat8 LAN cable guide" width="260" height="180" loading="lazy">
            </div>
            <div class="guide-card-body">
              <span class="guide-card-tag">Networking &amp; LAN | 4 min read</span>
              <h2 class="guide-card-title">How to Choose Cat6 vs Cat8 LAN Cables for Home, Gaming &amp; Office</h2>
              <p class="guide-card-desc">Compare 1 Gbps vs 40 Gbps speeds, UTP, Flat FTP, and SFTP shielding, and when to pick 305-meter bulk cable rolls.</p>
              <span class="guide-card-cta">Read Guide</span>
            </div>
          </a>
          <a href="/panduan/hdmi-vs-displayport-untuk-monitor/" class="guide-card">
            <div class="guide-card-media">
              <img src="assets/products/dp-cable/DP0403.webp" alt="HDMI vs DisplayPort guide" width="260" height="180" loading="lazy">
            </div>
            <div class="guide-card-body">
              <span class="guide-card-tag">PC &amp; Monitor | 3 min read</span>
              <h2 class="guide-card-title">HDMI vs DisplayPort 8K/16K: Which Is Better for Monitors &amp; PCs?</h2>
              <p class="guide-card-desc">Learn when to use DisplayPort for high refresh rates and G-Sync/FreeSync, or HDMI for TVs, consoles, and eARC soundbars.</p>
              <span class="guide-card-cta">Read Guide</span>
            </div>
          </a>
          <a href="/panduan/panduan-pengadaan-kabel-proyek-b2b/" class="guide-card">
            <div class="guide-card-media">
              <img src="assets/products/cable-power/POW-301 - POW-302.webp" alt="B2B cable procurement guide" width="260" height="180" loading="lazy">
            </div>
            <div class="guide-card-body">
              <span class="guide-card-tag">Projects &amp; B2B | 3 min read</span>
              <h2 class="guide-card-title">Cable &amp; Connectivity Procurement Guide for Offices &amp; B2B Projects</h2>
              <p class="guide-card-desc">A practical checklist for length planning, carton quantities, 12 &amp; 24-month official warranty, and official tax invoices.</p>
              <span class="guide-card-cta">Read Guide</span>
            </div>
          </a>
        </div>
      </div>
    </section>`
      },
      zh: {
        title: "线缆选购指南 | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">首页</a>
          <span aria-hidden="true">/</span>
          <span>选购指南</span>
        </nav>
        <span class="guide-kicker">技术指南</span>
        <h1 class="guide-hero-title">线缆与连接配件选购指南</h1>
        <p class="guide-hero-lead">简明易懂的技术解析，帮助您准确选择 HDMI、DisplayPort、网线及 B2B 工程项目所需的规格。</p>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <div class="guide-grid">
          <a href="/panduan/perbedaan-hdmi-4k-8k-16k-fiber-optic/" class="guide-card">
            <div class="guide-card-media">
              <img src="assets/products/hdmi-cable/H0403 - H0408.webp" alt="HDMI 4K 8K 16K 光纤线缆对比" width="260" height="180" loading="lazy">
            </div>
            <div class="guide-card-body">
              <span class="guide-card-tag">显示与视频 | 约 4 分钟</span>
              <h2 class="guide-card-title">HDMI 4K、8K、16K 与光纤线区别：选购指南</h2>
              <p class="guide-card-desc">了解 18 Gbps 到 96 Gbps 带宽差异、PS5 与电视刷新率要求，以及长距离布线何时必须选用 AOC 光纤 HDMI。</p>
              <span class="guide-card-cta">阅读指南</span>
            </div>
          </a>
          <a href="/panduan/cara-pilih-kabel-lan-cat6-vs-cat8/" class="guide-card">
            <div class="guide-card-media">
              <img src="assets/products/patch-cable/N8A02 - N8A08.webp" alt="Cat6 与 Cat8 网线对比" width="260" height="180" loading="lazy">
            </div>
            <div class="guide-card-body">
              <span class="guide-card-tag">网络与布线 | 约 4 分钟</span>
              <h2 class="guide-card-title">家用、电竞与办公如何选择 Cat6 与 Cat8 网线</h2>
              <p class="guide-card-desc">对比 1 Gbps 与 40 Gbps 速率、UTP/扁平 FTP/SFTP 屏蔽结构，以及成品跳线与 305 米整箱网线的适用场景。</p>
              <span class="guide-card-cta">阅读指南</span>
            </div>
          </a>
          <a href="/panduan/hdmi-vs-displayport-untuk-monitor/" class="guide-card">
            <div class="guide-card-media">
              <img src="assets/products/dp-cable/DP0403.webp" alt="HDMI 与 DisplayPort 对比" width="260" height="180" loading="lazy">
            </div>
            <div class="guide-card-body">
              <span class="guide-card-tag">电脑与显示器 | 约 3 分钟</span>
              <h2 class="guide-card-title">HDMI 与 DisplayPort 8K/16K：显示器与电脑选哪种？</h2>
              <p class="guide-card-desc">说明高刷新率与 G-Sync/FreeSync 为何优先选 DP，而电视、主机与 eARC 回音壁更适合 HDMI。</p>
              <span class="guide-card-cta">阅读指南</span>
            </div>
          </a>
          <a href="/panduan/panduan-pengadaan-kabel-proyek-b2b/" class="guide-card">
            <div class="guide-card-media">
              <img src="assets/products/cable-power/POW-301 - POW-302.webp" alt="B2B 工程采购指南" width="260" height="180" loading="lazy">
            </div>
            <div class="guide-card-body">
              <span class="guide-card-tag">工程与 B2B | 约 3 分钟</span>
              <h2 class="guide-card-title">办公与 B2B 工程项目线缆采购指南</h2>
              <p class="guide-card-desc">实用采购清单：线长余量估算、整箱数量核对、12 与 24 个月官方质保及正规税务发票流程。</p>
              <span class="guide-card-cta">阅读指南</span>
            </div>
          </a>
        </div>
      </div>
    </section>`
      }
    },

    "/panduan/perbedaan-hdmi-4k-8k-16k-fiber-optic/": {
      en: {
        title: "HDMI 4K, 8K, 16K & Fiber Optic Cables Guide | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/panduan/">Guides</a><span aria-hidden="true">/</span>
          <span>HDMI 4K, 8K, 16K &amp; Fiber Optic</span>
        </nav>
        <span class="guide-kicker">Display &amp; Video</span>
        <h1 class="guide-hero-title">HDMI 4K, 8K, 16K &amp; Fiber Optic Cables: How to Choose</h1>
        <div class="guide-meta-bar">
          <span>Written by HOWELL Technical Team</span>
          <span>Updated December 28, 2026</span>
          <span>4 min read</span>
        </div>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <article class="guide-article">
          <h2>Why HDMI Cable Specifications Matter</h2>
          <p>Although the connector shape looks identical, each HDMI cable generation supports a different data bandwidth. Connecting a PS5, gaming PC, or 4K 120Hz Smart TV with an older cable can cause screen flickering, reduced HDR quality, or lock the refresh rate at 60Hz.</p>

          <h2>Comparison: HDMI 4K, 8K, 16K &amp; Fiber Optic</h2>
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>Cable Type</th>
                  <th>Bandwidth</th>
                  <th>Max Resolution</th>
                  <th>Ideal Distance</th>
                  <th>Best For</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>HDMI 4K (2.0)</strong></td>
                  <td>18 Gbps</td>
                  <td>4K 60Hz</td>
                  <td>1.5M to 10M</td>
                  <td>Set-top boxes, 4K 60Hz TVs, meeting laptops</td>
                </tr>
                <tr>
                  <td><strong>HDMI 8K (2.1)</strong></td>
                  <td>48 Gbps</td>
                  <td>4K 120Hz / 8K 60Hz</td>
                  <td>1.5M to 10M</td>
                  <td>PS5, Xbox Series X, eARC TVs, soundbars</td>
                </tr>
                <tr>
                  <td><strong>HDMI 16K</strong></td>
                  <td>Next-gen high bandwidth</td>
                  <td>Future-ready ultra-high-res displays</td>
                  <td>1.5M to 5M</td>
                  <td>Creative workstations and flagship monitors</td>
                </tr>
                <tr>
                  <td><strong>HDMI Fiber Optic (AOC)</strong></td>
                  <td>48 Gbps (8K)</td>
                  <td>4K 120Hz / 8K 60Hz</td>
                  <td>10M to 200M</td>
                  <td>Auditorium projectors, conference rooms, videowalls, CCTV</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>When Should You Choose Fiber Optic (AOC) HDMI?</h2>
          <p>Standard copper HDMI cables start losing signal stability beyond 10 meters, especially for 4K 120Hz or 8K 60Hz video. Active Optical Fiber (AOC) cables convert electrical signals into light so transmission stays rock-solid up to 100 or 200 meters without extra signal boosters.</p>

          <div class="guide-callout">
            <strong>Installation note for Fiber Optic cables:</strong> AOC cables are directional. Plug the <strong>Source</strong> connector into your PC, console, or decoder, and the <strong>Display</strong> connector into your TV, monitor, or projector.
          </div>

          <h2>Recommended HOWELL HDMI Series</h2>
          <div class="guide-product-strip">
            <a href="/produk/hw-hdmi-4k-gold-h0103/" class="guide-prod-link">
              <img src="assets/products/hdmi-cable/H0103 - H0110.webp" alt="HOWELL HDMI 4K H0103 - H0110" loading="lazy">
              <strong>HOWELL HDMI 4K (H0103 - H0110)</strong>
              <span>From Rp 39.100</span>
            </a>
            <a href="/produk/hw-hdmi-8k-gold-h0403/" class="guide-prod-link">
              <img src="assets/products/hdmi-cable/H0403 - H0408.webp" alt="HOWELL HDMI 8K Ultra Gold H0403 - H0408" loading="lazy">
              <strong>HOWELL HDMI 8K Ultra Gold (H0403 - H0408)</strong>
              <span>From Rp 114.250</span>
            </a>
            <a href="/produk/hw-hdmi-fo-8k-h0601/" class="guide-prod-link">
              <img src="assets/products/hdmi-cable/H0601 - H0612.webp" alt="HOWELL HDMI Fiber Optic 8K H0601 - H0612" loading="lazy">
              <strong>HOWELL HDMI FO 8K (H0601 - H0612)</strong>
              <span>From Rp 770.000</span>
            </a>
          </div>
          ${ctaBox("Unsure about the right HDMI length or series?", "Send your device names and cable run distance to HOWELL WhatsApp CS for tailored advice.", "Hello HOWELL, I need help choosing the right HDMI cable for my setup.", "Ask via WhatsApp", "Open PDF Catalog")}
        </article>
      </div>
    </section>`
      },
      zh: {
        title: "HDMI 4K、8K、16K 与光纤线区别 | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">首页</a><span aria-hidden="true">/</span>
          <a href="/panduan/">选购指南</a><span aria-hidden="true">/</span>
          <span>HDMI 4K / 8K / 16K 与光纤线</span>
        </nav>
        <span class="guide-kicker">显示与视频</span>
        <h1 class="guide-hero-title">HDMI 4K、8K、16K 与光纤线区别：选购指南</h1>
        <div class="guide-meta-bar">
          <span>HOWELL 技术团队编写</span>
          <span>更新于 2026 年 12 月 28 日</span>
          <span>约 4 分钟阅读</span>
        </div>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <article class="guide-article">
          <h2>为什么 HDMI 线缆规格很重要？</h2>
          <p>虽然接口外观相同，但每一代 HDMI 线缆的数据带宽各不相同。如果使用旧款线缆连接 PS5、游戏主机或 4K 120Hz 智能电视，可能会出现闪屏、HDR 失真，或刷新率被限制在 60Hz。</p>

          <h2>HDMI 4K、8K、16K 与光纤线对比表</h2>
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>线缆类型</th>
                  <th>带宽</th>
                  <th>最高分辨率</th>
                  <th>推荐距离</th>
                  <th>适用场景</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>HDMI 4K (2.0)</strong></td>
                  <td>18 Gbps</td>
                  <td>4K 60Hz</td>
                  <td>1.5M 至 10M</td>
                  <td>机顶盒、4K 60Hz 电视、会议笔记本</td>
                </tr>
                <tr>
                  <td><strong>HDMI 8K (2.1)</strong></td>
                  <td>48 Gbps</td>
                  <td>4K 120Hz / 8K 60Hz</td>
                  <td>1.5M 至 10M</td>
                  <td>PS5、Xbox Series X、eARC 电视、回音壁</td>
                </tr>
                <tr>
                  <td><strong>HDMI 16K</strong></td>
                  <td>新一代超高带宽</td>
                  <td>面向超高清显示设备</td>
                  <td>1.5M 至 5M</td>
                  <td>图形工作站与旗舰显示器</td>
                </tr>
                <tr>
                  <td><strong>HDMI 光纤线 (AOC)</strong></td>
                  <td>48 Gbps (8K)</td>
                  <td>4K 120Hz / 8K 60Hz</td>
                  <td>10M 至 200M</td>
                  <td>礼堂投影、会议室、拼接屏、监控工程</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>什么时候必须选用光纤 HDMI (AOC)？</h2>
          <p>普通铜芯 HDMI 超过 10 米后信号容易衰减，尤其是在传输 4K 120Hz 或 8K 60Hz 时。AOC 光纤 HDMI 将电信号转换为光信号传输，在 100 至 200 米距离内依然稳定清晰，无需额外放大器。</p>

          <div class="guide-callout">
            <strong>光纤线安装提示：</strong>AOC 线缆具有方向性。标有 <strong>Source</strong> 的一端请插入电脑、游戏机或播放器，标有 <strong>Display</strong> 的一端请插入电视、显示器或投影仪。
          </div>

          <h2>推荐 HOWELL HDMI 系列</h2>
          <div class="guide-product-strip">
            <a href="/produk/hw-hdmi-4k-gold-h0103/" class="guide-prod-link">
              <img src="assets/products/hdmi-cable/H0103 - H0110.webp" alt="HOWELL HDMI 4K H0103 - H0110" loading="lazy">
              <strong>HOWELL HDMI 4K (H0103 - H0110)</strong>
              <span>Rp 39.100 起</span>
            </a>
            <a href="/produk/hw-hdmi-8k-gold-h0403/" class="guide-prod-link">
              <img src="assets/products/hdmi-cable/H0403 - H0408.webp" alt="HOWELL HDMI 8K Ultra Gold H0403 - H0408" loading="lazy">
              <strong>HOWELL HDMI 8K Ultra Gold (H0403 - H0408)</strong>
              <span>Rp 114.250 起</span>
            </a>
            <a href="/produk/hw-hdmi-fo-8k-h0601/" class="guide-prod-link">
              <img src="assets/products/hdmi-cable/H0601 - H0612.webp" alt="HOWELL HDMI Fiber Optic 8K H0601 - H0612" loading="lazy">
              <strong>HOWELL HDMI FO 8K (H0601 - H0612)</strong>
              <span>Rp 770.000 起</span>
            </a>
          </div>
          ${ctaBox("不确定该选哪种 HDMI 长度或型号？", "将设备型号与布线距离发送至 HOWELL WhatsApp 客服，即可获得精准推荐。", "你好 HOWELL，我想咨询适合我设备的 HDMI 线缆。", "WhatsApp 咨询", "打开 PDF 目录")}
        </article>
      </div>
    </section>`
      }
    },

    "/panduan/cara-pilih-kabel-lan-cat6-vs-cat8/": {
      en: {
        title: "Cat6 vs Cat8 LAN Cables Guide | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/panduan/">Guides</a><span aria-hidden="true">/</span>
          <span>Cat6 vs Cat8 LAN</span>
        </nav>
        <span class="guide-kicker">Networking &amp; LAN</span>
        <h1 class="guide-hero-title">How to Choose Cat6 vs Cat8 LAN Cables for Home, Gaming &amp; Office</h1>
        <div class="guide-meta-bar">
          <span>Written by HOWELL Technical Team</span>
          <span>Updated December 28, 2026</span>
          <span>4 min read</span>
        </div>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <article class="guide-article">
          <h2>Cat6 or Cat8: Which One Do You Really Need?</h2>
          <p>Both Cat6 and Cat8 use standard RJ45 connectors, so they plug directly into routers, switches, PCs, and game consoles. The main differences are maximum speed, frequency, and shielding against electromagnetic interference.</p>

          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Max Speed</th>
                  <th>Frequency</th>
                  <th>Typical Shielding</th>
                  <th>Ideal Use</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Cat6</strong></td>
                  <td>1 Gbps (up to 10 Gbps short runs)</td>
                  <td>250 MHz</td>
                  <td>UTP / FTP</td>
                  <td>Home internet, CCTV, office fiber networks, patch panels</td>
                </tr>
                <tr>
                  <td><strong>Cat8</strong></td>
                  <td>40 Gbps</td>
                  <td>2000 MHz</td>
                  <td>FTP / SFTP (foil and braided shield)</td>
                  <td>Servers, NAS, competitive gaming, heavy file transfers</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>UTP vs Flat FTP vs SFTP Explained</h2>
          <ul>
            <li><strong>UTP (Unshielded Twisted Pair):</strong> Flexible, light, and cost-effective. Great for homes or offices with minimal electrical interference.</li>
            <li><strong>Flat FTP:</strong> Slim flat profile that slides neatly under rugs, along baseboards, or through tight door gaps.</li>
            <li><strong>SFTP (Shielded Foil Twisted Pair):</strong> Dual shielding against interference. The safest pick for server racks, production studios, or runs near power cables.</li>
          </ul>

          <h2>Patch Cord vs 305-Meter Bulk Roll</h2>
          <p>For direct router-to-PC or TV connections (1M to 30M), choose factory-terminated <strong>patch cords</strong> for precision RJ45 crimping. For building, shop, or office installations through ceilings and conduits, choose a <strong>305M bulk roll</strong> so each run can be cut to exact length.</p>

          <h2>Recommended HOWELL LAN Cables</h2>
          <div class="guide-product-strip">
            <a href="/produk/hw-patch-cat6-utp/" class="guide-prod-link">
              <img src="assets/products/patch-cable/N6A02 - N6A11.webp" alt="HOWELL UTP CAT6 Cable" loading="lazy">
              <strong>HOWELL UTP CAT6 (N6A02 - N6A11)</strong>
              <span>From Rp 24.900</span>
            </a>
            <a href="/produk/hw-patch-cat8-flat-yellow/" class="guide-prod-link">
              <img src="assets/products/patch-cable/N8A02 - N8A08.webp" alt="HOWELL Flat FTP CAT8" loading="lazy">
              <strong>HOWELL Flat FTP CAT8 (N8A02 - N8A08)</strong>
              <span>From Rp 93.100</span>
            </a>
            <a href="/produk/hw-roll-cat6-utp/" class="guide-prod-link">
              <img src="assets/products/patch-cable/N6101.webp" alt="HOWELL UTP CAT6 305M Roll" loading="lazy">
              <strong>HOWELL Roll UTP CAT6 305M (N6101)</strong>
              <span>Rp 1.049.250</span>
            </a>
          </div>
          ${ctaBox("Need LAN cables for a project?", "Ask our team about carton availability and B2B wholesale pricing via WhatsApp.", "Hello HOWELL, I would like to inquire about LAN cables for a project.", "Ask via WhatsApp", "Open PDF Catalog")}
        </article>
      </div>
    </section>`
      },
      zh: {
        title: "Cat6 与 Cat8 网线选购指南 | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">首页</a><span aria-hidden="true">/</span>
          <a href="/panduan/">选购指南</a><span aria-hidden="true">/</span>
          <span>Cat6 与 Cat8 网线</span>
        </nav>
        <span class="guide-kicker">网络与布线</span>
        <h1 class="guide-hero-title">家用、电竞与办公如何选择 Cat6 与 Cat8 网线</h1>
        <div class="guide-meta-bar">
          <span>HOWELL 技术团队编写</span>
          <span>更新于 2026 年 12 月 28 日</span>
          <span>约 4 分钟阅读</span>
        </div>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <article class="guide-article">
          <h2>Cat6 与 Cat8：到底应该选哪一种？</h2>
          <p>Cat6 与 Cat8 均采用标准 RJ45 水晶头，可直接连接路由器、交换机、电脑和游戏主机。两者的核心差异在于传输速率、频率带宽及抗干扰屏蔽层。</p>

          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>类别</th>
                  <th>最高速率</th>
                  <th>频率</th>
                  <th>常见屏蔽</th>
                  <th>适用场景</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Cat6</strong></td>
                  <td>1 Gbps（短距离可达 10 Gbps）</td>
                  <td>250 MHz</td>
                  <td>UTP / FTP</td>
                  <td>家庭宽带、监控、办公网络、配线架</td>
                </tr>
                <tr>
                  <td><strong>Cat8</strong></td>
                  <td>40 Gbps</td>
                  <td>2000 MHz</td>
                  <td>FTP / SFTP（铝箔与编织双屏蔽）</td>
                  <td>服务器、NAS、竞技游戏、大文件传输</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>了解 UTP、扁平 FTP 与 SFTP 的区别</h2>
          <ul>
            <li><strong>UTP（非屏蔽双绞线）：</strong>柔软轻便、性价比高，适合电磁干扰较少的家庭与普通办公区。</li>
            <li><strong>扁平 FTP：</strong>线身扁平，方便贴合地毯、踢脚线或门缝布线，美观整洁。</li>
            <li><strong>SFTP（双屏蔽双绞线）：</strong>具备更强的抗干扰保护，适合机房机柜、工作室或靠近电源线的环境。</li>
          </ul>

          <h2>成品跳线 vs 305 米整箱工程线</h2>
          <p>路由器直连电脑或电视（1M 至 30M）建议选择工厂压制的<strong>成品跳线</strong>。写字楼、商铺或新办公室穿管走吊顶时，建议选择<strong>305 米整箱工程线</strong>，按现场长度裁剪。</p>

          <h2>推荐 HOWELL 网线系列</h2>
          <div class="guide-product-strip">
            <a href="/produk/hw-patch-cat6-utp/" class="guide-prod-link">
              <img src="assets/products/patch-cable/N6A02 - N6A11.webp" alt="HOWELL UTP CAT6" loading="lazy">
              <strong>HOWELL UTP CAT6 (N6A02 - N6A11)</strong>
              <span>Rp 24.900 起</span>
            </a>
            <a href="/produk/hw-patch-cat8-flat-yellow/" class="guide-prod-link">
              <img src="assets/products/patch-cable/N8A02 - N8A08.webp" alt="HOWELL Flat FTP CAT8" loading="lazy">
              <strong>HOWELL Flat FTP CAT8 (N8A02 - N8A08)</strong>
              <span>Rp 93.100 起</span>
            </a>
            <a href="/produk/hw-roll-cat6-utp/" class="guide-prod-link">
              <img src="assets/products/patch-cable/N6101.webp" alt="HOWELL UTP CAT6 305M" loading="lazy">
              <strong>HOWELL Roll UTP CAT6 305M (N6101)</strong>
              <span>Rp 1.049.250</span>
            </a>
          </div>
          ${ctaBox("需要工程级批量网线采购？", "欢迎通过 WhatsApp 咨询整箱库存与 B2B 批发报价。", "你好 HOWELL，我想咨询工程网线的库存与批发价格。", "WhatsApp 咨询", "打开 PDF 目录")}
        </article>
      </div>
    </section>`
      }
    },

    "/panduan/hdmi-vs-displayport-untuk-monitor/": {
      en: {
        title: "HDMI vs DisplayPort 8K/16K Guide | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/panduan/">Guides</a><span aria-hidden="true">/</span>
          <span>HDMI vs DisplayPort</span>
        </nav>
        <span class="guide-kicker">PC &amp; Monitor</span>
        <h1 class="guide-hero-title">HDMI vs DisplayPort 8K/16K: Which Is Better for Monitors &amp; PCs?</h1>
        <div class="guide-meta-bar">
          <span>Written by HOWELL Technical Team</span>
          <span>Updated December 28, 2026</span>
          <span>3 min read</span>
        </div>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <article class="guide-article">
          <h2>Choose Based on Your Primary Device</h2>
          <p>Most modern desktop GPUs include both HDMI and DisplayPort outputs. Both deliver 4K, 8K, and digital audio, yet each excels in a different setup.</p>

          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>DisplayPort (DP)</th>
                  <th>HDMI</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Typical Devices</strong></td>
                  <td>Desktop PCs, office monitors, gaming monitors</td>
                  <td>Smart TVs, game consoles, soundbars, projectors</td>
                </tr>
                <tr>
                  <td><strong>Adaptive Sync</strong></td>
                  <td>Primary standard for G-Sync &amp; FreeSync on PC</td>
                  <td>Supports VRR on HDMI 2.1 (8K)</td>
                </tr>
                <tr>
                  <td><strong>Connector</strong></td>
                  <td>Locking latch prevents accidental unplugging</td>
                  <td>Compact plug-and-play without latch</td>
                </tr>
                <tr>
                  <td><strong>TV Audio (eARC)</strong></td>
                  <td>Not supported</td>
                  <td>Full eARC support on 8K HDMI series</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Quick Takeaway</h2>
          <ul>
            <li><strong>Pick DisplayPort</strong> when connecting a PC to a 144Hz/240Hz gaming monitor, color-critical design display, or daisy-chain multi-monitor setup.</li>
            <li><strong>Pick HDMI 8K</strong> for PS5, Xbox Series X, Smart TVs, eARC soundbars, or meeting room projectors.</li>
          </ul>

          <div class="guide-product-strip">
            <a href="/produk/hw-dp-16k-dp0403/" class="guide-prod-link">
              <img src="assets/products/dp-cable/DP0403.webp" alt="HOWELL DP 8K DP0403" loading="lazy">
              <strong>HOWELL DP to DP 8K (DP0403)</strong>
              <span>Rp 106.650</span>
            </a>
            <a href="/produk/hw-dp-8k-dp0203/" class="guide-prod-link">
              <img src="assets/products/dp-cable/DP0203.webp" alt="HOWELL Fiber Optic DP 8K DP0203" loading="lazy">
              <strong>HOWELL FO DP 8K (DP0203)</strong>
              <span>Rp 1.210.000</span>
            </a>
            <a href="/produk/hw-hdmi-8k-gold-h0403/" class="guide-prod-link">
              <img src="assets/products/hdmi-cable/H0403 - H0408.webp" alt="HOWELL HDMI 8K Ultra Gold" loading="lazy">
              <strong>HOWELL HDMI 8K Gold (H0403 - H0408)</strong>
              <span>From Rp 114.250</span>
            </a>
          </div>
          ${ctaBox("Not sure which port fits your laptop or PC?", "Send a quick photo of your device ports to HOWELL WhatsApp CS and we will check compatibility for you.", "Hello HOWELL, please help check whether HDMI or DisplayPort fits my device.", "Ask via WhatsApp", "Open PDF Catalog")}
        </article>
      </div>
    </section>`
      },
      zh: {
        title: "HDMI 与 DisplayPort 8K/16K 对比 | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">首页</a><span aria-hidden="true">/</span>
          <a href="/panduan/">选购指南</a><span aria-hidden="true">/</span>
          <span>HDMI 与 DisplayPort</span>
        </nav>
        <span class="guide-kicker">电脑与显示器</span>
        <h1 class="guide-hero-title">HDMI 与 DisplayPort 8K/16K：显示器与电脑选哪种？</h1>
        <div class="guide-meta-bar">
          <span>HOWELL 技术团队编写</span>
          <span>更新于 2026 年 12 月 28 日</span>
          <span>约 3 分钟阅读</span>
        </div>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <article class="guide-article">
          <h2>根据主要使用设备来选择</h2>
          <p>现代桌面显卡通常同时配备 HDMI 与 DisplayPort 接口。两者都能传输 4K、8K 画面与数字音频，但在不同场景中各有优势。</p>

          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>对比项</th>
                  <th>DisplayPort (DP)</th>
                  <th>HDMI</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>常见设备</strong></td>
                  <td>台式电脑、办公显示器、电竞显示器</td>
                  <td>智能电视、游戏主机、回音壁、投影仪</td>
                </tr>
                <tr>
                  <td><strong>自适应同步</strong></td>
                  <td>PC 端 G-Sync 与 FreeSync 主流标准</td>
                  <td>HDMI 2.1 (8K) 支持 VRR</td>
                </tr>
                <tr>
                  <td><strong>接口设计</strong></td>
                  <td>带卡扣锁定，不易松脱</td>
                  <td>小巧便携，即插即拔</td>
                </tr>
                <tr>
                  <td><strong>电视音频 (eARC)</strong></td>
                  <td>不支持</td>
                  <td>8K HDMI 系列完整支持 eARC</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>快速结论</h2>
          <ul>
            <li><strong>选择 DisplayPort：</strong>适用于台式机连接 144Hz/240Hz 电竞屏、专业设计显示器或多屏串联。</li>
            <li><strong>选择 HDMI 8K：</strong>适用于 PS5、Xbox Series X、智能电视、eARC 回音壁及会议室投影。</li>
          </ul>

          <div class="guide-product-strip">
            <a href="/produk/hw-dp-16k-dp0403/" class="guide-prod-link">
              <img src="assets/products/dp-cable/DP0403.webp" alt="HOWELL DP 8K DP0403" loading="lazy">
              <strong>HOWELL DP to DP 8K (DP0403)</strong>
              <span>Rp 106.650</span>
            </a>
            <a href="/produk/hw-dp-8k-dp0203/" class="guide-prod-link">
              <img src="assets/products/dp-cable/DP0203.webp" alt="HOWELL FO DP 8K DP0203" loading="lazy">
              <strong>HOWELL FO DP 8K (DP0203)</strong>
              <span>Rp 1.210.000</span>
            </a>
            <a href="/produk/hw-hdmi-8k-gold-h0403/" class="guide-prod-link">
              <img src="assets/products/hdmi-cable/H0403 - H0408.webp" alt="HOWELL HDMI 8K Ultra Gold" loading="lazy">
              <strong>HOWELL HDMI 8K Gold (H0403 - H0408)</strong>
              <span>Rp 114.250 起</span>
            </a>
          </div>
          ${ctaBox("不确定设备该用哪种接口？", "拍一张设备接口照片发给 HOWELL WhatsApp 客服，我们帮您确认兼容性。", "你好 HOWELL，请帮我确认设备适合使用 HDMI 还是 DisplayPort。", "WhatsApp 咨询", "打开 PDF 目录")}
        </article>
      </div>
    </section>`
      }
    },

    "/panduan/panduan-pengadaan-kabel-proyek-b2b/": {
      en: {
        title: "B2B Cable Procurement Guide | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/panduan/">Guides</a><span aria-hidden="true">/</span>
          <span>B2B &amp; Project Procurement</span>
        </nav>
        <span class="guide-kicker">Projects &amp; B2B</span>
        <h1 class="guide-hero-title">Cable &amp; Connectivity Procurement Guide for Offices &amp; B2B Projects</h1>
        <div class="guide-meta-bar">
          <span>Written by HOWELL Technical Team</span>
          <span>Updated December 28, 2026</span>
          <span>3 min read</span>
        </div>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <article class="guide-article">
          <h2>Pre-PO Cable Procurement Checklist</h2>
          <p>For office renovations, schools, hotels, or system integration projects, small mismatches in cable length or specification can delay handover. Use this checklist to keep purchasing smooth and accurate:</p>

          <ol>
            <li><strong>Add 15% to 20% length buffer.</strong> Never measure only straight-line distance. Routing through ceilings, poles, or server racks always requires extra slack.</li>
            <li><strong>Plan copper vs Fiber Optic distance limits.</strong> For HDMI and DisplayPort runs over 10 meters, specify Active Optical Fiber (AOC) from the start to prevent signal drop during testing.</li>
            <li><strong>Match quantities to carton packaging.</strong> Open the <a href="/katalog-pdf/">HOWELL PDF Catalog</a> to download category specification brochures before finalizing your bill of quantities.</li>
            <li><strong>Prepare tax documentation needs.</strong> PT Howell Niaga Indonesia provides official tax invoices (Faktur Pajak) for corporate, government, and reseller orders.</li>
            <li><strong>Record SKUs per room or zone.</strong> Clear SKU mapping simplifies 12 &amp; 24-month official warranty claims and future reorders.</li>
          </ol>

          <div class="guide-callout">
            <strong>Time-saving tip for purchasing teams:</strong> Add multiple SKUs into the website <strong>Cart</strong>, then click <strong>Send All to WhatsApp</strong> so every SKU, length variant, and quantity arrives neatly formatted for our B2B sales team.
          </div>

          <h2>Top Categories for B2B Projects</h2>
          <div class="guide-product-strip">
            <a href="/produk/hw-power-server-c14-c13/" class="guide-prod-link">
              <img src="assets/products/cable-power/POW-301 - POW-302.webp" alt="HOWELL CPU C13 Power Cable" loading="lazy">
              <strong>CPU C13 Power Cable (POW-301 - POW-302)</strong>
              <span>From Rp 26.750</span>
            </a>
            <a href="/produk/hw-roll-cat6-utp/" class="guide-prod-link">
              <img src="assets/products/patch-cable/N6101.webp" alt="HOWELL UTP CAT6 305M Roll" loading="lazy">
              <strong>UTP CAT6 305M Roll (N6101)</strong>
              <span>Rp 1.049.250</span>
            </a>
            <a href="/produk/hw-acc-hwc04/" class="guide-prod-link">
              <img src="assets/products/acc-ponsel/HW-C04.webp" alt="HOWELL PD 65W Charger" loading="lazy">
              <strong>PD 65W Charger (HW-C04)</strong>
              <span>Rp 384.200</span>
            </a>
          </div>
          ${ctaBox("Ready to share your project list or BOQ?", "HOWELL B2B Sales is available Monday to Friday 08:30 - 17:30 WIB and Saturday 08:30 - 17:00 WIB.", "Hello HOWELL B2B Sales, I would like to discuss project cable procurement.", "Contact B2B WhatsApp", "Open PDF Catalog")}
        </article>
      </div>
    </section>`
      },
      zh: {
        title: "办公与 B2B 工程线缆采购指南 | HOWELL Indonesia",
        html: `    <section class="guide-hero">
      <div class="container guide-hero-inner">
        <nav class="guide-breadcrumb" aria-label="Breadcrumb">
          <a href="/">首页</a><span aria-hidden="true">/</span>
          <a href="/panduan/">选购指南</a><span aria-hidden="true">/</span>
          <span>工程与 B2B 采购</span>
        </nav>
        <span class="guide-kicker">工程与 B2B</span>
        <h1 class="guide-hero-title">办公与 B2B 工程项目线缆采购指南</h1>
        <div class="guide-meta-bar">
          <span>HOWELL 技术团队编写</span>
          <span>更新于 2026 年 12 月 28 日</span>
          <span>约 3 分钟阅读</span>
        </div>
      </div>
    </section>

    <section class="guide-section">
      <div class="container">
        <article class="guide-article">
          <h2>下单前线缆采购核对清单</h2>
          <p>在办公室装修、学校、酒店及系统集成项目中，线长或规格上的小偏差可能会延误验收。请参考以下清单高效完成采购：</p>

          <ol>
            <li><strong>预留 15% 至 20% 长度余量。</strong>切勿仅按直线距离计算，走吊顶、管道与机柜背面都会占用额外长度。</li>
            <li><strong>提前区分铜芯与光纤线距离。</strong>HDMI 与 DisplayPort 超过 10 米时，建议直接规划 AOC 光纤线缆，避免验收时信号衰减。</li>
            <li><strong>结合整箱数量编制清单。</strong>可打开 <a href="/katalog-pdf/">HOWELL PDF 产品目录</a> 下载分类规格手册，再完成采购预算核算。</li>
            <li><strong>确认税务开票需求。</strong>PT Howell Niaga Indonesia 可为企业、机构及经销商开具正规税务发票（Faktur Pajak）。</li>
            <li><strong>记录各区域对应 SKU。</strong>清晰的 SKU 台账方便后续享受 12 与 24 个月官方质保及补货采购。</li>
          </ol>

          <div class="guide-callout">
            <strong>采购提效小贴士：</strong>将所需多款 SKU 加入网站<strong>购物车</strong>，点击<strong>全部发送至 WhatsApp</strong>，即可把型号、长度规格与数量整齐地发送给 B2B 销售团队。
          </div>

          <h2>B2B 工程常备品类</h2>
          <div class="guide-product-strip">
            <a href="/produk/hw-power-server-c14-c13/" class="guide-prod-link">
              <img src="assets/products/cable-power/POW-301 - POW-302.webp" alt="HOWELL CPU C13 电源线" loading="lazy">
              <strong>CPU C13 电源线 (POW-301 - POW-302)</strong>
              <span>Rp 26.750 起</span>
            </a>
            <a href="/produk/hw-roll-cat6-utp/" class="guide-prod-link">
              <img src="assets/products/patch-cable/N6101.webp" alt="HOWELL UTP CAT6 305M 整箱网线" loading="lazy">
              <strong>UTP CAT6 305M 整箱网线 (N6101)</strong>
              <span>Rp 1.049.250</span>
            </a>
            <a href="/produk/hw-acc-hwc04/" class="guide-prod-link">
              <img src="assets/products/acc-ponsel/HW-C04.webp" alt="HOWELL PD 65W 充电器" loading="lazy">
              <strong>PD 65W 快充适配器 (HW-C04)</strong>
              <span>Rp 384.200</span>
            </a>
          </div>
          ${ctaBox("准备提交项目清单或询价？", "HOWELL B2B 销售团队服务时间：周一至周五 08:30 - 17:30 WIB，周六 08:30 - 17:00 WIB。", "你好 HOWELL B2B 销售团队，我想咨询工程项目线缆采购。", "联系 B2B WhatsApp", "打开 PDF 目录")}
        </article>
      </div>
    </section>`
      }
    }
  };

  const page = PAGES[normPath()];
  if (!page) return;

  function applyGuideLang(lang) {
    if (lang === "en" || lang === "zh") {
      const data = page[lang];
      if (!data) return;
      mainEl.innerHTML = data.html;
      document.title = data.title;
    } else {
      mainEl.innerHTML = originalHtml;
      document.title = originalTitle;
    }
  }

  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "zh") applyGuideLang(saved);
  } catch {}

  window.addEventListener("howell:langchange", e => {
    const lang = (e && e.detail && e.detail.lang) || "id";
    applyGuideLang(lang);
  });
})();
