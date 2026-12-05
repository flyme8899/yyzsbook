import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, roundRectPath } from '../core/canvasKit';
import {
  Builder,
  cloud as cloudModel,
  cropRows,
  fbm,
  fence,
  forest,
  grassTufts,
  house,
  lamp,
  mat,
  ribbon,
  rng,
  rock,
  snowOnRoof,
  tree,
  waterMaterial,
  windTurbine,
  type TreeKind,
} from '../core/models';
import { createStage, matte } from '../core/threeKit';
import type { Section } from '../data/types';
import { note, readout, slider } from '../ui/kit';
import { caption, cleanup, setFont } from './helpers';

type Weather = 'sunny' | 'cloudy' | 'overcast' | 'rain' | 'snow' | 'wind';
type Sym = Weather;

const DIRS = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];
const SYMBOLS: { v: Sym; label: string }[] = [
  { v: 'sunny', label: '晴' },
  { v: 'cloudy', label: '多云' },
  { v: 'overcast', label: '阴' },
  { v: 'rain', label: '小雨' },
  { v: 'snow', label: '雪' },
  { v: 'wind', label: '大风' },
];
const CITIES = ['北京', '上海', '广州'];

const PRESETS: Record<Weather, { temp: number; cloud: number; precip: number; wind: number; dir: number; vis: number }> = {
  sunny: { temp: 26, cloud: 1, precip: 0, wind: 2, dir: 4, vis: 22 },
  cloudy: { temp: 24, cloud: 5, precip: 0, wind: 3, dir: 3, vis: 16 },
  overcast: { temp: 21, cloud: 9, precip: 0, wind: 3, dir: 2, vis: 10 },
  rain: { temp: 18, cloud: 10, precip: 6, wind: 4, dir: 1, vis: 6 },
  snow: { temp: -3, cloud: 9, precip: 5, wind: 3, dir: 0, vis: 4 },
  wind: { temp: 15, cloud: 4, precip: 0, wind: 7, dir: 7, vis: 14 },
};

function skyPhrase(temp: number, cloud: number, precip: number) {
  if (precip >= 8) return temp <= 0 ? '大雪' : '暴雨';
  if (precip >= 4) return temp <= 0 ? '中雪' : '中雨';
  if (precip >= 1) return temp <= 0 ? '小雪' : '小雨';
  if (cloud >= 8) return '阴';
  if (cloud >= 3) return '多云';
  return '晴';
}

