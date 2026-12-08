import * as THREE from '../../vendor/three.module.js';

export const CHAPTER_PALETTES = {
  hero: {
    bgTop: new THREE.Color('#09090C'),
    bgBottom: new THREE.Color('#181410'),
    accent: new THREE.Color('#D4AE5E'),
    rim: new THREE.Color('#F5DEB0'),
    fog: new THREE.Color('#0C0B0E'),
    keyIntensity: 2.8,
  },
  fintech: {
    bgTop: new THREE.Color('#070C0D'),
    bgBottom: new THREE.Color('#0F1E1B'),
    accent: new THREE.Color('#22B883'),
    rim: new THREE.Color('#DFBD72'),
    fog: new THREE.Color('#091111'),
    keyIntensity: 2.6,
  },
  voice: {
    bgTop: new THREE.Color('#070B12'),
    bgBottom: new THREE.Color('#0F1A2C'),
    accent: new THREE.Color('#47A8F5'),
    rim: new THREE.Color('#B4DCFF'),
    fog: new THREE.Color('#090E17'),
    keyIntensity: 2.7,
  },
  vault: {
    bgTop: new THREE.Color('#0B0A0F'),
    bgBottom: new THREE.Color('#191522'),
    accent: new THREE.Color('#C4A56D'),
    rim: new THREE.Color('#EFE3CA'),
    fog: new THREE.Color('#0D0C12'),
    keyIntensity: 2.4,
  },
  editorial: {
    bgTop: new THREE.Color('#0C0B0A'),
    bgBottom: new THREE.Color('#1B1712'),
    accent: new THREE.Color('#D4AE5E'),
    rim: new THREE.Color('#F5E2BE'),
    fog: new THREE.Color('#0D0C0B'),
    keyIntensity: 2.5,
  },
};

/**
 * Generates a realistic procedural Studio Softbox IBL Environment Map via PMREMGenerator.
 * Gives PBR titanium, brushed brass, and physical glass authentic studio specular reflections
 * with zero external HDRI network download.
 */
function buildStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#08090D');

  const panelGeo = new THREE.PlaneGeometry(1, 1);

  // Warm overhead gallery softbox
  const topBox = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.35, 1.95), side: THREE.DoubleSide })
  );
  topBox.scale.set(14, 14, 1);
  topBox.position.set(0, 8, 0);
  topBox.rotation.x = Math.PI / 2;
  envScene.add(topBox);

  // Key champagne vertical light strip (left-front)
  const keyStrip = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.5, 1.45), side: THREE.DoubleSide })
  );
  keyStrip.scale.set(4.5, 12, 1);
  keyStrip.position.set(-9, 2, 5);
  keyStrip.lookAt(0, 0, 0);
  envScene.add(keyStrip);

  // Cool architectural titanium rim strip (right-back)
  const rimStrip = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 2.0, 2.9), side: THREE.DoubleSide })
  );
  rimStrip.scale.set(5, 11, 1);
  rimStrip.position.set(9, 1.5, -4);
  rimStrip.lookAt(0, 0, 0);
  envScene.add(rimStrip);

  // Subtle warm horizon bounce strip
  const floorStrip = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.45, 0.30), side: THREE.DoubleSide })
  );
  floorStrip.scale.set(16, 16, 1);
  floorStrip.position.set(0, -7, 0);
  floorStrip.rotation.x = -Math.PI / 2;
  envScene.add(floorStrip);

  const envRT = pmrem.fromScene(envScene, 0.035);
  panelGeo.dispose();
  envScene.traverse((obj) => {
    if (obj.material) obj.material.dispose();
  });
  pmrem.dispose();

  return envRT;
}

export function createStudioLighting(scene, renderer) {
  const envRT = buildStudioEnvironment(renderer);
  scene.environment = envRT.texture;
  scene.fog = new THREE.FogExp2('#0C0B0E', 0.042);

  const ambient = new THREE.AmbientLight('#DDD6C8', 0.35);
  scene.add(ambient);

  const hemi = new THREE.HemisphereLight('#FFF0D4', '#141824', 0.85);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight('#FFF5E2', 2.8);
  keyLight.position.set(5.5, 7.5, 6.2);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight('#D4AE5E', 22, 24, 1.5);
  rimLight.position.set(-4.5, 2.8, 4.0);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight('#5A8CC8', 12, 22, 1.7);
  fillLight.position.set(4.8, -2.6, 3.4);
  scene.add(fillLight);

  const backGlow = new THREE.PointLight('#F0D49A', 16, 20, 1.6);
  backGlow.position.set(0, 0.8, -4.4);
  scene.add(backGlow);

  const targetAccent = CHAPTER_PALETTES.hero.accent.clone();
  const targetRim = CHAPTER_PALETTES.hero.rim.clone();
  const targetFog = CHAPTER_PALETTES.hero.fog.clone();
  let targetKeyIntensity = CHAPTER_PALETTES.hero.keyIntensity;

  return {
    keyLight,
    rimLight,
    fillLight,
    backGlow,
    setChapter(key) {
      const p = CHAPTER_PALETTES[key] || CHAPTER_PALETTES.hero;
      targetAccent.copy(p.accent);
      targetRim.copy(p.rim);
      targetFog.copy(p.fog);
      targetKeyIntensity = p.keyIntensity;
    },
    update(t, dt) {
      const k = Math.min(1, dt * 2.4);
      rimLight.color.lerp(targetAccent, k);
      backGlow.color.lerp(targetRim, k);
      if (scene.fog) scene.fog.color.lerp(targetFog, k);
      keyLight.intensity += (targetKeyIntensity - keyLight.intensity) * k;

      // Subtle cinematic studio light sweep across metallic bevels
      rimLight.position.x = -4.2 + Math.sin(t * 0.42) * 0.9;
      rimLight.position.y = 2.6 + Math.cos(t * 0.34) * 0.55;
      fillLight.position.x = 4.6 + Math.cos(t * 0.31) * 0.7;
      fillLight.position.y = -2.4 + Math.sin(t * 0.29) * 0.5;
    },
    dispose() {
      scene.environment = null;
      envRT.dispose();
      scene.remove(ambient, hemi, keyLight, rimLight, fillLight, backGlow);
    },
  };
}
