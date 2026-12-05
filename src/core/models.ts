/** 可复用的低多边形教学模型：树、房屋、楼、水面、云、街道小件。按材质合并网格以控制绘制次数。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* ---------- 噪声 ---------- */
export function hash2(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function valueNoise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** 0..1 的分形噪声 */
export function fbm(x: number, y: number, oct = 4) {
  let amp = 0.5;
  let f = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += amp * valueNoise(x * f, y * f);
    norm += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return sum / norm;
}

/** 山脊状噪声，0..1，越接近 1 越像刃脊 */
export function ridged(x: number, y: number, oct = 4) {
  let amp = 0.5;
  let f = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < oct; i++) {
    const n = 1 - Math.abs(valueNoise(x * f, y * f) * 2 - 1);
    sum += amp * n * n;
    norm += amp;
    amp *= 0.5;
    f *= 2.1;
  }
  return sum / norm;
}

export function rng(seed: number) {
  let s = Math.floor(seed * 9301 + 49297) % 233280;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/* ---------- 材质缓存 ---------- */
const matCache = new Map<string, THREE.Material>();

export function mat(color: number, o: { rough?: number; metal?: number; flat?: boolean; opacity?: number } = {}) {
  const key = `${color}|${o.rough ?? 0.85}|${o.metal ?? 0}|${o.flat ?? true}|${o.opacity ?? 1}`;
  let m = matCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      roughness: o.rough ?? 0.85,
      metalness: o.metal ?? 0,
      flatShading: o.flat ?? true,
      transparent: o.opacity !== undefined && o.opacity < 1,
      opacity: o.opacity ?? 1,
    });
    matCache.set(key, m);
  }
  return m;
}

/** 顶点着色材质：一棵树、一块地形用一个网格就能有深浅变化 */
const vcCache = new Map<string, THREE.MeshStandardMaterial>();
export function vertexMat(rough = 0.88, flat = true) {
  const key = `${rough}|${flat}`;
  let m = vcCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: 0, flatShading: flat });
    vcCache.set(key, m);
  }
  return m;
}

/** 需要单独调透明度/颜色的组：把共享材质换成自己的副本 */
export function ownMaterials(obj: THREE.Object3D) {
  const seen = new Map<THREE.Material, THREE.Material>();
  obj.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.material) return;
    const swap = (m: THREE.Material) => {
      let c = seen.get(m);
      if (!c) {
        c = m.clone();
        seen.set(m, c);
      }
      return c;
    };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(swap) : swap(mesh.material);
  });
  return obj;
}

/* ---------- 网格合并 ---------- */
function prep(geo: THREE.BufferGeometry, m: THREE.Matrix4, color?: THREE.Color, jitter = 0, seed = 0) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  g.applyMatrix4(m);
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  if (!g.attributes.normal) g.computeVertexNormals();
  if (color) {
    const p = g.attributes.position;
    const cols = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i += 3) {
      const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3;
      const cy = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3;
      const cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
      const n = jitter ? (hash2(cx * 13.1 + seed, cz * 17.3 + cy * 7.7) - 0.5) * jitter : 0;
      for (let k = 0; k < 3; k++) {
        cols[(i + k) * 3] = color.r * (1 + n);
        cols[(i + k) * 3 + 1] = color.g * (1 + n);
        cols[(i + k) * 3 + 2] = color.b * (1 + n);
      }
    }
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  }
  return g;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();

function matrix(pos: [number, number, number], rot: [number, number, number] = [0, 0, 0], scale: [number, number, number] = [1, 1, 1]) {
  _q.setFromEuler(_e.set(rot[0], rot[1], rot[2]));
  return _m.compose(_p.set(...pos), _q, _s.set(...scale)).clone();
}

/** 按材质分组收集零件，最后每种材质合成一个网格 */
export class Builder {
  private parts = new Map<THREE.Material, THREE.BufferGeometry[]>();
  private vc: THREE.BufferGeometry[] = [];

  add(
    geo: THREE.BufferGeometry,
    material: THREE.Material,
    pos: [number, number, number],
    rot?: [number, number, number],
    scale?: [number, number, number],
  ) {
    const list = this.parts.get(material) ?? [];
    list.push(prep(geo, matrix(pos, rot, scale)));
    this.parts.set(material, list);
    return this;
  }

  /** 顶点着色零件，可带随机深浅 */
  addColored(
    geo: THREE.BufferGeometry,
    color: number,
    pos: [number, number, number],
    rot?: [number, number, number],
    scale?: [number, number, number],
    jitter = 0.14,
    seed = 0,
  ) {
    this.vc.push(prep(geo, matrix(pos, rot, scale), new THREE.Color(color), jitter, seed));
    return this;
  }

  build(o: { cast?: boolean; receive?: boolean; rough?: number } = {}) {
    const g = new THREE.Group();
    for (const [m, list] of this.parts) {
      const mesh = new THREE.Mesh(mergeGeometries(list)!, m);
      mesh.castShadow = o.cast ?? true;
      mesh.receiveShadow = o.receive ?? true;
      g.add(mesh);
      list.forEach((x) => x.dispose());
    }
    if (this.vc.length) {
      const mesh = new THREE.Mesh(mergeGeometries(this.vc)!, vertexMat(o.rough ?? 0.88));
      mesh.castShadow = o.cast ?? true;
      mesh.receiveShadow = o.receive ?? true;
      g.add(mesh);
      this.vc.forEach((x) => x.dispose());
    }
    return g;
  }

  /** 只要一个合并后的顶点着色几何体（用于 InstancedMesh） */
  geometry() {
    const geo = mergeGeometries(this.vc)!;
    this.vc.forEach((x) => x.dispose());
    return geo;
  }
}

