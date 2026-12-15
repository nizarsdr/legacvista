/**
 * Placeholder plate renderer (runs in headless Chromium, driven by render-plates.mjs).
 *
 * Builds simple architectural massing scenes (towers on water, a low villa, an
 * island against mountains) under warm Gulf light: late afternoon, dusk, morning
 * haze. Sea is turquoise, ground is sand, stone is warm. A light grade and fine
 * grain finish them. These stand in for real
 * photography until it is commissioned; every plate carries a placeholder mark.
 */
import * as THREE from "three";
import { Reflector } from "three/addons/objects/Reflector.js";

// ---------- utilities ----------
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const lerp = (a, b, t) => a + (b - a) * t;

// Sky palettes: the Gulf's light, warm and hazy. water = sea colour seen through haze.
const SKIES = {
  golden: { zenith: "#6b98c6", horizon: "#f2d8b8", ground: "#8a6f52", water: "#2b8a96", sun: "#ffc890", sunElev: 13, sunAz: 28, sunI: 3.6, hemi: 0.45, fog: 0.00038, lights: 0.05, glow: 0.7 },
  dusk: { zenith: "#2e4a72", horizon: "#dfa985", ground: "#3a2f2c", water: "#1f5866", sun: "#f5bf93", sunElev: 3, sunAz: 205, sunI: 1.4, hemi: 0.45, fog: 0.00045, lights: 0.7, glow: 0.55 },
  haze: { zenith: "#86aed3", horizon: "#f1e6d2", ground: "#a08a6c", water: "#2f9aa6", sun: "#fff0d8", sunElev: 24, sunAz: 40, sunI: 3.3, hemi: 0.65, fog: 0.00055, lights: 0, glow: 0.4 },
  dawn: { zenith: "#4a5d78", horizon: "#d9d2c8", ground: "#2b3442", water: "#4f5b6a", sun: "#f3e7d6", sunElev: 9, sunAz: 72, sunI: 3.4, hemi: 0.35, fog: 0.00042, lights: 0.04 },
  morning: { zenith: "#6f8bab", horizon: "#e1e5e8", ground: "#5d6670", water: "#5e6f80", sun: "#fbf7f0", sunElev: 24, sunAz: 58, sunI: 3.2, hemi: 0.6, fog: 0.0005, lights: 0 },
  bluehour: { zenith: "#16213a", horizon: "#6d819d", ground: "#141b27", water: "#1d2636", sun: "#a7b6cc", sunElev: 3, sunAz: 290, sunI: 0.5, hemi: 0.45, fog: 0.0005, lights: 1.0 },
  noon: { zenith: "#86a0bb", horizon: "#eceff1", ground: "#7b828a", water: "#6d7e90", sun: "#ffffff", sunElev: 55, sunAz: 160, sunI: 3.0, hemi: 0.8, fog: 0.0006, lights: 0 },
};

function skyDome(sky) {
  const geo = new THREE.SphereGeometry(9000, 48, 24);
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - sky.sunElev), THREE.MathUtils.degToRad(sky.sunAz));
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      zenith: { value: new THREE.Color(sky.zenith) },
      horizon: { value: new THREE.Color(sky.horizon) },
      ground: { value: new THREE.Color(sky.ground) },
      sunCol: { value: new THREE.Color(sky.sun) },
      sunDir: { value: sunDir },
      glow: { value: sky.glow ?? 0.3 },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 zenith; uniform vec3 horizon; uniform vec3 ground; uniform vec3 sunCol; uniform vec3 sunDir; uniform float glow;
      varying vec3 vDir;
      void main(){
        float h = vDir.y;
        vec3 c = h > 0.0 ? mix(horizon, zenith, smoothstep(0.0, 0.8, pow(clamp(h,0.0,1.0), 0.7))) : mix(horizon, ground, clamp(-h*6.0,0.0,1.0));
        float s = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
        c += sunCol * (pow(s, 400.0) * 1.2 + pow(s, 48.0) * 0.4 * glow + pow(s, 5.0) * 0.25 * glow);
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  return { mesh: new THREE.Mesh(geo, mat), sunDir };
}