export const ch4_1: Section = {
  id: 'ch4-1',
  chapterId: 'ch4',
  kicker: '第四章 · 第一节',
  title: '多变的天气',
  page: 66,
  headings: ['天气及其影响', '天气预报', '天气与气候的区别'],
  intro: '天气是短时间里的大气状况，说变就变；气候是一个地方多年的平均状况。看懂天气符号，就能读懂天气预报。',
  points: [
    { h: '天气', t: '天气是一个地方短时间里的大气状况，常用气温、风力风向、降水、能见度等要素描述。' },
    { h: '气候', t: '气候是一个地方多年的天气平均状况，具有相对稳定性。' },
    { h: '天气预报', t: '天气预报用天气符号表示晴、阴、雨、雪、风等状况，并给出气温和风力。' },
    { h: '气象灾害', t: '暴雨、台风、干旱、寒潮等气象灾害需要提前防御，关注预警信息。' },
  ],
  figure: { slot: 'ch4-1/weather-symbols', page: 67, caption: '常用天气符号与天气预报图' },
  extend: [
    '天气预警信号分为蓝、黄、橙、红四级，红色最高；收到预警时应减少外出、注意安全。',
    '手机天气 App 的「体感温度」综合了气温、湿度和风速，和温度计读数不完全一样。',
  ],
  hint: '先让学生说「今天天气怎么样」，再问「我们这里冬天一般什么天气」，天气和气候的区别就出来了。',
  build(stageHost, deck) {
    const threeHost = el('div', { class: 'substage' });
    stageHost.appendChild(threeHost);
    const stage = createStage(threeHost, { fov: 36, dist: 13.5, minDist: 7, maxDist: 24, autoRotate: 0, rich: true });
    stage.rig.pitch = 0.42;
    stage.rig.yaw = 0.62;
    stage.rig.target.set(0, 0.4, 0.2);
    const cap = caption(stageHost, '调节气温、云量、降水、风和能见度，小镇会马上变。');

    const dirs = stage.scene.children.filter((o) => (o as THREE.DirectionalLight).isDirectionalLight) as THREE.DirectionalLight[];
    const key = dirs[0];
    const hemi = stage.scene.children.find((o) => (o as THREE.HemisphereLight).isHemisphereLight) as THREE.HemisphereLight;
    const fog = new THREE.Fog(0xf3e7d2, 10, 28);
    stage.scene.fog = fog;
    stage.scene.background = new THREE.Color(0xf4e6cc);

    const r = rng(41);
    const creekPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      creekPts.push(new THREE.Vector3(-8.2 + t * 7.4, 0, -2.7 + Math.sin(t * 3.2) * 0.45 - t * 1.5));
    }
    const creekSamples = new THREE.CatmullRomCurve3(creekPts).getPoints(80);
    const creekDist = (x: number, z: number) => {
      let d = 99;
      for (const p of creekSamples) d = Math.min(d, Math.hypot(p.x - x, p.z - z));
      return d;
    };
    const townH = (x: number, z: number) => {
      const back = z < -3.2 ? Math.pow((-3.2 - z) / 2.8, 1.6) * (0.9 + 0.6 * fbm(x * 0.35, z * 0.4, 3)) : 0;
      const roll = (fbm(x * 0.4 + 2, z * 0.4, 3) - 0.5) * 0.12 * Math.min(1, Math.abs(z - 1.35) / 1.5);
      const cd = creekDist(x, z);
      const carve = cd < 0.55 ? -0.12 * (1 - cd / 0.55) ** 1.5 : 0;
      return Math.max(-0.12, back + roll + carve);
    };

    const groundGeo = new THREE.PlaneGeometry(16, 12, 96, 72);
    groundGeo.rotateX(-Math.PI / 2);
    {
      const p = groundGeo.attributes.position;
      const cols = new Float32Array(p.count * 3);
      const a = new THREE.Color(0x92ad6e);
      const b2 = new THREE.Color(0x7c9a5b);
      const hill = new THREE.Color(0x86a067);
      const bank = new THREE.Color(0xb9b088);
      const c = new THREE.Color();
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        const z = p.getZ(i);
        const y = townH(x, z);
        p.setY(i, y);
        c.copy(a).lerp(b2, fbm(x * 0.5, z * 0.5, 3));
        if (y > 0.25) c.lerp(hill, Math.min(1, y * 0.6));
        const cd = creekDist(x, z);
        if (cd < 0.6) c.lerp(bank, 1 - cd / 0.6);
        c.multiplyScalar(0.95 + fbm(x * 3, z * 3, 2) * 0.1);
        cols.set([c.r, c.g, c.b], i * 3);
      }
      groundGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      groundGeo.computeVertexNormals();
    }
    const groundMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    stage.root.add(ground);
    const snowBlanket = new THREE.Mesh(
      groundGeo,
      new THREE.MeshStandardMaterial({ color: 0xf3f6f5, roughness: 0.92, transparent: true, opacity: 0.94 }),
    );
    snowBlanket.position.y = 0.015;
    snowBlanket.receiveShadow = true;
    snowBlanket.visible = false;
    stage.root.add(snowBlanket);

    const road = new THREE.Mesh(new THREE.BoxGeometry(16, 0.045, 1.25), new THREE.MeshStandardMaterial({ color: 0xd5c6a4, roughness: 0.9 }));
    road.position.set(0, 0.03, 1.35);
    road.receiveShadow = true;
    stage.root.add(road);
    const lane = new THREE.Group();
    for (let i = 0; i < 16; i++) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.01, 0.05), mat(0xf4f0e4, { rough: 0.6 }));
      d.position.set(-7.6 + i * 1.0, 0.058, 1.35);
      lane.add(d);
    }
    stage.root.add(lane);
    for (const z of [0.7, 2.0]) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(16, 0.06, 0.07), mat(0xc4b99f, { rough: 0.9 }));
      curb.position.set(0, 0.035, z);
      stage.root.add(curb);
    }

    const creekWater = waterMaterial(0x6fa2a4, 2.5, 0.92);
    const creekRibbon = ribbon(
      creekPts.map((p) => new THREE.Vector3(p.x, -0.035, p.z)),
      0.62,
    );
    const creek = new THREE.Mesh(creekRibbon.geometry, creekWater.material);
    creek.receiveShadow = true;
    stage.root.add(creek);
    const footbridge = new Builder()
      .add(new THREE.BoxGeometry(0.42, 0.05, 1.0), mat(0xa4865e), [0, 0.08, 0])
      .add(new THREE.BoxGeometry(0.03, 0.18, 1.0), mat(0x8a6a45), [0.2, 0.17, 0])
      .add(new THREE.BoxGeometry(0.03, 0.18, 1.0), mat(0x8a6a45), [-0.2, 0.17, 0])
      .build();
    const fbP = creekRibbon.curve.getPoint(0.55);
    footbridge.position.set(fbP.x, 0, fbP.z);
    footbridge.rotation.y = Math.atan2(creekRibbon.curve.getTangent(0.55).x, creekRibbon.curve.getTangent(0.55).z) + Math.PI / 2;
    stage.root.add(footbridge);
    const reeds = grassTufts([8, 2], 90, 3, 0x87a25a, (x, z) => {
      const d = creekDist(x - 4.4, z - 3.6);
      return d < 0.3 || d > 0.6;
    });
    reeds.position.set(-4.4, -0.02, -3.6);
    stage.root.add(reeds);

    const backForest: { x: number; y: number; z: number; s: number }[] = [];
    for (let i = 0; i < 40; i++) {
      const x = -7.8 + r() * 15.6;
      const z = -4.6 - r() * 1.3;
      backForest.push({ x, y: townH(x, z) - 0.02, z, s: 0.8 + r() * 0.5 });
    }
    stage.root.add(forest('conifer', backForest.slice(0, 22), 0));
    stage.root.add(forest('broad', backForest.slice(22), 2));

    const fields = new THREE.Group();
    const plot = (x: number, z: number, w: number, d: number, soil: number, crop: number) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), mat(soil, { rough: 1 }));
      s.position.set(x, 0.02, z);
      s.receiveShadow = true;
      const rows = cropRows(w - 0.16, d - 0.16, crop, Math.round(d * 5), Math.round(w * 6));
      rows.position.set(x, 0.035, z);
      fields.add(s, rows);
    };
    plot(4.2, -3.6, 2.2, 1.2, 0x9a8a62, 0xc9b25a);
    plot(6.3, -3.4, 1.6, 1.4, 0x8f8458, 0x6f9a44);
    plot(-5.6, 3.3, 2.4, 1.3, 0x9a8a62, 0x7fa24a);
    stage.root.add(fields);

    const houses: THREE.Group[] = [];
    const housePos: [number, number, Parameters<typeof house>[0]][] = [
      [-5.1, -0.9, { w: 1.35, d: 1.0, wall: 0xf3e6cf, roofColor: 0xa86a48, porch: true }],
      [-2.5, -2.35, { w: 1.1, d: 0.95, floors: 2, floorH: 0.5, wall: 0xe7d3b4, roofColor: 0x5f6f73, roof: 'hip' }],
      [0.15, -0.7, { w: 1.3, d: 1.0, wall: 0xf7f1e4, roofColor: 0xb07a48, shutters: 0x7f6a52 }],
      [2.7, -2.15, { w: 1.2, d: 0.95, wall: 0xefe2c9, roofColor: 0x8f5a42, roof: 'hip', chimney: false }],
      [5.05, -0.85, { w: 1.15, d: 0.95, floors: 2, floorH: 0.5, wall: 0xe8d8c0, roofColor: 0xa86a48 }],
    ];
    const snowCaps: THREE.Mesh[] = [];
    housePos.forEach(([x, z, o], i) => {
      const h = house(o);
      h.position.set(x, 0, z);
      h.rotation.y = i % 2 === 0 ? 0 : 0.08;
      stage.root.add(h);
      houses.push(h);
      const s = snowOnRoof(h);
      if (s) snowCaps.push(s);
    });
    const fences: [number, number, number, number][] = [
      [-5.1, 0.05, 2.0, 0],
      [0.15, 0.15, 1.9, 0],
      [5.05, 0.05, 1.7, 0],
      [-6.15, -0.45, 1.0, Math.PI / 2],
    ];
    for (const [x, z, len, rot] of fences) {
      const f = fence(len);
      f.position.set(x, 0, z);
      f.rotation.y = rot;
      stage.root.add(f);
    }
    for (let i = 0; i < 4; i++) {
      const l = lamp(0.8);
      l.position.set(-5.8 + i * 3.8, 0, 0.62);
      l.rotation.y = -Math.PI / 2;
      stage.root.add(l);
    }
    for (let i = 0; i < 7; i++) {
      const rk = rock(0.08 + r() * 0.08, i);
      const p = creekRibbon.curve.getPoint(0.1 + i * 0.12);
      rk.position.set(p.x + (r() - 0.5) * 0.9, 0, p.z + (r() - 0.5) * 0.9);
      stage.root.add(rk);
    }

    // 风力发电机：风越大转得越快，直观表达「风力」这一要素
    const turbines: THREE.Object3D[] = [];
    for (const [x, z, h] of [
      [-7.4, -3.9, 2.2],
      [-6.3, -4.2, 2.5],
      [-5.2, -3.8, 2.0],
    ]) {
      const tw = windTurbine(h);
      tw.position.set(x, townH(x, z) - 0.02, z);
      tw.rotation.y = 0.5;
      stage.root.add(tw);
      turbines.push(tw.userData.rotor as THREE.Object3D);
    }

    const trees: THREE.Object3D[] = [];
    const treeSpots: [number, number, TreeKind, number][] = [
      [-6.2, -2.6, 'conifer', 1.25],
      [-6.7, -2.1, 'conifer', 0.95],
      [-4.2, 0.15, 'broad', 1.15],
      [-1.2, -3.4, 'broad', 1.3],
      [-0.6, -3.7, 'poplar', 1.4],
      [1.3, 0.05, 'conifer', 1.0],
      [1.65, -0.25, 'bush', 0.8],
      [3.8, -3.3, 'broad', 1.35],
      [6.1, -2.4, 'conifer', 1.15],
      [6.5, -1.9, 'poplar', 1.3],
      [-6.4, 2.5, 'broad', 1.35],
      [4.6, 2.7, 'broad', 1.0],
      [5.3, 3.0, 'bush', 0.8],
      [-3.6, 2.6, 'conifer', 0.95],
      [-1.6, 2.9, 'bush', 0.85],
      [2.0, 2.6, 'poplar', 1.25],
      [-3.4, -0.6, 'bush', 0.7],
      [3.7, -0.2, 'bush', 0.75],
    ];
    treeSpots.forEach(([x, z, kind, h], i) => {
      const t = tree(kind, h, i);
      t.position.set(x, townH(x, z), z);
      stage.root.add(t);
      trees.push(t);
    });

    const vane = new Builder()
      .add(new THREE.CylinderGeometry(0.018, 0.024, 0.7, 6), mat(0x5b544a, { rough: 0.5, metal: 0.4 }), [0, 0.35, 0])
      .add(new THREE.ConeGeometry(0.07, 0.24, 6), mat(0xc2714f, { rough: 0.5, metal: 0.3 }), [0.2, 0.72, 0], [0, 0, -Math.PI / 2])
      .add(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 5), mat(0x5b544a, { rough: 0.5, metal: 0.4 }), [0, 0.72, 0], [0, 0, Math.PI / 2])
      .add(new THREE.BoxGeometry(0.16, 0.12, 0.015), mat(0xc2714f, { rough: 0.5, metal: 0.3 }), [-0.2, 0.72, 0])
      .add(new THREE.SphereGeometry(0.035, 8, 6), mat(0xd9a441, { rough: 0.3, metal: 0.5 }), [0, 0.72, 0])
      .build();
    vane.position.set(0.15, (houses[2].userData.roofTop as number) - 0.05, -0.7);
    stage.root.add(vane);

    const linePole = mat(0x6e5136, { rough: 0.85 });
    const linePoleA = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.85, 6), linePole);
    linePoleA.position.set(-4.5, 0.42, 0.4);
    linePoleA.castShadow = true;
    const linePoleB = linePoleA.clone();
    linePoleB.position.x = -3.55;
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.95, 4), mat(0xe8e2d4));
    rope.rotation.z = Math.PI / 2;
    rope.position.set(-4.02, 0.8, 0.4);
    const cloth = new THREE.Mesh(
      new THREE.PlaneGeometry(0.7, 0.18, 6, 1).translate(0, -0.09, 0),
      new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.9, side: THREE.DoubleSide }),
    );
    cloth.position.set(-4.02, 0.8, 0.4);
    cloth.castShadow = true;
    stage.root.add(linePoleA, linePoleB, rope, cloth);

    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), new THREE.MeshBasicMaterial({ color: 0xf6cf74, toneMapped: false }));
    sun.position.set(5.2, 5.6, -3.4);
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0xffe3a0, transparent: true, opacity: 0.25, depthWrite: false, toneMapped: false }),
    );
    sun.add(halo);
    stage.root.add(sun);

    const clouds: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const g = cloudModel(i * 3 + 1, 1);
      g.position.set(-7 + i * 2.8, 4.6 + (i % 2) * 0.35, -2.4 + (i % 3) * 0.9);
      g.rotation.y = (i % 3) * 0.4;
      stage.root.add(g);
      clouds.push(g);
    }
    const cloudBright = new THREE.Color(0xffffff);
    const cloudDark = new THREE.Color(0x9aa5a8);

    const puddles = new THREE.Group();
    const puddleW = waterMaterial(0x8fa9ab, 1, 0.75);
    for (const [x, z, s] of [
      [-2.2, 1.1, 0.4],
      [1.6, 1.6, 0.3],
      [3.9, 1.2, 0.36],
      [-0.6, -1.6, 0.32],
    ]) {
      const m = new THREE.Mesh(new THREE.CircleGeometry(s, 16), puddleW.material);
      m.rotation.x = -Math.PI / 2;
      m.scale.set(1.4, 1, 1);
      m.position.set(x, 0.06, z);
      puddles.add(m);
    }
    puddles.visible = false;
    stage.root.add(puddles);

    const rainCount = 650;
    const rainPos = new Float32Array(rainCount * 6);
    for (let i = 0; i < rainCount; i++) {
      const x = (Math.random() - 0.5) * 16;
      const y = Math.random() * 6.5;
      const z = (Math.random() - 0.5) * 12;
      rainPos.set([x, y, z, x, y + 0.22, z], i * 6);
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
    const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0x7fa6ad, transparent: true, opacity: 0.6 }));
    rain.visible = false;
    stage.root.add(rain);

    const snowCount = 420;
    const snowPos = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 16;
      snowPos[i * 3 + 1] = Math.random() * 6.5;
      snowPos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.11, transparent: true, opacity: 0.92 }));
    snow.visible = false;
    stage.root.add(snow);

    let temp = 26;
    let cloud = 1;
    let precip = 0;
    let wind = 2;
    let dir = 4;
    let vis = 22;

    const info = readout(deck, [
      { key: 't', label: '气温', value: '26 ℃' },
      { key: 'w', label: '风', value: '南风 2 级' },
      { key: 'v', label: '能见度', value: '22 km' },
    ]);

    function syncScene() {
      const phrase = skyPhrase(temp, cloud, precip);
      const snowing = precip >= 1 && temp <= 0;
      const raining = precip >= 1 && temp > 0;
      const cover = Math.min(1, cloud / 10 * 0.75 + (precip / 10) * 0.45);
      rain.visible = raining;
      snow.visible = snowing;
      rainGeo.setDrawRange(0, Math.floor((precip / 10) * rainCount) * 2);
      snowGeo.setDrawRange(0, Math.floor((precip / 10) * snowCount));
      (rain.material as THREE.LineBasicMaterial).opacity = 0.35 + Math.min(precip, 8) * 0.06;
      sun.visible = cover < 0.72 && precip < 3;
      const grey = Math.min(1, Math.max(0, (cloud - 4) / 6) * 0.6 + (precip > 0 ? 0.35 : 0));
      clouds.forEach((g, i) => {
        g.visible = cloud >= 1;
        g.scale.set(0.5 + cloud * 0.085 + (precip > 0 ? 0.15 : 0), 0.5 + cloud * 0.065 + (precip > 0 ? 0.2 : 0), 0.55 + cloud * 0.08);
        g.position.y = 4.8 - cover * 0.7 + (i % 2) * 0.2;
        (g.material as THREE.MeshStandardMaterial).color.copy(cloudBright).lerp(cloudDark, grey);
      });
      const white = snowing || temp < -1;
      snowCaps.forEach((m) => (m.visible = white));
      snowBlanket.visible = white;
      puddles.visible = raining && precip >= 3;
      groundMat.color.set(raining ? 0xc7cfbf : 0xffffff);
      (road.material as THREE.MeshStandardMaterial).color.set(raining ? 0xb5a78c : white ? 0xe4e8e4 : 0xd5c6a4);
      (road.material as THREE.MeshStandardMaterial).roughness = raining ? 0.45 : 0.9;
      key.intensity = 2.5 * (1 - cover * 0.72);
      key.color.set(temp < 0 ? 0xd5e2ee : 0xffeccc);
      stage.scene.environmentIntensity = 0.42 * (1 - cover * 0.35);
      if (hemi) {
        hemi.intensity = 0.95 * (1 - cover * 0.28);
        hemi.color.set(raining || cover > 0.7 ? 0xc9d4d2 : 0xfff4e2);
        hemi.groundColor.set(snowing ? 0xd5ddd8 : 0x8a7d64);
      }
      const sky = snowing ? 0xe3eaee : raining ? 0xc3cfcc : cover > 0.65 ? 0xd5dbd6 : 0xf6e7cc;
      (stage.scene.background as THREE.Color).set(sky);
      fog.color.set(sky);
      fog.near = 6 + vis * 0.45;
      fog.far = 16 + vis * 1.35;
      const deg = dir * 45 * (Math.PI / 180);
      vane.rotation.y = Math.PI / 2 - deg;
      info.set('t', `${temp} ℃`);
      info.set('w', `${DIRS[dir]}风 ${wind} 级`);
      info.set('v', `${vis} km`);
      let warn = '';
      if (precip >= 8 && temp > 0) warn = '降水很强，接近课本说的暴雨，要关注预警、减少外出。';
      else if (wind >= 7) warn = '风力很大，注意高空坠物。';
      else if (temp <= -8) warn = '气温很低，接近寒潮，注意防冻。';
      else if (vis <= 2 && precip === 0) warn = '几乎没降水但能见度很低，这就是雾对出行的影响。';
      cap.textContent = `${phrase}，${DIRS[dir]}风 ${wind} 级，气温 ${temp}℃，能见度 ${vis} 千米。${warn}`;
    }

    stage.onFrame((dt) => {
      const deg = dir * 45 * (Math.PI / 180);
      const wx = -Math.sin(deg) * (0.35 + wind * 0.28);
      const wz = Math.cos(deg) * (0.35 + wind * 0.28);
      const t = performance.now() / 1000;
      trees.forEach((tree, i) => {
        const amp = 0.012 + wind * 0.012;
        tree.rotation.z = Math.sin(t * (1.1 + wind * 0.18) + i) * amp;
        tree.rotation.x = Math.cos(t * 0.8 + i * 0.6) * amp * 0.6;
      });
      cloth.rotation.x = -0.15 - wind * 0.05 + Math.sin(t * (2 + wind)) * wind * 0.03;
      // 风机转速随风力变化；无风时几乎停转
      turbines.forEach((rotor, i) => {
        rotor.rotation.z -= dt * (0.25 + wind * 1.5) * (1 + i * 0.08);
      });
      cloth.lookAt(cloth.position.x + wx, cloth.position.y, cloth.position.z + wz);
      clouds.forEach((g) => {
        g.position.x += wx * dt * 0.22;
        g.position.z += wz * dt * 0.08;
        if (g.position.x > 9) g.position.x = -9;
        if (g.position.x < -9) g.position.x = 9;
      });
      const fall = (geo: THREE.BufferGeometry, n: number, speed: number) => {
        const attr = geo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < n; i++) {
          let x = attr.getX(i) + wx * dt;
          let y = attr.getY(i) - speed * dt;
          let z = attr.getZ(i) + wz * dt * 0.6;
          if (y < 0) y = 6.2;
          if (x > 8.2) x = -8.2;
          if (x < -8.2) x = 8.2;
          if (z > 6) z = -6;
          if (z < -6) z = 6;
          attr.setXYZ(i, x, y, z);
        }
        attr.needsUpdate = true;
      };
      creekWater.update(dt, [0.05 + wind * 0.004, 0.01]);
      puddleW.update(dt, [0.004 * wind, 0.003]);
      if (rain.visible) {
        const attr = rainGeo.attributes.position as THREE.BufferAttribute;
        const speed = 2.4 + precip * 0.28;
        const len = 0.18 + precip * 0.02;
        for (let i = 0; i < rainGeo.drawRange.count / 2; i++) {
          const k = i * 2;
          let x = attr.getX(k) + wx * dt;
          let y = attr.getY(k) - speed * dt;
          let z = attr.getZ(k) + wz * dt * 0.6;
          if (y < 0) y = 6.2;
          if (x > 8.2) x = -8.2;
          if (x < -8.2) x = 8.2;
          if (z > 6) z = -6;
          if (z < -6) z = 6;
          attr.setXYZ(k, x, y, z);
          attr.setXYZ(k + 1, x - wx * 0.06, y + len, z - wz * 0.04);
        }
        attr.needsUpdate = true;
      }
      if (snow.visible) fall(snowGeo, snowGeo.drawRange.count, 0.7 + precip * 0.08);
    });

    const townPanel = el('div', { class: 'ctl-group' });
    const grid = el('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px 12px' } });
    townPanel.appendChild(grid);
    const touch = () => {
      wRow.querySelectorAll('.chip').forEach((n) => n.classList.remove('on'));
      syncScene();
    };
    const tempSlider = slider(grid, { label: '气温', min: -15, max: 38, step: 1, value: temp, format: (v) => `${v} ℃`, onInput: (v) => { temp = v; touch(); } });
    const cloudSlider = slider(grid, { label: '云量', min: 0, max: 10, step: 1, value: cloud, format: (v) => `${v} 成`, onInput: (v) => { cloud = v; touch(); } });
    const precipSlider = slider(grid, { label: '降水', min: 0, max: 10, step: 1, value: precip, format: (v) => (v === 0 ? '无' : String(v)), onInput: (v) => { precip = v; touch(); } });
    const windSlider = slider(grid, { label: '风力', min: 0, max: 9, step: 1, value: wind, format: (v) => `${v} 级`, onInput: (v) => { wind = v; touch(); } });
    const dirSlider = slider(grid, { label: '风向', min: 0, max: 7, step: 1, value: dir, format: (v) => `${DIRS[v]}风`, onInput: (v) => { dir = v; touch(); } });
    const visSlider = slider(grid, { label: '能见度', min: 1, max: 30, step: 1, value: vis, format: (v) => `${v} km`, onInput: (v) => { vis = v; touch(); } });

    const wRow = el('div', { class: 'chip-row' });
    const presetKeys: Weather[] = ['sunny', 'cloudy', 'overcast', 'rain', 'snow', 'wind'];
    for (const keyName of presetKeys) {
      const b = el('button', { class: `chip${keyName === 'sunny' ? ' on' : ''}`, type: 'button', text: SYMBOLS.find((s) => s.v === keyName)!.label });
      b.addEventListener('click', () => {
        const p = PRESETS[keyName];
        temp = p.temp;
        cloud = p.cloud;
        precip = p.precip;
        wind = p.wind;
        dir = p.dir;
        vis = p.vis;
        tempSlider.set(p.temp, false);
        cloudSlider.set(p.cloud, false);
        precipSlider.set(p.precip, false);
        windSlider.set(p.wind, false);
        dirSlider.set(p.dir, false);
        visSlider.set(p.vis, false);
        wRow.querySelectorAll('.chip').forEach((n) => n.classList.remove('on'));
        b.classList.add('on');
        syncScene();
      });
      wRow.appendChild(b);
    }
    townPanel.appendChild(wRow);
    note(townPanel, '天气由这些要素一起描述。快捷按钮只是一组常见组合；自己拖滑条，雨和雪会按气温切换。');
    deck.append(info.row, townPanel);
    deck.insertBefore(info.row, townPanel);
    syncScene();

    // 预设按钮会触发一次 input，把「晴」的选中清掉。这里补回。
    wRow.querySelector('.chip')?.classList.add('on');

    // ===== 天气符号贴纸板 =====
    const symHost = el('div', { class: 'substage', style: { display: 'none' } });
    stageHost.appendChild(symHost);
    const c = createCanvas(symHost);
    const symCap = el('div', { class: 'stage-caption', text: '把下面的天气符号拖到城市卡片上，组成一句天气预报。' });
    symHost.appendChild(symCap);
    const cards: Sym[][] = [[], [], []];
    let dragSym: Sym | null = null;
    let dragPos = { x: 0, y: 0 };

    function symLayout() {
      const cardW = (c.w - 28 - 16) / 3;
      const cardH = Math.min(120, c.h * 0.24);
      const trayY = c.h - 128;
      return { cardW, cardH, cardX: (i: number) => 14 + i * (cardW + 8), trayY };
    }

    function drawSymbols() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const { cardW, cardH, cardX, trayY } = symLayout();
      const cy = 52;
      CITIES.forEach((name, i) => {
        const x = cardX(i);
        ctx.fillStyle = 'rgba(255,253,246,.92)';
        roundRectPath(ctx, x, cy, cardW, cardH, 7);
        ctx.fill();
        ctx.strokeStyle = 'rgba(140,115,80,.35)';
        ctx.lineWidth = 1;
        ctx.stroke();
        setFont(ctx, 11, 700);
        ctx.fillStyle = '#4a4236';
        ctx.fillText(name, x + 8, cy + 16);
        cards[i].slice(0, 3).forEach((s, k) => {
          drawSymbol(ctx, s, x + 8 + k * 34, cy + 26, 28);
        });
        if (cards[i].length === 0) {
          ctx.fillStyle = 'rgba(150,130,100,.5)';
          setFont(ctx, 9, 500);
          ctx.fillText('把符号拖到这里', x + 8, cy + cardH - 12);
        }
        if (cards[i].length) {
          setFont(ctx, 9, 500);
          ctx.fillStyle = '#7a6c58';
          ctx.fillText(forecast(name, cards[i]), x + 8, cy + cardH - 12);
        }
      });

      ctx.fillStyle = 'rgba(250,243,229,.8)';
      roundRectPath(ctx, 12, trayY - 8, c.w - 24, 88, 8);
      ctx.fill();
      const tw = (c.w - 24 - 5 * 6) / 6;
      SYMBOLS.forEach((s, i) => {
        const x = 12 + i * (tw + 6);
        const y = trayY;
        if (dragSym === s.v) return;
        ctx.fillStyle = '#fffdf6';
        roundRectPath(ctx, x, y, tw, 64, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(140,115,80,.28)';
        ctx.stroke();
        drawSymbol(ctx, s.v, x + tw / 2 - 16, y + 8, 32);
        setFont(ctx, 9, 500);
        ctx.fillStyle = '#5b5142';
        ctx.textAlign = 'center';
        ctx.fillText(s.label, x + tw / 2, y + 58);
        ctx.textAlign = 'left';
      });

      if (dragSym) {
        drawSymbol(ctx, dragSym, dragPos.x - 18, dragPos.y - 18, 36);
        const i = CITIES.findIndex((_, k) => {
          const x = cardX(k);
          return dragPos.x > x && dragPos.x < x + cardW && dragPos.y > cy && dragPos.y < cy + cardH;
        });
        if (i >= 0) {
          ctx.strokeStyle = C.teal;
          ctx.lineWidth = 2;
          roundRectPath(ctx, cardX(i), cy, cardW, cardH, 7);
          ctx.stroke();
        }
      }
    }
    c.onFrame = drawSymbols;

    function forecast(city: string, syms: Sym[]) {
      const names = syms.map((s) => SYMBOLS.find((x) => x.v === s)!.label);
      const uniq = [...new Set(names)];
      return `${city}：${uniq.join('转')}，${DIRS[dir]}风 ${wind} 级`;
    }

    c.canvas.addEventListener('pointerdown', (ev) => {
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      const { trayY } = symLayout();
      const tw = (c.w - 24 - 5 * 6) / 6;
      if (y > trayY && y < trayY + 64) {
        const i = Math.floor((x - 12) / (tw + 6));
        if (i >= 0 && i < 6) {
          dragSym = SYMBOLS[i].v;
          dragPos = { x, y };
          c.canvas.setPointerCapture(ev.pointerId);
          drawSymbols();
        }
      }
    });
    c.canvas.addEventListener('pointermove', (ev) => {
      if (!dragSym) return;
      const r = c.canvas.getBoundingClientRect();
      dragPos = { x: ev.clientX - r.left, y: ev.clientY - r.top };
      drawSymbols();
    });
    c.canvas.addEventListener('pointerup', (ev) => {
      if (!dragSym) return;
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      const { cardW, cardH, cardX } = symLayout();
      for (let i = 0; i < 3; i++) {
        const cx = cardX(i);
        if (x > cx && x < cx + cardW && y > 52 && y < 52 + cardH) {
          if (cards[i].length < 3) cards[i].push(dragSym);
          break;
        }
      }
      dragSym = null;
      drawSymbols();
    });

    const cardHost = el('div', { class: 'substage concept-host', style: { display: 'none' } });
    stageHost.appendChild(cardHost);
    cardHost.append(
      el(
        'div',
        { class: 'flip-row' },
        flipCard('天气', '短时间的大气状况', '例：今天上午晴，下午转阴有阵雨。', '变化快，需要每天看预报'),
        flipCard('气候', '一个地方多年的平均状况', '例：北京夏季高温多雨，冬季寒冷干燥。', '相对稳定，是多年平均的结果'),
      ),
    );

    const modeRow = el('div');
    deck.insertBefore(modeRow, deck.firstChild);
    let mode: 'town' | 'symbol' | 'concept' = 'town';

    function setMode(m: string) {
      mode = m as typeof mode;
      threeHost.style.display = m === 'town' ? '' : 'none';
      symHost.style.display = m === 'symbol' ? '' : 'none';
      cardHost.style.display = m === 'concept' ? '' : 'none';
      townPanel.style.display = m === 'town' ? '' : 'none';
      info.row.style.display = m === 'town' ? '' : 'none';
      if (m === 'symbol') {
        c.resize();
        drawSymbols();
        symCap.textContent = '把下面的天气符号拖到城市卡片上，组成一句天气预报。';
      }
      cap.style.display = m === 'concept' ? 'none' : '';
    }

    const seg = el('div', { class: 'seg-row' });
    modeRow.appendChild(seg);
    (
      [
        ['town', '天气小镇'],
        ['symbol', '天气符号'],
        ['concept', '天气≠气候'],
      ] as const
    ).forEach(([v, label], i) => {
      const b = el('button', { class: `seg-btn${i === 0 ? ' on' : ''}`, type: 'button', text: label });
      b.addEventListener('click', () => {
        seg.querySelectorAll('.seg-btn').forEach((n) => n.classList.remove('on'));
        b.classList.add('on');
        setMode(v);
      });
      seg.appendChild(b);
    });

    return cleanup(() => stage.dispose(), () => c.destroy());
  },
};

