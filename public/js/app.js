import { mountNetworkStage } from './scene/networkStage.js';

const DATA = window.SRK_CONTENT;
const mainEl = document.getElementById('main-content');
const headerEl = document.getElementById('site-header');
const drawerEl = document.getElementById('mobile-drawer');
const menuBtn = document.getElementById('menu-toggle');
const connectOverlay = document.getElementById('connect-overlay');
const connectMsg = document.getElementById('connect-msg');

let activeDisposables = [];


const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reducedMotion) {
  document.documentElement.classList.add('reduced-motion');
}

// Accurate Official Brand SVG Icons
const BRAND_ICONS = {
  gmail: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#EA4335" d="M2 6.5V18a2 2 0 0 0 2 2h2V10.5L12 15l6-4.5V20h2a2 2 0 0 0 2-2V6.5a2.5 2.5 0 0 0-4-2L12 9 6 4.5a2.5 2.5 0 0 0-4 2z"/><path fill="#4285F4" d="M2 6.5V18a2 2 0 0 0 2 2h2V10.5L2 7.5z"/><path fill="#34A853" d="M22 6.5V18a2 2 0 0 1-2 2h-2V10.5l4-3z"/><path fill="#FBBC05" d="M18 4.5L12 9l6 1.5z"/><path fill="#C5221F" d="M6 4.5L12 9 6 10.5z"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" width="21" height="21" fill="#2AABEE" aria-hidden="true"><path d="M21.9 4.2c.3-.9-.6-1.7-1.5-1.3L2.6 10.1c-1 .4-.9 1.8.1 2.1l4.6 1.5 1.8 5.5c.3.9 1.5 1.1 2.1.4l2.7-2.8 4.8 3.5c.8.6 1.9.1 2.1-.8l3.1-15.3zM8.6 13.4l8.8-5.5-6.9 6.8-.4 2.9-1.5-4.2z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="#E1306C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" width="22" height="22" fill="#FF0000" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
  devto: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="1.5" y="4" width="21" height="16" rx="2" fill="#141416" stroke="currentColor" stroke-width="1.5"/><text x="12" y="15.2" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#F5F2EB">DEV</text></svg>`,
  hashnode: `<svg viewBox="0 0 24 24" width="21" height="21" fill="#2962FF" aria-hidden="true"><path d="M22.3 7.3L16.7 1.7a5.7 5.7 0 0 0-8.1 0L1.7 8.6a5.7 5.7 0 0 0 0 8.1l5.6 5.6a5.7 5.7 0 0 0 8.1 0l6.9-6.9a5.7 5.7 0 0 0 0-8.1zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg>`,
  peerlist: `<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="2" fill="#00AA45"/><path d="M9 17V7h4.2a3.3 3.3 0 0 1 0 6.6H11V17H9zm2-5.2h2.1a1.5 1.5 0 0 0 0-3H11v3z" fill="#fff"/></svg>`,
};

// Branded Connecting / Support Handoff Loader
let connectTimer = null;
function triggerConnectRedirect(label, url) {
  if (!connectOverlay || !connectMsg) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  clearTimeout(connectTimer);
  connectMsg.textContent = label.toLowerCase().includes('support')
    ? 'Connecting you to SR King Support…'
    : `Connecting you to ${label}…`;
  connectOverlay.hidden = false;
  connectOverlay.classList.add('is-open');
  const fill = connectOverlay.querySelector('.connect-bar-fill');
  if (fill) {
    fill.style.transition = 'none';
    fill.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fill.style.transition = 'width 0.78s cubic-bezier(0.22, 1, 0.36, 1)';
        fill.style.width = '100%';
      });
    });
  }
  connectTimer = setTimeout(() => {
    connectOverlay.classList.remove('is-open');
    connectOverlay.hidden = true;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, 840);
}

// Mobile Drawer Control
function setDrawer(open) {
  if (!drawerEl || !menuBtn) return;
  drawerEl.hidden = !open;
  drawerEl.setAttribute('aria-hidden', String(!open));
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.classList.toggle('is-open', open);
  document.body.classList.toggle('drawer-open', open);
}

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    setDrawer(!isOpen);
  });
}

function cleanupView() {
  activeDisposables.forEach((d) => { try { d.dispose(); } catch (_) {} });
  activeDisposables = [];
  if (window.ScrollTrigger) {
    window.ScrollTrigger.getAll().forEach((st) => st.kill());
  }
}

// ---------- VIEW TEMPLATES ----------

