/* Product-Launch Style Live Bot Checkout Animation for Telegram & Discord Automation
 * Fixed crisp vertical spacing so ZERO text ever touches or overflows bubble borders.
 */
export function mountNetworkStage(container, { reducedMotion = false } = {}) {
  const canvas = container.querySelector('canvas');
  if (!canvas) return { dispose() {} };
  const ctx = canvas.getContext('2d');

  let visible = false;
  let rafId = 0;
  let t = 0;
  let lastT = performance.now();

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

  const EVENTS = [
    { side: 'right', tag: 'USER', text: '/buy premium_access', color: '#47A8F5', at: 0.05 },
    { side: 'left', tag: 'BOT • LINK', text: 'Locked UPI Link Generated', color: '#D4AE5E', at: 0.28 },
    { side: 'left', tag: 'WEBHOOK', text: 'HMAC-SHA256 Verified ✓', color: '#22B883', at: 0.54 },
    { side: 'left', tag: 'DELIVERED', text: 'Role & Digital Access Unlocked', color: '#E8CFA0', at: 0.76 },
  ];

  function draw(now) {
    rafId = requestAnimationFrame(draw);
    if (!visible) return;
    const dt = Math.min(0.04, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    if (!reducedMotion) t = (t + dt * 0.16) % 1.0;
    else t = 0.92;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    const pad = 12;
    const winW = w - pad * 2;
    const winH = h - pad * 2;
    ctx.fillStyle = '#0B0D13';
    ctx.beginPath();
    ctx.roundRect(pad, pad, winW, winH, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 174, 94, 0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Window top bar
    const topBarH = 30;
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    ctx.beginPath();
    ctx.roundRect(pad, pad, winW, topBarH, [14, 14, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#22B883';
    ctx.beginPath(); ctx.arc(pad + 16, pad + 15, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(245,242,235,0.75)';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('TELEGRAM & DISCORD BOT WORKFLOW', pad + 28, pad + 15.5);

    // Properly spaced 4 rows with generous internal padding
    const contentTop = pad + topBarH + 10;
    const contentH = winH - topBarH - 18;
    const slotH = contentH / 4;
    const bubbleH = Math.max(36, slotH - 8);

    EVENTS.forEach((ev, idx) => {
      const local = Math.max(0, Math.min(1, (t - ev.at) / 0.14));
      if (local <= 0.01) return;
      const ease = 1 - Math.pow(1 - local, 3);
      const y = contentTop + idx * slotH + (1 - ease) * 8;
      const bubbleW = Math.min(winW - 28, 256);
      const bx = ev.side === 'right' ? (pad + winW - bubbleW - 12) : (pad + 12);

      ctx.globalAlpha = ease;
      ctx.fillStyle = ev.side === 'right' ? 'rgba(71, 168, 245, 0.14)' : 'rgba(255, 255, 255, 0.045)';
      ctx.beginPath();
      ctx.roundRect(bx, y, bubbleW, bubbleH, 10);
      ctx.fill();
      ctx.strokeStyle = ev.color;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.textBaseline = 'middle';
      ctx.fillStyle = ev.color;
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.fillText(ev.tag, bx + 11, y + bubbleH * 0.30);

      ctx.fillStyle = '#F5F2EB';
      ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(ev.text, bx + 11, y + bubbleH * 0.70);
      ctx.globalAlpha = 1;
    });
  }

  rafId = requestAnimationFrame(draw);

  return {
    dispose() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
    },
  };
}
