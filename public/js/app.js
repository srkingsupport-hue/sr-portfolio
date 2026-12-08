import { initWorld3D } from './scene/init.js';
import { mountFintechStage } from './scene/fintechStage.js';
import { mountVoiceStage } from './scene/voiceStage.js';
import { mountNetworkStage } from './scene/networkStage.js';

const DATA = window.SRK_CONTENT;
const mainEl = document.getElementById('main-content');
const headerEl = document.getElementById('site-header');
const drawerEl = document.getElementById('mobile-drawer');
const menuBtn = document.getElementById('menu-toggle');
const hotspotsEl = document.getElementById('hero-hotspots');

let activeDisposables = [];

// Initialize Global Persistent Real-Time 3D World
const world = initWorld3D({
  canvas: document.getElementById('world-canvas'),
  fallbackEl: document.getElementById('world-fallback'),
  hotspotsEl,
});

// Respect OS-level reduced-motion internally without exposing a UI toggle
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reducedMotion) {
  document.documentElement.classList.add('reduced-motion');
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

// Clean up per-view stages & ScrollTriggers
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
    <!-- CHAPTER 1: CINEMATIC 3D HERO -->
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
            <a href="https://pay.srkings.in/" target="_blank" rel="noopener noreferrer" class="btn-outline">Live Flagship · pay.srkings.in ↗</a>
          </div>
          <div class="hero-hint">
            <span class="hint-line"></span>
            <span>Scroll down to explore flagship systems &amp; live interactive showcases</span>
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
          <div class="writing-flourish" aria-hidden="true">
            <span class="flourish-bar"></span>
            <span class="flourish-diamond"></span>
            <span class="flourish-bar"></span>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 2: FLAGSHIP 01 — FAMPAY GATEWAY (FINTECH STAGE) -->
    <section class="chapter chapter-dark" data-chapter="fintech">
      <div class="container">
        <div class="chapter-head">
          <div>
            <span class="chapter-num">01 / Primary Flagship</span>
            <h2 class="chapter-title">${fp.name}</h2>
          </div>
          <span class="status-pill status-live">${fp.status}</span>
        </div>

        <div class="fintech-layout">
          <div class="fintech-visual" data-fintech-stage>
            <div class="stage-top-bar">
              <span class="mono-tag">CONCEPTUAL PAYMENT PIPELINE</span>
              <button type="button" class="mini-action" data-sim-trigger>Trace Signal</button>
            </div>
            <div class="canvas-frame">
              <canvas aria-label="Interactive 6-stage UPI payment verification flow"></canvas>
            </div>
            <div class="stage-nodes">
              ${fp.architectureSteps.map((s, i) => `
                <button type="button" class="stage-node-btn ${i === 0 ? 'is-active' : ''}" data-flow-idx="${i}">
                  <span>${s.code}</span> ${s.title}
                </button>
              `).join('')}
            </div>
            <div class="stage-readout" data-stage-readout></div>
          </div>

          <div class="fintech-details">
            <div class="product-id-row">
              <img src="${fp.logo}" alt="${fp.name} icon" class="product-icon" width="52" height="52" />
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
              ${fp.links.slice(0, 5).map((l) => `
                <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="${l.primary ? 'btn-brass' : 'chip-link'}">${l.label} ↗</a>
              `).join('')}
              <a href="${fp.slug}" data-nav="${fp.slug}" class="chip-link">Full Case Study →</a>
            </div>
            <p class="disclosure-note">${fp.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 3: FLAGSHIP 02 — SR KING AGENT (ALABASTER GALLERY + ACOUSTIC STAGE) -->
    <section class="chapter chapter-alabaster" data-chapter="voice">
      <div class="container">
        <div class="chapter-head">
          <div>
            <span class="chapter-num">02 / Android Voice System</span>
            <h2 class="chapter-title">${agent.name}</h2>
          </div>
          <span class="status-pill status-upgrading">${agent.status}</span>
        </div>

        <div class="voice-layout">
          <div class="voice-copy">
            <div class="product-id-row">
              <img src="${agent.logo}" alt="SR KING Agent official icon" class="product-icon" width="60" height="60" />
              <div>
                <div class="meta-label">${agent.category}</div>
                <div class="meta-val">3-Second Power-Button Hold Activation</div>
              </div>
            </div>
            <p class="body-lg">${agent.longDescription}</p>
            <ul class="clean-list">
              ${agent.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <p class="disclosure-note">${agent.disclaimer}</p>
            <a href="${agent.slug}" data-nav="${agent.slug}" class="btn-dark">Inspect Voice Architecture →</a>
          </div>

          <div class="voice-stage-card" data-voice-stage>
            <div class="stage-top-bar">
              <span class="mono-tag">CONCEPTUAL VOICE-TO-ACTION STUDIO</span>
              <span class="mono-tag">TAP STAGES</span>
            </div>
            <div class="voice-canvas-wrap">
              <canvas aria-label="Real-time acoustic wavefront animation"></canvas>
            </div>
            <div class="voice-steps">
              ${agent.architectureSteps.map((s, i) => `
                <button type="button" class="voice-step-btn ${i === 1 ? 'is-active' : ''}" data-voice-idx="${i}">
                  <span class="mono-num">${s.code}</span>
                  <span>${s.title}</span>
                </button>
              `).join('')}
            </div>
            <div class="voice-readout" data-voice-readout></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 4: PRIVATE TEMP MAIL + AUTOMATION NETWORK (NOCTURNE) -->
    <section class="chapter chapter-dark" data-chapter="vault">
      <div class="container">
        <div class="split-showcase">
          <!-- Private Temp Mail -->
          <article class="vault-panel">
            <div class="panel-header">
              <span class="chapter-num">03 / Invite-Only Utility</span>
              <span class="status-pill status-private">Private · Upgrading</span>
            </div>
            <h3 class="panel-title">${tm.name}</h3>
            <p class="body-md">${tm.longDescription}</p>

            <!-- Conceptual Vault Sync Visualization -->
            <div class="vault-sync-viz" aria-label="Conceptual private inbox synchronization diagram">
              <div class="vault-layer">
                <span class="mono-tag">@srkings.in Alias</span>
                <span class="vault-dot"></span>
              </div>
              <div class="vault-connector"></div>
              <div class="vault-layer vault-layer-mid">
                <span class="mono-tag">Private Sync &amp; OTP Filter</span>
                <span class="vault-lock">Access Gate</span>
              </div>
              <div class="vault-connector"></div>
              <div class="vault-layer">
                <span class="mono-tag">Approved Personal Inbox</span>
                <span class="mono-tag">Invite-Only</span>
              </div>
            </div>

            <div class="link-cluster">
              <a href="${tm.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">Visit Access Portal ↗</a>
              <a href="${tm.slug}" data-nav="${tm.slug}" class="chip-link">Details →</a>
            </div>
            <p class="disclosure-note">${tm.disclaimer}</p>
          </article>

          <!-- Telegram & Discord Bot Automation -->
          <article class="network-panel" data-network-stage>
            <div class="panel-header">
              <span class="chapter-num">04 / Automation Network</span>
              <span class="status-pill status-live">Public Examples</span>
            </div>
            <h3 class="panel-title">${auto.name}</h3>
            <p class="body-md">${auto.description}</p>
            <div class="network-canvas-wrap">
              <canvas aria-label="Interactive Telegram and Discord automation network visualization"></canvas>
            </div>
            <div class="stat-callout">
              <strong>${auto.headlineStat}</strong>
              <span>${auto.statFootnote}</span>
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

    <!-- CHAPTER 5: ANDROID APPLICATIONS SHOWCASE (ALABASTER) -->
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

    <!-- CHAPTER 6: JOURNEY & DIRECT CONTACT CTA -->
    <section class="chapter chapter-dark" data-chapter="hero">
      <div class="container closing-grid">
        <div>
          <span class="chapter-num">2022–2026 · Philosophy</span>
          <h2 class="chapter-title">${DATA.brand.philosophy}</h2>
          <p class="body-lg">
            Every system built under SR KING starts from a real operational bottleneck—whether direct UPI order verification,
            hands-free Android control, or automated Telegram workflows.
          </p>
          <div class="hero-actions">
            <a href="/about" data-nav="/about" class="btn-brass">Read the Journey</a>
            <a href="/contact" data-nav="/contact" class="btn-outline">Direct Contact</a>
          </div>
        </div>
                <div class="ig-creator-card">
          <div class="ig-card-top">
            <img src="${DATA.brand.brandImage}" alt="SR KING Instagram" class="ig-avatar" width="58" height="58" />
            <div class="ig-identity">
              <div class="ig-handle">@srking5306</div>
              <div class="ig-title">SR KING | AI, Coding &amp; Tech Hacks</div>
            </div>
            <span class="ig-badge">8,000+ Followers</span>
          </div>
          <p class="ig-bio">
            Daily practical AI, coding &amp; mobile engineering content, independent product builds, and developer tools from India.
          </p>
          <div class="ig-actions">
            <a href="${DATA.brand.links.instagram}" target="_blank" rel="noopener noreferrer" class="btn-brass">Follow @srking5306 ↗</a>
            <a href="${DATA.brand.links.telegramChannel}" target="_blank" rel="noopener noreferrer" class="btn-outline">Telegram @SRK_ERA ↗</a>
          </div>
        </div>
        <div class="journey-mini">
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
    <div class="android-showcase" data-android-switcher>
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
          Each project is presented with its honest operational status, verified public links where available, and clear system boundaries.
        </p>
      </div>
    </section>

    <section class="chapter chapter-dark" data-chapter="fintech">
      <div class="container projects-editorial-list">
        ${DATA.flagships.map((p) => `
          <article class="project-row">
            <div class="project-row-meta">
              <span class="chapter-num">${p.index}</span>
              <span class="status-pill status-${p.statusTone}">${p.status}</span>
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
              <p class="disclosure-note">${p.disclaimer}</p>
              <div class="link-cluster">
                <a href="${p.slug}" data-nav="${p.slug}" class="btn-brass">Inspect Architecture →</a>
                ${p.officialUrl ? `<a href="${p.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">Open Live Site ↗</a>` : ''}
              </div>
            </div>
          </article>
        `).join('')}

        <article class="project-row">
          <div class="project-row-meta">
            <span class="chapter-num">04</span>
            <span class="status-pill status-live">Public Examples</span>
          </div>
          <div class="project-row-body">
            <h2>${DATA.automation.name}</h2>
            <p class="body-md">${DATA.automation.description}</p>
            <div class="link-cluster">
              <a href="/projects/automation-systems" data-nav="/projects/automation-systems" class="btn-brass">Inspect Network →</a>
              ${DATA.automation.links.slice(0, 2).map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="chip-link">${l.label} ↗</a>`).join('')}
            </div>
          </div>
        </article>

        <article class="project-row">
          <div class="project-row-meta">
            <span class="chapter-num">05</span>
            <span class="status-pill status-private">6 Personal Builds</span>
          </div>
          <div class="project-row-body">
            <h2>Android Utility Applications</h2>
            <p class="body-md">SR Booster, SR Cleaner, SR King Plays, SR Caller, SR Gallery, and Parental Control App—built for focused mobile utility workflows.</p>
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
          <div class="network-panel" data-network-stage>
            <div class="stage-top-bar"><span class="mono-tag">AUTOMATION TOPOLOGY (CONCEPTUAL)</span></div>
            <div class="network-canvas-wrap tall"><canvas></canvas></div>
          </div>
          <div class="two-col-grid" style="margin-top:2rem;">
            ${auto.useCases.map((u) => `<div class="info-tile"><h3>${u.title}</h3><p>${u.desc}</p></div>`).join('')}
          </div>
          <div class="stat-callout" style="margin-top:2rem;">
            <strong>${auto.headlineStat}</strong>
            <span>${auto.statFootnote}</span>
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
          <span class="eyebrow">Mobile Builds · Conceptual Previews</span>
          <h1 class="page-title">Android Applications</h1>
          <p class="hero-lead">Personal Android utility builds focused on everyday device workflows. Interface frames below are explicitly conceptual previews.</p>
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

  const isFintech = p.id === 'fampay-gateway';
  const isVoice = p.id === 'sr-king-agent';

  return `
    <section class="page-hero" data-chapter="${isFintech ? 'fintech' : (isVoice ? 'voice' : 'vault')}">
      <div class="container">
        <a href="/projects" data-nav="/projects" class="back-link">← Back to Projects</a>
        <div class="product-id-row">
          ${p.logo ? `<img src="${p.logo}" alt="${p.name}" class="product-icon" width="58" height="58" />` : `<span class="app-monogram lg">${p.monogram || 'SR'}</span>`}
          <div>
            <span class="eyebrow">${p.category} · ${p.status}</span>
            <h1 class="page-title">${p.name}</h1>
          </div>
        </div>
        <p class="hero-lead">${p.longDescription}</p>
      </div>
    </section>

    <section class="chapter chapter-dark" data-chapter="${isFintech ? 'fintech' : (isVoice ? 'voice' : 'vault')}">
      <div class="container">
        ${isFintech ? `
          <div class="fintech-visual" data-fintech-stage style="margin-bottom:2.5rem;">
            <div class="stage-top-bar">
              <span class="mono-tag">CONCEPTUAL PAYMENT PIPELINE</span>
              <button type="button" class="mini-action" data-sim-trigger>Trace Signal</button>
            </div>
            <div class="canvas-frame"><canvas></canvas></div>
            <div class="stage-nodes">
              ${p.architectureSteps.map((s, i) => `<button type="button" class="stage-node-btn ${i === 0 ? 'is-active' : ''}" data-flow-idx="${i}"><span>${s.code}</span> ${s.title}</button>`).join('')}
            </div>
            <div class="stage-readout" data-stage-readout></div>
          </div>
        ` : ''}

        ${isVoice ? `
          <div class="voice-stage-card dark-variant" data-voice-stage style="margin-bottom:2.5rem;">
            <div class="stage-top-bar"><span class="mono-tag">CONCEPTUAL VOICE-TO-ACTION STUDIO</span></div>
            <div class="voice-canvas-wrap"><canvas></canvas></div>
            <div class="voice-steps">
              ${p.architectureSteps.map((s, i) => `<button type="button" class="voice-step-btn ${i === 1 ? 'is-active' : ''}" data-voice-idx="${i}"><span class="mono-num">${s.code}</span><span>${s.title}</span></button>`).join('')}
            </div>
            <div class="voice-readout" data-voice-readout></div>
          </div>
        ` : ''}

        <div class="two-col-grid">
          <div class="info-tile">
            <h3>Capabilities &amp; Verified Scope</h3>
            <ul class="clean-list">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
          </div>
          <div class="info-tile">
            <h3>Boundaries &amp; Honest Notes</h3>
            <ul class="clean-list">${p.limitations.map((l) => `<li>${l}</li>`).join('')}</ul>
            <p class="disclosure-note" style="margin-top:1rem;">${p.disclaimer}</p>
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
        <span class="eyebrow">Development Journey · ${DATA.brand.journeyRange}</span>
        <h1 class="page-title">${DATA.brand.philosophy}</h1>
        <p class="hero-lead">
          Independent software builder based in India, working across UPI payment infrastructure, Telegram and Discord automation,
          Android utility systems, and AI-assisted development workflows.
        </p>
      </div>
    </section>

    <section class="chapter chapter-alabaster" data-chapter="editorial">
      <div class="container">
        <div class="about-grid">
          <div class="about-emblem-card">
            <img src="${DATA.brand.brandImage}" alt="SR KING official brand emblem" class="about-emblem" width="180" height="180" />
            <div class="mono-tag">SR KING · SRKING5306 · Project Uniplex</div>
            <p class="body-md">
              Built on modern AI-assisted development, Vibe Coding, and pragmatic engineering—focused on making repetitive or
              difficult workflows faster, simpler, and cleaner.
            </p>
          </div>

          <div class="journey-timeline">
            ${DATA.journey.map((j, idx) => `
              <div class="timeline-item">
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
        <span class="eyebrow">Capabilities &amp; Potential Collaboration</span>
        <h1 class="page-title">Areas of Practical Work</h1>
        <p class="hero-lead">
          Commercial availability and project scope are discussed individually based on feasibility and timeline.
          Below are the system domains where SR KING actively builds.
        </p>
      </div>
    </section>

    <section class="chapter chapter-dark" data-chapter="fintech">
      <div class="container">
        <div class="services-grid">
          ${DATA.collaborationAreas.map((c) => `
            <article class="service-card">
              <span class="chapter-num">${c.index}</span>
              <h3>${c.title}</h3>
              <p>${c.desc}</p>
              <div class="mono-tag">Reference: ${c.example}</div>
            </article>
          `).join('')}
        </div>
        <div class="service-cta">
          <p>Have a specific system or integration idea to discuss?</p>
          <a href="/contact" data-nav="/contact" class="btn-brass">Reach Out Directly →</a>
        </div>
      </div>
    </section>
  `;
}

function renderContactPage() {
  const links = DATA.brand.links;
  const profiles = [
    { label: 'Direct Email', value: DATA.brand.email, url: `mailto:${DATA.brand.email}` },
    { label: 'Telegram Direct', value: '@SRKING5306', url: links.telegram },
    { label: 'Telegram Channel', value: '@SRK_ERA', url: links.telegramChannel },
    { label: 'GitHub', value: 'github.com/srking5306', url: links.github },
    { label: 'Instagram', value: '@srking5306', url: links.instagram },
    { label: 'YouTube', value: '@SRKING5306', url: links.youtube },
    { label: 'DEV Community', value: 'dev.to/srking5306', url: links.devto },
    { label: 'Hashnode', value: 'fampaygateway.hashnode.dev', url: links.hashnode },
    { label: 'Peerlist', value: 'peerlist.io/srking5306', url: links.peerlist },
  ];

  return `
    <section class="page-hero" data-chapter="hero">
      <div class="container">
        <span class="eyebrow">Verified Channels Only</span>
        <h1 class="page-title">Direct Contact</h1>
        <p class="hero-lead">
          No broken contact forms or automated dead ends—reach SR KING directly via email or verified public profiles below.
        </p>
      </div>
    </section>

    <section class="chapter chapter-alabaster" data-chapter="editorial">
      <div class="container">
        <div class="contact-grid">
          ${profiles.map((p) => `
            <a href="${p.url}" ${p.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="contact-card">
              <span class="mono-tag">${p.label}</span>
              <strong>${p.value}</strong>
              <span class="contact-arrow">↗</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderNotFound() {
  return `
    <section class="page-hero" data-chapter="hero">
      <div class="container">
        <span class="eyebrow">404 · Route Not Found</span>
        <h1 class="page-title">This page does not exist.</h1>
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
  // Hero Writing Animation ("Welcome to SR King Portfolio")
  // Plays ONCE on load/refresh, stays 100% stable, and replays cleanly when scrolling down and returning to top
  const writingStage = mainEl.querySelector('[data-hero-writing]');
  if (writingStage) {
    const lineEls = Array.from(writingStage.querySelectorAll('[data-write-line]'));
    const flourish = writingStage.querySelector('.writing-flourish');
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

    function showStaticStable() {
      clearWritingTimers();
      lineEls.forEach((el) => {
        const chars = buildSpans(el, el.getAttribute('data-write-line') || '');
        chars.forEach((c) => c.classList.add('is-drawn'));
      });
      if (flourish) flourish.classList.add('is-drawn');
      writingStage.classList.add('is-complete');
      isPlaying = false;
    }

    function playWritingOnce() {
      if (isPlaying) return;
      if (reducedMotion) {
        showStaticStable();
        return;
      }
      clearWritingTimers();
      isPlaying = true;
      writingStage.classList.remove('is-complete');
      if (flourish) flourish.classList.remove('is-drawn');

      let delay = 140;
      lineEls.forEach((el, lineIdx) => {
        const text = el.getAttribute('data-write-line') || '';
        const chars = buildSpans(el, text);
        const stepMs = lineIdx === 1 ? 68 : 52;
        chars.forEach((chEl, idx) => {
          const tid = setTimeout(() => {
            chEl.classList.add('is-drawn');
            if (idx > 0) chars[idx - 1].classList.remove('is-cursor');
            chEl.classList.add('is-cursor');
          }, delay);
          writingTimers.push(tid);
          delay += stepMs;
        });
        // Clear cursor at end of line cleanly
        const endLineTid = setTimeout(() => {
          if (chars.length) chars[chars.length - 1].classList.remove('is-cursor');
        }, delay + 90);
        writingTimers.push(endLineTid);
        delay += 160;
      });

      const doneTid = setTimeout(() => {
        if (flourish) flourish.classList.add('is-drawn');
        writingStage.classList.add('is-complete');
        isPlaying = false;
      }, delay + 40);
      writingTimers.push(doneTid);
    }

    // Play once immediately on page open / refresh
    playWritingOnce();

    // Replay cleanly ONLY when user scrolls down past hero and then comes back up to the top
    const onWritingScroll = () => {
      const y = window.scrollY;
      if (y > 240) {
        scrolledPastHero = true;
      } else if (scrolledPastHero && y < 65) {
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

  // Fintech Pipeline Stages
  mainEl.querySelectorAll('[data-fintech-stage]').forEach((el) => {
    activeDisposables.push(mountFintechStage(el, { reducedMotion }));
  });

  // Acoustic Voice Stages
  mainEl.querySelectorAll('[data-voice-stage]').forEach((el) => {
    activeDisposables.push(mountVoiceStage(el, { reducedMotion }));
  });

  // Automation Network Stages
  mainEl.querySelectorAll('[data-network-stage]').forEach((el) => {
    activeDisposables.push(mountNetworkStage(el, { reducedMotion }));
  });

  // Interactive Android Portrait Device Switcher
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
          <span>CONCEPTUAL PREVIEW</span>
          <span>${app.monogram}</span>
        </div>
        <div class="phone-app-badge">${app.monogram}</div>
        <h3 class="phone-app-title">${app.name}</h3>
        <div class="phone-app-cat">${app.category} · ${app.status}</div>
        <p class="phone-app-desc">${app.description}</p>
        <div class="phone-app-note">
          <strong>Scope Note</strong>
          <span>${app.limitations}</span>
        </div>
      `;
    }
    showApp(0);
    tabs.forEach((btn) => {
      const onClick = () => showApp(Number(btn.getAttribute('data-app-idx')));
      btn.addEventListener('click', onClick);
      activeDisposables.push({ dispose: () => btn.removeEventListener('click', onClick) });
    });
  });

  // GSAP ScrollTrigger Chapter & 3D Camera Choreography
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.config({ ignoreMobileResize: true });

    // Global scroll progress driving 3D camera depth + monolith layer separation
    window.ScrollTrigger.create({
      trigger: mainEl,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        world.setScrollProgress(self.progress);
      },
    });

    // Chapter color-temperature transitions
    mainEl.querySelectorAll('[data-chapter]').forEach((sec) => {
      const ch = sec.getAttribute('data-chapter');
      window.ScrollTrigger.create({
        trigger: sec,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => world.setChapter(ch),
        onEnterBack: () => world.setChapter(ch),
      });
    });

    // Smooth GPU-composited scroll reveals with zero layout thrash
    if (!reducedMotion) {
      const revealEls = mainEl.querySelectorAll('.chapter-head, .fintech-visual, .ig-creator-card, .fintech-details, .voice-copy, .voice-stage-card, .vault-panel, .network-panel, .project-row, .service-card, .contact-card');
      // Scroll-linked main headline focus-expand (titles smoothly grow into prominence as you scroll)
      mainEl.querySelectorAll('.hero-display, .chapter-title, .panel-title').forEach((titleEl) => {
        window.gsap.fromTo(titleEl,
          { scale: 0.88, opacity: 0.72, transformOrigin: 'left center' },
          {
            scale: 1.05,
            opacity: 1,
            ease: 'power2.out',
            force3D: true,
            scrollTrigger: {
              trigger: titleEl,
              start: 'top 92%',
              end: 'top 32%',
              scrub: 0.45,
            },
          }
        );
      });

      revealEls.forEach((el) => {
        window.gsap.fromTo(el,
          { y: 42, opacity: 0, scale: 0.96, rotationX: 8, transformPerspective: 1000 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotationX: 0,
            duration: 0.78,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform,willChange',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true, fastScrollEnd: true },
          }
        );
      });
    }
  }
}

// ---------- ROUTER ----------

const KNOWN_ROUTES = new Set([
  '/', '/projects', '/about', '/services', '/contact',
  '/projects/fampay-gateway', '/projects/sr-king-agent',
  '/projects/private-temp-mail', '/projects/automation-systems', '/projects/android-apps',
]);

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
  else html = renderNotFound();

  mainEl.innerHTML = html;
  document.body.classList.add('app-ready');
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Update active nav link
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const target = a.getAttribute('data-nav');
    const isActive = target === path || (target === '/projects' && path.startsWith('/projects/'));
    a.classList.toggle('is-active', isActive);
  });

  // Show 3D hotspots only on Home Hero desktop/tablet
  world.setHotspotsVisible(false);
  world.setChapter('hero');
  world.setScrollProgress(0);

  hydrateInteractiveStages();
}

// Delegated SPA navigation
document.addEventListener('click', (e) => {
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
  // Hide hero hotspots once scrolled past hero
  if (window.location.pathname === '/' || window.location.pathname === '') {
    world.setHotspotsVisible(false);
  }
}, { passive: true });

window.addEventListener('beforeunload', () => {
  cleanupView();
  world.dispose();
});

// Boot initial route
renderRoute(window.location.pathname, false);