/** 把多面体的顶点按位置推挤，得到不规则的树冠、岩石 */
export function lumpy(geo: THREE.BufferGeometry, amount: number, seed = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + (hash2(Math.round(v.x * 50) + seed, Math.round(v.y * 50) * 1.7 + Math.round(v.z * 50) * 0.37) - 0.5) * amount;
    v.multiplyScalar(k);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/* ---------- 树 ---------- */
export type TreeKind = 'broad' | 'conifer' | 'poplar' | 'bush' | 'autumn' | 'bare';

const LEAF: Record<TreeKind, number[]> = {
  broad: [0x4f7d43, 0x5c8a48, 0x46703c],
  conifer: [0x335f3f, 0x3b6a45, 0x2d5639],
  poplar: [0x5f8a45, 0x6a9450, 0x557e3f],
  bush: [0x5a8547, 0x648f4e],
  autumn: [0xc98d3a, 0xb8702f, 0xd9a441],
  bare: [0x6b5340],
};

const treeGeoCache = new Map<string, THREE.BufferGeometry>();

/** 单位高度的树几何体（含树干，顶点着色） */
export function treeGeometry(kind: TreeKind, variant = 0) {
  const key = `${kind}|${variant}`;
  const hit = treeGeoCache.get(key);
  if (hit) return hit;
  const b = new Builder();
  const trunk = 0x6e5136;
  const leaf = LEAF[kind];
  const pick = (i: number) => leaf[(((i + variant) % leaf.length) + leaf.length) % leaf.length];
  const seed = variant * 7.3 + 1;
  if (kind === 'conifer') {
    b.addColored(new THREE.CylinderGeometry(0.035, 0.06, 0.32, 6), trunk, [0, 0.16, 0], undefined, undefined, 0.1);
    const tiers = 4;
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1);
      const r = 0.34 - t * 0.2;
      const h = 0.36 - t * 0.08;
      const geo = lumpy(new THREE.ConeGeometry(r, h, 8, 1), 0.12, seed + i);
      b.addColored(geo, pick(i), [0, 0.38 + i * 0.17, 0], [0, i * 0.5, 0], undefined, 0.18, seed + i);
    }
  } else if (kind === 'poplar') {
    b.addColored(new THREE.CylinderGeometry(0.03, 0.05, 0.3, 6), trunk, [0, 0.15, 0], undefined, undefined, 0.1);
    const geo = lumpy(new THREE.IcosahedronGeometry(0.2, 1), 0.22, seed);
    b.addColored(geo, pick(0), [0, 0.62, 0], undefined, [1, 2.1, 1], 0.2, seed);
  } else if (kind === 'bush') {
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + variant;
      const geo = lumpy(new THREE.IcosahedronGeometry(0.16 + i * 0.02, 1), 0.25, seed + i);
      b.addColored(geo, pick(i), [Math.cos(a) * 0.1, 0.13 + i * 0.03, Math.sin(a) * 0.1], undefined, [1, 0.8, 1], 0.2, seed + i);
    }
  } else if (kind === 'bare') {
    b.addColored(new THREE.CylinderGeometry(0.03, 0.055, 0.6, 6), trunk, [0, 0.3, 0], undefined, undefined, 0.1);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + variant;
      b.addColored(
        new THREE.CylinderGeometry(0.008, 0.02, 0.32, 4),
        trunk,
        [Math.cos(a) * 0.08, 0.62, Math.sin(a) * 0.08],
        [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6],
        undefined,
        0.1,
      );
    }
  } else {
    b.addColored(new THREE.CylinderGeometry(0.035, 0.06, 0.42, 6), trunk, [0, 0.21, 0], undefined, undefined, 0.1);
    b.addColored(new THREE.CylinderGeometry(0.012, 0.022, 0.2, 4), trunk, [0.07, 0.42, 0], [0, 0, -0.6]);
    const blobs: [number, number, number, number][] = [
      [0, 0.62, 0, 0.27],
      [0.16, 0.56, 0.05, 0.19],
      [-0.14, 0.54, -0.06, 0.18],
      [0.02, 0.78, -0.04, 0.17],
      [-0.05, 0.6, 0.15, 0.15],
    ];
    blobs.forEach(([x, y, z, r], i) => {
      const geo = lumpy(new THREE.IcosahedronGeometry(r, 1), 0.2, seed + i);
      b.addColored(geo, pick(i), [x, y, z], undefined, [1, 0.88, 1], 0.2, seed + i);
    });
  }
  const geo = b.geometry();
  treeGeoCache.set(key, geo);
  return geo;
}

/** 单棵树（共享几何体） */
export function tree(kind: TreeKind, h = 1, variant = 0) {
  const m = new THREE.Mesh(treeGeometry(kind, variant), vertexMat(0.9));
  m.scale.setScalar(h);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** 大量树木用实例化网格，手机上也能撒满一片林子 */
export function forest(
  kind: TreeKind,
  spots: { x: number; y: number; z: number; s: number; r?: number }[],
  variant = 0,
) {
  const im = new THREE.InstancedMesh(treeGeometry(kind, variant), vertexMat(0.9), Math.max(1, spots.length));
  const m = new THREE.Matrix4();
  spots.forEach((p, i) => {
    m.compose(new THREE.Vector3(p.x, p.y, p.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, p.r ?? i * 1.7, 0)), new THREE.Vector3(p.s, p.s, p.s));
    im.setMatrixAt(i, m);
  });
  im.count = spots.length;
  im.castShadow = true;
  im.receiveShadow = true;
  im.userData.spots = spots;
  return im;
}

/* ---------- 房屋 ---------- */
export type HouseOpts = {
  w?: number;
  d?: number;
  floors?: number;
  floorH?: number;
  roof?: 'gable' | 'hip' | 'flat';
  wall?: number;
  roofColor?: number;
  trim?: number;
  chimney?: boolean;
  porch?: boolean;
  shutters?: number | null;
};