// Facade textures: mullions and slab lines (base) + scattered lit panes (emissive).
function facadeTextures(r, lit) {
  const W = 256, H = 1024;
  const base = document.createElement("canvas");
  base.width = W; base.height = H;
  const g = base.getContext("2d");
  g.fillStyle = "#3a4250"; g.fillRect(0, 0, W, H);
  // subtle per-pane variation
  for (let y = 0; y < H; y += 32) for (let x = 0; x < W; x += 16) {
    const v = 52 + Math.floor(r() * 14);
    g.fillStyle = `rgb(${v},${v + 6},${v + 14})`; g.fillRect(x, y, 16, 32);
  }
  g.fillStyle = "rgba(210,218,228,0.55)";
  for (let x = 0; x < W; x += 16) g.fillRect(x, 0, 1.5, H);
  g.fillStyle = "rgba(225,230,236,0.85)";
  for (let y = 0; y < H; y += 32) g.fillRect(0, y, W, 3);

  const emi = document.createElement("canvas");
  emi.width = W; emi.height = H;
  const e = emi.getContext("2d");
  e.fillStyle = "#000"; e.fillRect(0, 0, W, H);
  // Lights come on by floor, in runs, the way occupied floors look at dusk.
  for (let y = 0; y < H; y += 32) {
    const floorLit = r() < lit * 2.2;
    for (let x = 0; x < W; x += 16) {
      if (floorLit ? r() < 0.75 : r() < lit * 0.15) {
        const v = 150 + Math.floor(r() * 60);
        e.fillStyle = `rgb(${Math.min(255, v + 40)},${v + 10},${Math.max(0, v - 40)})`;
        e.fillRect(x + 2, y + 5, 12, 25);
      }
    }
  }
  const mk = (c) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  return { base: mk(base), emissive: mk(emi) };
}

function glassMaterial(tex, w, h, sky, envMap, tint = "#c9d3de") {
  const map = tex.base.clone(); map.needsUpdate = true; map.repeat.set(Math.max(1, w / 48), Math.max(1, h / 115));
  const emi = tex.emissive.clone(); emi.needsUpdate = true; emi.repeat.copy(map.repeat);
  return new THREE.MeshStandardMaterial({
    color: tint, map, metalness: 0.35, roughness: 0.32, envMap, envMapIntensity: 0.9,
    emissive: sky.lights ? new THREE.Color("#ffe2b8") : new THREE.Color("#000"), emissiveMap: emi, emissiveIntensity: sky.lights * 0.5,
  });
}

// A tower: stacked setbacks, optional fins and spire.
function tower(r, opts, tex, sky, envMap) {
  const grp = new THREE.Group();
  const { w, d, h, tiers = 1 + Math.floor(r() * 3), spire = false, stone = false } = opts;
  let y = 0, cw = w, cd = d;
  for (let i = 0; i < tiers; i++) {
    const th = i === tiers - 1 ? h - y : h * lerp(0.35, 0.6, r()) / (i + 1);
    if (th <= 4) break;
    const mat = stone
      ? new THREE.MeshStandardMaterial({ color: "#e4d5bd", roughness: 0.85, metalness: 0 })
      : glassMaterial(tex, cw, th, sky, envMap);
    const m = new THREE.Mesh(new THREE.BoxGeometry(cw, th, cd), mat);
    m.position.y = y + th / 2; m.castShadow = m.receiveShadow = true;
    grp.add(m);
    // a thin slab cap at each setback
    const cap = new THREE.Mesh(new THREE.BoxGeometry(cw + 1.2, 1.4, cd + 1.2), new THREE.MeshStandardMaterial({ color: "#c8ccd1", roughness: 0.7 }));
    cap.position.y = y + th; cap.castShadow = true; grp.add(cap);
    y += th; cw *= lerp(0.72, 0.88, r()); cd *= lerp(0.72, 0.88, r());
  }
  if (spire) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 2.4, h * 0.22, 8), new THREE.MeshStandardMaterial({ color: "#cfd4da", metalness: 0.6, roughness: 0.3, envMap }));
    s.position.y = y + h * 0.11; s.castShadow = true; grp.add(s);
  }
  return grp;
}

