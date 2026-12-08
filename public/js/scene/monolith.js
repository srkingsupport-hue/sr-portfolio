import * as THREE from '../../vendor/three.module.js';
import { CHAPTER_PALETTES } from './lighting.js';

const BACKDROP_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BACKDROP_FRAG = `
  uniform float uTime;
  uniform vec3 uTopColor;
  uniform vec3 uBottomColor;
  uniform vec3 uAccentColor;
  uniform float uScroll;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;
    vec3 base = mix(uBottomColor, uTopColor, smoothstep(0.0, 1.0, uv.y));

    // Soft cinema studio volumetric light shafts (no distracting 3D objects)
    float sweep1 = exp(-pow((uv.x * 0.75 + uv.y * 0.45 - (0.64 + sin(uTime * 0.22) * 0.08)) * 4.8, 2.0));
    float sweep2 = exp(-pow((uv.x * 0.50 - uv.y * 0.40 - (0.12 + cos(uTime * 0.16 + uScroll) * 0.07)) * 6.0, 2.0));

    // Warm radial gallery aura behind the hero writing stage
    vec2 c = vec2(0.5, 0.64 - uScroll * 0.14);
    float d = length((uv - c) * vec2(1.1, 0.95));
    float aura = exp(-d * d * 2.9);

    float vig = smoothstep(1.24, 0.22, length((uv - 0.5) * vec2(1.25, 1.1)));

    vec3 col = base;
    col += uAccentColor * (aura * 0.22 + sweep1 * 0.13 + sweep2 * 0.07);
    col *= mix(0.60, 1.05, vig);
    col += (hash(uv * 900.0 + fract(uTime * 0.4)) - 0.5) * 0.011;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createSovereignMonolith(scene) {
  const disposables = { geometries: [], materials: [] };
  const trackGeo = (g) => { disposables.geometries.push(g); return g; };
  const trackMat = (m) => { disposables.materials.push(m); return m; };

  const backdropUniforms = {
    uTime: { value: 0 },
    uTopColor: { value: CHAPTER_PALETTES.hero.bgTop.clone() },
    uBottomColor: { value: CHAPTER_PALETTES.hero.bgBottom.clone() },
    uAccentColor: { value: CHAPTER_PALETTES.hero.accent.clone() },
    uScroll: { value: 0 },
  };

  const backdropGeo = trackGeo(new THREE.PlaneGeometry(46, 30));
  const backdropMat = trackMat(new THREE.ShaderMaterial({
    vertexShader: BACKDROP_VERT,
    fragmentShader: BACKDROP_FRAG,
    uniforms: backdropUniforms,
    depthWrite: false,
  }));
  const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
  backdropMesh.position.z = -12.5;
  scene.add(backdropMesh);

  const targetTop = CHAPTER_PALETTES.hero.bgTop.clone();
  const targetBottom = CHAPTER_PALETTES.hero.bgBottom.clone();
  const targetAccent = CHAPTER_PALETTES.hero.accent.clone();
  let scrollProgress = 0;

  return {
    root: backdropMesh,
    sculpture: backdropMesh,
    hotspotAnchors: {},
    setChapter(key) {
      const p = CHAPTER_PALETTES[key] || CHAPTER_PALETTES.hero;
      targetTop.copy(p.bgTop);
      targetBottom.copy(p.bgBottom);
      targetAccent.copy(p.accent);
    },
    setScrollProgress(p) {
      scrollProgress = Math.max(0, Math.min(1, p));
    },
    update(t, dt, _px, _py, reducedMotion) {
      const k = Math.min(1, dt * 2.8);
      backdropUniforms.uTopColor.value.lerp(targetTop, k);
      backdropUniforms.uBottomColor.value.lerp(targetBottom, k);
      backdropUniforms.uAccentColor.value.lerp(targetAccent, k);
      backdropUniforms.uScroll.value += (scrollProgress - backdropUniforms.uScroll.value) * k;
      if (!reducedMotion) backdropUniforms.uTime.value = t;
    },
    dispose() {
      scene.remove(backdropMesh);
      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
    },
  };
}