function hipRoofGeometry(w: number, d: number, h: number) {
  const hw = w / 2;
  const hd = d / 2;
  const r = Math.max(0, hw - hd);
  const v = [
    [-hw, 0, -hd],
    [hw, 0, -hd],
    [hw, 0, hd],
    [-hw, 0, hd],
    [-r, h, 0],
    [r, h, 0],
  ];
  const faces = [
    [3, 2, 5, 3, 5, 4],
    [1, 0, 4, 1, 4, 5],
    [2, 1, 5],
    [0, 3, 4],
    [0, 1, 2, 0, 2, 3],
  ];
  const pos: number[] = [];
  for (const f of faces) for (const i of f) pos.push(...v[i]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

function gableEndGeometry(w: number, h: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(w / 2, 0);
  s.lineTo(0, h);
  s.closePath();
  return new THREE.ShapeGeometry(s);
}

/** 一栋有屋檐、窗框、门廊的低层住宅 */
export function house(o: HouseOpts = {}) {
  const w = o.w ?? 1.2;
  const d = o.d ?? 0.95;
  const floors = o.floors ?? 1;
  const fh = o.floorH ?? 0.62;
  const wallH = floors * fh;
  const wall = mat(o.wall ?? 0xf1e4cc, { rough: 0.92 });
  const roofM = mat(o.roofColor ?? 0xa4593f, { rough: 0.75 });
  const trim = mat(o.trim ?? 0xfbf6ea, { rough: 0.7 });
  const stone = mat(0x9b9184, { rough: 0.95 });
  const glass = mat(0x6f98a3, { rough: 0.18, metal: 0.1, flat: false });
  const wood = mat(0x6e4f36, { rough: 0.8 });
  const b = new Builder();

  b.add(new THREE.BoxGeometry(w + 0.06, 0.08, d + 0.06), stone, [0, 0.04, 0]);
  b.add(new THREE.BoxGeometry(w, wallH, d), wall, [0, 0.08 + wallH / 2, 0]);
  if (floors > 1) b.add(new THREE.BoxGeometry(w + 0.03, 0.035, d + 0.03), trim, [0, 0.08 + fh, 0]);
  const top = 0.08 + wallH;
  b.add(new THREE.BoxGeometry(w + 0.04, 0.04, d + 0.04), trim, [0, top, 0]);

  const roofH = o.roof === 'flat' ? 0 : Math.min(0.55, d * 0.52);
  const oh = 0.1;
  if (o.roof === 'flat') {
    b.add(new THREE.BoxGeometry(w + 0.08, 0.08, d + 0.08), roofM, [0, top + 0.04, 0]);
  } else if (o.roof === 'hip') {
    b.add(hipRoofGeometry(w + oh * 2, d + oh * 2, roofH), roofM, [0, top + 0.02, 0]);
  } else {
    const run = d / 2 + oh;
    const slope = Math.hypot(run, roofH);
    const ang = Math.atan2(roofH, run);
    const thick = 0.05;
    for (const sgn of [-1, 1]) {
      b.add(
        new THREE.BoxGeometry(w + oh * 2, thick, slope),
        roofM,
        [0, top + roofH / 2 + 0.02, (sgn * run) / 2],
        [sgn * ang, 0, 0],
      );
    }
    b.add(new THREE.BoxGeometry(w + oh * 2 + 0.02, 0.05, 0.07), roofM, [0, top + roofH + 0.035, 0]);
    for (const sgn of [-1, 1]) {
      b.add(gableEndGeometry(d, roofH), wall, [(sgn * w) / 2, top, 0], [0, (sgn * Math.PI) / 2, 0]);
    }
  }

  // 门
  const doorW = Math.min(0.2, w * 0.17);
  const doorX = o.porch ? 0 : -w * 0.22;
  b.add(new THREE.BoxGeometry(doorW + 0.05, 0.38, 0.03), trim, [doorX, 0.08 + 0.19, d / 2 + 0.01]);
  b.add(new THREE.BoxGeometry(doorW, 0.34, 0.035), wood, [doorX, 0.08 + 0.17, d / 2 + 0.015]);
  b.add(new THREE.BoxGeometry(doorW + 0.12, 0.04, 0.12), stone, [doorX, 0.02, d / 2 + 0.07]);
  if (o.porch) {
    b.add(new THREE.BoxGeometry(doorW + 0.34, 0.03, 0.26), roofM, [doorX, 0.08 + 0.46, d / 2 + 0.13], [-0.25, 0, 0]);
    for (const sx of [-1, 1]) b.add(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 5), trim, [doorX + sx * (doorW / 2 + 0.14), 0.08 + 0.21, d / 2 + 0.24]);
  }

  // 窗
  const winW = 0.17;
  const winH = 0.2;
  const shutter = o.shutters === undefined ? 0x5f7a6a : o.shutters;
  for (let f = 0; f < floors; f++) {
    const cy = 0.08 + f * fh + fh * 0.56;
    const front: number[] = f === 0 ? [o.porch ? -w * 0.3 : w * 0.18, o.porch ? w * 0.3 : null].filter((x): x is number => x !== null) : [-w * 0.25, w * 0.25];
    if (f === 0 && !o.porch && w > 1.2) front.push(w * 0.38);
    for (const x of front) {
      b.add(new THREE.BoxGeometry(winW + 0.05, winH + 0.05, 0.03), trim, [x, cy, d / 2 + 0.01]);
      b.add(new THREE.BoxGeometry(winW, winH, 0.035), glass, [x, cy, d / 2 + 0.015]);
      b.add(new THREE.BoxGeometry(winW + 0.07, 0.025, 0.06), trim, [x, cy - winH / 2 - 0.03, d / 2 + 0.03]);
      if (shutter !== null) {
        const sm = mat(shutter, { rough: 0.8 });
        for (const sx of [-1, 1]) b.add(new THREE.BoxGeometry(0.06, winH + 0.02, 0.02), sm, [x + sx * (winW / 2 + 0.06), cy, d / 2 + 0.015]);
      }
    }
    for (const sx of [-1, 1]) {
      b.add(new THREE.BoxGeometry(0.03, winH + 0.05, winW + 0.05), trim, [(sx * w) / 2 + sx * 0.01, cy, 0]);
      b.add(new THREE.BoxGeometry(0.035, winH, winW), glass, [(sx * w) / 2 + sx * 0.015, cy, 0]);
    }
  }

  if (o.chimney !== false && o.roof !== 'flat') {
    const chim = mat(0x8c6650, { rough: 0.9 });
    b.add(new THREE.BoxGeometry(0.13, roofH * 0.9 + 0.12, 0.13), chim, [w * 0.28, top + roofH * 0.55, -d * 0.16]);
    b.add(new THREE.BoxGeometry(0.17, 0.04, 0.17), stone, [w * 0.28, top + roofH + 0.08, -d * 0.16]);
  }
  const g = b.build();
  g.userData.roofTop = top + roofH;
  g.userData.size = [w, d];
  g.traverse((m) => {
    const mesh = m as THREE.Mesh;
    if (mesh.isMesh && mesh.material === roofM) g.userData.roofMesh = mesh;
  });
  return g;
}

/** 屋顶积雪：沿用屋顶几何体，略微放大 */
export function snowOnRoof(h: THREE.Group) {
  const roof = h.userData.roofMesh as THREE.Mesh | undefined;
  if (!roof) return null;
  const s = new THREE.Mesh(roof.geometry, mat(0xf6f9f8, { rough: 0.95 }));
  s.scale.set(1.015, 1.02, 1.015);
  s.position.y = 0.025;
  s.castShadow = false;
  s.receiveShadow = true;
  s.visible = false;
  h.add(s);
  return s;
}

/* ---------- 楼房 ---------- */
const facadeCache = new Map<string, THREE.CanvasTexture>();

/** 立面贴图：窗格、窗台和少量亮灯 */
export function facadeTexture(seed: number, tone = '#e3d8c3', glassTone = '#6e97a1') {
  const key = `${seed}|${tone}|${glassTone}`;
  const hit = facadeCache.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = tone;
  g.fillRect(0, 0, 128, 128);
  const r = rng(seed);
  for (let y = 0; y < 4; y++) {
    g.fillStyle = 'rgba(0,0,0,.08)';
    g.fillRect(0, y * 32 + 29, 128, 3);
    for (let x = 0; x < 4; x++) {
      const lit = r() < 0.12;
      g.fillStyle = 'rgba(255,255,255,.55)';
      g.fillRect(x * 32 + 5, y * 32 + 5, 22, 20);
      g.fillStyle = lit ? '#f4dc9a' : glassTone;
      g.fillRect(x * 32 + 7, y * 32 + 7, 18, 16);
      g.fillStyle = 'rgba(255,255,255,.25)';
      g.fillRect(x * 32 + 7, y * 32 + 7, 18, 4);
      g.fillStyle = 'rgba(40,50,55,.25)';
      g.fillRect(x * 32 + 15, y * 32 + 7, 2, 16);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  facadeCache.set(key, tex);
  return tex;
}

function facadeMat(w: number, h: number, seed: number, tone: string) {
  const tex = facadeTexture(seed % 4, tone).clone();
  tex.needsUpdate = true;
  tex.repeat.set(Math.max(1, Math.round(w / 0.42)) / 4, Math.max(1, Math.round(h / 0.42)) / 4);
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, metalness: 0.02 });
}

/** 有裙楼、退台和屋顶设备的楼 */
export function tower(o: { w: number; d: number; h: number; seed?: number; tone?: string; podium?: boolean }) {
  const seed = o.seed ?? 1;
  const tone = o.tone ?? '#e3d8c3';
  const g = new THREE.Group();
  const roof = mat(0x8a8178, { rough: 0.9 });
  const trim = mat(0x6f665c, { rough: 0.8 });
  let base = 0;
  if (o.podium !== false) {
    const ph = 0.42;
    const pm = facadeMat(o.w + 0.3, ph, seed + 3, '#d9cbb2');
    const pod = new THREE.Mesh(new THREE.BoxGeometry(o.w + 0.3, ph, o.d + 0.3), [pm, pm, roof, roof, pm, pm]);
    pod.position.y = ph / 2;
    pod.castShadow = pod.receiveShadow = true;
    g.add(pod);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(o.w + 0.34, 0.04, 0.16), mat(0xc2714f, { rough: 0.7 }));
    awning.position.set(0, ph - 0.06, (o.d + 0.3) / 2 + 0.06);
    g.add(awning);
    base = ph;
  }
  const mainH = o.h * (o.h > 3 ? 0.78 : 1);
  const fm = facadeMat(o.w, mainH, seed, tone);
  const body = new THREE.Mesh(new THREE.BoxGeometry(o.w, mainH, o.d), [fm, fm, roof, roof, fm, fm]);
  body.position.y = base + mainH / 2;
  body.castShadow = body.receiveShadow = true;
  g.add(body);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(o.w + 0.06, 0.06, o.d + 0.06), trim);
  lip.position.y = base + mainH + 0.03;
  g.add(lip);
  let top = base + mainH + 0.06;
  if (o.h > 3) {
    const uh = o.h - mainH;
    const um = facadeMat(o.w * 0.7, uh, seed + 1, tone);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(o.w * 0.7, uh, o.d * 0.7), [um, um, roof, roof, um, um]);
    upper.position.y = top + uh / 2;
    upper.castShadow = upper.receiveShadow = true;
    g.add(upper);
    top += uh;
  }
  const unit = new THREE.Mesh(new THREE.BoxGeometry(o.w * 0.28, 0.16, o.d * 0.24), mat(0xb7b1a6, { rough: 0.6, metal: 0.2 }));
  unit.position.set(o.w * 0.12, top + 0.08, -o.d * 0.08);
  unit.castShadow = true;
  g.add(unit);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.18, 10), mat(0x9a948a, { rough: 0.5, metal: 0.3, flat: false }));
  tank.position.set(-o.w * 0.18, top + 0.09, o.d * 0.1);
  g.add(tank);
  g.userData.height = top;
  return g;
}