function renderHome() {
  const fp = DATA.flagships[0];
  const agent = DATA.flagships[1];
  const tm = DATA.flagships[2];
  const auto = DATA.automation;

  return `
    <!-- CHAPTER 1: ARCHITECTURAL HERO -->
    <section class="hero-chapter" data-chapter="hero">
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="eyebrow">India · Independent Builder · 2022–2026</div>
          <h1 class="hero-display">
            Practical systems,<br />
            <em>engineered to endure.</em>
          </h1>
          <p class="hero-lead">
            ${DATA.brand.positioning}. Guided by one principle: <strong>${DATA.brand.philosophy}</strong>
          </p>
          <div class="hero-actions">
            <a href="/projects" data-nav="/projects" class="btn-brass">Explore Projects</a>
            <a href="https://pay.srkings.in/" target="_blank" rel="noopener noreferrer" class="btn-outline">pay.srkings.in ↗</a>
          </div>
        </div>
        <div class="hero-writing-stage" data-hero-writing aria-label="Welcome to SR King Portfolio">
          <div class="writing-kicker">
            <img src="/assets/srking-brand.png" alt="SR KING" class="writing-emblem" width="44" height="44" />
            <span>OFFICIAL PORTFOLIO</span>
          </div>
          <div class="writing-lines">
            <div class="writing-line line-1" data-write-line="Welcome to"></div>
            <div class="writing-line line-2" data-write-line="SR King"></div>
            <div class="writing-line line-3" data-write-line="Portfolio"></div>
          </div>
          <!-- Animated Vertical Scroll-Down Bar (Replaces old dot-line flourish) -->
          <div class="hero-scroll-bar" aria-hidden="true">
            <div class="scroll-track">
              <span class="scroll-pulse"></span>
            </div>
            <span class="scroll-label">SCROLL DOWN</span>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 2: FLAGSHIP 01: FAMPAY GATEWAY (RAZOR-SHARP PRODUCT LEDGER) -->
    <section class="chapter chapter-dark" data-chapter="fintech">
      <div class="container">
        <div class="chapter-head">
          <div>
            <span class="chapter-num">01 / Payment Infrastructure</span>
            <h2 class="chapter-title">${fp.name}</h2>
          </div>
        </div>

        <div class="fintech-layout">
          <div class="fampay-real-card pop-block">
            <div class="fampay-real-top">
              <img src="${fp.logo}" alt="${fp.name}" class="fampay-real-logo" width="60" height="60" />
              <div>
                <div class="fampay-real-title">${fp.name}</div>
                <div class="mono-tag">pay.srkings.in · Direct P2P Settlement</div>
              </div>
            </div>
            <div class="spec-ledger">
              <div class="spec-row">
                <span class="spec-k">SETTLEMENT</span>
                <span class="spec-v">Direct to Merchant FamPay UPI · ₹0 Fee</span>
              </div>
              <div class="spec-row">
                <span class="spec-k">VERIFICATION</span>
                <span class="spec-v">Auto-Match + 12-Digit UTR + 31-Day Lock</span>
              </div>
              <div class="spec-row">
                <span class="spec-k">WEBHOOKS</span>
                <span class="spec-v">HMAC-SHA256 Signed · Status API</span>
              </div>
              <div class="spec-row">
                <span class="spec-k">SDKS</span>
                <span class="spec-v">Official Python (PyPI) &amp; Node.js (npm)</span>
              </div>
            </div>
            <div class="fampay-real-foot">
              <a href="https://pay.srkings.in/" target="_blank" rel="noopener noreferrer" class="btn-brass">Launch pay.srkings.in ↗</a>
              <a href="https://pay.srkings.in/integration" target="_blank" rel="noopener noreferrer" class="btn-outline">API Docs ↗</a>
            </div>
          </div>

          <div class="fintech-details pop-block">
            <div class="product-id-row">
              <div>
                <div class="meta-label">${fp.category}</div>
                <div class="meta-val">Direct P2P UPI · 31-Day Locked Orders · Signed Webhooks</div>
              </div>
            </div>
            <p class="body-lg">${fp.longDescription}</p>
            <ul class="clean-list">
              ${fp.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <div class="link-cluster">
              ${fp.links.slice(2, 5).map((l) => `
                <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="chip-link">${l.label} ↗</a>
              `).join('')}
              <a href="${fp.slug}" data-nav="${fp.slug}" class="chip-link">Case Study →</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 3: FLAGSHIP 02: SR KING AGENT (ALABASTER + VERTICAL 3-SLOT ROLLING WHEEL) -->
    <section class="chapter chapter-alabaster" data-chapter="voice">
      <div class="container">
        <div class="chapter-head">
          <div>
            <span class="chapter-num">02 / Android Voice System</span>
            <h2 class="chapter-title">${agent.name}</h2>
          </div>
        </div>

        <div class="voice-layout">
          <div class="voice-copy pop-block">
            <div class="product-id-row">
              <img src="${agent.logo}" alt="SR KING Agent official icon" class="product-icon" width="60" height="60" />
              <div>
                <div class="meta-label">${agent.category}</div>
                <div class="meta-val">3-Second Power-Button Hold · Hands-Free Control</div>
              </div>
            </div>
            <p class="body-lg">${agent.longDescription}</p>
            <ul class="clean-list">
              ${agent.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <a href="${agent.slug}" data-nav="${agent.slug}" class="btn-dark">Explore SR Agent →</a>
          </div>

          <!-- Vertical 3-Slot Rolling Stepper (Prev 50% | Center 100% Highlight | Next 50%) -->
          <div class="agent-wheel-stage pop-block" data-agent-wheel>
            <div class="wheel-head">
              <span class="mono-tag">HOW IT WORKS</span>
              <div class="wheel-controls">
                <button type="button" class="wheel-nav-btn" data-wheel-prev aria-label="Previous step">↑</button>
                <button type="button" class="wheel-nav-btn" data-wheel-next aria-label="Next step">↓</button>
              </div>
            </div>
            <div class="wheel-viewport" data-wheel-viewport></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 4: PRIVATE TEMP MAIL + AUTOMATION NETWORK -->
    <section class="chapter chapter-dark" data-chapter="vault">
      <div class="container">
        <div class="split-showcase">
          <!-- Private Temp Mail (Clean Live-Style Inbox Preview) -->
          <article class="vault-panel pop-block">
            <div class="panel-header">
              <span class="chapter-num">03 / Disposable Mail System</span>
            </div>
            <h3 class="panel-title">${tm.name}</h3>
            <p class="body-md">${tm.longDescription}</p>

            <div class="tm-live-preview">
              <div class="tm-prev-bar">
                <span class="mono-tag">mail.srkings.in</span>
                <span class="tm-live-tag">2s SYNC</span>
              </div>
              <div class="tm-prev-addr">
                <span class="mono-tag">ACTIVE ALIAS</span>
                <strong>sr.vault@srkings.in</strong>
              </div>
              <div class="tm-prev-otp">
                <div>
                  <div class="mono-tag">AUTO-EXTRACTED OTP</div>
                  <div class="tm-otp-val">749 203</div>
                </div>
                <button type="button" class="tm-copy-btn" data-demo-copy="749203">COPY</button>
              </div>
            </div>

            <div class="link-cluster">
              <a href="${tm.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">Open mail.srkings.in ↗</a>
              <a href="${tm.slug}" data-nav="${tm.slug}" class="chip-link">Details →</a>
            </div>
          </article>

          <!-- Telegram & Discord Bot Automation -->
          <article class="network-panel pop-block" data-network-stage>
            <div class="panel-header">
              <span class="chapter-num">04 / Automation Systems</span>
            </div>
            <h3 class="panel-title">${auto.name}</h3>
            <p class="body-md">${auto.description}</p>
            <div class="network-canvas-wrap">
              <canvas aria-label="Telegram and Discord automation network"></canvas>
            </div>
            <div class="stat-callout">
              <strong>${auto.headlineStat}</strong>
            </div>
            <div class="link-cluster">
              ${auto.links.map((l) => `
                <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="chip-link">${l.label} ↗</a>
              `).join('')}
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CHAPTER 5: ANDROID APPLICATIONS SHOWCASE -->
    <section class="chapter chapter-alabaster" data-chapter="editorial">
      <div class="container">
        <div class="chapter-head">
          <div>
            <span class="chapter-num">05 / Mobile Utility Suite</span>
            <h2 class="chapter-title">Android Applications</h2>
          </div>
          <a href="/projects/android-apps" data-nav="/projects/android-apps" class="btn-dark">View All 6 Apps →</a>
        </div>
        ${renderAndroidSwitcher()}
      </div>
    </section>

    <!-- CHAPTER 6: PHILOSOPHY & COMMUNITY -->
    <section class="chapter chapter-dark" data-chapter="hero">
      <div class="container closing-grid">
        <div class="pop-block">
          <span class="chapter-num">2022–2026 · Philosophy</span>
          <h2 class="chapter-title">${DATA.brand.philosophy}</h2>
          <p class="body-lg">
            Every system built under SR KING starts from a real operational bottleneck, whether direct UPI order verification,
            hands-free Android control, or automated Telegram workflows.
          </p>
          <div class="hero-actions">
            <a href="/about" data-nav="/about" class="btn-brass">Read the Journey</a>
            <a href="/contact" data-nav="/contact" class="btn-outline">Direct Contact</a>
          </div>
        </div>
        <div class="ig-creator-card pop-block">
          <div class="ig-card-top">
            <img src="${DATA.brand.brandImage}" alt="SR KING" class="ig-avatar" width="58" height="58" />
            <div class="ig-identity">
              <div class="ig-handle">SR KING</div>
              <div class="ig-title">AI, Coding &amp; Real Product Builds</div>
            </div>
            <span class="ig-badge">8,000+ Followers</span>
          </div>
          <p class="ig-bio">
            Daily practical AI, coding &amp; mobile engineering content, independent product builds, and developer tools from India.
          </p>
          <div class="ig-actions">
            <a href="${DATA.brand.links.instagram}" data-connect="Instagram" target="_blank" rel="noopener noreferrer" class="brand-btn brand-btn-ig">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              <span>Instagram</span>
            </a>
            <a href="${DATA.brand.links.telegramChannel}" data-connect="Telegram Channel" target="_blank" rel="noopener noreferrer" class="brand-btn brand-btn-tg">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M21.9 4.2c.3-.9-.6-1.7-1.5-1.3L2.6 10.1c-1 .4-.9 1.8.1 2.1l4.6 1.5 1.8 5.5c.3.9 1.5 1.1 2.1.4l2.7-2.8 4.8 3.5c.8.6 1.9.1 2.1-.8l3.1-15.3zM8.6 13.4l8.8-5.5-6.9 6.8-.4 2.9-1.5-4.2z"/></svg>
              <span>Telegram</span>
            </a>
          </div>
        </div>
        <div class="journey-mini pop-block">
          ${DATA.journey.map((j) => `
            <div class="journey-row">
              <span class="mono-tag">${j.period}</span>
              <h4>${j.title}</h4>
              <p>${j.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderAndroidSwitcher() {
  const apps = DATA.androidSuite;
  return `
    <div class="android-showcase pop-block" data-android-switcher>
      <div class="android-list" role="tablist" aria-label="Android applications">
        ${apps.map((app, i) => `
          <button type="button" role="tab" aria-selected="${i === 0}" class="android-tab ${i === 0 ? 'is-active' : ''}" data-app-idx="${i}">
            <span class="app-monogram">${app.monogram}</span>
            <span class="app-tab-text">
              <strong>${app.name}</strong>
              <small>${app.category}</small>
            </span>
          </button>
        `).join('')}
      </div>

      <div class="android-device-stage">
        <div class="phone-frame" aria-live="polite">
          <div class="phone-notch"></div>
          <div class="phone-screen" data-phone-screen></div>
        </div>
      </div>
    </div>
  `;
}

function renderProjectsPage() {
  return `
    <section class="page-hero" data-chapter="hero">
      <div class="container">
        <span class="eyebrow">Selected Works · 2022–2026</span>
        <h1 class="page-title">Independent Systems &amp; Products</h1>
        <p class="hero-lead">
          Real-world payment infrastructure, voice-controlled Android tooling, private utilities, and high-volume automation systems.
        </p>
      </div>
    </section>

    <section class="chapter chapter-dark" data-chapter="fintech">
      <div class="container projects-editorial-list">
        ${DATA.flagships.map((p) => `
          <article class="project-row pop-block">
            <div class="project-row-meta">
              <span class="chapter-num">${p.index}</span>
            </div>
            <div class="project-row-body">
              <div class="product-id-row">
                ${p.logo ? `<img src="${p.logo}" alt="${p.name}" class="product-icon" width="52" height="52" />` : `<span class="app-monogram lg">${p.monogram || 'SR'}</span>`}
                <div>
                  <h2>${p.name}</h2>
                  <div class="meta-label">${p.category} · ${p.developmentDuration}</div>
                </div>
              </div>
              <p class="body-md">${p.longDescription}</p>
              <div class="link-cluster">
                <a href="${p.slug}" data-nav="${p.slug}" class="btn-brass">Inspect Project →</a>
                ${p.officialUrl ? `<a href="${p.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">Open Live Site ↗</a>` : ''}
              </div>
            </div>
          </article>
        `).join('')}

        <article class="project-row pop-block">
          <div class="project-row-meta">
            <span class="chapter-num">04</span>
          </div>
          <div class="project-row-body">
            <h2>${DATA.automation.name}</h2>
            <p class="body-md">${DATA.automation.description}</p>
            <div class="link-cluster">
              <a href="/projects/automation-systems" data-nav="/projects/automation-systems" class="btn-brass">Explore Automation →</a>
              ${DATA.automation.links.slice(0, 2).map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="chip-link">${l.label} ↗</a>`).join('')}
            </div>
          </div>
        </article>

        <article class="project-row pop-block">
          <div class="project-row-meta">
            <span class="chapter-num">05</span>
          </div>
          <div class="project-row-body">
            <h2>Android Utility Applications</h2>
            <p class="body-md">SR Booster, SR Cleaner, SR King Plays, SR Caller, SR Gallery, and Parental Control App, built for focused mobile utility workflows.</p>
            <div class="link-cluster">
              <a href="/projects/android-apps" data-nav="/projects/android-apps" class="btn-brass">Explore Android Suite →</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderProjectDetail(slug) {
  if (slug === '/projects/automation-systems') {
    const auto = DATA.automation;
    return `
      <section class="page-hero" data-chapter="vault">
        <div class="container">
          <a href="/projects" data-nav="/projects" class="back-link">← Back to Projects</a>
          <span class="eyebrow">${auto.category}</span>
          <h1 class="page-title">${auto.name}</h1>
          <p class="hero-lead">${auto.description}</p>
        </div>
      </section>
      <section class="chapter chapter-dark" data-chapter="vault">
        <div class="container">
          <div class="network-panel pop-block" data-network-stage>
            <div class="network-canvas-wrap tall"><canvas></canvas></div>
          </div>
          <div class="two-col-grid" style="margin-top:2rem;">
            ${auto.useCases.map((u) => `<div class="info-tile pop-block"><h3>${u.title}</h3><p>${u.desc}</p></div>`).join('')}
          </div>
          <div class="stat-callout pop-block" style="margin-top:2rem;">
            <strong>${auto.headlineStat}</strong>
          </div>
          <div class="link-cluster" style="margin-top:1.5rem;">
            ${auto.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="${l.primary ? 'btn-brass' : 'btn-outline'}">${l.label} ↗</a>`).join('')}
          </div>
        </div>
      </section>
    `;
  }

  if (slug === '/projects/android-apps') {
    return `
      <section class="page-hero" data-chapter="editorial">
        <div class="container">
          <a href="/projects" data-nav="/projects" class="back-link">← Back to Projects</a>
          <span class="eyebrow">Mobile Builds</span>
          <h1 class="page-title">Android Applications</h1>
          <p class="hero-lead">Personal Android utility builds engineered for fast, direct mobile workflows.</p>
        </div>
      </section>
      <section class="chapter chapter-alabaster" data-chapter="editorial">
        <div class="container">
          ${renderAndroidSwitcher()}
        </div>
      </section>
    `;
  }

  const p = DATA.flagships.find((item) => item.slug === slug);
  if (!p) return renderNotFound();

  const isVoice = p.id === 'sr-king-agent';

  return `
    <section class="page-hero" data-chapter="${isVoice ? 'voice' : 'fintech'}">
      <div class="container">
        <a href="/projects" data-nav="/projects" class="back-link">← Back to Projects</a>
        <div class="product-id-row">
          ${p.logo ? `<img src="${p.logo}" alt="${p.name}" class="product-icon" width="58" height="58" />` : `<span class="app-monogram lg">${p.monogram || 'SR'}</span>`}
          <div>
            <span class="eyebrow">${p.category}</span>
            <h1 class="page-title">${p.name}</h1>
          </div>
        </div>
        <p class="hero-lead">${p.longDescription}</p>
      </div>
    </section>

    <section class="chapter chapter-dark" data-chapter="${isVoice ? 'voice' : 'fintech'}">
      <div class="container">
        ${isVoice ? `
          <div class="agent-wheel-stage dark-wheel pop-block" data-agent-wheel style="margin-bottom:2.5rem;">
            <div class="wheel-head">
              <span class="mono-tag">EXECUTION FLOW</span>
              <div class="wheel-controls">
                <button type="button" class="wheel-nav-btn" data-wheel-prev aria-label="Previous step">↑</button>
                <button type="button" class="wheel-nav-btn" data-wheel-next aria-label="Next step">↓</button>
              </div>
            </div>
            <div class="wheel-viewport" data-wheel-viewport></div>
          </div>
        ` : ''}

        <div class="two-col-grid">
          <div class="info-tile pop-block">
            <h3>Core Capabilities</h3>
            <ul class="clean-list">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
          </div>
          <div class="info-tile pop-block">
            <h3>Architecture Highlights</h3>
            <ul class="clean-list">${p.architectureSteps.map((s) => `<li><strong>${s.code} · ${s.title}</strong>: ${s.desc}</li>`).join('')}</ul>
          </div>
        </div>

        ${p.links.length ? `
          <div class="link-cluster" style="margin-top:2rem;">
            ${p.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="${l.primary ? 'btn-brass' : 'btn-outline'}">${l.label} ↗</a>`).join('')}
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

