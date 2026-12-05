// Rendu « packshot » des flacons (three.js), exécuté dans Chromium par render.mjs.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const W = 900, H = 900;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0x000000, 0);
document.body.appendChild(renderer.domElement);

const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const BRANDS = {
  "Basique.": { body: "#ffffff", cap: "#2b2522", label: "#f4f2ef", ink: "#2b2522", glass: "#eef2f2", liquid: "#f3efe6", font: "sans-lower" },
  "Ondine Paris": { body: "#fbf6ee", cap: "#b89458", label: "#efe3cd", ink: "#7a5c2e", glass: "#f6efe2", liquid: "#f0d9a8", font: "serif-italic", metal: true },
  "Kōri Seoul": { body: "#f7fcfa", cap: "#7fb3a2", label: "#dcefe8", ink: "#2c5a4d", glass: "#e3f4ee", liquid: "#cfeee2", font: "sans-wide" },
  "Lumen Derm": { body: "#ffffff", cap: "#4f6f99", label: "#e3ebf5", ink: "#34507a", glass: "#e8eef7", liquid: "#dbe7f7", font: "sans-caps" },
  "Atelier Sève": { body: "#c8a06a", cap: "#3f4a30", label: "#f3ecdf", ink: "#3f4a30", glass: "#a8692a", liquid: "#c9822f", font: "serif", amber: true },
  "Botanéa": { body: "#fff8f3", cap: "#c2765a", label: "#f6e1d6", ink: "#8d4a33", glass: "#f8e6dc", liquid: "#f3c9b2", font: "serif-italic" },
  "Le Petit Flacon": { body: "#ffffff", cap: "#e0889f", label: "#fbe1e8", ink: "#a24862", glass: "#fbe6ec", liquid: "#f8c9d6", font: "sans-lower" },
};
const CAT = {
  demaquillant: ["Eau démaquillante", "200 ml", "bottle-tall"],
  nettoyant: ["Gel nettoyant", "150 ml", "pump"],
  tonique: ["Lotion tonique", "200 ml", "glass-bottle"],
  exfoliant: ["Exfoliant", "100 ml", "bottle"],
  serum: ["Sérum", "30 ml", "dropper"],
  "contour-yeux": ["Contour des yeux", "15 ml", "pen"],
  hydratant: ["Crème hydratante", "50 ml", "jar"],
  spf: ["Fluide SPF 50", "50 ml", "tube"],
  masque: ["Masque", "75 ml", "jar-wide"],
};

function labelTexture(brand, b, cat, wide = 1) {
  const c = document.createElement("canvas");
  c.width = 1024 * wide; c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = b.label; g.fillRect(0, 0, c.width, c.height);
  const cx = c.width / 2;
  g.fillStyle = b.ink; g.textAlign = "center"; g.textBaseline = "alphabetic";
  const name = brand.replace(/\.$/, "");
  const fit = (txt, font, size, maxW) => { let s = size; do { g.font = font.replace("$", s); s -= 2; } while (g.measureText(txt).width > maxW && s > 10); };
  const maxW = 560 * Math.min(1, wide);
  g.globalAlpha = 0.35; g.fillRect(0, 24, c.width, 3); g.fillRect(0, c.height - 27, c.width, 3); g.globalAlpha = 1;
  if (b.font === "serif-italic") { fit(name, "italic 400 $px Fraunces", 132, maxW); g.fillText(name, cx, 215); }
  else if (b.font === "serif") { fit(name, "500 $px Fraunces", 120, maxW); g.fillText(name, cx, 215); }
  else if (b.font === "sans-lower") { const t = brand.toLowerCase(); fit(t, "700 $px Inter", 120, maxW); g.fillText(t, cx, 210); }
  else if (b.font === "sans-wide") { const t = name.toUpperCase(); g.letterSpacing = "10px"; fit(t, "400 $px Inter", 92, maxW); g.fillText(t, cx, 205); g.letterSpacing = "0px"; }
  else { const t = name.toUpperCase(); fit(t, "650 $px Inter", 100, maxW); g.fillText(t, cx, 205); }
  g.globalAlpha = 0.5; g.fillRect(cx - 50, 262, 100, 4); g.globalAlpha = 1;
  fit(cat[0].toUpperCase(), "600 $px Inter", 44, maxW); g.letterSpacing = "4px"; g.fillText(cat[0].toUpperCase(), cx, 330);
  g.font = "400 38px Inter"; g.globalAlpha = 0.75; g.fillText(cat[1], cx, 420); g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

const plastic = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 0.9, ...o });
const matte = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.6, envMapIntensity: 0.6 });
const metal = (color) => new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness: 0.25, envMapIntensity: 1.3 });
const glass = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.06, transparent: true, opacity: 0.38, clearcoat: 1, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false });