/* ---------- 水面 ---------- */
let waterNormal: THREE.CanvasTexture | null = null;
function waterNormalTex() {
  if (waterNormal) return waterNormal;
  const n = 128;
  const c = document.createElement('canvas');
  c.width = c.height = n;
  const g = c.getContext('2d')!;
  const img = g.createImageData(n, n);
  const h = (x: number, y: number) => fbm(x / 18, y / 18, 3) * 0.7 + fbm(x / 7 + 3, y / 7, 2) * 0.3;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const dx = h((x + 1) % n, y) - h((x - 1 + n) % n, y);
      const dy = h(x, (y + 1) % n) - h(x, (y - 1 + n) % n);
      const i = (y * n + x) * 4;
      img.data[i] = 128 + dx * 900;
      img.data[i + 1] = 128 + dy * 900;
      img.data[i + 2] = 255;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  waterNormal = new THREE.CanvasTexture(c);
  waterNormal.wrapS = waterNormal.wrapT = THREE.RepeatWrapping;
  return waterNormal;
}

/** 有细微波纹、能反射环境光的水面材质。返回 update(dt) 让波纹流动 */
export function waterMaterial(color = 0x6fa3a8, repeat = 3, opacity = 0.92) {
  const nm = waterNormalTex().clone();
  nm.needsUpdate = true;
  nm.repeat.set(repeat, repeat);
  const m = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.12,
    metalness: 0.05,
    normalMap: nm,
    normalScale: new THREE.Vector2(0.45, 0.45),
    transparent: opacity < 1,
    opacity,
  });
  return {
    material: m,
    update(dt: number, flow: [number, number] = [0.02, 0.01]) {
      nm.offset.x += dt * flow[0];
      nm.offset.y += dt * flow[1];
    },
  };
}