// The signature supertall: tapering tiers around a core (abstract, not a replica).
function supertall(tex, sky, envMap, H = 620) {
  const grp = new THREE.Group();
  const steps = 9;
  for (let i = 0; i < steps; i++) {
    const t = i / steps;
    const w = lerp(46, 9, Math.pow(t, 0.8));
    const h0 = H * 0.86 * t, h1 = H * 0.86 * (i + 1) / steps;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h1 - h0, w * 0.8), glassMaterial(tex, w, h1 - h0, sky, envMap, "#d5dde6"));
    m.position.y = (h0 + h1) / 2; m.castShadow = m.receiveShadow = true; grp.add(m);
    // offset wings make the tiered silhouette
    if (i < steps - 2) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(w * 0.5, (h1 - h0) * 0.9, w * 1.25), glassMaterial(tex, w * 0.5, h1 - h0, sky, envMap, "#d5dde6"));
      wing.position.set((i % 2 ? 1 : -1) * w * 0.35, h0 + (h1 - h0) * 0.45, 0); wing.castShadow = true; grp.add(wing);
    }
  }
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 4, H * 0.16, 8), new THREE.MeshStandardMaterial({ color: "#d6dbe0", metalness: 0.7, roughness: 0.25, envMap }));
  spire.position.y = H * 0.86 + H * 0.08; grp.add(spire);
  return grp;
}

function villa(envMap) {
  // Long horizontal white volumes, deep overhangs, glass between: a modernist beach house.
  const grp = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: "#eceae6", roughness: 0.9 });
  const glass = new THREE.MeshStandardMaterial({ color: "#2b3646", metalness: 0.8, roughness: 0.08, envMap, envMapIntensity: 1.3 });
  const stone = new THREE.MeshStandardMaterial({ color: "#d8c4a4", roughness: 0.95 });
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; grp.add(m); return m; };
  add(new THREE.BoxGeometry(70, 1.2, 26), white, 0, 0.6, 0); // plinth
  add(new THREE.BoxGeometry(46, 4.2, 16), glass, -6, 3.3, -2); // ground glass
  add(new THREE.BoxGeometry(62, 0.9, 24), white, -2, 5.85, 0); // slab
  add(new THREE.BoxGeometry(30, 4.2, 14), glass, 6, 8.5, -3); // upper glass
  add(new THREE.BoxGeometry(18, 4.2, 14), white, -16, 8.5, -3); // upper solid
  add(new THREE.BoxGeometry(48, 0.9, 20), white, 0, 11.05, -2); // roof
  add(new THREE.BoxGeometry(2, 10.6, 14), stone, 23, 5.9, -3); // stone blade wall
  // fins
  for (let i = 0; i < 14; i++) add(new THREE.BoxGeometry(0.3, 4, 0.9), white, -6 + i * 2.1, 8.5, 4.2);
  // pool
  const pool = new THREE.Mesh(new THREE.BoxGeometry(34, 0.2, 6), new THREE.MeshStandardMaterial({ color: "#3fa7b5", metalness: 0.3, roughness: 0.05, envMap }));
  pool.position.set(-4, 1.25, 16); grp.add(pool);
  add(new THREE.BoxGeometry(80, 0.6, 14), stone, 0, 0.3, 16); // terrace
  return grp;
}

