import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, roundRectPath } from '../core/canvasKit';
import { broadleaf, createStage, gableHouse, lowPolyTree, matte } from '../core/threeKit';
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

function grassTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#8eaa6c';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,.045)' : 'rgba(40,70,28,.055)';
    g.fillRect((i * 53) % 256, (i * 97) % 256, 12, 3);
  }
  g.fillStyle = '#d2cb6a';
  g.fillRect(12, 14, 78, 52);
  g.fillStyle = '#7d9448';
  for (let y = 18; y < 62; y += 5) g.fillRect(14, y, 74, 2);
  g.fillStyle = '#b9c56e';
  g.fillRect(150, 168, 86, 58);
  g.fillStyle = '#6d8a42';
  for (let y = 172; y < 222; y += 5) g.fillRect(154, y, 78, 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.2, 1.8);
  tex.anisotropy = 8;
  return tex;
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
    const stage = createStage(threeHost, { fov: 36, dist: 13.5, minDist: 7, maxDist: 24, autoRotate: 0 });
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

    const groundMat = new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 0.96, metalness: 0 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    stage.root.add(ground);

    const road = new THREE.Mesh(new THREE.BoxGeometry(16, 0.045, 1.25), matte(0xd5c6a4));
    road.position.set(0, 0.03, 1.35);
    road.receiveShadow = true;
    stage.root.add(road);
    const lane = new THREE.Mesh(new THREE.BoxGeometry(16, 0.01, 0.06), matte(0xf4f0e4));
    lane.position.set(0, 0.06, 1.35);
    stage.root.add(lane);

    const creekPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      creekPts.push(new THREE.Vector3(-7.2 + t * 4.2, 0.05, -3.4 + Math.sin(t * 3.2) * 0.35));
    }
    const creek = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(creekPts), 20, 0.11, 6, false),
      new THREE.MeshStandardMaterial({ color: 0x7eaaa8, roughness: 0.22, metalness: 0.04 }),
    );
    stage.root.add(creek);

    const hillGeo = new THREE.PlaneGeometry(18, 3.4, 30, 8);
    hillGeo.rotateX(-Math.PI / 2);
    const hp = hillGeo.attributes.position;
    for (let i = 0; i < hp.count; i++) {
      const x = hp.getX(i);
      const z = hp.getZ(i);
      const h = Math.exp(-((z + 0.15) ** 2) / 0.9) * (0.85 + 0.5 * Math.sin(x * 0.55) + 0.22 * Math.sin(x * 1.4));
      hp.setY(i, Math.max(0, h));
    }
    hillGeo.computeVertexNormals();
    const hills = new THREE.Mesh(hillGeo, matte(0x97a884));
    hills.position.set(0, 0, -5.15);
    hills.receiveShadow = true;
    stage.root.add(hills);

    const houses: THREE.Group[] = [];
    const housePos: [number, number, number, number][] = [
      [-5.1, -0.9, 0xf3e6cf, 0xa86a48],
      [-2.5, -2.35, 0xe7d3b4, 0x8f5a42],
      [0.15, -0.7, 0xf7f1e4, 0xb07a48],
      [2.7, -2.15, 0xefe2c9, 0x9a6848],
      [5.05, -0.85, 0xe8d8c0, 0xa86a48],
    ];
    const snowCaps: THREE.Mesh[] = [];
    housePos.forEach(([x, z, wall, roof], i) => {
      const h = gableHouse({ w: 1.15 + (i % 2) * 0.2, d: 0.95, wallH: 0.78, wall, roof });
      h.position.set(x, 0, z);
      h.rotation.y = i % 2 === 0 ? 0 : 0.08;
      stage.root.add(h);
      houses.push(h);
      const capMesh = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), matte(0xf4f7f4, { rough: 1 }));
      capMesh.scale.set(1.15, 0.28, 0.85);
      capMesh.position.set(x, 1.05, z);
      capMesh.visible = false;
      stage.root.add(capMesh);
      snowCaps.push(capMesh);
    });

    const trees: THREE.Object3D[] = [];
    const treeSpots: [number, number, 'b' | 'c', number][] = [
      [-6.2, -2.6, 'c', 1.05],
      [-4.2, 0.15, 'b', 0.95],
      [-1.2, -3.4, 'b', 1.1],
      [1.3, 0.05, 'c', 0.9],
      [3.8, -3.3, 'b', 1.15],
      [6.1, -2.4, 'c', 1.0],
      [-6.4, 2.5, 'b', 1.2],
      [4.6, 2.7, 'b', 0.85],
      [-3.6, 2.6, 'c', 0.8],
    ];
    for (const [x, z, kind, h] of treeSpots) {
      const t = kind === 'b' ? broadleaf(h, 0x4f7a44) : lowPolyTree(h, 0x3e6844);
      t.position.set(x, 0, z);
      stage.root.add(t);
      trees.push(t);
    }

    const vane = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.7, 6), matte(0x6b6154));
    pole.position.y = 0.35;
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.28, 5), matte(0xc2714f));
    arrow.rotation.z = -Math.PI / 2;
    arrow.position.set(0.16, 0.72, 0);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.03), matte(0xc2714f));
    tail.position.set(-0.12, 0.72, 0);
    vane.add(pole, arrow, tail);
    vane.position.set(0.15, 1.15, -0.7);
    stage.root.add(vane);

    const linePoleA = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.85, 5), matte(0x6b6154));
    linePoleA.position.set(-4.5, 0.42, -0.15);
    const linePoleB = linePoleA.clone();
    linePoleB.position.x = -3.55;
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.16), matte(0xf4f0e6));
    cloth.position.set(-4.02, 0.72, -0.15);
    stage.root.add(linePoleA, linePoleB, cloth);

    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 14), new THREE.MeshBasicMaterial({ color: 0xf2c56a }));
    sun.position.set(5.2, 5.6, -3.4);
    stage.root.add(sun);

    const clouds: THREE.Group[] = [];
    for (let i = 0; i < 5; i++) {
      const g = new THREE.Group();
      for (let k = 0; k < 3; k++) {
        const puff = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.42 + k * 0.12, 1),
          matte(0xf7f4ec, { opacity: 0.94, rough: 1 }),
        );
        puff.position.set(k * 0.5 - 0.45, Math.sin(k) * 0.1, (k % 2) * 0.12);
        g.add(puff);
      }
      g.position.set(-6.5 + i * 3.1, 4.6 + (i % 2) * 0.35, -2.2 + (i % 3) * 0.8);
      stage.root.add(g);
      clouds.push(g);
    }

    const rainCount = 650;
    const rainPos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPos[i * 3] = (Math.random() - 0.5) * 16;
      rainPos[i * 3 + 1] = Math.random() * 6.5;
      rainPos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
    const rain = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: 0x8fb8bc, size: 0.07, transparent: true, opacity: 0.8 }));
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
      rainGeo.setDrawRange(0, Math.floor((precip / 10) * rainCount));
      snowGeo.setDrawRange(0, Math.floor((precip / 10) * snowCount));
      (rain.material as THREE.PointsMaterial).size = 0.05 + Math.min(precip, 8) * 0.008;
      sun.visible = cover < 0.72 && precip < 3;
      clouds.forEach((g, i) => {
        g.visible = cloud >= 1;
        g.scale.setScalar(0.45 + cloud * 0.08 + (precip > 0 ? 0.15 : 0));
        g.position.y = 4.8 - cover * 0.7 + (i % 2) * 0.2;
      });
      snowCaps.forEach((m) => (m.visible = snowing || temp < -1));
      groundMat.color.set(snowing || temp < -1 ? 0xe7eeea : raining ? 0x9aab84 : 0xffffff);
      road.material instanceof THREE.MeshStandardMaterial && road.material.color.set(raining ? 0xc4b496 : snowing ? 0xe4e8e4 : 0xd5c6a4);
      key.intensity = 2.15 * (1 - cover * 0.72);
      key.color.set(temp < 0 ? 0xd5e2ee : 0xfff1d4);
      if (hemi) {
        hemi.intensity = 1.05 * (1 - cover * 0.28);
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
      if (rain.visible) fall(rainGeo, rainGeo.drawRange.count, 2.4 + precip * 0.28);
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
