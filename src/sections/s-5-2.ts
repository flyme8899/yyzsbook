import * as THREE from 'three';
import { el } from '../core/dom';
import {
  Builder,
  bridge,
  car,
  cropRows,
  fbm,
  fence,
  forest,
  grassTufts,
  house,
  lamp,
  mat,
  ownMaterials,
  rng,
  rock,
  tower,
  tree,
  vertexMat,
  waterMaterial,
} from '../core/models';
import { createStage, matte, textSprite } from '../core/threeKit';
import type { Section } from '../data/types';
import { note, readout, segmented, slider, taskList } from '../ui/kit';
import { caption, cleanup, hoverable, pick, ripple } from './helpers';

function smooth(x: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a || 1)));
  return t * t * (3 - 2 * t);
}

function setOpacity(obj: THREE.Object3D, opacity: number) {
  obj.visible = opacity > 0.04;
  obj.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.material) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) {
      const sm = m as THREE.MeshStandardMaterial;
      sm.transparent = opacity < 0.98;
      sm.opacity = opacity;
      if ('depthWrite' in sm) sm.depthWrite = opacity > 0.9;
    }
  });
}

function furrowMaterial(base: string, line: string) {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 64;
  const g = c.getContext('2d')!;
  g.fillStyle = base;
  g.fillRect(0, 0, 32, 64);
  g.fillStyle = line;
  for (let y = 0; y < 64; y += 6) g.fillRect(0, y, 32, 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.96 });
}

const HILL = { x: 6.5, z: -4.8, rx: 2.6, rz: 2.1, h: 0.95 };
const RIVER_Z = 3.4;

/** 地面高度：平原 + 东北角的小山岗 + 南侧河道 */
function groundH(x: number, z: number) {
  const dx = (x - HILL.x) / HILL.rx;
  const dz = (z - HILL.z) / HILL.rz;
  const r = Math.sqrt(dx * dx + dz * dz);
  const hill = r < 1 ? HILL.h * Math.pow(Math.cos((r * Math.PI) / 2), 1.4) * (0.86 + fbm(x * 0.9, z * 0.9, 3) * 0.28) : 0;
  const rd = Math.abs(z - RIVER_Z);
  const channel = rd < 1.15 ? -0.24 * smooth(1.15 - rd, 0, 0.5) : 0;
  const ripple = (fbm(x * 0.6 + 4, z * 0.6, 3) - 0.5) * 0.03 * smooth(Math.abs(z - 0.55), 0.7, 1.4);
  return hill + channel + ripple;
}

function groundMesh() {
  const geo = new THREE.PlaneGeometry(30, 18, 120, 72);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  const cols = new Float32Array(p.count * 3);
  const grass = new THREE.Color(0x93ad6f);
  const grass2 = new THREE.Color(0x7f9d5e);
  const sand = new THREE.Color(0xd9c9a0);
  const mud = new THREE.Color(0x8f8a6a);
  const hillTop = new THREE.Color(0x87a061);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const y = groundH(x, z);
    p.setY(i, y);
    c.copy(grass).lerp(grass2, fbm(x * 0.35, z * 0.35, 3));
    const rd = Math.abs(z - RIVER_Z);
    if (rd < 1.35) c.lerp(sand, smooth(1.35 - rd, 0, 0.35));
    if (rd < 0.85) c.lerp(mud, smooth(0.85 - rd, 0, 0.3));
    if (y > 0.15) c.lerp(hillTop, Math.min(1, y));
    c.multiplyScalar(0.96 + fbm(x * 2.2, z * 2.2, 2) * 0.08);
    cols[i * 3] = c.r;
    cols[i * 3 + 1] = c.g;
    cols[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, vertexMat(0.95, false));
  m.receiveShadow = true;
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(30, 0.5, 18), mat(0x8a7a5c, { rough: 1 }));
  skirt.position.y = -0.52;
  return [m, skirt];
}

