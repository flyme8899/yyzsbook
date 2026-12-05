import * as THREE from 'three';
import { el } from '../core/dom';
import { createCanvas, drawGraticule, drawLand, equirect, roundRectPath } from '../core/canvasKit';
import { Builder, fbm, forest, house, mat, ribbon, ridged, rng, rock, waterMaterial, type TreeKind } from '../core/models';
import { createStage, matte, textSprite } from '../core/threeKit';
import type { Section } from '../data/types';
import { note, readout, segmented, slider } from '../ui/kit';
import { caption, cleanup, hoverable, pick, ripple, setFont, toast } from './helpers';

const LANDFORMS = [
  { key: '山地', h: '海拔较高（多在 500 米以上），峰峦起伏、坡度较陡，相对高度大。', ex: '喜马拉雅山脉、落基山脉' },
  { key: '高原', h: '海拔较高（多在 500 米以上），顶面较平坦，边缘陡峻，面积广大。', ex: '青藏高原、巴西高原' },
  { key: '丘陵', h: '海拔较低（一般在 500 米以下），起伏和缓，坡度和缓。', ex: '东南丘陵' },
  { key: '平原', h: '海拔很低（一般在 200 米以下），地面平坦广阔。', ex: '亚马孙平原、东北平原' },
  { key: '盆地', h: '四周高、中间低，周围常有山地或高原环绕。', ex: '四川盆地、刚果盆地' },
];

const SEA = [
  { name: '大陆架', depth: -180, d: '大陆向海洋自然延伸的部分，水深一般不超过 200 米，渔业资源丰富。' },
  { name: '大陆坡', depth: -1600, d: '大陆架外缘坡度明显变陡的斜坡。' },
  { name: '海沟', depth: -8800, d: '海底狭长而深凹的凹地，是海洋最深的地方。' },
  { name: '洋盆', depth: -4600, d: '海洋底部广阔的盆地，地形相对平坦。' },
  { name: '洋中脊', depth: -2600, d: '大洋中部绵延的海底山脉，板块在这里张裂。' },
];

const TW = 2.85;
const TD = 2.25;

/** 垂直方向缓和夸张：低处也能看清，高低次序仍与海拔一致 */
function yOf(m: number) {
  return Math.pow(Math.max(0, m) / 4600, 0.55) * 3.05;
}
const Y0 = yOf(30);
function yPlace(m: number) {
  return Math.max(0, yOf(m) - Y0);
}

