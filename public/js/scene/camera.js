/* Cinematic Section-Aware Camera Choreography
 * Smoothly interpolates camera position & lookAt target across scroll chapters,
 * layered with damped mouse parallax (desktop) and touch-drag impulses (mobile).
 */
export function createCameraController(camera) {
  let pointerX = 0;
  let pointerY = 0;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let scrollProgress = 0;
  let touchDragging = false;
  let lastTouchX = 0;
  let lastTouchY = 0;

  // Curated cinematic keyframes along scroll progress [0..1]
  const KEYFRAMES = [
    { p: 0.00, x: 0.00, y: 0.12, zOff: 0.00, lookY: 0.05 },  // Hero wide architectural shot
    { p: 0.25, x: -0.55, y: 0.28, zOff: -0.85, lookY: -0.05 }, // Fintech angled close-up
    { p: 0.50, x: 0.48, y: -0.18, zOff: -1.15, lookY: 0.08 },  // Voice studio upward glide
    { p: 0.75, x: -0.32, y: -0.35, zOff: -0.75, lookY: -0.10 }, // Vault low-angle perspective
    { p: 1.00, x: 0.00, y: 0.05, zOff: 0.25, lookY: 0.00 },   // Closing serene pullback
  ];

  const onMouseMove = (e) => {
    targetPointerX = (e.clientX / window.innerWidth) * 2 - 1;
    targetPointerY = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  const onTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchDragging = true;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    }
  };

  const onTouchMove = (e) => {
    if (!touchDragging || e.touches.length !== 1) return;
    const dx = (e.touches[0].clientX - lastTouchX) / window.innerWidth;
    const dy = (e.touches[0].clientY - lastTouchY) / window.innerHeight;
    targetPointerX = Math.max(-1, Math.min(1, targetPointerX + dx * 2.4));
    targetPointerY = Math.max(-1, Math.min(1, targetPointerY - dy * 1.5));
    lastTouchX = e.touches[0].clientX;
    lastTouchY = e.touches[0].clientY;
  };

  const onTouchEnd = () => {
    touchDragging = false;
  };

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });

  function sampleKeyframe(p) {
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      const a = KEYFRAMES[i];
      const b = KEYFRAMES[i + 1];
      if (p >= a.p && p <= b.p) {
        const raw = (p - a.p) / (b.p - a.p);
        // Smoothstep easing for cinematic camera glide
        const u = raw * raw * (3 - 2 * raw);
        return {
          x: a.x + (b.x - a.x) * u,
          y: a.y + (b.y - a.y) * u,
          zOff: a.zOff + (b.zOff - a.zOff) * u,
          lookY: a.lookY + (b.lookY - a.lookY) * u,
        };
      }
    }
    return KEYFRAMES[0];
  }

  let currentLookY = 0;

  return {
    setScrollProgress(p) {
      scrollProgress = Math.max(0, Math.min(1, p));
    },
    getPointer() {
      return { x: pointerX, y: pointerY };
    },
    update(dt, isPortrait) {
      const damping = Math.min(1, dt * 3.6);
      pointerX += (targetPointerX - pointerX) * damping;
      pointerY += (targetPointerY - pointerY) * damping;

      if (!touchDragging && 'ontouchstart' in window) {
        targetPointerX *= Math.pow(0.955, dt * 60);
        targetPointerY *= Math.pow(0.955, dt * 60);
      }

      const kf = sampleKeyframe(scrollProgress);
      const baseZ = isPortrait ? 7.9 : 6.5;
      const portraitScale = isPortrait ? 0.55 : 1.0;

      const targetX = kf.x * portraitScale + pointerX * (isPortrait ? 0.38 : 0.48);
      const targetY = kf.y + pointerY * 0.24;
      const targetZ = baseZ + kf.zOff * (isPortrait ? 0.72 : 1.0);

      camera.position.x += (targetX - camera.position.x) * damping;
      camera.position.y += (targetY - camera.position.y) * damping;
      camera.position.z += (targetZ - camera.position.z) * damping;

      currentLookY += (kf.lookY - currentLookY) * damping;
      camera.lookAt(0, currentLookY, 0);
    },
    dispose() {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    },
  };
}