/** 沿曲线铺一条平的带子（小溪、小路） */
export function ribbon(pts: THREE.Vector3[], width: number, segs = 60) {
  const curve = new THREE.CatmullRomCurve3(pts);
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const side = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const p = curve.getPoint(t);
    side.crossVectors(curve.getTangent(t), up).normalize();
    const w = width * (0.75 + 0.25 * Math.sin(t * 9));
    pos.push(p.x + side.x * w * 0.5, p.y, p.z + side.z * w * 0.5, p.x - side.x * w * 0.5, p.y, p.z - side.z * w * 0.5);
    uv.push(0, t * segs * 0.1, 1, t * segs * 0.1);
    if (i < segs) {
      const a = i * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (g.attributes.normal.getY(0) < 0) {
    g.setIndex(idx.map((_, i) => idx[i - (i % 3) + [0, 2, 1][i % 3]]));
    g.computeVertexNormals();
  }
  return { geometry: g, curve };
}

/* ---------- 云 ---------- */
export function cloud(seed = 0, size = 1) {
  const b = new Builder();
  const r = rng(seed + 3);
  const n = 6;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1) - 0.5;
    const rad = (0.34 + r() * 0.2) * (1 - Math.abs(t) * 0.7);
    const geo = new THREE.IcosahedronGeometry(rad, 2);
    b.addColored(geo, 0xffffff, [t * 1.5, Math.max(0, 0.18 - Math.abs(t) * 0.3) + r() * 0.08, (r() - 0.5) * 0.35], undefined, [1, 0.82, 1], 0.04);
  }
  b.addColored(new THREE.CylinderGeometry(0.6, 0.62, 0.12, 14), 0xe8eef0, [0, -0.1, 0], undefined, [1.3, 1, 0.45], 0.02);
  const geo = b.geometry();
  const p = geo.attributes.position;
  const col = geo.attributes.color as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    const k = 0.84 + Math.min(1, Math.max(0, (y + 0.15) / 0.6)) * 0.16;
    col.setXYZ(i, col.getX(i) * k, col.getY(i) * k, col.getZ(i) * (k + 0.03));
  }
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, transparent: true, opacity: 0.97 }));
  m.scale.setScalar(size);
  m.castShadow = true;
  return m;
}

/* ---------- 街道与田园小件 ---------- */
export function fence(len: number, h = 0.16, color = 0xd8c6a2) {
  const b = new Builder();
  const m = mat(color, { rough: 0.85 });
  const n = Math.max(2, Math.round(len / 0.22));
  for (let i = 0; i <= n; i++) b.add(new THREE.BoxGeometry(0.025, h, 0.025), m, [-len / 2 + (i / n) * len, h / 2, 0]);
  b.add(new THREE.BoxGeometry(len, 0.018, 0.015), m, [0, h * 0.75, 0]);
  b.add(new THREE.BoxGeometry(len, 0.018, 0.015), m, [0, h * 0.35, 0]);
  return b.build({ cast: true });
}

export function lamp(h = 0.7) {
  const b = new Builder();
  const pole = mat(0x4f4a44, { rough: 0.5, metal: 0.4 });
  b.add(new THREE.CylinderGeometry(0.014, 0.02, h, 6), pole, [0, h / 2, 0]);
  b.add(new THREE.BoxGeometry(0.16, 0.014, 0.014), pole, [0.06, h, 0]);
  b.add(new THREE.BoxGeometry(0.07, 0.03, 0.05), mat(0xf6e2a8, { rough: 0.4 }), [0.13, h - 0.02, 0]);
  return b.build();
}

export function car(color = 0xc2714f) {
  const b = new Builder();
  const body = mat(color, { rough: 0.35, metal: 0.25 });
  const glass = mat(0x55707a, { rough: 0.15, metal: 0.2 });
  const tire = mat(0x2f2b28, { rough: 0.9 });
  b.add(new THREE.BoxGeometry(0.46, 0.11, 0.22), body, [0, 0.1, 0]);
  b.add(new THREE.BoxGeometry(0.26, 0.09, 0.2), glass, [-0.03, 0.2, 0]);
  b.add(new THREE.BoxGeometry(0.27, 0.02, 0.21), body, [-0.03, 0.25, 0]);
  for (const [x, z] of [
    [0.14, 0.11],
    [-0.14, 0.11],
    [0.14, -0.11],
    [-0.14, -0.11],
  ]) {
    b.add(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 10), tire, [x, 0.045, z], [Math.PI / 2, 0, 0]);
  }
  return b.build();
}

export function bridge(span: number, width = 0.7) {
  const b = new Builder();
  const deck = mat(0xcab79a, { rough: 0.9 });
  const rail = mat(0xa58f72, { rough: 0.85 });
  const arch = new THREE.TorusGeometry(span / 2, 0.06, 6, 16, Math.PI);
  b.add(arch, deck, [0, -span * 0.26, width / 2 - 0.04], [0, 0, 0], [1, 0.62, 1]);
  b.add(arch, deck, [0, -span * 0.26, -width / 2 + 0.04], [0, 0, 0], [1, 0.62, 1]);
  b.add(new THREE.BoxGeometry(span + 0.3, 0.06, width), deck, [0, 0.1, 0]);
  for (const sz of [-1, 1]) {
    b.add(new THREE.BoxGeometry(span + 0.3, 0.03, 0.03), rail, [0, 0.26, (sz * width) / 2]);
    const n = 6;
    for (let i = 0; i <= n; i++) b.add(new THREE.BoxGeometry(0.03, 0.16, 0.03), rail, [-span / 2 - 0.15 + (i / n) * (span + 0.3), 0.18, (sz * width) / 2]);
  }
  return b.build();
}