function truckModel() {
  const b = new Builder();
  b.add(new THREE.BoxGeometry(0.2, 0.22, 0.26), mat(0xc2714f, { rough: 0.4, metal: 0.2 }), [0.24, 0.17, 0]);
  b.add(new THREE.BoxGeometry(0.05, 0.1, 0.22), mat(0x55707a, { rough: 0.15 }), [0.335, 0.21, 0]);
  b.add(new THREE.BoxGeometry(0.44, 0.28, 0.28), mat(0xeee4d0, { rough: 0.7 }), [-0.1, 0.2, 0]);
  b.add(new THREE.BoxGeometry(0.66, 0.04, 0.26), mat(0x4f4a44, { rough: 0.6 }), [0.02, 0.05, 0]);
  for (const x of [0.22, -0.2]) {
    for (const z of [0.12, -0.12]) b.add(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 10), mat(0x2f2b28), [x, 0.05, z], [Math.PI / 2, 0, 0]);
  }
  return b.build();
}

export const ch5_2: Section = {
  id: 'ch5-2',
  chapterId: 'ch5',
  kicker: '第五章 · 第二节',
  title: '城镇与乡村',
  page: 98,
  headings: ['乡村景观与城镇景观', '城乡的变化与联系'],
  intro: '同样一块土地，可以是农田环绕的村庄，也可以是高楼林立的城镇。景观的差别，来自人们生产生活方式的不同。',
  points: [
    { h: '乡村', t: '人口较少，多与农业生产相关，房屋密度较低，商业和公共服务相对较少，周围常有农田，自然风貌保留较多。' },
    { h: '城镇', t: '人口较多，多与工业、服务业相关，建筑更高更密，商业和公共服务更集中。' },
    { h: '选址', t: '聚落的形成常考虑水源、地形、交通、资源等条件；河流沿岸、平原和交通便利处更容易发展。' },
    { h: '联系', t: '城乡之间有人口、产品、信息的流动；城镇化过程中也会出现交通、住房、环境等问题，需要合理规划。' },
  ],
  figure: { slot: 'ch5-2/village-city', page: 99, caption: '乡村景观与城镇景观对比' },
  extend: ['我国常住人口城镇化率 2023 年约 66%，不同地区差异较大（更新数据，非课本原文）。'],
  hint: '让学生对比两张照片里的「房子高度、道路密度、土地利用」，再归纳乡村与城镇的差别。',
  build(stageHost, deck, side) {
    const done = {
      urban: (_: boolean) => {},
      site: (_: boolean) => {},
      flow: (_: boolean) => {},
    };
    const modeSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '把城镇用地比例从 0 拖到 100%，看景观怎样变化', done: (f) => (done.urban = f) },
        { text: '点甲、乙、丙三处选址，比较各自的利弊', done: (f) => (done.site = f) },
        { text: '打开城乡联系，看人流物流往哪个方向', done: (f) => (done.flow = f) },
      ]);
    }
    const stage = createStage(stageHost, { fov: 36, dist: 18, minDist: 10, maxDist: 36, autoRotate: 0, rich: true });
    stage.rig.pitch = 0.56;
    stage.rig.yaw = 0.48;
    stage.rig.target.set(-0.4, 0.2, -0.4);
    const cap = caption(stageHost, '拖动城镇化：同一块土地上，农田减少，房子变高变密。');

    const key = stage.scene.children.find((o) => (o as THREE.DirectionalLight).isDirectionalLight) as THREE.DirectionalLight | undefined;
    if (key) {
      const s = 16;
      key.shadow.camera.left = -s;
      key.shadow.camera.right = s;
      key.shadow.camera.top = s;
      key.shadow.camera.bottom = -s;
      key.shadow.camera.updateProjectionMatrix();
    }

    stage.root.add(...groundMesh());
    const r = rng(52);

    const water = waterMaterial(0x6d9fa4, 6, 0.9);
    const river = new THREE.Mesh(new THREE.PlaneGeometry(30, 2.0), water.material);
    river.rotation.x = -Math.PI / 2;
    river.position.set(0, -0.07, RIVER_Z);
    river.receiveShadow = true;
    stage.root.add(river);
    const reeds = grassTufts([28, 0.5], 140, 7, 0x8aa25a);
    reeds.position.set(0, -0.03, RIVER_Z - 1.05);
    const reeds2 = grassTufts([28, 0.5], 140, 9, 0x8aa25a);
    reeds2.position.set(0, -0.03, RIVER_Z + 1.05);
    stage.root.add(reeds, reeds2);

    const roadMat = matte(0xd7c4a0);
    const road = new THREE.Mesh(new THREE.BoxGeometry(30, 0.05, 1.15), roadMat);
    road.position.set(0, 0.035, 0.55);
    road.receiveShadow = true;
    stage.root.add(road);
    const curbs = new THREE.Group();
    for (const z of [-0.06, 1.16]) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(30, 0.07, 0.08), mat(0xc9bfae, { rough: 0.9 }));
      c.position.set(0, 0.045, z);
      c.receiveShadow = true;
      curbs.add(c);
    }
    stage.root.add(curbs);

    const span = bridge(2.1, 1.0);
    span.rotation.y = Math.PI / 2;
    span.position.set(1.15, 0.0, RIVER_Z);
    stage.root.add(span);

    // 远处林带与对岸树丛，给场景纵深
    const backTrees: { x: number; y: number; z: number; s: number }[] = [];
    const farTrees: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < 46; i++) {
      const x = -14 + i * 0.62 + (r() - 0.5) * 0.4;
      const z = -7.4 - r() * 1.3;
      backTrees.push({ x, y: groundH(x, z), z, s: 0.9 + r() * 0.6 });
    }
    for (let i = 0; i < 34; i++) {
      const x = -14 + i * 0.85 + (r() - 0.5) * 0.5;
      const z = RIVER_Z + 1.7 + r() * 2.6;
      farTrees.push({ x, y: 0, z, s: 0.7 + r() * 0.5 });
    }
    stage.root.add(forest('conifer', backTrees.filter((_, i) => i % 2 === 0), 1));
    stage.root.add(forest('broad', backTrees.filter((_, i) => i % 2 === 1), 2));
    stage.root.add(forest('broad', farTrees, 0));
    const hillTrees: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < 16; i++) {
      const a = r() * Math.PI * 2;
      const rr = 0.45 + r() * 0.45;
      const x = HILL.x + Math.cos(a) * rr * HILL.rx;
      const z = HILL.z + Math.sin(a) * rr * HILL.rz;
      if (Math.hypot(x - (HILL.x - 0.15), z - (HILL.z + 0.25)) < 0.9) continue;
      hillTrees.push({ x, y: groundH(x, z), z, s: 0.7 + r() * 0.4 });
    }
    stage.root.add(forest('conifer', hillTrees, 2));
    for (let i = 0; i < 6; i++) {
      const rk = rock(0.12 + r() * 0.12, i, 0x9a9080);
      const x = HILL.x + (r() - 0.5) * 3;
      const z = HILL.z + (r() - 0.5) * 2.4;
      rk.position.set(x, groundH(x, z), z);
      stage.root.add(rk);
    }

    const fields = new THREE.Group();
    const plots: [number, number, number, number, string, string, number][] = [
      [-1.5, -2.15, 2.2, 1.45, '#c6b56a', '#8f8a48', 0xc9b25a],
      [0.9, -2.15, 2.2, 1.45, '#9fae6c', '#6f8a42', 0x6f9a44],
      [-1.5, -3.75, 2.2, 1.35, '#a9b36a', '#7a9444', 0x7fa24a],
      [0.9, -3.75, 2.2, 1.35, '#d2c178', '#9a8a48', 0xd6bc5e],
      [3.2, -2.9, 1.9, 2.3, '#9fb36a', '#6d8840', 0x5f8f42],
    ];
    for (const [x, z, w, d, a, b, crop] of plots) {
      const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), furrowMaterial(a, b));
      f.rotation.x = -Math.PI / 2;
      f.position.set(x, 0.04, z);
      f.receiveShadow = true;
      fields.add(f);
      const rows = cropRows(w - 0.2, d - 0.2, crop, Math.round(d * 5), Math.round(w * 6));
      rows.position.set(x, 0.04, z);
      fields.add(rows);
    }
    const ridge = (x: number, z: number, w: number, d: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), mat(0x9c8a64, { rough: 1 }));
      m.position.set(x, 0.045, z);
      m.receiveShadow = true;
      fields.add(m);
    };
    ridge(-0.3, -2.95, 4.7, 0.1);
    ridge(-0.3, -1.4, 4.7, 0.08);
    ridge(-0.3, -4.45, 4.7, 0.08);
    ridge(-0.3, -2.95, 0.08, 3.0);
    ridge(2.2, -2.95, 0.08, 3.0);
    const stack = (x: number, z: number) => {
      const s = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.34, 9), mat(0xd9b960, { rough: 1 }));
      s.position.set(x, 0.2, z);
      s.castShadow = true;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.12, 9), mat(0xcfae55, { rough: 1 }));
      base.position.set(x, 0.07, z);
      base.castShadow = true;
      fields.add(s, base);
    };
    stack(4.45, -1.75);
    stack(4.5, -2.25);
    stage.root.add(fields);

    const village = new THREE.Group();
    const homes: [number, number, number, Parameters<typeof house>[0]][] = [
      [-6.3, -1.55, 0, { w: 1.25, d: 0.95, wall: 0xf1e4cc, roofColor: 0x9a5b42, porch: true }],
      [-4.7, -2.7, 0.4, { w: 1.05, d: 0.9, wall: 0xe8d4b4, roofColor: 0x5f6f73, roof: 'hip' }],
      [-5.5, 0.15, -0.2, { w: 1.0, d: 0.85, wall: 0xf3e9d6, roofColor: 0xa86b48, chimney: false }],
      [-3.5, -1.35, 0.15, { w: 0.95, d: 0.9, floors: 2, floorH: 0.5, wall: 0xe9dcc2, roofColor: 0x8f5a42 }],
      [-6.8, -3.3, 0.2, { w: 1.15, d: 0.9, wall: 0xe3cfae, roofColor: 0x76604c, roof: 'hip', shutters: 0x8a6a45 }],
    ];
    homes.forEach(([x, z, rot, o]) => {
      const h = house(o);
      h.position.set(x, 0, z);
      h.rotation.y = rot;
      village.add(h);
    });
    const yard = fence(1.9);
    yard.position.set(-6.3, 0, -0.55);
    const yard2 = fence(1.4);
    yard2.rotation.y = Math.PI / 2;
    yard2.position.set(-7.35, 0, -1.3);
    village.add(yard, yard2);
    const vTrees: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < 9; i++) vTrees.push({ x: -7.6 + i * 0.6, y: 0, z: -4.4 + Math.sin(i * 1.3) * 0.3, s: 0.75 + (i % 3) * 0.12 });
    village.add(forest('broad', vTrees, 1));
    for (const [x, z, k] of [
      [-2.7, -0.4, 'poplar'],
      [-2.4, -0.45, 'poplar'],
      [-7.6, 0.3, 'broad'],
      [-4.9, 0.5, 'bush'],
      [-3.3, 1.65, 'bush'],
    ] as [number, number, 'poplar' | 'broad' | 'bush'][]) {
      const t = tree(k, k === 'bush' ? 0.9 : 1.05, Math.round(x * 3));
      t.position.set(x, 0, z);
      village.add(t);
    }
    const pondW = waterMaterial(0x6fa3a3, 2, 0.95);
    const pond = new THREE.Mesh(new THREE.CircleGeometry(0.58, 24), pondW.material);
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(-4.2, 0.05, 1.7);
    const pondRim = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.06, 5, 24), mat(0xb5a88e, { rough: 1 }));
    pondRim.rotation.x = -Math.PI / 2;
    pondRim.position.set(-4.2, 0.04, 1.7);
    village.add(pond, pondRim);
    const well = new Builder()
      .add(new THREE.CylinderGeometry(0.22, 0.25, 0.28, 10), mat(0xcbb89a, { rough: 1 }), [0, 0.14, 0])
      .add(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 10), mat(0x4f7c86, { rough: 0.2 }), [0, 0.26, 0])
      .add(new THREE.BoxGeometry(0.03, 0.5, 0.03), mat(0x6e4f36), [0.2, 0.4, 0])
      .add(new THREE.BoxGeometry(0.03, 0.5, 0.03), mat(0x6e4f36), [-0.2, 0.4, 0])
      .add(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 6), mat(0x8a6a45), [0, 0.6, 0], [0, 0, Math.PI / 2])
      .add(new THREE.ConeGeometry(0.34, 0.18, 4), mat(0x9a5b42), [0, 0.74, 0], [0, Math.PI / 4, 0])
      .build();
    well.position.set(-5.9, 0, -0.85);
    village.add(well);
    stage.root.add(ownMaterials(village));
    ownMaterials(fields);

    const cityEast = new THREE.Group();
    const eastSpecs: [number, number, number, number, number, string][] = [
      [-0.4, -2.3, 1.05, 0.9, 2.4, '#ddd1b8'],
      [1.15, -2.15, 1.15, 0.95, 3.6, '#cfd3cf'],
      [2.75, -3.35, 1.0, 0.9, 2.8, '#e2d6c0'],
      [0.2, -3.75, 1.1, 0.9, 4.4, '#d4cfc4'],
    ];
    eastSpecs.forEach(([x, z, w, d, h, tone], i) => {
      const b = tower({ w, d, h, seed: i + 1, tone });
      b.position.set(x, 0, z);
      cityEast.add(b);
    });
    const shop = house({ w: 2.0, d: 1.05, roof: 'flat', wall: 0xe6b964, trim: 0xfaf2df, shutters: null, chimney: false, floorH: 0.8 });
    shop.position.set(3.2, 0, -1.15);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.04, 0.3), mat(0xc2714f, { rough: 0.7 }));
    awning.position.set(3.2, 0.66, -1.15 + 0.62);
    awning.rotation.x = 0.25;
    cityEast.add(shop, awning);
    const school = house({ w: 2.3, d: 1.25, floors: 2, floorH: 0.55, roof: 'flat', wall: 0xeee5d4, trim: 0xc9d8d4, shutters: null, chimney: false });
    school.position.set(-1.6, 0, -0.85);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.1, 6), mat(0xd8d8d0, { rough: 0.4, metal: 0.4 }));
    pole.position.set(-2.95, 0.55, -0.35);
    const flag = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.01), mat(0xc84b3c, { rough: 0.7 }));
    flag.position.set(-2.81, 1.0, -0.35);
    cityEast.add(school, pole, flag);
    const street: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < 7; i++) {
      for (const sx of [0.5, 1.8]) street.push({ x: sx, y: 0, z: -0.25 - i * 0.82, s: 0.62 });
    }
    cityEast.add(forest('broad', street, 3));
    for (let i = 0; i < 4; i++) {
      const lp = lamp(0.75);
      lp.position.set(-0.6 + i * 1.6, 0, 1.25);
      lp.rotation.y = -Math.PI / 2;
      cityEast.add(lp);
    }
    stage.root.add(ownMaterials(cityEast));

    const cityLabels = new THREE.Group();
    const shopSign = textSprite('商店', { size: 0.4, bg: 'rgba(255,252,243,.9)', color: '#8a5a32' });
    shopSign.position.set(3.2, 1.45, -1.15);
    const schoolSign = textSprite('学校', { size: 0.4, bg: 'rgba(255,252,243,.9)', color: '#2f6f6a' });
    schoolSign.position.set(-1.6, 1.75, -0.85);
    cityLabels.add(shopSign, schoolSign);
    stage.root.add(cityLabels);

    const cityWest = new THREE.Group();
    const westSpecs: [number, number, number][] = [
      [-6.2, -1.6, 3.2],
      [-4.6, -2.6, 4.6],
      [-5.4, 0.1, 2.6],
      [-3.4, -1.3, 5.2],
    ];
    westSpecs.forEach(([x, z, h], i) => {
      const b = tower({ w: 1.1, d: 0.95, h, seed: i + 5, tone: i % 2 ? '#e7dcc8' : '#d9d0c0', podium: i % 2 === 0 });
      b.position.set(x, 0, z);
      cityWest.add(b);
    });
    stage.root.add(ownMaterials(cityWest));

    const avenue = new THREE.Group();
    const aveMat = mat(0x9e9a92, { rough: 0.9 });
    const ave = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.04, 6.4), aveMat);
    ave.position.set(1.15, 0.045, -2.2);
    ave.receiveShadow = true;
    avenue.add(ave);
    for (let i = 0; i < 9; i++) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.01, 0.3), mat(0xf3efe2, { rough: 0.6 }));
      dash.position.set(1.15, 0.07, 0.6 - i * 0.7);
      avenue.add(dash);
    }
    const cars = [car(0x3f6f8a), car(0xd9a441), car(0xe9e4da)];
    cars.forEach((c, i) => {
      c.rotation.y = Math.PI / 2;
      c.position.set(i % 2 ? 0.92 : 1.38, 0.06, -1 - i * 1.5);
      avenue.add(c);
    });
    stage.root.add(ownMaterials(avenue));

    const truck = truckModel();
    truck.position.set(0, 0.06, 0.55);
    stage.root.add(truck);

    const siteSeen = new Set<string>();
    const sites = [
      { name: '甲地', x: -1.6, z: 2.35, y: 0, pros: '靠近河流，取水方便，地形平坦', cons: '离河太近，洪水期有被淹的风险' },
      { name: '乙地', x: 2.5, z: 0.55, y: 0, pros: '紧邻道路，交通便利，便于运输', cons: '占用耕地，噪声和尾气影响较大' },
      { name: '丙地', x: HILL.x - 0.15, z: HILL.z + 0.25, y: groundH(HILL.x - 0.15, HILL.z + 0.25), pros: '地势较高，排水好，远离洪水', cons: '离水源和道路较远，取水运输不便' },
    ];
    const siteGroup = new THREE.Group();
    const pickables: THREE.Object3D[] = [];
    for (const s of sites) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.15, 6), matte(0x8a6a45));
      pole.position.set(s.x, s.y + 0.55, s.z);
      const flagMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.04), matte(0xc2714f));
      flagMesh.position.set(s.x + 0.22, s.y + 0.95, s.z);
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.55, 0.05, 16),
        new THREE.MeshStandardMaterial({ color: 0xf3e4c4, transparent: true, opacity: 0.9 }),
      );
      pad.position.set(s.x, s.y + 0.04, s.z);
      pad.userData.pick = s.name;
      pole.userData.pick = s.name;
      flagMesh.userData.pick = s.name;
      const lb = textSprite(s.name, { size: 0.46, bg: 'rgba(255,252,243,.92)', color: '#8a5a3f' });
      lb.position.set(s.x, s.y + 1.45, s.z);
      siteGroup.add(pole, flagMesh, pad, lb);
      pickables.push(pad, pole, flagMesh);
    }
    siteGroup.visible = false;
    stage.root.add(siteGroup);

    const flows = new THREE.Group();
    const flowDefs = [
      { from: new THREE.Vector3(-10.5, 1.2, -1.2), to: new THREE.Vector3(6.5, 2.4, -2.2), label: '农产品', color: 0x7f9a6a },
      { from: new THREE.Vector3(-9.2, 1.0, -2.4), to: new THREE.Vector3(7.2, 2.8, -1.2), label: '劳动力', color: 0xc2714f },
      { from: new THREE.Vector3(5.4, 2.2, -1.6), to: new THREE.Vector3(-10.2, 1.3, -0.6), label: '服务', color: 0x3f6f8a },
    ];
    const dots: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; t: number; speed: number }[] = [];
    for (const f of flowDefs) {
      const mid = f.from.clone().add(f.to).multiplyScalar(0.5);
      mid.y += 2.2;
      const curve = new THREE.QuadraticBezierCurve3(f.from, mid, f.to);
      flows.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
          new THREE.LineBasicMaterial({ color: f.color, transparent: true, opacity: 0.85 }),
        ),
      );
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), matte(f.color, { flat: false }));
      flows.add(dot);
      dots.push({ mesh: dot, curve, t: Math.random(), speed: 0.16 });
      const lb = textSprite(f.label, { size: 0.42, bg: 'rgba(255,252,243,.9)', color: '#4a4236' });
      lb.position.copy(mid).add(new THREE.Vector3(0, 0.35, 0));
      flows.add(lb);
    }
    flows.visible = false;
    stage.root.add(flows);

    let mode: 'land' | 'site' | 'flow' = 'land';
    let urban = 0;

    const info = readout(deck, [
      { key: 'a', label: '人口', value: '较少' },
      { key: 'b', label: '主要产业', value: '农业' },
      { key: 'c', label: '用地', value: '农田为主' },
    ]);

    function paintUrban(u: number) {
      urban = u;
      const separated = mode === 'flow';
      village.position.x = separated ? -6.5 : 0;
      fields.position.x = separated ? -6.5 : 0;
      cityEast.position.x = separated ? 6.2 : 0;
      cityWest.position.x = separated ? 6.2 : 0;
      cityLabels.position.x = cityEast.position.x;
      if (mode === 'site') {
        setOpacity(village, 1);
        setOpacity(fields, 1);
        setOpacity(cityEast, 0);
        setOpacity(cityWest, 0);
        setOpacity(cityLabels, 0);
        setOpacity(avenue, 0);
        roadMat.color.set(0xd7c4a0);
        return;
      }
      if (separated) {
        setOpacity(village, 1);
        setOpacity(fields, 1);
        setOpacity(cityEast, 1);
        setOpacity(cityWest, 1);
        setOpacity(cityLabels, 1);
        setOpacity(avenue, 1);
        cityEast.scale.y = 1;
        cityWest.scale.y = 1;
        roadMat.color.set(0xb7b3aa);
        return;
      }
      setOpacity(fields, 1 - smooth(u, 0.16, 0.82));
      setOpacity(village, 1 - smooth(u, 0.48, 0.84));
      setOpacity(cityEast, smooth(u, 0.14, 0.55));
      setOpacity(cityWest, smooth(u, 0.58, 0.9));
      setOpacity(cityLabels, smooth(u, 0.42, 0.72));
      setOpacity(avenue, smooth(u, 0.3, 0.7));
      cityEast.scale.y = 0.4 + 0.6 * smooth(u, 0.14, 0.92);
      cityWest.scale.y = 0.45 + 0.55 * smooth(u, 0.58, 1);
      roadMat.color.set(u > 0.45 ? 0xb7b3aa : 0xd7c4a0);
    }

    function describe(u: number) {
      const farm = Math.round(76 - 62 * u);
      if (mode === 'site') return;
      if (mode === 'flow') {
        info.set('a', '双向');
        info.set('b', '产品 · 劳动力 · 服务');
        info.set('c', '城乡都在');
        cap.set('左边仍是乡村，右边已是城镇：农产品和劳动力进城，服务和信息回到乡村。');
        return;
      }
      let pop = '较少';
      let ind = '农业';
      let land = `农田约 ${farm}%`;
      let line = '乡村：人口少，房屋矮而疏，周围是农田，自然风貌保留较多。';
      if (u >= 0.66) {
        pop = '较多';
        ind = '工业、服务业';
        land = `农田约 ${farm}%`;
        line = '城镇：人口多，建筑高而密，商店和学校集中，农田所剩不多。';
      } else if (u >= 0.28) {
        pop = '变多';
        ind = '农业 + 商业';
        line = '城镇化进行中：一部分农田变成街道和楼房，商店、学校出现，人口向这里聚集。';
      }
      info.set('a', pop);
      info.set('b', ind);
      info.set('c', land);
      cap.set(`${line}（人口与农田比例为示意）`);
    }

    const onTap = (ev: PointerEvent) => {
      if (mode !== 'site') return;
      const keyName = pick(stage, ev, pickables);
      if (!keyName) return;
      const s = sites.find((x) => x.name === keyName);
      if (!s) return;
      ripple(stageHost, ev);
      siteSeen.add(s.name);
      if (siteSeen.size >= 2) done.site(true);
      info.set('a', s.name);
      info.set('b', s.pros);
      info.set('c', s.cons);
      cap.set(`${s.name}：优点是${s.pros}；不足是${s.cons}。`);
    };
    stage.canvas.addEventListener('pointerup', onTap);
    const offHover = hoverable(stage, pickables, (name) => {
      if (!name || mode !== 'site') return;
      const s = sites.find((x) => x.name === name);
      if (s) cap.set(`${s.name}：点一下比较它的优点和不足`);
    });

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const landPanel = el('div', { class: 'ctl-group' });
    deck.appendChild(landPanel);
    const urbanSlider = slider(landPanel, {
      label: '城镇化',
      min: 0,
      max: 100,
      step: 1,
      value: 0,
      format: (v) => `${v}%`,
      onInput: (v) => {
        if (mode !== 'land') return;
        if (v >= 90) done.urban(true);
        paintUrban(v / 100);
        describe(v / 100);
        bV.classList.toggle('on', v < 8);
        bC.classList.toggle('on', v > 92);
      },
    });
    const landRow = el('div', { class: 'chip-row' });
    const bV = el('button', { class: 'chip on', type: 'button', text: '乡村景观' }) as HTMLButtonElement;
    const bC = el('button', { class: 'chip', type: 'button', text: '城镇景观' }) as HTMLButtonElement;
    bV.addEventListener('click', () => urbanSlider.set(0));
    bC.addEventListener('click', () => urbanSlider.set(100));
    landRow.append(bV, bC);
    landPanel.appendChild(landRow);
    const foot = note(landPanel, '景观差异来自生产生活方式。拖到中间，能看见农田怎样一点点变成街道和楼房。');

    function renderDeck() {
      const land = mode === 'land';
      landPanel.style.display = land ? '' : 'none';
      if (mode === 'land') {
        foot.textContent = '景观差异来自生产生活方式。拖到中间，能看见农田怎样一点点变成街道和楼房。';
        describe(urban);
      } else if (mode === 'site') {
        info.set('a', '点甲 / 乙 / 丙');
        info.set('b', '—');
        info.set('c', '—');
        foot.textContent = '选址要权衡水源、地形、交通和灾害，没有十全十美的地点。';
        cap.set('点一处标记：河岸、路边和高地，各有什么利弊？');
      } else {
        foot.textContent = '城乡联系：农产品、劳动力流向城镇，服务和信息回流乡村。';
        describe(1);
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'land', label: '景观对比' },
        { v: 'site', label: '聚落选址' },
        { v: 'flow', label: '城乡联系' },
      ],
      value: 'land',
      onChange: (v) => {
        mode = v as typeof mode;
        modeSeen.add(v);
        if (modeSeen.size >= 3) done.flow(true);
        siteGroup.visible = v === 'site';
        flows.visible = v === 'flow';
        paintUrban(mode === 'land' ? urban : mode === 'flow' ? 1 : 0);
        if (v === 'flow') {
          stage.rig.dist = 28;
          stage.rig.target.set(0, 0.6, -0.2);
        } else if (v === 'site') {
          stage.rig.dist = 20;
          stage.rig.target.set(1.2, 0.4, -0.4);
        } else {
          stage.rig.dist = 18;
          stage.rig.target.set(-0.4, 0.2, -0.4);
        }
        renderDeck();
      },
    });

    deck.insertBefore(info.row, modeRow);
    paintUrban(0);
    describe(0);

    stage.onFrame((dt, t) => {
      water.update(dt, [0.035, 0.004]);
      pondW.update(dt, [0.006, 0.004]);
      cars.forEach((c, i) => {
        const dir = i % 2 ? 1 : -1;
        c.rotation.y = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
        c.position.z = -5.2 + ((((t * 0.45 + i * 1.7) * dir) % 5.6) + 5.6) % 5.6;
      });
      truck.visible = mode === 'flow' || urban > 0.32;
      if (truck.visible) truck.position.x = Math.sin(t * 0.35) * (mode === 'flow' ? 10 : 6);
      if (mode === 'flow') {
        for (const d of dots) {
          d.t = (d.t + dt * d.speed) % 1;
          d.mesh.position.copy(d.curve.getPoint(d.t));
        }
      }
    });

    return cleanup(() => stage.canvas.removeEventListener('pointerup', onTap), offHover, () => stage.dispose());
  },
};
