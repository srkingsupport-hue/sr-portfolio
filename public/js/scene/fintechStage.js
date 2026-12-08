/* Product-Launch Style Fintech Payment Animation for SR KING FamPay Gateway
 * Replaces flat dot-line diagram with a realistic animated 3D-tilted Payment Link / QR Card,
 * live laser scan sweep, cryptographic UTR verification ring, and HMAC-SHA256 webhook pulse.
 */
export function mountFintechStage(container, { reducedMotion = false } = {}) {
  const canvas = container.querySelector('canvas');
  const stageReadout = container.querySelector('[data-stage-readout]');
  const triggerBtn = container.querySelector('[data-sim-trigger]');
  const nodeBtns = Array.from(container.querySelectorAll('[data-flow-idx]'));

  if (!canvas) return { dispose() {} };
  const ctx = canvas.getContext('2d');

  const STEPS = [
    { code: '01', label: 'Merchant Config', detail: 'Merchant sets FamPay UPI ID and webhook signing secret.' },
    { code: '02', label: 'Locked Link / QR', detail: 'Generates public UPI QR or 31-day locked payment link.' },
    { code: '03', label: 'Customer Payment', detail: 'Customer pays directly to merchant UPI ID (P2P).' },
    { code: '04', label: 'Verification', detail: 'Automated receipt check paired with 12-digit UTR double-spend lock.' },
    { code: '05', label: 'Order Update', detail: 'Order transitions to verified state with 31-day lock protection.' },
    { code: '06', label: 'Webhook / REST', detail: 'Dispatches HMAC-SHA256 signed webhook and updates REST status API.' },
  ];

  let activeIdx = 0;
  let cycle = 0;
  let boost = 0;
  let visible = false;
  let rafId = 0;
  let lastT = performance.now();

  function setActive(idx) {
    activeIdx = idx;
    nodeBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    if (stageReadout) {
      const s = STEPS[idx];
      stageReadout.innerHTML = `<span class="readout-code">${s.code}</span><strong>${s.label}</strong><span>${s.detail}</span>`;
    }
  }
  setActive(0);

  const onNodeClick = (e) => {
    const idx = Number(e.currentTarget.getAttribute('data-flow-idx'));
    if (!Number.isNaN(idx)) {
      setActive(idx);
      cycle = (idx + 0.05) / STEPS.length;
      boost = 0.8;
    }
  };
  nodeBtns.forEach((b) => b.addEventListener('click', onNodeClick));

  const onTrigger = () => {
    cycle = 0;
    boost = 1.4;
    setActive(0);
  };
  if (triggerBtn) triggerBtn.addEventListener('click', onTrigger);

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
    if (visible) lastT = performance.now();
  }, { threshold: 0.02 });
  io.observe(container);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Precomputed crisp 7x7 conceptual QR pattern
  const QR = [
    [1,1,1,0,1,1,1],
    [1,0,1,1,1,0,1],
    [1,1,1,0,1,1,1],
    [0,1,0,1,0,1,0],
    [1,1,1,1,0,1,1],
    [1,0,1,0,1,0,1],
    [1,1,1,0,1,1,1],
  ];

  function draw(now) {
    rafId = requestAnimationFrame(draw);
    if (!visible) return;
    const dt = Math.min(0.04, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;

    if (!reducedMotion) {
      cycle = (cycle + dt * (0.11 + boost * 0.16)) % 1.0;
      boost = Math.max(0, boost - dt * 1.1);
      const autoIdx = Math.min(STEPS.length - 1, Math.floor(cycle * STEPS.length));
      if (autoIdx !== activeIdx) setActive(autoIdx);
    }

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    // Stage progress inside current step [0..1]
    const stepProg = (cycle * STEPS.length) % 1.0;
    const pulse = 0.5 + 0.5 * Math.sin(now * 0.004);

    // Ambient fintech emerald/gold cinema spotlight
    const bgGlow = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.55);
    bgGlow.addColorStop(0, activeIdx >= 3 ? 'rgba(34, 184, 131, 0.22)' : 'rgba(212, 174, 94, 0.18)');
    bgGlow.addColorStop(1, 'rgba(8, 10, 14, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    // Three floating product UI cards (Left: Link/QR | Center: Verification Engine | Right: Signed Webhook)
    const cardW = Math.min(132, (w - 56) / 3);
    const cardH = Math.min(136, h - 62);
    const gap = Math.min(22, (w - cardW * 3 - 24) / 2);
    const startX = (w - (cardW * 3 + gap * 2)) / 2;
    const baseY = (h - cardH) / 2 - 4;

    const panels = [
      { title: 'PAYMENT QR', sub: 'pay.srkings.in', active: activeIdx <= 1, done: activeIdx > 1, col: '#D4AE5E' },
      { title: 'UTR VERIFY', sub: '31-Day Lock', active: activeIdx === 2 || activeIdx === 3, done: activeIdx > 3, col: '#22B883' },
      { title: 'WEBHOOK 200', sub: 'HMAC-SHA256', active: activeIdx >= 4, done: false, col: '#47A8F5' },
    ];

    // Animated signal beam connecting cards
    const beamY = baseY + cardH * 0.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX + cardW, beamY);
    ctx.lineTo(startX + cardW * 2 + gap * 2, beamY);
    ctx.stroke();

    const sigX = startX + cardW * 0.5 + (cardW * 2 + gap * 2) * cycle;
    const sigGrad = ctx.createRadialGradient(sigX, beamY, 2, sigX, beamY, 22);
    sigGrad.addColorStop(0, 'rgba(110, 231, 183, 0.95)');
    sigGrad.addColorStop(1, 'rgba(34, 184, 131, 0)');
    ctx.fillStyle = sigGrad;
    ctx.beginPath(); ctx.arc(sigX, beamY, 22, 0, Math.PI * 2); ctx.fill();

    panels.forEach((p, idx) => {
      const x = startX + idx * (cardW + gap);
      const lift = p.active ? -6 - pulse * 3 : 0;
      const y = baseY + lift;

      // Soft depth shadow
      ctx.fillStyle = 'rgba(0,0,0,0.48)';
      ctx.beginPath();
      ctx.roundRect(x + 4, baseY + cardH - 6, cardW - 8, 12, 6);
      ctx.fill();

      // Glass card body
      const cg = ctx.createLinearGradient(x, y, x, y + cardH);
      cg.addColorStop(0, p.active ? 'rgba(26, 32, 42, 0.96)' : 'rgba(16, 19, 26, 0.92)');
      cg.addColorStop(1, 'rgba(9, 11, 15, 0.96)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, 14);
      ctx.fill();

      ctx.lineWidth = p.active ? 2 : 1;
      ctx.strokeStyle = p.active ? p.col : (p.done ? 'rgba(34, 184, 131, 0.45)' : 'rgba(255,255,255,0.12)');
      ctx.stroke();

      // Card Header
      ctx.fillStyle = p.active ? p.col : 'rgba(245,242,235,0.62)';
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.title, x + cardW / 2, y + 20);

      // Card Visual Centerpiece
      const cx = x + cardW / 2;
      const cy = y + cardH * 0.54;

      if (idx === 0) {
        // Mini animated QR Matrix + laser scan sweep
        const cell = Math.min(6.5, (cardW - 36) / 7);
        const qSize = cell * 7;
        const qx = cx - qSize / 2;
        const qy = cy - qSize / 2 - 4;
        QR.forEach((row, r) => row.forEach((v, cIdx) => {
          if (!v) return;
          ctx.fillStyle = p.active ? '#F5F2EB' : 'rgba(245,242,235,0.42)';
          ctx.fillRect(qx + cIdx * cell, qy + r * cell, cell - 1, cell - 1);
        }));
        if (p.active) {
          const sy = qy + stepProg * qSize;
          ctx.fillStyle = '#D4AE5E';
          ctx.fillRect(qx - 4, sy, qSize + 8, 2);
        }
      } else if (idx === 1) {
        // Animated Verification Ring + Checkmark
        const rad = Math.min(24, cardW * 0.2);
        ctx.beginPath();
        ctx.arc(cx, cy - 4, rad, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.beginPath();
        const sweepEnd = p.done ? Math.PI * 2 : (p.active ? stepProg * Math.PI * 2 : 0.4);
        ctx.arc(cx, cy - 4, rad, -Math.PI / 2, -Math.PI / 2 + sweepEnd);
        ctx.strokeStyle = '#22B883';
        ctx.lineWidth = 3.2;
        ctx.stroke();

        if (p.done || (p.active && stepProg > 0.55)) {
          ctx.beginPath();
          ctx.moveTo(cx - 8, cy - 4);
          ctx.lineTo(cx - 2, cy + 2);
          ctx.lineTo(cx + 9, cy - 10);
          ctx.strokeStyle = '#6EE7B7';
          ctx.lineWidth = 2.6;
          ctx.stroke();
        }
      } else {
        // Signed Webhook JSON Pulse Lines
        const lw = cardW - 32;
        [0, 1, 2].forEach((row) => {
          const ry = cy - 18 + row * 12;
          const fillW = p.active ? lw * (0.45 + 0.5 * Math.sin(now * 0.005 + row)) : lw * 0.65;
          ctx.fillStyle = row === 0 ? '#47A8F5' : 'rgba(245,242,235,0.28)';
          ctx.beginPath();
          ctx.roundRect(x + 16, ry, Math.max(18, fillW), 5, 2.5);
          ctx.fill();
        });
      }

      // Footer tag
      ctx.fillStyle = 'rgba(245,242,235,0.52)';
      ctx.font = '500 9px "JetBrains Mono", monospace';
      ctx.fillText(p.sub, cx, y + cardH - 12);
    });

    // Bottom thin timeline bar
    const barW = w - 48;
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath(); ctx.roundRect(24, h - 14, barW, 3, 2); ctx.fill();
    ctx.fillStyle = '#22B883';
    ctx.beginPath(); ctx.roundRect(24, h - 14, barW * cycle, 3, 2); ctx.fill();
  }

  rafId = requestAnimationFrame(draw);

  return {
    dispose() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      nodeBtns.forEach((b) => b.removeEventListener('click', onNodeClick));
      if (triggerBtn) triggerBtn.removeEventListener('click', onTrigger);
    },
  };
}
