/* Volumetric 3D-Projected Acoustic Wavefront Studio for SR KING Agent
 * Visualizes: Power Hold -> Voice Input -> Intent -> Permission Gate -> Supported Action -> Result.
 */
export function mountVoiceStage(container, { reducedMotion = false } = {}) {
  const canvas = container.querySelector('canvas');
  const stepBtns = Array.from(container.querySelectorAll('[data-voice-idx]'));
  const readout = container.querySelector('[data-voice-readout]');

  if (!canvas) return { dispose() {} };
  const ctx = canvas.getContext('2d');

  const STEPS = [
    { title: '3s Power Hold', desc: 'Hardware power-button hold activates the assistant without a wake phrase.', amp: 0.42 },
    { title: 'Voice Input', desc: 'Captures spoken command in real time.', amp: 1.00 },
    { title: 'Intent Understanding', desc: 'Maps natural speech to a supported Android task.', amp: 0.78 },
    { title: 'Permission Gate', desc: 'Verifies granted Android OS permissions and device boundaries.', amp: 0.54 },
    { title: 'Supported Action', desc: 'Executes the permitted device setting, playback, or communication action.', amp: 0.88 },
    { title: 'Result Feedback', desc: 'Confirms task outcome cleanly to the user.', amp: 0.46 },
  ];

  let activeIdx = 1;
  let energy = 0.9;
  let targetEnergy = 0.9;
  let pointerBoost = 0;
  let pulseRing = 0;
  let visible = false;
  let rafId = 0;
  let t = 0;
  let lastT = performance.now();

  function setActive(idx) {
    activeIdx = idx;
    targetEnergy = STEPS[idx].amp;
    pulseRing = 1.0;
    stepBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    if (readout) {
      readout.innerHTML = `<strong>${STEPS[idx].title}</strong><span>${STEPS[idx].desc}</span>`;
    }
  }
  setActive(1);

  const onStepClick = (e) => {
    const idx = Number(e.currentTarget.getAttribute('data-voice-idx'));
    if (!Number.isNaN(idx)) {
      setActive(idx);
      pointerBoost = 0.55;
    }
  };
  stepBtns.forEach((b) => b.addEventListener('click', onStepClick));

  const onPointer = () => { pointerBoost = 0.45; };
  canvas.addEventListener('pointermove', onPointer, { passive: true });
  canvas.addEventListener('touchstart', onPointer, { passive: true });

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

  function draw(now) {
    rafId = requestAnimationFrame(draw);
    if (!visible) return;
    const dt = Math.min(0.04, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;

    if (!reducedMotion) t += dt;
    energy += (targetEnergy + pointerBoost - energy) * Math.min(1, dt * 4.5);
    pointerBoost = Math.max(0, pointerBoost - dt * 0.9);
    pulseRing = Math.max(0, pulseRing - dt * 1.15);

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    const midY = h * 0.52;

    // Subtle central acoustic core glow
    const glow = ctx.createRadialGradient(w * 0.5, midY, 6, w * 0.5, midY, Math.max(w * 0.36, 110));
    glow.addColorStop(0, `rgba(71, 168, 245, ${(0.22 * energy).toFixed(2)})`);
    glow.addColorStop(0.55, 'rgba(212, 174, 94, 0.06)');
    glow.addColorStop(1, 'rgba(8, 10, 16, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical frequency shimmer bars
    const barCount = Math.min(34, Math.floor(w / 14));
    const barGap = (w - 48) / barCount;
    for (let i = 0; i < barCount; i++) {
      const u = i / (barCount - 1);
      const env = Math.sin(u * Math.PI);
      const bh = (8 + Math.abs(Math.sin(t * 2.8 + i * 0.45)) * 38) * energy * env;
      const bx = 24 + i * barGap;
      ctx.fillStyle = `rgba(124, 196, 250, ${(0.14 * env).toFixed(2)})`;
      ctx.fillRect(bx, midY - bh, 2, bh * 2);
    }

    // Expanding concentric acoustic pulse ring on stage tap
    if (pulseRing > 0.02) {
      const rad = 18 + (1 - pulseRing) * 95;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, midY, rad * 1.5, rad * 0.55, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(124, 196, 250, ${(pulseRing * 0.5).toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Volumetric layered harmonic ribbons with filled soft under-glow
    const ribbons = [
      { freq: 0.012, speed: 2.0, amp: 44, color: 'rgba(71, 168, 245, 0.92)', fill: 'rgba(71, 168, 245, 0.09)', width: 2.6 },
      { freq: 0.019, speed: -1.5, amp: 32, color: 'rgba(180, 220, 255, 0.65)', fill: null, width: 1.8 },
      { freq: 0.008, speed: 1.15, amp: 48, color: 'rgba(212, 174, 94, 0.52)', fill: 'rgba(212, 174, 94, 0.05)', width: 1.5 },
      { freq: 0.026, speed: 2.7, amp: 20, color: 'rgba(71, 168, 245, 0.42)', fill: null, width: 1.2 },
    ];

    ribbons.forEach((r, rIdx) => {
      ctx.beginPath();
      const steps = Math.max(54, Math.floor(w / 5));
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = u * w;
        const env = Math.pow(Math.sin(u * Math.PI), 1.35);
        const wave =
          Math.sin(x * r.freq + t * r.speed + rIdx * 1.2) * 0.62 +
          Math.cos(x * r.freq * 1.85 - t * r.speed * 0.72) * 0.38;
        const y = midY + wave * r.amp * energy * env;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = r.color;
      ctx.lineWidth = r.width;
      ctx.stroke();

      if (r.fill) {
        ctx.lineTo(w, midY);
        ctx.lineTo(0, midY);
        ctx.closePath();
        ctx.fillStyle = r.fill;
        ctx.fill();
      }
    });
  }

  rafId = requestAnimationFrame(draw);

  return {
    dispose() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('touchstart', onPointer);
      stepBtns.forEach((b) => b.removeEventListener('click', onStepClick));
    },
  };
}