function sstep(x: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

const uv = (x: number, z: number) => [x / (TW / 2), z / (TD / 2)];

function mountainMeters(x: number, z: number) {
  const [u, v] = uv(x, z);
  const rv = v - 0.2 * Math.sin(u * 1.9 + 0.4);
  const mass = Math.exp(-rv * rv * 3.4) * (1 - 0.32 * u * u);
  const peaks = ridged(x * 1.5 + 3.1, z * 1.5 + 0.7, 5);
  const spurs = ridged(x * 3.4 + 9, z * 3.4, 3);
  const m = 660 + 4000 * mass * (0.32 + 0.85 * peaks) + 520 * spurs * mass;
  return Math.min(4850, m);
}

function plateauMeters(x: number, z: number) {
  const [u, v] = uv(x, z);
  const th = Math.atan2(v, u);
  const rr = Math.hypot(u / 0.84, v / 0.8);
  const rim = 1 + 0.07 * Math.sin(th * 5 + 1.2) + (fbm(Math.cos(th) * 2 + 5, Math.sin(th) * 2 + 5, 3) - 0.5) * 0.22;
  const t = sstep(rr, rim - 0.05, rim + 0.2);
  const gully = ridged(x * 4 + 2, z * 4, 2);
  const top = 3200 + (fbm(x * 1.4, z * 1.4, 4) - 0.5) * 320;
  const apron = 620 + 520 * (1 - sstep(rr, rim, rim + 0.6)) - gully * 140 * t;
  return top * (1 - t) + apron * t;
}

function hillMeters(x: number, z: number) {
  const n = Math.min(1, Math.max(0, (fbm(x * 1.25 + 7, z * 1.25 + 2, 4) - 0.28) / 0.46));
  return 70 + 370 * Math.pow(n, 1.15);
}

function riverZ(x: number) {
  return Math.sin(((x + 1.35) / 2.7) * Math.PI * 2) * 0.38;
}

function plainMeters(x: number, z: number) {
  const d = Math.abs(z - riverZ(x));
  const base = 44 + 10 * fbm(x * 1.2, z * 1.2, 3) + x * 2;
  return d < 0.16 ? base - 14 * (1 - d / 0.16) : base;
}

function basinMeters(x: number, z: number) {
  const [u, v] = uv(x, z);
  const rr = Math.hypot(u / 0.96, v / 0.92);
  const floor = 330 + 90 * fbm(x * 1.6, z * 1.6, 3);
  const ring = Math.exp(-((rr - 0.76) ** 2) / 0.032);
  const crest = floor + ring * (1150 + 900 * ridged(x * 2.2 + 4, z * 2.2, 4));
  const outer = rr > 0.76 ? 560 + 1100 * (1 - sstep(rr, 0.76, 1.35)) : 0;
  return Math.max(crest, outer);
}

const HEIGHT: Record<string, (x: number, z: number) => number> = {
  山地: mountainMeters,
  高原: plateauMeters,
  丘陵: hillMeters,
  平原: plainMeters,
  盆地: basinMeters,
};

type RGB = [number, number, number];
const hex = (h: number): RGB => {
  const c = new THREE.Color(h);
  return [c.r, c.g, c.b];
};
const ELEV: [number, RGB][] = [
  [0, hex(0x5c8c48)],
  [200, hex(0x76a052)],
  [500, hex(0x93a35a)],
  [1000, hex(0xa69a62)],
  [2000, hex(0x9a7e5c)],
  [3000, hex(0x86705c)],
];
const ROCK = hex(0x857668);
const SNOW = hex(0xf1f5f4);
const MEADOW = hex(0xb4a768);
const FIELD = [hex(0x8db152), hex(0xc6b85e), hex(0x6f9a48), hex(0xb3a95a)];

function mix(a: RGB, b: RGB, t: number): RGB {
  const k = Math.min(1, Math.max(0, t));
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

function elevColor(m: number): RGB {
  for (let i = ELEV.length - 1; i >= 0; i--) {
    if (m >= ELEV[i][0]) {
      const nxt = ELEV[i + 1];
      if (!nxt) return ELEV[i][1];
      return mix(ELEV[i][1], nxt[1], (m - ELEV[i][0]) / (nxt[0] - ELEV[i][0]));
    }
  }
  return ELEV[0][1];
}

function colorAt(key: string, meters: number, slope: number, x: number, z: number): RGB {
  const n = fbm(x * 4 + 11, z * 4, 2);
  let c: RGB;
  if (key === '平原') {
    const cell = Math.floor((x + 2) * 3.2) * 7 + Math.floor((z + 2) * 2.4) * 3;
    c = FIELD[((cell % 4) + 4) % 4];
    if (Math.abs(z - riverZ(x)) < 0.26) c = hex(0x6a9a4c);
  } else if (key === '高原' && meters > 2900 && slope < 0.35) {
    c = mix(MEADOW, hex(0xa39c66), n);
  } else {
    c = elevColor(meters);
    if (meters > 3500) c = mix(c, SNOW, sstep(meters, 3500, 3900) * (1 - sstep(slope, 0.55, 0.8)));
  }
  if (key !== '平原') c = mix(c, ROCK, sstep(slope, 0.42, 0.72) * (meters > 3500 ? 0.6 : 1));
  const k = 0.9 + n * 0.18;
  return [c[0] * k, c[1] * k, c[2] * k];
}

let strataTex: THREE.CanvasTexture | null = null;
function strataTexture() {
  if (strataTex) return strataTex;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const g = c.getContext('2d')!;
  const bands = ['#b89a6e', '#a88759', '#c7aa7a', '#987650', '#b3926a', '#8f7050', '#c0a072', '#a3845c'];
  let y = 0;
  let i = 0;
  while (y < 256) {
    const h = 14 + ((i * 37) % 23);
    g.fillStyle = bands[i % bands.length];
    g.fillRect(0, y, 64, h);
    g.fillStyle = 'rgba(60,40,20,.18)';
    g.fillRect(0, y + h - 1.5, 64, 1.5);
    for (let k = 0; k < 8; k++) {
      g.fillStyle = `rgba(${k % 2 ? '255,245,225' : '70,50,30'},.08)`;
      g.fillRect((k * 23 + i * 11) % 64, y + ((k * 5) % h), 10, 2);
    }
    y += h;
    i++;
  }
  strataTex = new THREE.CanvasTexture(c);
  strataTex.colorSpace = THREE.SRGBColorSpace;
  strataTex.wrapS = strataTex.wrapT = THREE.RepeatWrapping;
  return strataTex;
}

/** 模型四周的剖面墙：能看到地层，也让高低一眼可比 */
function buildWalls(heightAt: (x: number, z: number) => number, sx: number, sz: number) {
  const pos: number[] = [];
  const uvs: number[] = [];
  let run = 0;
  const edge = (pts: [number, number][]) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i];
      const [x1, z1] = pts[i + 1];
      const y0 = yPlace(heightAt(x0, z0));
      const y1 = yPlace(heightAt(x1, z1));
      const d = Math.hypot(x1 - x0, z1 - z0);
      const u0 = run / 0.6;
      const u1 = (run + d) / 0.6;
      run += d;
      const vy = (y: number) => y / 1.6;
      pos.push(x0, 0, z0, x1, 0, z1, x1, y1, z1, x0, 0, z0, x1, y1, z1, x0, y0, z0);
      uvs.push(u0, 0, u1, 0, u1, vy(y1), u0, 0, u1, vy(y1), u0, vy(y0));
    }
  };
  const hx = TW / 2;
  const hz = TD / 2;
  const line = (a: [number, number], b: [number, number], n: number) =>
    Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n] as [number, number]);
  edge(line([-hx, hz], [hx, hz], sx));
  edge(line([hx, hz], [hx, -hz], sz));
  edge(line([hx, -hz], [-hx, -hz], sx));
  edge(line([-hx, -hz], [-hx, hz], sz));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: strataTexture(), roughness: 0.95, side: THREE.DoubleSide }));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function buildTerrain(key: string) {
  const heightAt = HEIGHT[key];
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const sx = small ? 56 : 76;
  const sz = small ? 44 : 60;
  const geo = new THREE.PlaneGeometry(TW, TD, sx, sz);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const meters = new Float32Array(pos.count);
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const m = heightAt(x, z);
    meters[i] = m;
    const e = Math.max(Math.abs(x) / (TW * 0.5), Math.abs(z) / (TD * 0.5));
    if (e < 0.78) {
      if (m < min) min = m;
      if (m > max) max = m;
    }
    pos.setY(i, yPlace(m));
  }
  geo.setAttribute('meters', new THREE.BufferAttribute(meters, 1));
  const solid = geo.toNonIndexed();
  geo.dispose();
  const p = solid.attributes.position;
  const met = solid.getAttribute('meters') as THREE.BufferAttribute;
  const base = new Float32Array(p.count * 3);
  const cols = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 3) {
    const ax = p.getX(i + 1) - p.getX(i);
    const ay = p.getY(i + 1) - p.getY(i);
    const az = p.getZ(i + 1) - p.getZ(i);
    const bx = p.getX(i + 2) - p.getX(i);
    const by = p.getY(i + 2) - p.getY(i);
    const bz = p.getZ(i + 2) - p.getZ(i);
    const nx = ay * bz - az * by;
    const ny = az * bx - ax * bz;
    const nz = ax * by - ay * bx;
    const len = Math.hypot(nx, ny, nz) || 1;
    const slope = 1 - Math.abs(ny / len);
    const mx = (met.getX(i) + met.getX(i + 1) + met.getX(i + 2)) / 3;
    const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3;
    const cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
    const [r, g, b] = colorAt(key, mx, slope, cx, cz);
    for (let k = 0; k < 3; k++) {
      base[(i + k) * 3] = cols[(i + k) * 3] = r;
      base[(i + k) * 3 + 1] = cols[(i + k) * 3 + 1] = g;
      base[(i + k) * 3 + 2] = cols[(i + k) * 3 + 2] = b;
    }
  }
  solid.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const mesh = new THREE.Mesh(
    solid,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.02, flatShading: true }),
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const walls = buildWalls(heightAt, sx, sz);
  return { mesh, walls, base, min, max };
}