const lathe = (pts, mat, seg = 96) => { const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), mat); m.castShadow = true; return m; };
const cyl = (r1, r2, h, y, mat, seg = 96) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat); m.position.y = y + h / 2; m.castShadow = true; return m; };
const roundedProfile = (r, h, rb = 0.25, rt = 0.25, y0 = 0) => {
  const p = [[0, y0]];
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2); p.push([r - rb + Math.cos(a) * rb, y0 + rb + Math.sin(a) * rb]); }
  for (let i = 0; i <= 8; i++) { const a = (i / 8) * (Math.PI / 2); p.push([r - rt + Math.cos(a) * rt, y0 + h - rt + Math.sin(a) * rt]); }
  p.push([0, y0 + h]);
  return p;
};
const label = (r, h, y, tex, arc = 200) => {
  const a = (arc * Math.PI) / 180;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 96, 1, true, -a / 2, a), new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.55, envMapIntensity: 0.5 }));
  m.position.y = y + h / 2; return m;
};

function build(brand, category) {
  const b = BRANDS[brand], cat = CAT[category], g = new THREE.Group();
  const capMat = b.metal ? metal(b.cap) : plastic(b.cap, { roughness: 0.4 });
  const tex = labelTexture(brand, b, cat);
  switch (cat[2]) {
    case "dropper": {
      const r = 1.55, h = 4.2;
      const prof = [[0, 0], [r - 0.2, 0], [r, 0.2], [r, h - 0.6], [r - 0.15, h - 0.3], [0.75, h], [0.75, h + 0.35], [0, h + 0.35]];
      g.add(lathe(prof, glass(b.glass)));
      g.add(lathe([[0, 0.08], [r - 0.25, 0.08], [r - 0.1, 0.25], [r - 0.1, h * 0.72], [0, h * 0.72]], plastic(b.liquid, { transparent: true, opacity: 0.85, roughness: 0.15 })));
      g.add(cyl(0.12, 0.12, h - 0.3, 0.3, glass("#ffffff")));
      g.add(cyl(0.9, 0.9, 0.85, h + 0.3, capMat));
      g.add(lathe([[0, h + 1.1], [0.62, h + 1.1], [0.66, h + 1.6], [0.58, h + 2.4], [0.4, h + 2.75], [0, h + 2.85]], matte(b.metal ? "#3a302a" : b.cap)));
      g.add(label(r + 0.01, 1.9, 0.9, tex, 170));
      break;
    }
    case "glass-bottle": {
      const r = 1.7, h = 5.4;
      const prof = [[0, 0], [r - 0.2, 0], [r, 0.2], [r, h - 1.1], [r - 0.3, h - 0.5], [0.7, h - 0.1], [0.7, h + 0.3], [0, h + 0.3]];
      g.add(lathe(prof, glass(b.glass)));
      g.add(lathe([[0, 0.08], [r - 0.25, 0.08], [r - 0.1, 0.25], [r - 0.1, h * 0.75], [0, h * 0.75]], plastic(b.liquid, { transparent: true, opacity: 0.6, roughness: 0.1 })));
      g.add(cyl(0.85, 0.85, 1.1, h + 0.2, capMat));
      g.add(label(r + 0.01, 2.4, 1.0, tex, 160));
      break;
    }
    case "bottle": case "bottle-tall": {
      const tall = cat[2] === "bottle-tall";
      const r = tall ? 1.75 : 1.55, h = tall ? 6.2 : 5;
      g.add(lathe([...roundedProfile(r, h - 0.8, 0.3, 0.9).slice(0, -1), [0.75, h - 0.3], [0.75, h], [0, h]], plastic(b.body)));
      g.add(cyl(0.95, 0.95, 1.3, h - 0.2, capMat));
      g.add(label(r + 0.01, tall ? 3 : 2.4, tall ? 1.1 : 0.9, tex, 160));
      break;
    }
    case "pump": {
      const r = 1.6, h = 5.6;
      g.add(lathe([...roundedProfile(r, h, 0.3, 0.7).slice(0, -1), [0, h]], plastic(b.body)));
      g.add(cyl(0.8, 0.8, 0.7, h - 0.05, capMat));
      g.add(cyl(0.22, 0.22, 0.9, h + 0.6, capMat));
      g.add(cyl(0.6, 0.6, 0.55, h + 1.4, capMat));
      const noz = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.3, 0.3), capMat); noz.position.set(0.95, h + 1.75, 0); noz.castShadow = true; g.add(noz);
      g.add(label(r + 0.01, 2.8, 1.0, tex, 160));
      break;
    }
    case "jar": case "jar-wide": {
      const wide = cat[2] === "jar-wide";
      const r = wide ? 2.6 : 2.3, h = wide ? 1.9 : 2.1;
      g.add(lathe(roundedProfile(r, h, 0.35, 0.15), plastic(b.body, { roughness: 0.2, clearcoat: 1 })));
      g.add(lathe(roundedProfile(r + 0.05, 1.05, 0.08, 0.25, h - 0.02), capMat));
      g.add(label(r + 0.01, h * 0.62, h * 0.2, labelTexture(brand, b, cat, 1.4), 130));
      break;
    }
    case "tube": {
      const r = 1.1, h = 5.6;
      const geo = new THREE.CylinderGeometry(r, r, h, 96, 60, false, Math.PI, Math.PI * 2);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const t = (pos.getY(i) + h / 2) / h; // 0 en bas (bouchon), 1 en haut (soudure)
        const k = Math.pow(t, 1.6);
        pos.setX(i, pos.getX(i) * (1 + 0.35 * k));
        pos.setZ(i, pos.getZ(i) * (1 - 0.9 * k));
      }
      geo.computeVertexNormals();
      const c = document.createElement("canvas"); c.width = 2048; c.height = 1024;
      const ctx = c.getContext("2d"); ctx.fillStyle = b.body; ctx.fillRect(0, 0, 2048, 1024);
      ctx.drawImage(tex.image, 1024 - 520, 380, 1040, 320);
      const t2 = new THREE.CanvasTexture(c); t2.colorSpace = THREE.SRGBColorSpace; t2.anisotropy = 8;
      const body = new THREE.Mesh(geo, plastic("#ffffff", { map: t2 })); body.position.y = 1.2 + h / 2; body.castShadow = true; g.add(body);
      const seal = new THREE.Mesh(new THREE.BoxGeometry(2 * r * 1.35 + 0.05, 0.45, 0.16), plastic(b.body)); seal.position.y = 1.2 + h + 0.15; seal.castShadow = true; g.add(seal);
      g.add(lathe(roundedProfile(0.85, 1.3, 0.15, 0.05), capMat));
      break;
    }
    case "pen": {
      const r = 0.75, h = 5.2;
      g.add(lathe(roundedProfile(r, h, 0.2, 0.2), plastic(b.body)));
      g.add(lathe(roundedProfile(r + 0.02, 1.6, 0.1, 0.45, h - 0.1), capMat));
      g.add(label(r + 0.01, 2.6, 1.0, labelTexture(brand, b, cat, 0.75), 150));
      break;
    }
  }
  return g;
}