function drawSymbol(ctx: CanvasRenderingContext2D, s: Sym, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x, y);
  const u = size / 32;
  ctx.lineWidth = 1.6 * u;
  const cloud = (dx = 0, dy = 0, col = '#8a9a9e') => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(10 * u + dx, 16 * u + dy, 6 * u, 0, Math.PI * 2);
    ctx.arc(17 * u + dx, 14 * u + dy, 7.5 * u, 0, Math.PI * 2);
    ctx.arc(24 * u + dx, 17 * u + dy, 5.5 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(8 * u + dx, 16 * u + dy, 18 * u, 7 * u);
  };
  if (s === 'sunny') {
    ctx.fillStyle = '#e0a83f';
    ctx.beginPath();
    ctx.arc(16 * u, 16 * u, 6.5 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e0a83f';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(16 * u + Math.cos(a) * 9 * u, 16 * u + Math.sin(a) * 9 * u);
      ctx.lineTo(16 * u + Math.cos(a) * 12.5 * u, 16 * u + Math.sin(a) * 12.5 * u);
      ctx.stroke();
    }
  } else if (s === 'cloudy') {
    ctx.fillStyle = '#e0a83f';
    ctx.beginPath();
    ctx.arc(22 * u, 11 * u, 5 * u, 0, Math.PI * 2);
    ctx.fill();
    cloud(-2 * u, 3 * u, '#9aa9ab');
  } else if (s === 'overcast') {
    cloud(0, 0, '#8a9a9e');
    cloud(-2 * u, -6 * u, '#a7b4b5');
  } else if (s === 'rain') {
    cloud();
    ctx.strokeStyle = '#5b8a9a';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo((10 + i * 6) * u, 25 * u);
      ctx.lineTo((8 + i * 6) * u, 30 * u);
      ctx.stroke();
    }
  } else if (s === 'snow') {
    cloud();
    ctx.strokeStyle = '#7fa9ab';
    for (let i = 0; i < 3; i++) {
      const cx = (10 + i * 6) * u;
      const cy = 27 * u;
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(cx - Math.cos(a) * 2.4 * u, cy - Math.sin(a) * 2.4 * u);
        ctx.lineTo(cx + Math.cos(a) * 2.4 * u, cy + Math.sin(a) * 2.4 * u);
        ctx.stroke();
      }
    }
  } else {
    ctx.strokeStyle = '#6f8f8a';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(4 * u, (10 + i * 6) * u);
      ctx.bezierCurveTo(12 * u, (7 + i * 6) * u, 20 * u, (13 + i * 6) * u, 28 * u, (10 + i * 6) * u);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function flipCard(title: string, sub: string, example: string, key: string) {
  const card = el(
    'div',
    { class: 'flip-card' },
    el(
      'div',
      { class: 'flip-inner' },
      el(
        'div',
        { class: 'flip-face front' },
        el('div', { class: 'fc-title', text: title }),
        el('div', { class: 'fc-sub', text: sub }),
        el('div', { class: 'fc-hint', text: '点一下翻面' }),
      ),
      el(
        'div',
        { class: 'flip-face back' },
        el('div', { class: 'fc-title', text: title }),
        el('div', { class: 'fc-sub', text: example }),
        el('div', { class: 'fc-hint', text: key }),
      ),
    ),
  );
  card.addEventListener('click', () => card.classList.toggle('flipped'));
  return card;
}