type Spot = { x: number; y: number; z: number; s: number; m: number };

/** 按海拔和坡度撒树：只在合适的高度带、坡度不太陡的地方 */
function scatter(key: string, n: number, lo: number, hi: number, seed: number, scale: [number, number], maxSlope = 0.5) {
  const r = rng(seed);
  const h = HEIGHT[key];
  const out: Spot[] = [];
  for (let i = 0; i < n * 8 && out.length < n; i++) {
    const x = (r() - 0.5) * (TW - 0.24);
    const z = (r() - 0.5) * (TD - 0.24);
    const m = h(x, z);
    if (m < lo || m > hi) continue;
    const dx = yPlace(h(x + 0.04, z)) - yPlace(h(x - 0.04, z));
    const dz = yPlace(h(x, z + 0.04)) - yPlace(h(x, z - 0.04));
    if (Math.hypot(dx, dz) / 0.08 > maxSlope * 2) continue;
    if (key === '平原' && Math.abs(z - riverZ(x)) < 0.2) continue;
    out.push({ x, y: yPlace(m) - 0.01, z, s: scale[0] + r() * (scale[1] - scale[0]), m });
  }
  return out;
}

type Flora = { mesh: THREE.InstancedMesh; spots: Spot[] };

function plant(g: THREE.Group, kind: TreeKind, spots: Spot[], variant: number, floras: Flora[]) {
  if (!spots.length) return;
  const mesh = forest(kind, spots, variant);
  g.add(mesh);
  floras.push({ mesh, spots });
}

function relation(key: string, min: number, max: number, level: number) {
  if (level <= min + 30) return `${key}整体高出`;
  if (level >= max - 40) return `${key}基本淹没`;
  if (key === '高原') return '高原顶面仍高出';
  if (key === '盆地') return '盆地底部进水';
  if (key === '山地' && level < max - 800) return '山地只淹到山麓';
  if (key === '丘陵') return '丘陵被切到半坡';
  return `${key}正被切开`;
}

type Built = {
  key: string;
  group: THREE.Group;
  label: THREE.Sprite;
  mesh: THREE.Mesh;
  walls: THREE.Mesh;
  base: Float32Array;
  min: number;
  max: number;
  floras: Flora[];
  props: { obj: THREE.Object3D; m: number }[];
};

function tintTerrain(b: Built, on: boolean) {
  const c = on ? 0xffffff : 0xb7b0a4;
  (b.mesh.material as THREE.MeshStandardMaterial).color.set(c);
  (b.walls.material as THREE.MeshStandardMaterial).color.set(c);
}

const _mx = new THREE.Matrix4();
const _q0 = new THREE.Quaternion();
const _v0 = new THREE.Vector3();
const _s0 = new THREE.Vector3();

function flood(built: Built, level: number) {
  const col = built.mesh.geometry.getAttribute('color') as THREE.BufferAttribute;
  const met = built.mesh.geometry.getAttribute('meters') as THREE.BufferAttribute;
  const arr = col.array as Float32Array;
  for (let i = 0; i < met.count; i++) {
    const m = met.getX(i);
    const br = built.base[i * 3];
    const bg = built.base[i * 3 + 1];
    const bb = built.base[i * 3 + 2];
    if (m < level - 15) {
      const depth = Math.min(1, (level - m) / 900);
      arr[i * 3] = br * (0.45 - 0.2 * depth) + 0.15 * depth;
      arr[i * 3 + 1] = bg * (0.62 - 0.15 * depth) + 0.38 * depth;
      arr[i * 3 + 2] = bb * 0.45 + 0.32 + 0.18 * depth;
    } else {
      arr[i * 3] = br;
      arr[i * 3 + 1] = bg;
      arr[i * 3 + 2] = bb;
    }
  }
  col.needsUpdate = true;
  for (const f of built.floras) {
    f.spots.forEach((s, i) => {
      const k = s.m > level ? s.s : 0;
      _mx.compose(_v0.set(s.x, s.y, s.z), _q0.setFromEuler(new THREE.Euler(0, i * 1.7, 0)), _s0.set(k, k, k));
      f.mesh.setMatrixAt(i, _mx);
    });
    f.mesh.instanceMatrix.needsUpdate = true;
  }
  for (const p of built.props) p.obj.visible = p.m > level;
}