// A date palm: curved trunk, a crown of drooping fronds. Kept simple; reads at distance.
function palm(r, h = 12) {
  const grp = new THREE.Group();
  const bark = new THREE.MeshStandardMaterial({ color: "#7a6450", roughness: 1 });
  const leaf = new THREE.MeshStandardMaterial({ color: "#4f6b3a", roughness: 0.9, side: THREE.DoubleSide });
  const lean = (r() - 0.5) * 0.25;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, h, 7), bark);
  trunk.position.y = h / 2; trunk.rotation.z = lean; trunk.castShadow = true; grp.add(trunk);
  const top = new THREE.Vector3(-Math.sin(lean) * h, h, 0);
  const n = 11;
  for (let i = 0; i < n; i++) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.8, 8, 1), leaf);
    const pos = f.geometry.attributes.position;
    for (let k = 0; k < pos.count; k++) { const x = pos.getX(k) + 2.6; pos.setY(k, pos.getY(k) * (1 - x / 6)); pos.setZ(k, -0.16 * x * x); }
    f.geometry.translate(2.8, 0, 0); f.geometry.computeVertexNormals();
    f.position.copy(top); f.rotation.set(-Math.PI / 2 + 0.2, 0, (i / n) * Math.PI * 2 + r() * 0.3, "YZX"); f.castShadow = true; grp.add(f);
  }
  return grp;
}

function mountains(r, sky) {
  // Low-poly ridge far away; fog does the rest.
  const geo = new THREE.PlaneGeometry(9000, 1600, 120, 20);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const ridge = Math.max(0, 1 - Math.abs(z + 200) / 700);
    const n = Math.sin(x * 0.003 + 1.3) * 0.5 + Math.sin(x * 0.008 + 0.7) * 0.3 + Math.sin(x * 0.019) * 0.12 + r() * 0.02;
    pos.setY(i, Math.max(0, ridge * (520 + n * 380)));
  }
  geo.computeVertexNormals();
  const tone = new THREE.Color(sky.horizon).lerp(new THREE.Color(sky.ground), 0.45).lerp(new THREE.Color("#b08a6a"), 0.25);
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: tone, fog: false }));
  return m;
}