/** 农田里的作物行（实例化小锥体） */
export function cropRows(w: number, d: number, color: number, rows = 8, perRow = 14, h = 0.09) {
  const geo = new THREE.ConeGeometry(0.045, h, 5);
  geo.translate(0, h / 2, 0);
  const im = new THREE.InstancedMesh(geo, mat(color, { rough: 0.9 }), rows * perRow);
  const m = new THREE.Matrix4();
  let i = 0;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < perRow; k++) {
      const x = -w / 2 + ((k + 0.5) / perRow) * w;
      const z = -d / 2 + ((r + 0.5) / rows) * d;
      const s = 0.8 + hash2(r, k) * 0.45;
      m.compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion(), new THREE.Vector3(s, s, s));
      im.setMatrixAt(i++, m);
    }
  }
  im.castShadow = false;
  im.receiveShadow = true;
  return im;
}

/** 草丛与小石块 */
export function grassTufts(area: [number, number], n: number, seed = 1, color = 0x6d9150, avoid?: (x: number, z: number) => boolean) {
  const geo = new THREE.ConeGeometry(0.035, 0.1, 4);
  geo.translate(0, 0.05, 0);
  const im = new THREE.InstancedMesh(geo, mat(color, { rough: 1 }), n);
  const r = rng(seed);
  const m = new THREE.Matrix4();
  let k = 0;
  for (let i = 0; i < n * 3 && k < n; i++) {
    const x = (r() - 0.5) * area[0];
    const z = (r() - 0.5) * area[1];
    if (avoid && avoid(x, z)) continue;
    const s = 0.6 + r() * 0.9;
    m.compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, r() * 6, (r() - 0.5) * 0.3)), new THREE.Vector3(s, s, s));
    im.setMatrixAt(k++, m);
  }
  im.count = k;
  return im;
}