export const ch3_2: Section = {
  id: 'ch3-2',
  chapterId: 'ch3',
  kicker: '第三章 · 第二节',
  title: '世界的地形',
  page: 52,
  headings: ['陆地地形', '海底地形'],
  intro: '陆地上有高山、高原、丘陵、平原和盆地；海面之下，也有大陆架、大陆坡、海沟、洋盆和洋中脊。',
  points: [
    { h: '高低起伏', t: '地球表面高低起伏很大：珠穆朗玛峰海拔 8848.86 米，马里亚纳海沟最深处超过 11000 米。' },
    { h: '五种陆地地形', t: '山地、高原、丘陵、平原、盆地，形态不同，分布也不同。' },
    { h: '山脉呈带状', t: '许多高大山脉呈带状延伸，如喜马拉雅山脉、阿尔卑斯山脉、落基山脉、安第斯山脉。' },
    { h: '世界之最', t: '青藏高原是海拔最高的大高原，巴西高原是面积最大的高原，亚马孙平原是面积最大的平原。' },
    { h: '海底地形', t: '从海岸到大洋中部，依次出现大陆架、大陆坡、海沟、洋盆、洋中脊等。' },
  ],
  figure: { slot: 'ch3-2/world-relief', page: 53, caption: '世界地形图（分层设色）与主要山脉、高原、平原' },
  extend: [
    '2020 年，中国与尼泊尔共同宣布珠穆朗玛峰最新高程为 8848.86 米（课本多用 8844.43 米或 8848.86 米，以教材版本为准）。',
    '「奋斗者」号载人潜水器 2020 年在马里亚纳海沟坐底 10909 米，这是课本之后的新进展。',
  ],
  hint: '把「山高」和「海深」放在同一张剖面上：从珠峰顶到海沟底，落差接近 20 千米。',
  build(stageHost, deck) {
    const threeHost = el('div', { class: 'substage' });
    stageHost.appendChild(threeHost);
    const stage = createStage(threeHost, { fov: 40, dist: 20.5, minDist: 10, maxDist: 36, autoRotate: 0, rich: true });
    stage.rig.pitch = 0.7;
    stage.rig.yaw = 0.42;
    stage.rig.target.set(0, 0.35, 0);
    const cap = caption(stageHost, '拖动海拔参照面：同一次高度，五种地形谁先被淹没。');

    const waters: ReturnType<typeof waterMaterial>[] = [];
    const table = new Builder()
      .add(new THREE.BoxGeometry(17.2, 0.26, 4.4), mat(0xd9c4a0, { rough: 0.7 }), [0, -0.16, 0])
      .add(new THREE.BoxGeometry(17.4, 0.06, 4.6), mat(0x9c7a56, { rough: 0.6 }), [0, -0.3, 0])
      .build({ cast: false });
    stage.root.add(table);

    const built: Built[] = [];
    const pickables: THREE.Object3D[] = [];
    const spots = [
      { x: -6.2, z: 0.2 },
      { x: -3.1, z: -0.18 },
      { x: 0, z: 0.22 },
      { x: 3.1, z: -0.16 },
      { x: 6.2, z: 0.18 },
    ];
    LANDFORMS.forEach((d, i) => {
      const g = new THREE.Group();
      g.position.set(spots[i].x, 0, spots[i].z);
      g.userData.pick = d.key;
      const plinth = new Builder()
        .add(new THREE.BoxGeometry(TW + 0.2, 0.08, TD + 0.2), mat(0xf3e7d2, { rough: 0.8 }), [0, -0.03, 0])
        .add(new THREE.BoxGeometry(TW + 0.26, 0.02, TD + 0.26), mat(0x8a6e50, { rough: 0.7 }), [0, -0.075, 0])
        .build({ cast: false });
      g.add(plinth);
      const terr = buildTerrain(d.key);
      g.add(terr.mesh, terr.walls);
      const floras: Flora[] = [];
      const props: { obj: THREE.Object3D; m: number }[] = [];
      if (d.key === '山地') {
        plant(g, 'conifer', scatter(d.key, 46, 700, 2300, 11, [0.2, 0.32], 0.55), 0, floras);
        plant(g, 'conifer', scatter(d.key, 20, 700, 1500, 12, [0.24, 0.34], 0.5), 2, floras);
      } else if (d.key === '高原') {
        plant(g, 'broad', scatter(d.key, 14, 600, 1100, 21, [0.2, 0.28], 0.4), 1, floras);
        plant(g, 'bush', scatter(d.key, 18, 2950, 3500, 22, [0.12, 0.18], 0.25), 0, floras);
      } else if (d.key === '丘陵') {
        plant(g, 'broad', scatter(d.key, 30, 120, 450, 31, [0.2, 0.3], 0.5), 0, floras);
        plant(g, 'conifer', scatter(d.key, 12, 200, 450, 32, [0.2, 0.28], 0.5), 1, floras);
        plant(g, 'bush', scatter(d.key, 16, 60, 300, 33, [0.14, 0.2], 0.5), 1, floras);
      } else if (d.key === '平原') {
        const rows: Spot[] = [];
        for (let k = 0; k < 16; k++) {
          const x = -1.25 + k * 0.17;
          for (const side of [-1, 1]) {
            const z = riverZ(x) + side * 0.24;
            if (Math.abs(z) > TD / 2 - 0.12) continue;
            const m = plainMeters(x, z);
            rows.push({ x, y: yPlace(m) - 0.005, z, s: 0.2, m });
          }
        }
        plant(g, 'poplar', rows.filter((_, k) => k % 3 !== 0), 0, floras);
        const pts: THREE.Vector3[] = [];
        for (let k = 0; k <= 40; k++) {
          const x = -TW / 2 + (k / 40) * TW;
          pts.push(new THREE.Vector3(x, yPlace(32) + 0.012, riverZ(x)));
        }
        const rw = waterMaterial(0x5f93a0, 1.5, 0.95);
        const river = new THREE.Mesh(ribbon(pts, 0.2, 80).geometry, rw.material);
        g.add(river);
        waters.push(rw);
        const homes: [number, number, number][] = [
          [0.75, 0.62, 0.2],
          [0.98, 0.72, -0.3],
          [0.62, 0.86, 0.1],
          [-0.85, -0.68, 0],
          [-0.62, -0.8, 0.4],
        ];
        homes.forEach(([x, z, rot], k) => {
          const h = house({ w: 1.2, d: 0.9, roofColor: k % 2 ? 0x9a5b42 : 0xb0704a, wall: 0xf1e4cc, chimney: false });
          h.scale.setScalar(0.17);
          const m = plainMeters(x, z);
          h.position.set(x, yPlace(m), z);
          h.rotation.y = rot;
          g.add(h);
          props.push({ obj: h, m });
        });
      } else if (d.key === '盆地') {
        plant(g, 'broad', scatter(d.key, 16, 330, 600, 51, [0.18, 0.26], 0.35), 2, floras);
        plant(g, 'conifer', scatter(d.key, 30, 700, 2000, 52, [0.2, 0.3], 0.55), 1, floras);
        const lw = waterMaterial(0x5f93a0, 1, 0.95);
        const lakeGeo = new THREE.CircleGeometry(0.3, 28);
        const lp = lakeGeo.attributes.position;
        for (let k = 1; k < lp.count; k++) {
          const a = Math.atan2(lp.getY(k), lp.getX(k));
          const rr = 1 + 0.18 * Math.sin(a * 3 + 1) + 0.08 * Math.sin(a * 5);
          lp.setXY(k, lp.getX(k) * rr * 1.25, lp.getY(k) * rr);
        }
        const lake = new THREE.Mesh(lakeGeo, lw.material);
        lake.rotation.x = -Math.PI / 2;
        let lakeY = 0;
        for (const [x, z] of [[0, 0], [0.3, 0], [-0.3, 0], [0, 0.25], [0, -0.25]]) lakeY = Math.max(lakeY, yPlace(basinMeters(x, z)));
        lake.position.set(0.05, lakeY + 0.012, 0);
        g.add(lake);
        waters.push(lw);
      }
      if (d.key === '山地' || d.key === '高原') {
        const rr = rng(i * 13 + 5);
        for (let k = 0; k < 6; k++) {
          const x = (rr() - 0.5) * (TW - 0.4);
          const z = (rr() - 0.5) * (TD - 0.4);
          const m = HEIGHT[d.key](x, z);
          const rk = rock(0.05 + rr() * 0.05, k, 0x8a7d70);
          rk.position.set(x, yPlace(m), z);
          g.add(rk);
          props.push({ obj: rk, m });
        }
      }
      stage.root.add(g);
      const lb = textSprite(d.key, { size: 0.48, bg: 'rgba(255,252,243,.92)', color: '#4a4236' });
      lb.position.set(spots[i].x, yPlace(terr.max) + 0.42, spots[i].z);
      stage.root.add(lb);
      built.push({ key: d.key, group: g, label: lb, mesh: terr.mesh, walls: terr.walls, base: terr.base, min: terr.min, max: terr.max, floras, props });
      pickables.push(g);
    });

    let level = 200;
    const tank = new THREE.Mesh(
      new THREE.BoxGeometry(15.6, 1, 3.7),
      new THREE.MeshStandardMaterial({ color: 0x5f97a6, transparent: true, opacity: 0.2, roughness: 0.2, depthWrite: false }),
    );
    const surf = waterMaterial(0x78aab2, 10, 0.42);
    surf.material.depthWrite = false;
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(15.6, 3.7), surf.material);
    sheet.rotation.x = -Math.PI / 2;
    waters.push(surf);
    const rimLine = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(15.6, 1, 3.7)),
      new THREE.LineBasicMaterial({ color: 0x4f8790, transparent: true, opacity: 0.35 }),
    );
    stage.root.add(tank, sheet, rimLine);
    let selected: string | null = null;
    const aim = new THREE.Vector3(0, 0.35, 0);
    stage.onFrame((dt) => {
      stage.rig.target.lerp(aim, 0.12);
      for (const w of waters) w.update(dt, [0.012, 0.006]);
    });

    function paintLevel() {
      const h = Math.max(0.05, yPlace(level));
      tank.scale.y = h;
      tank.position.y = h / 2;
      rimLine.scale.y = h;
      rimLine.position.y = h / 2;
      sheet.position.y = h;
      for (const b of built) flood(b, level);
    }
    paintLevel();

    function summary() {
      return built.map((b) => relation(b.key, b.min, b.max, level)).join('，');
    }

    let landInfo: ReturnType<typeof readout> | null = null;
    function refreshLand() {
      const f = LANDFORMS.find((x) => x.key === selected);
      landInfo?.set('f', f ? `${f.key}：${f.h}` : '点一座模型，对照五种地形');
      cap.set(`参照面 ${level} 米：${summary()}。`);
    }

    let down = { x: 0, y: 0 };
    const onDown = (ev: PointerEvent) => {
      down = { x: ev.clientX, y: ev.clientY };
    };
    const onTap = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - down.x, ev.clientY - down.y) > 7) return;
      const key = pick(stage, ev, pickables);
      selected = key;
      built.forEach((b) => {
        const on = !key || b.key === key;
        tintTerrain(b, on);
        b.label.material.opacity = on ? 1 : 0.4;
      });
      ripple(stageHost, ev);
      if (key) {
        const b = built.find((x) => x.key === key)!;
        aim.set(b.group.position.x, 0.95, b.group.position.z);
        const f = LANDFORMS.find((x) => x.key === key)!;
        toast(stageHost, `${key} · 约 ${Math.round(b.min)}–${Math.round(b.max)} 米`, 1400);
        landInfo?.set('f', `${f.key}：${f.h} 例：${f.ex}`);
      } else {
        aim.set(0, 0.35, 0);
        landInfo?.set('f', '点一座模型，对照五种地形');
      }
      cap.set(key ? `${LANDFORMS.find((x) => x.key === key)!.h} ${summary()}。` : `参照面 ${level} 米：${summary()}。`);
    };
    stage.canvas.addEventListener('pointerdown', onDown);
    stage.canvas.addEventListener('pointerup', onTap);
    const offHover = hoverable(stage, pickables, (name) => {
      if (!name) return;
      const f = LANDFORMS.find((x) => x.key === name);
      if (f) cap.set(`${f.key}：点一下看它的特征和例子`);
    });

    // 世界地形图
    const mapHost = el('div', { class: 'substage', style: { display: 'none' } });
    stageHost.appendChild(mapHost);
    const mc = createCanvas(mapHost);
    const mapCap = el('div', { class: 'stage-caption', text: '山脉画成山脊线，不再用大色块叠在一起。点一条山脉或一处平原。' });
    mapHost.appendChild(mapCap);

    const RELIEF: {
      name: string;
      lon: number;
      lat: number;
      type: string;
      d: string;
      color: string;
      rot: number;
    }[] = [
      { name: '喜马拉雅山脉', lon: 84, lat: 28.5, type: '山脉', d: '世界最高的山脉，主峰珠穆朗玛峰 8848.86 米。', color: '#8a5a3a', rot: 0.08 },
      { name: '青藏高原', lon: 88, lat: 33, type: '高原', d: '世界海拔最高的大高原，被称为「世界屋脊」。', color: '#c4925a', rot: 0 },
      { name: '阿尔卑斯山脉', lon: 10, lat: 46, type: '山脉', d: '欧洲南部的年轻褶皱山脉，山峰陡峻。', color: '#8a5a3a', rot: -0.45 },
      { name: '落基山脉', lon: -113, lat: 45, type: '山脉', d: '北美洲西部高大的山脉，呈西北—东南走向。', color: '#8a5a3a', rot: 1.05 },
      { name: '安第斯山脉', lon: -70, lat: -20, type: '山脉', d: '世界最长的山脉，纵贯南美洲西部。', color: '#8a5a3a', rot: 1.45 },
      { name: '亚马孙平原', lon: -62, lat: -4, type: '平原', d: '世界面积最大的平原，地势低平，热带雨林广布。', color: '#5f8a52', rot: 0 },
      { name: '巴西高原', lon: -50, lat: -14, type: '高原', d: '世界面积最大的高原，地势起伏和缓。', color: '#c4a36a', rot: 0 },
      { name: '东欧平原', lon: 38, lat: 54, type: '平原', d: '欧洲东部广阔的平原，地势低平。', color: '#5f8a52', rot: 0 },
    ];
    let mapSel = '喜马拉雅山脉';

    function mapGeom() {
      const w = Math.max(120, mc.w - 24);
      const h = Math.min(Math.max(120, mc.h - 120), w / 2);
      return { w, h, x0: 12, y0: 46 };
    }

    function drawMap() {
      mc.clear('#f6eedd');
      const ctx = mc.ctx;
      const { w, h, x0, y0 } = mapGeom();
      ctx.save();
      ctx.fillStyle = '#cfe0dc';
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.clip();
      ctx.translate(x0, y0);
      drawGraticule(ctx, w, h, { step: 30, color: 'rgba(120,135,130,.18)' });
      drawLand(ctx, w, h, { fill: '#d5dfb4', stroke: 'rgba(90,78,52,.45)' });
      for (const r of RELIEF) {
        const p = equirect(r.lon, r.lat, w, h);
        const on = r.name === mapSel;
        if (r.type === '山脉') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(r.rot);
          ctx.strokeStyle = on ? '#6a3a24' : r.color;
          ctx.lineCap = 'round';
          ctx.lineWidth = on ? 7 : 5;
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.moveTo(-26, 0);
          ctx.lineTo(26, 0);
          ctx.moveTo(-18, 5);
          ctx.lineTo(16, 5);
          ctx.stroke();
          ctx.restore();
        } else if (r.type === '高原') {
          ctx.fillStyle = r.color;
          ctx.globalAlpha = on ? 0.9 : 0.72;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, 18, 11, r.rot, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, on ? 4.5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = on ? '#d9a441' : '#fffdf6';
        ctx.fill();
        ctx.strokeStyle = '#6a4a32';
        ctx.lineWidth = 1;
        ctx.stroke();
        const label = r.name.replace('山脉', '').replace('高原', '').replace('平原', '');
        setFont(ctx, on ? 11 : 9.5, 700);
        ctx.fillStyle = '#3c3428';
        ctx.textAlign = 'center';
        ctx.fillText(r.type === '山脉' ? r.name.replace('山脉', '') : label, p.x, p.y - 12);
      }
      ctx.restore();
      ctx.textAlign = 'left';
      const lx = 12;
      const ly = y0 + h + 10;
      const items: [string, string][] = [
        ['#5f8a52', '平原'],
        ['#c4a36a', '高原'],
        ['#8a5a3a', '山脉'],
        ['#cfe0dc', '海洋'],
      ];
      items.forEach(([col, t], i) => {
        const ix = lx + i * (w / 4);
        ctx.fillStyle = col;
        if (t === '山脉') {
          ctx.fillRect(ix, ly + 12, 18, 4);
        } else ctx.fillRect(ix, ly + 10, 12, 9);
        setFont(ctx, 10, 500);
        ctx.fillStyle = '#5b5142';
        ctx.fillText(t, ix + (t === '山脉' ? 22 : 16), ly + 18);
      });
      const cur = RELIEF.find((r) => r.name === mapSel);
      mapCap.textContent = cur ? `${cur.name}：${cur.d}` : '点一条山脉或一处平原。';
    }
    mc.onFrame = drawMap;
    mc.canvas.addEventListener('pointerup', (ev) => {
      const rect = mc.canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const { w, h, x0, y0 } = mapGeom();
      let best: (typeof RELIEF)[number] | null = null;
      let bestD = 22;
      for (const r of RELIEF) {
        const p = equirect(r.lon, r.lat, w, h);
        const d = Math.hypot(x - (x0 + p.x), y - (y0 + p.y));
        if (d < bestD) {
          bestD = d;
          best = r;
        }
      }
      if (!best) return;
      mapSel = best.name;
      drawMap();
      toast(mapHost, best.name, 1200);
    });

    // 海底地形剖面
    const seaHost = el('div', { class: 'substage', style: { display: 'none' } });
    stageHost.appendChild(seaHost);
    const sc = createCanvas(seaHost);
    const seaCap = el('div', { class: 'stage-caption', text: '拖动潜艇或拉动深度，看它停在哪一种海底地形上。' });
    seaHost.appendChild(seaCap);
    let diver = 0.42;
    let seaSel = 2;

    const zones = [
      { t: 0.1, d: -120, name: '大陆架' },
      { t: 0.26, d: -1800, name: '大陆坡' },
      { t: 0.42, d: -8200, name: '海沟' },
      { t: 0.56, d: -4300, name: '洋盆' },
      { t: 0.74, d: -2500, name: '洋中脊' },
    ];

    function seaBox() {
      const w = Math.max(120, sc.w - 24);
      const h = Math.min(Math.max(120, sc.h - 150), 320);
      return { w, h, x0: 12, y0: 48 };
    }

    function drawSea() {
      sc.clear('#f6eedd');
      const ctx = sc.ctx;
      const { w, h, x0, y0 } = seaBox();
      const maxDepth = 11000;
      const Y = (d: number) => y0 + (Math.abs(d) / maxDepth) * h;
      const X = (t: number) => x0 + t * w;

      const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
      g.addColorStop(0, '#d5ebe8');
      g.addColorStop(0.35, '#7eafb2');
      g.addColorStop(1, '#2c4554');
      ctx.fillStyle = g;
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();

      const pts: [number, number][] = [
        [0, -40],
        [0.08, -90],
        [0.14, -160],
        [0.2, -280],
        [0.26, -1400],
        [0.32, -2400],
        [0.37, -5200],
        [0.41, -9000],
        [0.45, -7600],
        [0.5, -5000],
        [0.58, -4500],
        [0.66, -3900],
        [0.72, -2500],
        [0.78, -2100],
        [0.84, -3400],
        [0.92, -4600],
        [1, -4800],
      ];
      ctx.beginPath();
      ctx.moveTo(X(0), Y(0));
      pts.forEach(([t, d]) => ctx.lineTo(X(t), Y(d)));
      ctx.lineTo(X(1), y0 + h);
      ctx.lineTo(X(0), y0 + h);
      ctx.closePath();
      const rock = ctx.createLinearGradient(0, y0, 0, y0 + h);
      rock.addColorStop(0, '#ead8b4');
      rock.addColorStop(0.35, '#c9b08a');
      rock.addColorStop(1, '#7d6248');
      ctx.fillStyle = rock;
      ctx.fill();
      ctx.strokeStyle = '#6d5338';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      pts.forEach(([t, d], i) => (i === 0 ? ctx.moveTo(X(t), Y(d)) : ctx.lineTo(X(t), Y(d))));
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255,255,255,.16)';
      setFont(ctx, 9, 500);
      ctx.fillStyle = 'rgba(255,255,255,.82)';
      ctx.textAlign = 'left';
      for (let d = 2000; d <= 10000; d += 2000) {
        ctx.beginPath();
        ctx.moveTo(x0, Y(d));
        ctx.lineTo(x0 + w, Y(d));
        ctx.stroke();
        ctx.fillText(`${d} 米`, x0 + 6, Y(d) - 3);
      }

      zones.forEach((z, i) => {
        const px = X(z.t);
        const py = Y(z.d);
        ctx.beginPath();
        ctx.arc(px, py, i === seaSel ? 7 : 4.5, 0, Math.PI * 2);
        ctx.fillStyle = i === seaSel ? '#d9a441' : 'rgba(255,253,246,.92)';
        ctx.fill();
        ctx.strokeStyle = '#6a4a32';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        setFont(ctx, 11, 700);
        ctx.textAlign = 'center';
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(28,40,46,.45)';
        ctx.strokeText(z.name, px, py - 12);
        ctx.fillStyle = '#fffdf8';
        ctx.fillText(z.name, px, py - 12);
      });

      const depthM = Math.round(diver * 10000);
      const dx = X(diver);
      const dy = Y(depthM);
      // 潜艇：艇身、指挥塔、螺旋桨、舷窗、探照灯光锥
      ctx.save();
      ctx.translate(dx, dy);
      ctx.scale(1.55, 1.55);
      // 探照灯
      const beam = ctx.createLinearGradient(14, 0, 78, 0);
      beam.addColorStop(0, 'rgba(255,246,205,.5)');
      beam.addColorStop(1, 'rgba(255,246,205,0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(14, -3);
      ctx.lineTo(78, -16);
      ctx.lineTo(78, 16);
      ctx.lineTo(14, 3);
      ctx.closePath();
      ctx.fill();
      // 螺旋桨
      ctx.fillStyle = '#8a6424';
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(-20, s * 4, 3.2, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // 艇身
      const hull = ctx.createLinearGradient(0, -8, 0, 8);
      hull.addColorStop(0, '#f0c566');
      hull.addColorStop(1, '#c89335');
      ctx.fillStyle = hull;
      roundRectPath(ctx, -17, -7.5, 34, 15, 7.5);
      ctx.fill();
      ctx.strokeStyle = '#8a6424';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      // 指挥塔
      ctx.fillStyle = '#c89335';
      roundRectPath(ctx, -5, -13, 11, 7, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#8a6424';
      ctx.fillRect(-1, -17, 1.8, 4.5);
      // 舷窗
      for (const px of [-8, 0, 8]) {
        ctx.fillStyle = '#fffdf6';
        ctx.beginPath();
        ctx.arc(px, 0, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3f6f7a';
        ctx.beginPath();
        ctx.arc(px, 0, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
      // 尾舵
      ctx.fillStyle = '#8a6424';
      ctx.fillRect(-19, -11, 2.4, 6);
      ctx.fillRect(-19, 5, 2.4, 6);
      ctx.restore();
      // 气泡：越深越少
      const tt = performance.now() / 1000;
      for (let i = 0; i < 6; i++) {
        const ph = (tt * 0.6 + i * 0.37) % 1;
        const bx = dx - 30 + Math.sin(tt * 2 + i) * 4;
        const by = dy - 14 - ph * 34;
        ctx.fillStyle = `rgba(255,255,255,${(0.75 * (1 - ph)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(bx, by, 1.4 + (i % 3) * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      setFont(ctx, 11, 700);
      ctx.fillStyle = '#24343c';
      ctx.textAlign = 'left';
      ctx.fillText(`${depthM} 米`, Math.min(dx + 34, x0 + w - 70), Math.max(dy - 14, y0 + 16));

      const here = [...zones].sort((a, b) => Math.abs(Math.abs(a.d) - depthM) - Math.abs(Math.abs(b.d) - depthM))[0];
      seaCap.textContent = `潜深 ${depthM} 米，最接近${here.name}。海沟比珠峰还深约 2 千米。`;
      const rec = SEA.find((s) => s.name === zones[seaSel].name);
      if (rec) seaInfo?.set('z', `${rec.name}：${rec.d}`);
    }
    sc.onFrame = drawSea;

    sc.canvas.addEventListener('pointerup', (ev) => {
      if (diveMoved) {
        diving = false;
        diveMoved = false;
        return;
      }
      diving = false;
      const rect = sc.canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const { w, h, x0, y0 } = seaBox();
      zones.forEach((z, i) => {
        const px = x0 + z.t * w;
        const py = y0 + (Math.abs(z.d) / 11000) * h;
        if (Math.hypot(x - px, y - py) < 22) {
          seaSel = i;
          diver = Math.min(0.98, Math.abs(z.d) / 10000);
          const rec = SEA.find((s) => s.name === z.name)!;
          seaInfo?.set('z', `${rec.name}：${rec.d}`);
          seaCap.textContent = rec.d;
          drawSea();
        }
      });
    });

    let diving = false;
    let diveMoved = false;
    sc.canvas.addEventListener('pointerdown', (ev) => {
      const rect = sc.canvas.getBoundingClientRect();
      const y = ev.clientY - rect.top;
      const { y0, h } = seaBox();
      diveMoved = false;
      diving = y >= y0 && y <= y0 + h;
    });
    sc.canvas.addEventListener('pointermove', (ev) => {
      if (!diving) return;
      diveMoved = true;
      const rect = sc.canvas.getBoundingClientRect();
      const { h, y0 } = seaBox();
      const y = ev.clientY - rect.top - y0;
      diver = Math.max(0.02, Math.min(0.98, y / h));
      const depthM = diver * 10000;
      let best = 0;
      zones.forEach((z, i) => {
        if (Math.abs(Math.abs(z.d) - depthM) < Math.abs(Math.abs(zones[best].d) - depthM)) best = i;
      });
      seaSel = best;
      drawSea();
    });
    sc.canvas.addEventListener('pointerup', () => {
      if (diveMoved) diving = false;
    });

    let mode = 'land';
    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);
    let seaInfo: ReturnType<typeof readout> | null = null;

    function mountLand() {
      body.replaceChildren();
      landInfo = readout(body, [{ key: 'f', label: '陆地地形', value: '点一座模型' }]);
      const levelSlider = slider(body, {
        label: '海拔参照面',
        min: 0,
        max: 5000,
        step: 50,
        value: level,
        format: (v) => `${v} 米`,
        onInput: (v) => {
          level = v;
          paintLevel();
          refreshLand();
        },
      });
      const row = el('div', { class: 'chip-row' });
      for (const n of [200, 500, 2000]) {
        const b = el('button', { class: 'chip', type: 'button', text: `${n} 米` });
        b.addEventListener('click', () => levelSlider.set(n));
        row.appendChild(b);
      }
      body.appendChild(row);
      note(body, '200 米附近多是平原，500 米常用来区分丘陵和山地；高原顶面平、边缘陡。高度做了缓和夸张，次序与海拔一致。');
      refreshLand();
    }

    function mountMap() {
      body.replaceChildren();
      const cur = RELIEF.find((r) => r.name === mapSel)!;
      readout(body, [
        { key: 'hi', label: '最高', value: '珠峰 8848.86 米' },
        { key: 'lo', label: '最深', value: '马里亚纳海沟 >11000 米' },
      ]);
      const row = el('div', { class: 'chip-row' });
      for (const r of RELIEF) {
        const b = el('button', { class: `chip${r.name === mapSel ? ' on' : ''}`, type: 'button', text: r.name.replace('山脉', '') });
        b.addEventListener('click', () => {
          mapSel = r.name;
          row.querySelectorAll('.chip').forEach((n) => n.classList.remove('on'));
          b.classList.add('on');
          drawMap();
        });
        row.appendChild(b);
      }
      body.appendChild(row);
      note(body, `${cur.type} · ${cur.d} 底图为原创示意，山脉位置与课本一致。`);
    }

    function mountSea() {
      body.replaceChildren();
      seaInfo = readout(body, [{ key: 'z', label: '海底部位', value: SEA[seaSel].name }]);
      slider(body, {
        label: '潜艇深度',
        min: 200,
        max: 11000,
        step: 100,
        value: Math.round(diver * 10000),
        format: (v) => `${v} 米`,
        onInput: (v) => {
          diver = v / 10000;
          let best = 0;
          zones.forEach((z, i) => {
            if (Math.abs(Math.abs(z.d) - v) < Math.abs(Math.abs(zones[best].d) - v)) best = i;
          });
          seaSel = best;
          drawSea();
        },
      });
      const row = el('div', { class: 'chip-row' });
      for (const s of SEA) {
        const b = el('button', { class: 'chip', type: 'button', text: s.name });
        b.addEventListener('click', () => {
          seaSel = SEA.indexOf(s);
          diver = Math.min(0.98, Math.abs(s.depth) / 10000);
          seaInfo?.set('z', `${s.name}：${s.d}`);
          seaCap.textContent = s.d;
          drawSea();
        });
        row.appendChild(b);
      }
      body.appendChild(row);
      note(body, '从海岸向大洋：大陆架 → 大陆坡 → 海沟 → 洋盆 → 洋中脊。剖面为示意，不是实测剖面。');
      drawSea();
    }

    // 海底剖面里的气泡与探照灯需要持续重绘才动得起来
    let seaRaf = 0;
    const seaLoop = () => {
      if (mode !== 'sea') {
        seaRaf = 0;
        return;
      }
      drawSea();
      seaRaf = requestAnimationFrame(seaLoop);
    };

    segmented(modeRow, {
      options: [
        { v: 'land', label: '陆地地形' },
        { v: 'map', label: '世界地形图' },
        { v: 'sea', label: '海底地形' },
      ],
      value: 'land',
      onChange: (v) => {
        mode = v;
        threeHost.style.display = v === 'land' ? '' : 'none';
        mapHost.style.display = v === 'map' ? '' : 'none';
        seaHost.style.display = v === 'sea' ? '' : 'none';
        if (v === 'land') mountLand();
        else if (v === 'map') {
          mountMap();
          drawMap();
        } else {
          mountSea();
          if (!seaRaf) seaRaf = requestAnimationFrame(seaLoop);
        }
      },
    });

    mountLand();

    return cleanup(
      () => stage.canvas.removeEventListener('pointerdown', onDown),
      () => stage.canvas.removeEventListener('pointerup', onTap),
      offHover,
      () => {
        if (seaRaf) cancelAnimationFrame(seaRaf);
        seaRaf = 0;
      },
      () => stage.dispose(),
      () => mc.destroy(),
      () => sc.destroy(),
    );
  },
};