// ---------- main ----------
window.renderPlate = async function renderPlate(spec) {
  const { width, height, kind, time, seed, camera: cam, label } = spec;
  const r = rng(seed);
  const sky = { ...SKIES[time] };

  const canvas = document.createElement("canvas");
  canvas.width = width; canvas.height = height;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = time === "bluehour" || time === "dusk" ? 1.3 : 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(sky.horizon, sky.fog);
  const { mesh: dome, sunDir } = skyDome(sky);
  scene.add(dome);

  // Environment for reflections: the sky only.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(skyDome(sky).mesh);
  const envMap = pmrem.fromScene(envScene, 0.02).texture;

  scene.add(new THREE.HemisphereLight(sky.zenith, sky.ground, sky.hemi));
  const sun = new THREE.DirectionalLight(sky.sun, sky.sunI);
  sun.position.copy(sunDir.clone().multiplyScalar(1500).setY(Math.max(60, sunDir.y * 1500)));
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left: -900, right: 900, top: 900, bottom: -900, near: 10, far: 4000 });
  sun.shadow.bias = -0.0004;
  scene.add(sun);

  const tex = facadeTextures(r, time === "bluehour" || time === "dusk" ? 0.15 : 0.04);

  // Water: a mirror under a translucent haze sheet, so reflections stay soft.
  const water = new Reflector(new THREE.PlaneGeometry(20000, 20000), { textureWidth: Math.round(width / 6), textureHeight: Math.round(height / 6), color: new THREE.Color("#7f9aa0") });
  water.rotation.x = -Math.PI / 2; water.position.y = 0;
  scene.add(water);
  const haze = new THREE.Mesh(new THREE.PlaneGeometry(20000, 20000), new THREE.MeshStandardMaterial({ color: sky.water, transparent: true, opacity: time === "bluehour" || time === "dusk" ? 0.45 : 0.55, roughness: 1, depthWrite: false }));
  haze.rotation.x = -Math.PI / 2; haze.position.y = 0.15; scene.add(haze);

  // Land: a slab the buildings stand on.
  const land = (w, d, x, z, color = "#cdb898") => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 4, d), new THREE.MeshStandardMaterial({ color, roughness: 1 }));
    m.position.set(x, 1.6, z); m.receiveShadow = true; scene.add(m);
  };

  if (kind === "downtown" || kind === "marina") {
    land(3200, 1400, 0, -650);
    if (kind === "downtown") {
      const st = supertall(tex, sky, envMap, 640); st.position.set(80, 0, -420); scene.add(st);
    }
    const n = kind === "marina" ? 64 : 46;
    for (let i = 0; i < n; i++) {
      const x = lerp(-1300, 1300, r());
      const z = kind === "marina" ? lerp(-60, -520, Math.pow(r(), 0.7)) : lerp(-120, -1100, r());
      if (kind === "downtown" && Math.abs(x - 80) < 70 && Math.abs(z + 420) < 90) continue;
      const near = Math.abs(x) < 600 ? 1 : 0.6;
      const h = kind === "marina" ? lerp(90, 360, Math.pow(r(), 0.8)) * near : lerp(40, 280, Math.pow(r(), 1.5)) * near;
      const t = tower(r, { w: lerp(22, 46, r()), d: lerp(22, 46, r()), h, spire: r() < 0.15, stone: r() < 0.12 }, tex, sky, envMap);
      t.position.set(x, 3, z); t.rotation.y = (r() - 0.5) * 0.25; scene.add(t);
    }
  }

  if (kind === "island") {
    const ridge = mountains(r, sky); ridge.position.set(0, 0, -2600); ridge.scale.y = 0.45; scene.add(ridge);
    land(900, 260, 120, -520, "#d6c29f");
    for (let i = 0; i < 9; i++) {
      const t = tower(r, { w: lerp(20, 34, r()), d: lerp(20, 34, r()), h: lerp(60, 210, r()), tiers: 1 + Math.floor(r() * 2) }, tex, sky, envMap);
      t.position.set(lerp(-220, 460, r()), 3, lerp(-430, -600, r())); scene.add(t);
    }
    for (let i = 0; i < 40; i++) { const p = palm(r, lerp(10, 16, r())); p.position.set(lerp(-300, 560, r()), 3.6, lerp(-395, -410, r())); scene.add(p); }
  }

  if (kind === "villa") {
    // The villa sits on its own plot at the water's edge; the camera looks across the water at it.
    land(240, 110, 0, -70, "#e2d2b4");
    const v = villa(envMap); v.position.set(0, 3.6, -48); v.rotation.y = -0.32; scene.add(v);
    for (let i = 0; i < 9; i++) { const p = palm(r, lerp(9, 15, r())); p.position.set(lerp(-110, 110, r()), 3.6, lerp(-20, -100, r())); if (Math.abs(p.position.x) < 40 && p.position.z > -60) continue; scene.add(p); }
    // distant low skyline across the water for depth
    for (let i = 0; i < 18; i++) {
      const t = tower(r, { w: lerp(20, 34, r()), d: 24, h: lerp(30, 120, r()) }, tex, sky, envMap);
      t.position.set(lerp(-2600, 2600, r()), 3, -2600 - r() * 600); scene.add(t);
    }
    land(6000, 800, 0, -2900, "#bfa982");
  }

  if (kind === "midrise") {
    // A low waterfront district: mid-rise blocks with deep balconies, a far skyline.
    land(2400, 600, 0, -420, "#d3bf9c");
    for (let i = 0; i < 16; i++) {
      const t = tower(r, { w: lerp(30, 60, r()), d: lerp(24, 40, r()), h: lerp(26, 60, r()), tiers: 1 + Math.floor(r() * 2), stone: r() < 0.5 }, tex, sky, envMap);
      t.position.set(lerp(-500, 500, r()), 3, lerp(-160, -360, r())); scene.add(t);
    }
    for (let i = 0; i < 30; i++) { const p = palm(r, lerp(9, 14, r())); p.position.set(lerp(-480, 480, r()), 3.6, lerp(-130, -150, r())); scene.add(p); }
    for (let i = 0; i < 26; i++) {
      const t = tower(r, { w: lerp(20, 34, r()), d: 24, h: lerp(60, 200, r()) }, tex, sky, envMap);
      t.position.set(lerp(-2600, 2600, r()), 3, -2400 - r() * 700); scene.add(t);
    }
    land(6000, 900, 0, -2700, "#bfa982");
  }

  if (kind === "plot") {
    // A surveyed beachfront plot: level sand, corner stakes, a ridge far inland.
    const ridge = mountains(r, sky); ridge.position.set(0, 0, -2400); ridge.scale.y = 0.4; scene.add(ridge);
    land(1600, 700, 0, -380, "#e6d6b6");
    const stake = new THREE.MeshStandardMaterial({ color: "#3a4250", roughness: 0.7 });
    const tape = new THREE.MeshBasicMaterial({ color: "#eef0f2" });
    const corners = [[-90, -120], [90, -120], [90, -260], [-90, -260]];
    corners.forEach(([x, z]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.4, 0.5), stake); m.position.set(x, 4.8, z); m.castShadow = true; scene.add(m); });
    for (let i = 0; i < 4; i++) {
      const [x1, z1] = corners[i], [x2, z2] = corners[(i + 1) % 4];
      const len = Math.hypot(x2 - x1, z2 - z1);
      const line = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.08), tape);
      line.position.set((x1 + x2) / 2, 5.6, (z1 + z2) / 2); line.rotation.y = -Math.atan2(z2 - z1, x2 - x1); scene.add(line);
    }
    for (let i = 0; i < 26; i++) { const p = palm(r, lerp(8, 14, r())); p.position.set(lerp(-600, 600, r()), 3.6, lerp(-290, -520, r())); scene.add(p); }
    // neighbouring villas, low and white
    for (let i = 0; i < 7; i++) {
      const v = villa(envMap); v.scale.setScalar(lerp(0.7, 1, r())); v.position.set(lerp(-700, 700, r()), 3.6, lerp(-330, -600, r())); v.rotation.y = (r() - 0.5) * 0.6;
      if (Math.abs(v.position.x) < 160 && v.position.z > -320) continue; scene.add(v);
    }
  }

  if (kind === "view") {
    // From high inside a tower: floor slab, mullions in the foreground, the city below.
    land(6000, 3000, 0, -2600);
    for (let i = 0; i < 120; i++) {
      const t = tower(r, { w: lerp(24, 50, r()), d: lerp(24, 50, r()), h: lerp(40, 300, Math.pow(r(), 1.6)) }, tex, sky, envMap);
      t.position.set(lerp(-2400, 2400, r()), 3, lerp(-900, -3600, r())); scene.add(t);
    }
  }

  const camera = new THREE.PerspectiveCamera(cam.fov, width / height, 1, 20000);
  camera.position.set(...cam.pos);
  camera.lookAt(new THREE.Vector3(...cam.target));
  if (cam.shift) camera.setViewOffset(width, height, 0, cam.shift * height, width, height);

  if (kind === "view") {
    // window frame attached to the camera
    const frameMat = new THREE.MeshStandardMaterial({ color: "#2a313b", roughness: 0.6 });
    const fg = new THREE.Group();
    const add = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.3), frameMat); m.position.set(x, y, -6); fg.add(m); };
    add(0.18, 12, -2.2, 0); add(0.18, 12, 2.6, 0); add(12, 0.6, 0, -2.45); add(12, 0.25, 0, 2.6);
    camera.add(fg); scene.add(camera);
  }

  renderer.render(scene, camera);

  // ---------- grade: desaturate, gentle contrast, fine grain, placeholder mark ----------
  const out = document.createElement("canvas");
  out.width = width; out.height = height;
  const g = out.getContext("2d");
  g.filter = "saturate(0.82) contrast(1.04) brightness(1.03) sepia(0.05)";
  g.drawImage(canvas, 0, 0);
  g.filter = "none";
  const img = g.getImageData(0, 0, width, height);
  const d = img.data;
  const gr = rng(seed + 7);
  for (let i = 0; i < d.length; i += 4) {
    const n = (gr() - 0.5) * 10;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  g.font = `500 ${Math.round(width / 150)}px Helvetica, Arial, sans-serif`;
  g.letterSpacing = "3px";
  g.fillStyle = "rgba(255,255,255,0.4)";
  g.textAlign = "right";
  g.fillText(`PLACEHOLDER PLATE · ${label}`, width - width * 0.025, height * 0.045);

  renderer.dispose();
  return out.toDataURL("image/webp", 0.86);
};
window.sceneReady = true;