export function rock(size = 0.2, seed = 0, color = 0x948a7c) {
  const geo = lumpy(new THREE.DodecahedronGeometry(size, 0), 0.4, seed);
  geo.scale(1, 0.62, 1);
  const m = new THREE.Mesh(geo, mat(color, { rough: 0.95 }));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/* ---------- 天体与航天器 ---------- */
/** 程序化行星贴图：岩质行星带陨坑、气态行星带条纹 */
export function planetTexture(kind: 'rock' | 'gas' | 'ice' | 'desert' | 'lava', base: number, seed = 1) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d')!;
  const col = new THREE.Color(base);
  g.fillStyle = `#${col.getHexString()}`;
  g.fillRect(0, 0, 512, 256);
  const r = rng(seed * 17 + 5);
  if (kind === 'gas' || kind === 'ice') {
    // 纬向条纹：风带
    const bands = kind === 'gas' ? 16 : 8;
    for (let i = 0; i < bands; i++) {
      const y = (i / bands) * 256;
      const h = 256 / bands + 4;
      const k = (r() - 0.5) * (kind === 'gas' ? 0.34 : 0.14);
      g.fillStyle = shade(col, k);
      g.globalAlpha = kind === 'gas' ? 0.85 : 0.5;
      g.fillRect(0, y, 512, h);
      // 条纹边缘做出波动
      g.globalAlpha = 0.35;
      for (let x = 0; x < 512; x += 8) {
        const w = Math.sin(x / 40 + i) * 3 + (r() - 0.5) * 3;
        g.fillRect(x, y + w, 8, 3);
      }
    }
    g.globalAlpha = 1;
    if (kind === 'gas') {
      // 大红斑式风暴
      g.fillStyle = shade(col, -0.22);
      g.beginPath();
      g.ellipse(330, 168, 34, 15, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = shade(col, 0.12);
      g.beginPath();
      g.ellipse(330, 168, 20, 8, 0, 0, Math.PI * 2);
      g.fill();
    }
  } else {
    // 斑驳地表
    for (let i = 0; i < 160; i++) {
      const x = r() * 512;
      const y = r() * 256;
      const rad = 6 + r() * 34;
      g.fillStyle = shade(col, (r() - 0.5) * 0.3);
      g.globalAlpha = 0.28;
      g.beginPath();
      g.ellipse(x, y, rad, rad * (0.4 + r() * 0.5), r() * 3, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
    // 陨坑：暗环 + 亮边
    const n = kind === 'rock' ? 46 : kind === 'lava' ? 10 : 22;
    for (let i = 0; i < n; i++) {
      const x = r() * 512;
      const y = 26 + r() * 204;
      const rad = 3 + r() * 12;
      g.fillStyle = shade(col, -0.2);
      g.globalAlpha = 0.55;
      g.beginPath();
      g.ellipse(x, y, rad, rad * 0.7, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = shade(col, 0.22);
      g.lineWidth = 1.2;
      g.globalAlpha = 0.6;
      g.beginPath();
      g.ellipse(x, y - rad * 0.12, rad, rad * 0.66, 0, Math.PI, Math.PI * 2);
      g.stroke();
    }
    g.globalAlpha = 1;
    if (kind === 'desert' || kind === 'lava') {
      // 极冠
      g.fillStyle = kind === 'lava' ? 'rgba(255,240,225,.75)' : 'rgba(250,250,246,.85)';
      g.fillRect(0, 0, 512, 16);
      g.fillRect(0, 240, 512, 16);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function shade(col: THREE.Color, k: number) {
  const c = col.clone();
  if (k >= 0) c.lerp(new THREE.Color(0xffffff), k);
  else c.lerp(new THREE.Color(0x2a241c), -k);
  return `#${c.getHexString()}`;
}

/** 月面：环形山贴图 */
export function moonTexture(seed = 3) {
  return planetTexture('rock', 0xd6d2c8, seed);
}

/** 行星环（带缝隙的同心环） */
export function ringGeometry(inner: number, outer: number, tilt = 0.42) {
  const seg = 64;
  const pos: number[] = [];
  const col: number[] = [];
  const bands = 5;
  const c = new THREE.Color();
  for (let b = 0; b < bands; b++) {
    const r0 = inner + ((outer - inner) * b) / bands;
    const r1 = inner + ((outer - inner) * (b + 0.86)) / bands;
    c.setHex(0xe9dcb9).lerp(new THREE.Color(0xbfae8a), (b % 2) * 0.5);
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const p = [
        [r0, a0],
        [r1, a0],
        [r1, a1],
        [r0, a0],
        [r1, a1],
        [r0, a1],
      ];
      for (const [r, a] of p) {
        pos.push(Math.cos(a) * r, Math.sin(a) * r * Math.cos(tilt), Math.sin(a) * r * Math.sin(tilt));
        col.push(c.r, c.g, c.b);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/** 人造卫星：舱体 + 太阳能帆板 + 天线 */
export function satellite(o: { scale?: number; panel?: number } = {}) {
  const b = new Builder();
  const body = mat(0xd9d3c6, { rough: 0.45, metal: 0.5 });
  const gold = mat(0xd9a441, { rough: 0.4, metal: 0.6 });
  const panel = mat(o.panel ?? 0x3f6f9a, { rough: 0.25, metal: 0.55, flat: false });
  const dark = mat(0x4a4640, { rough: 0.6, metal: 0.4 });
  b.add(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 8), body, [0, 0, 0], [0, 0, Math.PI / 2]);
  b.add(new THREE.CylinderGeometry(0.115, 0.115, 0.06, 8), gold, [0.08, 0, 0], [0, 0, Math.PI / 2]);
  b.add(new THREE.CylinderGeometry(0.05, 0.075, 0.08, 8), dark, [-0.15, 0, 0], [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) {
    b.add(new THREE.BoxGeometry(0.02, 0.34, 0.14), panel, [0, s * 0.31, 0]);
    b.add(new THREE.BoxGeometry(0.025, 0.02, 0.16), dark, [0, s * 0.14, 0]);
    // 帆板分格
    for (let i = 0; i < 3; i++) b.add(new THREE.BoxGeometry(0.022, 0.006, 0.145), dark, [0, s * (0.2 + i * 0.11), 0]);
  }
  b.add(new THREE.CylinderGeometry(0.006, 0.006, 0.16, 5), dark, [0.12, 0.06, 0.06], [0.5, 0, -0.5]);
  b.add(new THREE.SphereGeometry(0.03, 8, 6), gold, [0.18, 0.11, 0.1]);
  const g = b.build({ rough: 0.5 });
  g.scale.setScalar(o.scale ?? 1);
  return g;
}

/** 运载火箭：级间 + 整流罩 + 尾翼 */
export function rocket(o: { scale?: number; color?: number } = {}) {
  const b = new Builder();
  const white = mat(0xf4f1e8, { rough: 0.55 });
  const accent = mat(o.color ?? 0xc2714f, { rough: 0.55 });
  const dark = mat(0x4a4640, { rough: 0.6, metal: 0.3 });
  b.add(new THREE.CylinderGeometry(0.085, 0.085, 0.5, 10), white, [0, 0.3, 0]);
  b.add(new THREE.CylinderGeometry(0.088, 0.088, 0.05, 10), accent, [0, 0.33, 0]);
  b.add(new THREE.CylinderGeometry(0.095, 0.085, 0.05, 10), dark, [0, 0.06, 0]);
  b.add(new THREE.CylinderGeometry(0.055, 0.085, 0.1, 10), white, [0, 0.6, 0]);
  b.add(new THREE.ConeGeometry(0.055, 0.16, 10), accent, [0, 0.73, 0]);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    b.add(new THREE.BoxGeometry(0.012, 0.14, 0.09), accent, [Math.cos(a) * 0.11, 0.09, Math.sin(a) * 0.11], [0, -a, 0]);
    b.add(new THREE.CylinderGeometry(0.02, 0.03, 0.05, 6), dark, [Math.cos(a + 0.78) * 0.05, 0.01, Math.sin(a + 0.78) * 0.05]);
  }
  const g = b.build({ rough: 0.55 });
  g.scale.setScalar(o.scale ?? 1);
  return g;
}

/** 空间站：核心舱 + 两个实验舱 + 桁架帆板 */
export function spaceStation(scale = 1) {
  const b = new Builder();
  const hull = mat(0xe8e3d6, { rough: 0.5, metal: 0.35 });
  const gold = mat(0xd9a441, { rough: 0.4, metal: 0.6 });
  const panel = mat(0x3f6f9a, { rough: 0.25, metal: 0.55, flat: false });
  const dark = mat(0x55504a, { rough: 0.6, metal: 0.4 });
  b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 10), hull, [0, 0, 0], [0, 0, Math.PI / 2]);
  b.add(new THREE.CylinderGeometry(0.095, 0.095, 0.07, 10), gold, [0.12, 0, 0], [0, 0, Math.PI / 2]);
  b.add(new THREE.SphereGeometry(0.09, 10, 8), hull, [0.25, 0, 0]);
  b.add(new THREE.CylinderGeometry(0.07, 0.07, 0.36, 10), hull, [0, 0, 0.22], [Math.PI / 2, 0, 0]);
  b.add(new THREE.CylinderGeometry(0.07, 0.07, 0.36, 10), hull, [0, 0, -0.22], [Math.PI / 2, 0, 0]);
  b.add(new THREE.SphereGeometry(0.07, 10, 8), gold, [0, 0, 0.4]);
  b.add(new THREE.SphereGeometry(0.07, 10, 8), gold, [0, 0, -0.4]);
  // 桁架与帆板
  b.add(new THREE.BoxGeometry(0.03, 0.03, 1.3), dark, [0, 0.02, 0]);
  for (const s of [-1, 1]) {
    b.add(new THREE.BoxGeometry(0.16, 0.012, 0.34), panel, [0, 0.02, s * 0.52]);
    b.add(new THREE.BoxGeometry(0.16, 0.012, 0.34), panel, [0, 0.02, s * 0.2]);
    for (let i = 0; i < 3; i++) b.add(new THREE.BoxGeometry(0.165, 0.014, 0.008), dark, [0, 0.02, s * (0.36 + i * 0.11)]);
  }
  const g = b.build({ rough: 0.5 });
  g.scale.setScalar(scale);
  return g;
}

/** 嫦娥式着陆器 + 月球车 */
export function lander(scale = 1) {
  const b = new Builder();
  const gold = mat(0xd9a441, { rough: 0.4, metal: 0.6 });
  const dark = mat(0x55504a, { rough: 0.6, metal: 0.4 });
  const panel = mat(0x3f6f9a, { rough: 0.25, metal: 0.55, flat: false });
  b.add(new THREE.BoxGeometry(0.2, 0.14, 0.2), gold, [0, 0.14, 0]);
  b.add(new THREE.BoxGeometry(0.46, 0.012, 0.12), panel, [0, 0.22, 0]);
  for (const [x, z] of [
    [0.13, 0.13],
    [-0.13, 0.13],
    [0.13, -0.13],
    [-0.13, -0.13],
  ]) {
    b.add(new THREE.CylinderGeometry(0.008, 0.008, 0.16, 5), dark, [x * 1.25, 0.08, z * 1.25], [z * 1.4, 0, -x * 1.4]);
    b.add(new THREE.CylinderGeometry(0.035, 0.035, 0.012, 8), dark, [x * 1.6, 0.006, z * 1.6]);
  }
  // 月球车
  b.add(new THREE.BoxGeometry(0.1, 0.04, 0.07), gold, [0.32, 0.05, 0.16]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(new THREE.CylinderGeometry(0.022, 0.022, 0.014, 8), dark, [0.32 + sx * 0.04, 0.022, 0.16 + sz * 0.045], [Math.PI / 2, 0, 0]);
  b.add(new THREE.BoxGeometry(0.07, 0.01, 0.05), panel, [0.32, 0.085, 0.16], [0.4, 0, 0]);
  const g = b.build({ rough: 0.5 });
  g.scale.setScalar(scale);
  return g;
}

/** 潜艇（海底地形剖面里可拖动） */
export function submarine(scale = 1) {
  const b = new Builder();
  const hull = mat(0x2f4f5a, { rough: 0.45, metal: 0.3 });
  const accent = mat(0xd9a441, { rough: 0.5 });
  const glass = mat(0x9fd0d6, { rough: 0.15, metal: 0.2, flat: false });
  b.add(new THREE.CapsuleGeometry(0.12, 0.5, 6, 12), hull, [0, 0, 0], [0, 0, Math.PI / 2]);
  b.add(new THREE.BoxGeometry(0.16, 0.1, 0.09), hull, [0.04, 0.15, 0]);
  b.add(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 6), accent, [0.06, 0.25, 0]);
  b.add(new THREE.BoxGeometry(0.1, 0.12, 0.012), accent, [-0.36, 0.02, 0]);
  b.add(new THREE.BoxGeometry(0.1, 0.012, 0.2), accent, [-0.36, 0, 0]);
  for (const x of [-0.2, 0, 0.2]) b.add(new THREE.SphereGeometry(0.035, 8, 6), glass, [x, 0.03, 0.115]);
  b.add(new THREE.TorusGeometry(0.2, 0.012, 6, 18), accent, [0.28, 0, 0], [0, Math.PI / 2, 0]);
  const g = b.build({ rough: 0.45 });
  g.scale.setScalar(scale);
  return g;
}

/** 货轮：船体 + 集装箱 + 烟囱 */
export function cargoShip(scale = 1, hullColor = 0x2f5d6b) {
  const b = new Builder();
  const hull = mat(hullColor, { rough: 0.6 });
  const deck = mat(0xcdbfa6, { rough: 0.85 });
  const white = mat(0xf4f1e8, { rough: 0.6 });
  const boxCols = [0xc2714f, 0x3f7f78, 0xd9a441, 0x7d8f9c];
  // 船体：挤出带尖头的轮廓
  const s = new THREE.Shape();
  s.moveTo(-0.5, -0.11);
  s.lineTo(0.36, -0.11);
  s.lineTo(0.52, 0);
  s.lineTo(0.36, 0.11);
  s.lineTo(-0.5, 0.11);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.13, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -0.13, 0);
  b.add(geo, hull, [0, 0.06, 0]);
  b.add(new THREE.BoxGeometry(0.94, 0.012, 0.2), deck, [-0.03, 0.066, 0]);
  b.add(new THREE.BoxGeometry(0.14, 0.16, 0.16), white, [-0.38, 0.15, 0]);
  b.add(new THREE.BoxGeometry(0.05, 0.07, 0.05), mat(0xc2714f, { rough: 0.6 }), [-0.42, 0.26, 0]);
  let k = 0;
  for (let x = -0.22; x <= 0.26; x += 0.13) {
    for (let z = -0.06; z <= 0.061; z += 0.06) {
      for (let y = 0; y < 2; y++) {
        b.add(new THREE.BoxGeometry(0.11, 0.05, 0.05), mat(boxCols[k++ % boxCols.length], { rough: 0.7 }), [x, 0.097 + y * 0.052, z]);
      }
    }
  }
  const g = b.build({ rough: 0.6 });
  g.scale.setScalar(scale);
  return g;
}

/** 风力发电机：塔筒 + 机舱 + 三片桨叶（返回 rotor 便于旋转） */
export function windTurbine(h = 1.2) {
  const b = new Builder();
  const white = mat(0xf4f1e8, { rough: 0.5 });
  b.add(new THREE.CylinderGeometry(0.022, 0.04, h, 8), white, [0, h / 2, 0]);
  b.add(new THREE.BoxGeometry(0.14, 0.05, 0.06), white, [0.01, h + 0.01, 0]);
  const tower = b.build();
  const r = new Builder();
  const blade = h * 0.42;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    r.add(new THREE.BoxGeometry(blade, h * 0.035, 0.01), white, [Math.cos(a) * blade * 0.5, Math.sin(a) * blade * 0.5, 0], [0, 0, a]);
  }
  r.add(new THREE.ConeGeometry(h * 0.03, h * 0.06, 8), white, [0, 0, 0.02], [Math.PI / 2, 0, 0]);
  const rotor = r.build();
  rotor.position.set(0.085, h + 0.01, 0);
  tower.add(rotor);
  tower.userData.rotor = rotor;
  return tower;
}

/** 人物剪影（人口、聚落一节用） */
export function figure(color = 0x2f6f6a, h = 0.3) {
  const b = new Builder();
  const m = mat(color, { rough: 0.8 });
  b.add(new THREE.CylinderGeometry(0.035, 0.05, h * 0.5, 6), m, [0, h * 0.25, 0]);
  b.add(new THREE.SphereGeometry(h * 0.14, 8, 6), m, [0, h * 0.62, 0]);
  return b.build({ cast: true });
}