function blob() {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"); const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(43,37,34,.45)"); gr.addColorStop(0.5, "rgba(43,37,34,.15)"); gr.addColorStop(1, "rgba(43,37,34,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.005; return m;
}

window.render = (brand, category) => {
  const scene = new THREE.Scene();
  scene.environment = envTex;
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-5, 12, 9); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 8; key.shadow.blurSamples = 20;
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }); key.shadow.bias = -0.0005;
  scene.add(key, new THREE.HemisphereLight(0xffffff, 0xf0e4dc, 0.6));
  const rim = new THREE.DirectionalLight(0xffffff, 1.2); rim.position.set(6, 5, -6); scene.add(rim);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.12 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const obj = build(brand, category); obj.rotation.y = -0.32; scene.add(obj);
  const box = new THREE.Box3().setFromObject(obj), size = box.getSize(new THREE.Vector3());
  const sh = blob(); sh.scale.set(size.x * 1.7, size.z * 1.4 + 1, 1); scene.add(sh);
  const cam = new THREE.PerspectiveCamera(20, W / H, 0.1, 200);
  const fitH = Math.max(size.y, size.x * 1.05) / 0.74;
  const dist = fitH / 2 / Math.tan((cam.fov * Math.PI) / 360);
  const cy = size.y * 0.47;
  cam.position.set(0, cy + dist * 0.16, dist); cam.lookAt(0, cy, 0);
  renderer.render(scene, cam);
  const small = document.createElement("canvas"); small.width = small.height = 320;
  const sg = small.getContext("2d"); sg.imageSmoothingQuality = "high"; sg.drawImage(renderer.domElement, 0, 0, 320, 320);
  return [renderer.domElement.toDataURL("image/webp", 0.9), small.toDataURL("image/webp", 0.85)];
};
window.BRANDS = Object.keys(BRANDS); window.CATS = Object.keys(CAT);
window.ready = true;
