import * as THREE from '../../vendor/three.module.js';
import { createStudioLighting } from './lighting.js';
import { createSovereignMonolith } from './monolith.js';
import { createCameraController } from './camera.js';

export function initWorld3D({ canvas, fallbackEl, hotspotsEl }) {
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.innerWidth < 820;
  const lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || isMobile;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !lowPower,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
  } catch (err) {
    if (fallbackEl) fallbackEl.hidden = false;
    canvas.style.display = 'none';
    return {
      isWebGL: false,
      setChapter() {},
      setScrollProgress() {},
      setHotspotsVisible() {},
      dispose() {},
    };
  }

  const maxDpr = lowPower ? 1.45 : 2.0;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 65);
  camera.position.set(0, 0.12, window.innerHeight > window.innerWidth ? 7.9 : 6.5);

  const lighting = createStudioLighting(scene, renderer);
  const monolith = createSovereignMonolith(scene, lowPower);
  const camCtrl = createCameraController(camera);

  // Precompile shaders & warm up GPU pipeline once before first scroll/interaction (eliminates initial stutter!)
  try {
    renderer.compile(scene, camera);
    renderer.render(scene, camera);
  } catch (_) {}

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hotspotsVisible = false;
  let paused = false;
  let rafId = 0;
  let lastTime = performance.now();
  let elapsed = 0;
  let resizeTimer = 0;

  const tempVec = new THREE.Vector3();
  const pinMap = {};
  if (hotspotsEl) {
    hotspotsEl.querySelectorAll('[data-hotspot]').forEach((el) => {
      pinMap[el.getAttribute('data-hotspot')] = el;
    });
  }

  const applyResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 820 ? 1.45 : 2.0));
    renderer.setSize(w, h, false);
  };

  // Debounced resize prevents Android Chrome address-bar collapse from stuttering WebGL
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(applyResize, 120);
  };

  const onVisibility = () => {
    paused = document.hidden;
    if (!paused) lastTime = performance.now();
  };

  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  function updateHotspotPositions() {
    if (!hotspotsEl || !hotspotsVisible) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    Object.keys(pinMap).forEach((key) => {
      const anchor = monolith.hotspotAnchors[key];
      const pin = pinMap[key];
      if (!anchor || !pin) return;
      anchor.getWorldPosition(tempVec);
      tempVec.project(camera);
      const x = (tempVec.x * 0.5 + 0.5) * w;
      const y = (-tempVec.y * 0.5 + 0.5) * h;
      const inView = tempVec.z < 1 && x > 48 && x < w - 48 && y > 88 && y < h - 90;
      pin.style.opacity = inView ? '1' : '0';
      pin.style.pointerEvents = inView ? 'auto' : 'none';
      pin.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    });
  }

  function frame(now) {
    rafId = requestAnimationFrame(frame);
    if (paused) return;
    const dt = Math.min(0.04, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    if (!prefersReduced) elapsed += dt;

    const isPortrait = window.innerHeight > window.innerWidth;
    const ptr = camCtrl.getPointer();

    camCtrl.update(dt, isPortrait);
    lighting.update(elapsed, dt);
    monolith.update(elapsed, dt, ptr.x, ptr.y, prefersReduced, isPortrait);
    renderer.render(scene, camera);
    updateHotspotPositions();
  }

  rafId = requestAnimationFrame(frame);

  return {
    isWebGL: true,
    setChapter(key) {
      lighting.setChapter(key);
      monolith.setChapter(key);
    },
    setScrollProgress(p) {
      camCtrl.setScrollProgress(p);
      monolith.setScrollProgress(p);
    },
    setHotspotsVisible(visible) {
      hotspotsVisible = !!visible && window.innerWidth >= 768;
      if (hotspotsEl) hotspotsEl.hidden = !hotspotsVisible;
    },
    dispose() {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      camCtrl.dispose();
      monolith.dispose();
      lighting.dispose();
      renderer.dispose();
    },
  };
}