function renderAboutPage() {
  return `
    <section class="page-hero" data-chapter="hero">
      <div class="container">
        <span class="eyebrow">The Journey · ${DATA.brand.journeyRange}</span>
        <h1 class="page-title">${DATA.brand.philosophy}</h1>
        <p class="hero-lead">
          Independent software builder from India, turning daily operational bottlenecks into fast, clean, self-hosted systems across payments, Android, and automation.
        </p>
      </div>
    </section>

    <section class="chapter chapter-alabaster" data-chapter="editorial">
      <div class="container">
        <div class="about-grid">
          <div class="about-emblem-card pop-block">
            <img src="${DATA.brand.brandImage}" alt="SR KING official brand emblem" class="about-emblem" width="160" height="160" />
            <h2 class="about-brand-heading">SR KING</h2>
            <div class="mono-tag">INDIA · INDEPENDENT BUILDER</div>
            <p class="body-md">
              Built on pragmatic engineering, rapid iteration, and real-world problem solving, focused on shipping software that works reliably on everyday devices without bloat.
            </p>
            <div class="about-metrics">
              <div class="about-metric"><strong>500+</strong><span>Bots Built</span></div>
              <div class="about-metric"><strong>8K+</strong><span>Followers</span></div>
              <div class="about-metric"><strong>4 Yrs</strong><span>Shipping</span></div>
            </div>
          </div>

          <div class="journey-timeline">
            ${DATA.journey.map((j, idx) => `
              <div class="timeline-item pop-block">
                <span class="timeline-index">0${idx + 1}</span>
                <div>
                  <span class="mono-tag">${j.period}</span>
                  <h3>${j.title}</h3>
                  <p>${j.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderServicesPage() {
  return `
    <section class="page-hero" data-chapter="hero">
      <div class="container">
        <span class="eyebrow">Capabilities &amp; Collaboration</span>
        <h1 class="page-title">Areas of Practical Work</h1>
        <p class="hero-lead">
          System domains where SR KING designs, builds, and ships production-ready tools.
        </p>
      </div>
    </section>

    <section class="chapter chapter-dark" data-chapter="fintech">
      <div class="container">
        <div class="services-grid">
          ${DATA.collaborationAreas.map((c) => `
            <article class="service-card pop-block">
              <span class="chapter-num">${c.index}</span>
              <h3>${c.title}</h3>
              <p>${c.desc}</p>
              <div class="mono-tag">${c.example}</div>
            </article>
          `).join('')}
        </div>
        <div class="service-cta pop-block">
          <p>Have a specific system or integration idea to discuss?</p>
          <a href="/contact" data-nav="/contact" class="btn-brass">Reach Out Directly →</a>
        </div>
      </div>
    </section>
  `;
}

function renderContactPage() {
  const links = DATA.brand.links;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(DATA.brand.email)}`;
  const profiles = [
    { label: 'Direct Email (Gmail)', value: DATA.brand.email, url: gmailComposeUrl, icon: BRAND_ICONS.gmail, connectLabel: 'SR King Support (Gmail)' },
    { label: 'Telegram Direct', value: '@SRKING5306', url: links.telegram, icon: BRAND_ICONS.telegram, connectLabel: 'SR King Support on Telegram' },
    { label: 'Telegram Channel', value: '@SRK_ERA', url: links.telegramChannel, icon: BRAND_ICONS.telegram, connectLabel: 'SR KING Telegram Channel' },
    { label: 'GitHub', value: 'github.com/srking5306', url: links.github, icon: BRAND_ICONS.github, connectLabel: 'GitHub' },
    { label: 'Instagram', value: '@srking5306', url: links.instagram, icon: BRAND_ICONS.instagram, connectLabel: 'Instagram' },
    { label: 'YouTube', value: '@SRKING5306', url: links.youtube, icon: BRAND_ICONS.youtube, connectLabel: 'YouTube' },
    { label: 'DEV Community', value: 'dev.to/srking5306', url: links.devto, icon: BRAND_ICONS.devto, connectLabel: 'DEV Community' },
    { label: 'Hashnode', value: 'fampaygateway.hashnode.dev', url: links.hashnode, icon: BRAND_ICONS.hashnode, connectLabel: 'Hashnode' },
    { label: 'Peerlist', value: 'peerlist.io/srking5306', url: links.peerlist, icon: BRAND_ICONS.peerlist, connectLabel: 'Peerlist' },
  ];

  return `
    <section class="page-hero" data-chapter="hero">
      <div class="container">
        <span class="eyebrow">Direct Channels</span>
        <h1 class="page-title">Direct Contact</h1>
        <p class="hero-lead">
          Tap any channel below to connect directly with SR KING Support or official profiles.
        </p>
      </div>
    </section>

    <section class="chapter chapter-alabaster" data-chapter="editorial">
      <div class="container">
        <div class="contact-grid">
          ${profiles.map((p) => `
            <a href="${p.url}" data-connect="${p.connectLabel}" target="_blank" rel="noopener noreferrer" class="contact-card pop-block">
              <div class="contact-card-head">
                <span class="contact-brand-icon">${p.icon}</span>
                <span class="mono-tag">${p.label}</span>
              </div>
              <strong>${p.value}</strong>
              <span class="contact-arrow">↗</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderPrivacyPage() {
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(DATA.brand.email)}`;
  return `
    <section class="page-hero" data-chapter="hero">
      <div class="container">
        <a href="/" data-nav="/" class="back-link">← Back to Home</a>
        <span class="eyebrow">Legal &amp; Transparency · Effective 2026</span>
        <h1 class="page-title">Privacy Policy</h1>
        <p class="hero-lead">
          Plain-language privacy commitments for visitors browsing <strong>srkings.in</strong>.
        </p>
      </div>
    </section>

    <section class="chapter chapter-alabaster" data-chapter="editorial">
      <div class="container">
        <div class="privacy-ledger">
          <article class="privacy-section pop-block">
            <span class="mono-tag">01 / ZERO TRACKING</span>
            <h2>No Ad Trackers or Behavioral Profiles</h2>
            <p>
              srkings.in is an informational portfolio website. It does not run third-party advertising pixels,
              cross-site behavioral trackers, or data-broker scripts. No account registration is required to read
              project pages or documentation links on this domain.
            </p>
          </article>

          <article class="privacy-section pop-block">
            <span class="mono-tag">02 / SERVER LOGS &amp; SECURITY</span>
            <h2>Standard Hosting Infrastructure</h2>
            <p>
              Like standard web servers, basic request metadata (such as requested path, HTTP status code, and
              standard security headers) may be processed temporarily by hosting and edge routing infrastructure
              strictly to keep the website online and prevent abuse.
            </p>
          </article>

          <article class="privacy-section pop-block">
            <span class="mono-tag">03 / SEPARATE PRODUCTS &amp; EXTERNAL LINKS</span>
            <h2>Outbound Services &amp; Subdomains</h2>
            <p>
              Clicking links to separate projects (such as <strong>pay.srkings.in</strong> or <strong>mail.srkings.in</strong>)
              or external platforms (GitHub, Instagram, YouTube, Telegram, DEV Community, Hashnode, Peerlist) takes you
              to services governed by their own respective privacy policies and authentication rules.
            </p>
          </article>

          <article class="privacy-section pop-block">
            <span class="mono-tag">04 / DIRECT COMMUNICATION</span>
            <h2>Support &amp; Contact Requests</h2>
            <p>
              If you voluntarily contact SR KING via email (<strong>${DATA.brand.email}</strong>) or Telegram,
              your message and contact details are used solely to reply to your inquiry and are never sold or shared
              with third-party marketers.
            </p>
            <div class="link-cluster" style="margin-top:16px;">
              <a href="${gmailComposeUrl}" data-connect="SR King Support (Gmail)" target="_blank" rel="noopener noreferrer" class="btn-dark">Contact support@srkings.in ↗</a>
              <a href="/contact" data-nav="/contact" class="chip-link chip-dark">All Contact Channels →</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}

function renderNotFound() {
  return `
    <section class="page-hero" data-chapter="hero">
      <div class="container">
        <span class="eyebrow">404</span>
        <h1 class="page-title">Page not found.</h1>
        <p class="hero-lead">The URL you requested is unavailable on srkings.in.</p>
        <div class="hero-actions">
          <a href="/" data-nav="/" class="btn-brass">Return Home</a>
          <a href="/projects" data-nav="/projects" class="btn-outline">Browse Projects</a>
        </div>
      </div>
    </section>
  `;
}

// ---------- HYDRATION & SCROLL CHOREOGRAPHY ----------

function hydrateInteractiveStages() {
  // 1. Hero Writing Animation ("Welcome to SR King Portfolio")
  const writingStage = mainEl.querySelector('[data-hero-writing]');
  if (writingStage) {
    const lineEls = Array.from(writingStage.querySelectorAll('[data-write-line]'));
    let writingTimers = [];
    let isPlaying = false;
    let scrolledPastHero = false;

    function clearWritingTimers() {
      writingTimers.forEach((id) => clearTimeout(id));
      writingTimers = [];
    }

    function buildSpans(el, text) {
      el.innerHTML = '';
      const frag = document.createDocumentFragment();
      for (const ch of text) {
        const span = document.createElement('span');
        span.className = 'w-char';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        frag.appendChild(span);
      }
      el.appendChild(frag);
      return Array.from(el.querySelectorAll('.w-char'));
    }

    function playWritingOnce() {
      if (isPlaying) return;
      if (reducedMotion) {
        lineEls.forEach((el) => buildSpans(el, el.getAttribute('data-write-line') || '').forEach((c) => c.classList.add('is-drawn')));
        writingStage.classList.add('is-complete');
        return;
      }
      clearWritingTimers();
      isPlaying = true;
      writingStage.classList.remove('is-complete');

      let delay = 120;
      lineEls.forEach((el, lineIdx) => {
        const text = el.getAttribute('data-write-line') || '';
        const chars = buildSpans(el, text);
        const stepMs = lineIdx === 1 ? 65 : 50;
        chars.forEach((chEl, idx) => {
          writingTimers.push(setTimeout(() => {
            chEl.classList.add('is-drawn');
            if (idx > 0) chars[idx - 1].classList.remove('is-cursor');
            chEl.classList.add('is-cursor');
          }, delay));
          delay += stepMs;
        });
        writingTimers.push(setTimeout(() => {
          if (chars.length) chars[chars.length - 1].classList.remove('is-cursor');
        }, delay + 80));
        delay += 140;
      });

      writingTimers.push(setTimeout(() => {
        writingStage.classList.add('is-complete');
        isPlaying = false;
      }, delay + 40));
    }

    playWritingOnce();

    const onWritingScroll = () => {
      const y = window.scrollY;
      if (y > 240) scrolledPastHero = true;
      else if (scrolledPastHero && y < 65) {
        scrolledPastHero = false;
        playWritingOnce();
      }
    };
    window.addEventListener('scroll', onWritingScroll, { passive: true });
    activeDisposables.push({
      dispose() {
        clearWritingTimers();
        window.removeEventListener('scroll', onWritingScroll);
      },
    });
  }

  // 2. Vertical 3-Slot Rolling Stepper for SR KING Agent (Prev 50% | Center 100% | Next 50%)
  const agentSteps = DATA.flagships[1].architectureSteps;
  mainEl.querySelectorAll('[data-agent-wheel]').forEach((wrap) => {
    const vp = wrap.querySelector('[data-wheel-viewport]');
    const prevBtn = wrap.querySelector('[data-wheel-prev]');
    const nextBtn = wrap.querySelector('[data-wheel-next]');
    if (!vp) return;

    let currentIdx = 0;
    const total = agentSteps.length;

    function renderWheel() {
      const prevIdx = (currentIdx - 1 + total) % total;
      const nextIdx = (currentIdx + 1) % total;
      const slots = [
        { pos: 'is-prev', step: agentSteps[prevIdx], idx: prevIdx },
        { pos: 'is-current', step: agentSteps[currentIdx], idx: currentIdx },
        { pos: 'is-next', step: agentSteps[nextIdx], idx: nextIdx },
      ];
      vp.innerHTML = slots.map((s) => `
        <button type="button" class="wheel-slot ${s.pos}" data-slot-idx="${s.idx}">
          <span class="wheel-code">${s.step.code}</span>
          <div class="wheel-text">
            <strong>${s.step.title}</strong>
            <span>${s.step.desc}</span>
          </div>
        </button>
      `).join('');

      vp.querySelectorAll('[data-slot-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentIdx = Number(btn.getAttribute('data-slot-idx'));
          renderWheel();
          resetAuto();
        });
      });
    }

    let timer = null;
    function resetAuto() {
      clearInterval(timer);
      if (!reducedMotion) {
        timer = setInterval(() => {
          currentIdx = (currentIdx + 1) % total;
          renderWheel();
        }, 2800);
      }
    }

    const onPrev = () => { currentIdx = (currentIdx - 1 + total) % total; renderWheel(); resetAuto(); };
    const onNext = () => { currentIdx = (currentIdx + 1) % total; renderWheel(); resetAuto(); };
    if (prevBtn) prevBtn.addEventListener('click', onPrev);
    if (nextBtn) nextBtn.addEventListener('click', onNext);

    renderWheel();
    resetAuto();
    activeDisposables.push({
      dispose() {
        clearInterval(timer);
        if (prevBtn) prevBtn.removeEventListener('click', onPrev);
        if (nextBtn) nextBtn.removeEventListener('click', onNext);
      },
    });
  });

  // 3. Temp Mail Demo Copy Button
  mainEl.querySelectorAll('[data-demo-copy]').forEach((btn) => {
    const onClick = () => {
      const val = btn.getAttribute('data-demo-copy') || '';
      if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
      btn.textContent = 'COPIED';
      setTimeout(() => { btn.textContent = 'COPY'; }, 1400);
    };
    btn.addEventListener('click', onClick);
    activeDisposables.push({ dispose: () => btn.removeEventListener('click', onClick) });
  });

  // 4. Automation Network Stages
  mainEl.querySelectorAll('[data-network-stage]').forEach((el) => {
    activeDisposables.push(mountNetworkStage(el, { reducedMotion }));
  });

  // 5. Interactive Android Portrait Device Switcher
  mainEl.querySelectorAll('[data-android-switcher]').forEach((wrap) => {
    const tabs = Array.from(wrap.querySelectorAll('[data-app-idx]'));
    const screen = wrap.querySelector('[data-phone-screen]');

    function showApp(idx) {
      const app = DATA.androidSuite[idx];
      if (!app || !screen) return;
      tabs.forEach((t, i) => {
        t.classList.toggle('is-active', i === idx);
        t.setAttribute('aria-selected', String(i === idx));
      });
      screen.innerHTML = `
        <div class="phone-status-bar">
          <span>ANDROID BUILD</span>
          <span>${app.monogram}</span>
        </div>
        <div class="phone-app-badge">${app.monogram}</div>
        <h3 class="phone-app-title">${app.name}</h3>
        <div class="phone-app-cat">${app.category}</div>
        <p class="phone-app-desc">${app.description}</p>
      `;
    }
    showApp(0);
    tabs.forEach((btn) => {
      const onClick = () => showApp(Number(btn.getAttribute('data-app-idx')));
      btn.addEventListener('click', onClick);
      activeDisposables.push({ dispose: () => btn.removeEventListener('click', onClick) });
    });
  });

  // 6. Bold, Smooth GSAP Scroll Pop-Up Animations + Section Title Highlight Sweep
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.config({ ignoreMobileResize: true });



    if (!reducedMotion) {
      // Unmistakable Title Highlight & Focus-Expand on scroll
      mainEl.querySelectorAll('.chapter-title, .panel-title').forEach((titleEl) => {
        window.gsap.fromTo(
          titleEl,
          { y: 36, opacity: 0.2, scale: 0.92, transformOrigin: 'left center' },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: titleEl,
              start: 'top 88%',
              onEnter: () => titleEl.classList.add('is-highlighted'),
              once: true,
            },
          }
        );
      });

      // Dramatic, smooth scroll pop-up entrance for every content card/section
      mainEl.querySelectorAll('.pop-block').forEach((el) => {
        window.gsap.fromTo(
          el,
          { y: 72, opacity: 0, scale: 0.93 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      });
    }
  }
}

// ---------- ROUTER & GLOBAL HANDLERS ----------

function renderRoute(rawPath, push = false) {
  const path = (rawPath || '/').replace(/\/+$/, '') || '/';
  if (push && window.location.pathname !== path) {
    window.history.pushState({}, '', path);
  }

  cleanupView();
  setDrawer(false);

  let html;
  if (path === '/') html = renderHome();
  else if (path === '/projects') html = renderProjectsPage();
  else if (path.startsWith('/projects/')) html = renderProjectDetail(path);
  else if (path === '/about') html = renderAboutPage();
  else if (path === '/services') html = renderServicesPage();
  else if (path === '/contact') html = renderContactPage();
  else if (path === '/privacy') html = renderPrivacyPage();
  else html = renderNotFound();

  mainEl.innerHTML = html;
  document.body.classList.add('app-ready');
  window.scrollTo({ top: 0, behavior: 'instant' });

  document.querySelectorAll('[data-nav]').forEach((a) => {
    const target = a.getAttribute('data-nav');
    const isActive = target === path || (target === '/projects' && path.startsWith('/projects/'));
    a.classList.toggle('is-active', isActive);
  });



  hydrateInteractiveStages();
}

// Delegated SPA navigation + Branded Support/Social Handoff Loader
document.addEventListener('click', (e) => {
  const connectLink = e.target.closest('[data-connect]');
  if (connectLink) {
    e.preventDefault();
    const label = connectLink.getAttribute('data-connect') || 'Support';
    const url = connectLink.getAttribute('href');
    if (url) triggerConnectRedirect(label, url);
    return;
  }

  const link = e.target.closest('[data-nav]');
  if (!link) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const dest = link.getAttribute('data-nav');
  if (dest) renderRoute(dest, true);
});

window.addEventListener('popstate', () => renderRoute(window.location.pathname, false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setDrawer(false); });
window.addEventListener('scroll', () => {
  if (headerEl) headerEl.classList.toggle('is-scrolled', window.scrollY > 28);
}, { passive: true });

window.addEventListener('beforeunload', () => {
  cleanupView();
});

renderRoute(window.location.pathname, false);
