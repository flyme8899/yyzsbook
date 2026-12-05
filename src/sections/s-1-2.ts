import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { circleAtLat, createStage, globeMesh, graticule, latLonToVec3, matte, textSprite, applyLabelScale } from '../core/threeKit';
import { globeTexture } from '../core/textures';
import type { Section } from '../data/types';
import { button, chips, note, readout, segmented, taskList } from '../ui/kit';
import { caption, cleanup } from './helpers';

const CITIES = [
  { name: '北京', lat: 39.9, lon: 116.4 },
  { name: '新加坡', lat: 1.3, lon: 103.8 },
  { name: '悉尼', lat: -33.9, lon: 151.2 },
  { name: '开罗', lat: 30.0, lon: 31.2 },
  { name: '纽约', lat: 40.7, lon: -74.0 },
  { name: '里约', lat: -22.9, lon: -43.2 },
];

const SHAPE_STEPS = [
  { t: '天圆地方', d: '古人凭直觉认为「天圆如张盖，地方如棋局」，这是对地球形状最早的想象。' },
  { t: '月食', d: '月食时，地球投在月面上的影子总是圆弧形，说明地球是个球体。' },
  { t: '环球航行', d: '麦哲伦船队完成环球航行，用实践证明地球是球体。' },
  { t: '卫星影像', d: '航天器从太空拍摄的照片，让我们直接看到地球是一个球体。' },
];

export const ch1_2: Section = {
  id: 'ch1-2',
  chapterId: 'ch1',
  kicker: '第一章 · 第二节',
  title: '地球与地球仪',
  page: 11,
  headings: ['地球的形状和大小', '地球仪', '经纬网'],
  intro: '人类用了很久才确认脚下的大地是个球。今天我们用一个地球仪，把它的形状、地轴、经纬线一次看清楚。',
  points: [
    { h: '形状', t: '地球是一个球体。从「天圆地方」到月食、环球航行、卫星影像，人类对地球形状的认识经过了一个漫长的过程。' },
    { h: '大小', t: '平均半径约 6371 千米，赤道周长约 4 万千米，表面积约 5.1 亿平方千米（约数）。' },
    { h: '地球仪', t: '地球仪是地球的模型。地轴是穿过地心、连接南北两极的假想轴，地球仪可以绕地轴转动。' },
    { h: '纬线', t: '纬线是与赤道平行的圆圈，赤道最长、为 0°；赤道以北为北半球，以南为南半球。' },
    { h: '经线', t: '经线是连接南北两极的半圆，长度都相等。国际上用 20°W 和 160°E 组成的经线圈划分东、西半球。' },
    { h: '经纬网', t: '用经度和纬度共同确定地面上某一点的位置，就是经纬网的作用。' },
  ],
  figure: { slot: 'ch1-2/globe', page: 14, caption: '地球仪上的地轴、两极与经纬线' },
  extend: [
    '地球并不是一个正球体，而是一个两极稍扁、赤道略鼓的不规则球体；赤道半径约 6378 千米，极半径约 6357 千米。',
    '更精确的测量显示赤道周长约 40075 千米，课本取「约 4 万千米」的约数，便于记忆。',
  ],
  hint: '先让学生用手指沿地球仪找出赤道和一条经线，再打开经纬网，比先讲定义更直观。',
  build(stageHost, deck, side) {
    const done = {
      shape: (_: boolean) => {},
      layers: (_: boolean) => {},
      coord: (_: boolean) => {},
    };
    if (side) {
      taskList(side, '探究任务', [
        { text: '按顺序看四种认识，说出「天圆地方」错在哪', done: (f) => (done.shape = f) },
        { text: '打开地轴、赤道、经纬网，看清地球仪的骨架', done: (f) => (done.layers = f) },
        { text: '输入一组经纬度，判断它在哪个半球', done: (f) => (done.coord = f) },
      ]);
    }
    const stage = createStage(stageHost, { fov: 36, dist: 7.6, minDist: 4.2, maxDist: 13, autoRotate: 0.08 });
    stage.rig.pitch = 0.22;
    const cap = caption(stageHost, '先看人类怎样一步步认识地球的形状，再转到地球仪上找经纬线。');

    // ===== 形状与大小 =====
    const shape = new THREE.Group();
    stage.root.add(shape);
    const stepGroups: THREE.Group[] = [];

    // 1 天圆地方
    const g1 = new THREE.Group();
    const ground = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.08, 40), matte(0xd8c9a6));
    ground.position.y = -0.9;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xbcd4d2, transparent: true, opacity: 0.32, side: THREE.DoubleSide, roughness: 0.6 }),
    );
    dome.position.y = -0.86;
    const pagoda = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 6), matte(0xa8674f));
    pagoda.position.y = -0.6;
    g1.add(ground, dome, pagoda);
    g1.add(label3d('天圆地方', 0, 1.05, 0));
    stepGroups.push(g1);

    // 2 月食
    const g2 = new THREE.Group();
    const earth2 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), matte(0x7fa9ab, { flat: false }));
    earth2.position.x = -0.55;
    const moon2 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 14), matte(0xe3dfd4));
    moon2.position.x = 1.15;
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.3, 24, 0, Math.PI * 2),
      new THREE.MeshBasicMaterial({ color: 0x6d6455, transparent: true, opacity: 0.55 }),
    );
    shadow.position.set(0.83, 0, 0.03);
    shadow.scale.set(1, 0.86, 1);
    g2.add(earth2, moon2, shadow);
    g2.add(label3d('地球的影子', 1.3, 0.75, 0), label3d('月球', 1.15, -0.6, 0.3));
    stepGroups.push(g2);

    // 3 环球航行
    const g3 = new THREE.Group();
    const globe3 = globeMesh(1.05);
    globe3.material = new THREE.MeshStandardMaterial({ map: globeTexture(), roughness: 0.9 });
    g3.add(globe3);
    const routePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 64; i++) {
      const lon = -180 + (i / 64) * 360;
      routePts.push(latLonToVec3(Math.sin((i / 64) * Math.PI * 3) * 22, lon, 1.08));
    }
    const route = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(routePts),
      new THREE.LineBasicMaterial({ color: 0xc2714f }),
    );
    const ship = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 5), matte(0xc2714f));
    g3.add(route, ship);
    stepGroups.push(g3);

    // 4 卫星影像
    const g4 = new THREE.Group();
    const globe4 = globeMesh(1.05);
    const tex = globeTexture();
    globe4.material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 });
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(1.07, 32, 20),
      new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, roughness: 1 }),
    );
    const sat = new THREE.Group();
    const satBody = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.3), matte(0xd9a441));
    const panel1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.01, 0.14), matte(0x5f7f9a));
    panel1.position.x = 0.26;
    const panel2 = panel1.clone();
    panel2.position.x = -0.26;
    sat.add(satBody, panel1, panel2);
    sat.position.set(0.9, 0.8, 1.2);
    sat.rotation.z = 0.4;
    g4.add(globe4, clouds, sat);
    g4.add(label3d('从太空看地球', 0, 1.55, 0));
    stepGroups.push(g4);

    for (const g of stepGroups) {
      g.visible = false;
      shape.add(g);
    }
    stepGroups[0].visible = true;

    // ===== 地球仪 =====
    const globeRig = new THREE.Group();
    globeRig.rotation.z = (23.5 * Math.PI) / 180;
    stage.root.add(globeRig);
    const globe = globeMesh(1.6);
    globe.material = new THREE.MeshStandardMaterial({ map: globeTexture(), roughness: 0.92 });
    globeRig.add(globe);

    const axis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 3.9, 8),
      new THREE.MeshBasicMaterial({ color: 0x8a7c63 }),
    );
    globeRig.add(axis);

    const poles = new THREE.Group();
    for (const [lat, name] of [
      [90, '北极'],
      [-90, '南极'],
    ] as [number, string][]) {
      const capMesh = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), matte(0xc2714f));
      capMesh.position.copy(latLonToVec3(lat, 0, 1.62));
      const lb = textSprite(name, { size: 0.5, bg: 'rgba(255,252,243,.9)', color: '#8a5a3f' });
      lb.position.copy(latLonToVec3(lat, 0, 1.82));
      poles.add(capMesh, lb);
    }
    globeRig.add(poles);

    const eq = circleAtLat(0, 1.6, 0xd9a441, 1, 2);
    const grid = graticule(1.6, 0x6f8f8a, 0.45);
    const tropics = new THREE.Group();
    for (const lat of [23.5, -23.5]) {
      tropics.add(circleAtLat(lat, 1.6, 0xc2714f, 0.85, 1.5));
      const lb = textSprite(lat > 0 ? '北回归线 23.5°N' : '南回归线 23.5°S', { size: 0.36, color: '#8a5a3f' });
      lb.position.copy(latLonToVec3(lat, 20, 1.95));
      tropics.add(lb);
    }
    const polars = new THREE.Group();
    for (const lat of [66.5, -66.5]) {
      polars.add(circleAtLat(lat, 1.6, 0x5f7f9a, 0.85, 1.5));
      const lb = textSprite(lat > 0 ? '北极圈 66.5°N' : '南极圈 66.5°S', { size: 0.36, color: '#4b6a84' });
      lb.position.copy(latLonToVec3(lat, -60, 1.95));
      polars.add(lb);
    }
    globeRig.add(eq, grid, tropics, polars);
    grid.visible = false;
    tropics.visible = false;
    polars.visible = false;

    // 定位点
    const pinGroup = new THREE.Group();
    const pin = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 8), matte(0xc2714f));
    const pinBall = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), matte(0xc2714f, { flat: false }));
    const pinRing = new THREE.Mesh(
      new THREE.RingGeometry(0.09, 0.12, 20),
      new THREE.MeshBasicMaterial({ color: 0xc2714f, side: THREE.DoubleSide, transparent: true, opacity: 0.6 }),
    );
    pinGroup.add(pin, pinBall, pinRing);
    globeRig.add(pinGroup);
    pinGroup.visible = false;
    const pinLabel = textSprite('', { size: 0.45, bg: 'rgba(255,252,243,.92)', color: '#8a5a3f' });
    globeRig.add(pinLabel);
    pinLabel.visible = false;

    function placePin(lat: number, lon: number, name?: string) {
      const dir = latLonToVec3(lat, lon, 1.6).normalize();
      pin.position.copy(dir.clone().multiplyScalar(1.72));
      pin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      pinBall.position.copy(dir.clone().multiplyScalar(1.84));
      pinRing.position.copy(dir.clone().multiplyScalar(1.605));
      pinRing.lookAt(new THREE.Vector3(0, 0, 0));
      pinLabel.position.copy(dir.clone().multiplyScalar(2.02));
      pinLabel.visible = true;
      pinGroup.visible = true;
      if (name) setSpriteText(pinLabel, name);
      else setSpriteText(pinLabel, `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'} ${Math.abs(lon).toFixed(1)}°${lon >= 0 ? 'E' : 'W'}`);
    }

    // ===== 控制台 =====
    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    let mode = 'shape';
    let shapeStep = 0;

    function setShapeStep(i: number) {
      shapeStep = i;
      stepGroups.forEach((g, k) => (g.visible = k === i));
      cap.set(`${SHAPE_STEPS[i].t}：${SHAPE_STEPS[i].d}`);
      body.querySelectorAll<HTMLElement>('.chip').forEach((b, k) => b.classList.toggle('on', k === i));
    }

    function renderShape() {
      body.innerHTML = '';
      const row = el('div', { class: 'chip-row' });
      SHAPE_STEPS.forEach((s, i) => {
        const b = el('button', { class: `chip${i === shapeStep ? ' on' : ''}`, type: 'button', text: `${i + 1}. ${s.t}` });
        b.addEventListener('click', () => {
          setShapeStep(i);
          if (i >= 3) done.shape(true);
        });
        row.appendChild(b);
      });
      body.appendChild(row);
      readout(body, [
        { key: 'r', label: '平均半径', value: '6371 km' },
        { key: 'c', label: '赤道周长', value: '约 4 万 km' },
        { key: 's', label: '表面积', value: '5.1 亿 km²' },
      ]);
      note(body, '三个数字都是约数，用来建立尺度印象：坐飞机绕地球一圈约 4 万千米。');
    }

    function renderGlobe() {
      body.innerHTML = '';
      const opts = [
        { k: 'axis', label: '地轴', on: true },
        { k: 'poles', label: '两极', on: true },
        { k: 'eq', label: '赤道', on: true },
        { k: 'grid', label: '经纬网', on: true },
        { k: 'tropics', label: '回归线', on: false },
        { k: 'polars', label: '极圈', on: false },
      ];
      const row = el('div', { class: 'chip-row' });
      body.appendChild(row);
      const layerSeen = new Set<string>();
      for (const o of opts) {
        const b = el('button', { class: `chip${o.on ? ' on' : ''}`, type: 'button', text: o.label });
        b.addEventListener('click', () => {
          const next = !b.classList.contains('on');
          if (next) layerSeen.add(o.k);
          if (layerSeen.size >= 4) done.layers(true);
          b.classList.toggle('on', next);
          if (o.k === 'axis') axis.visible = next;
          if (o.k === 'poles') poles.visible = next;
          if (o.k === 'eq') eq.visible = next;
          if (o.k === 'grid') grid.visible = next;
          if (o.k === 'tropics') tropics.visible = next;
          if (o.k === 'polars') polars.visible = next;
        });
        row.appendChild(b);
      }
      readout(body, [
        { key: 'axis', label: '地轴倾角', value: '约 23.5°' },
        { key: 'eq', label: '赤道纬度', value: '0°' },
        { key: 'len', label: '经线长度', value: '都相等' },
      ]);
      note(body, '地球仪是地球的模型：地轴是假想轴，地球仪绕它转动。');
    }

    let coordRead: ReturnType<typeof readout> | null = null;
    function renderCoord() {
      body.innerHTML = '';
      const form = el('div', { class: 'coord-form' });
      const latIn = el('input', { class: 'num-input', type: 'number', step: '0.1', min: '-90', max: '90', value: '39.9', 'aria-label': '纬度' }) as HTMLInputElement;
      const lonIn = el('input', { class: 'num-input', type: 'number', step: '0.1', min: '-180', max: '180', value: '116.4', 'aria-label': '经度' }) as HTMLInputElement;
      form.append(
        el('label', {}, el('span', { text: '纬度 N/S' }), latIn),
        el('label', {}, el('span', { text: '经度 E/W' }), lonIn),
      );
      body.appendChild(form);
      const apply = () => {
        done.coord(true);
        const lat = Math.max(-90, Math.min(90, Number(latIn.value) || 0));
        const lon = Math.max(-180, Math.min(180, Number(lonIn.value) || 0));
        placePin(lat, lon);
        const ns = lat > 0 ? '北半球' : lat < 0 ? '南半球' : '赤道上';
        const ew = lon > -20 && lon < 160 ? '东半球' : '西半球';
        coordRead?.set('ns', ns);
        coordRead?.set('ew', ew);
        coordRead?.set('ll', `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'} · ${Math.abs(lon).toFixed(1)}°${lon >= 0 ? 'E' : 'W'}`);
        cap.set(`这一点位于${ns}、${ew}。用经度和纬度一起，就能准确定位。`);
      };
      button(body, { label: '在地球仪上定位', onClick: apply, tone: 'solid' });
      coordRead = readout(body, [
        { key: 'll', label: '坐标', value: '39.9°N · 116.4°E' },
        { key: 'ns', label: '南北半球', value: '北半球' },
        { key: 'ew', label: '东西半球', value: '东半球' },
      ]);
      const row = el('div', { class: 'chip-row' });
      body.appendChild(row);
      for (const c of CITIES) {
        const b = el('button', { class: 'chip', type: 'button', text: c.name });
        b.addEventListener('click', () => {
          latIn.value = String(c.lat);
          lonIn.value = String(c.lon);
          placePin(c.lat, c.lon, c.name);
          apply();
        });
        row.appendChild(b);
      }
      note(body, '东西半球看 20°W—160°E 这一圈：在这个范围内是东半球。');
    }

    function applyMode(next: string) {
      mode = next;
      shape.visible = next === 'shape';
      globeRig.visible = next !== 'shape';
      pinGroup.visible = next === 'coord' && pinGroup.visible;
      pinLabel.visible = next === 'coord' && pinLabel.visible;
      stage.rig.autoRotate = next === 'globe' ? 0.16 : 0;
      if (next === 'shape') {
        stage.rig.dist = 7.6;
        stage.rig.pitch = 0.3;
        renderShape();
        setShapeStep(shapeStep);
      } else if (next === 'globe') {
        stage.rig.dist = 6.2;
        stage.rig.pitch = 0.16;
        cap.set('拖动转动地球仪：地轴、两极、赤道和经纬网都可以单独开关。');
        renderGlobe();
      } else {
        stage.rig.dist = 6.4;
        stage.rig.pitch = 0.12;
        cap.set('输入或点选一组经纬度，看看它落在哪个半球。');
        renderCoord();
        placePin(39.9, 116.4, '北京');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'shape', label: '形状与大小' },
        { v: 'globe', label: '地球仪' },
        { v: 'coord', label: '经纬网定位' },
      ],
      value: 'shape',
      onChange: applyMode,
    });

    applyMode('shape');

    // 环球航行的船
    const shipCurve = new THREE.CatmullRomCurve3(routePts);
    stage.onFrame((dt, t) => {
      if (mode === 'globe') {
        globe.rotation.y += dt * 0.16;
      } else if (mode === 'shape' && shapeStep === 2) {
        const p = shipCurve.getPointAt((t * 0.05) % 1);
        ship.position.copy(p);
      } else if (mode === 'shape' && shapeStep === 3) {
        sat.position.x = Math.cos(t * 0.5) * 1.4;
        sat.position.z = Math.sin(t * 0.5) * 1.4;
        sat.position.y = 0.9;
      }
    });

    return cleanup(() => stage.dispose());
  },
};

function label3d(text: string, x: number, y: number, z: number) {
  const s = textSprite(text, { size: 0.5, bg: 'rgba(255,252,243,.88)', color: '#5b5040' });
  s.position.set(x, y, z);
  return s;
}

/** 重新绘制 Sprite 上的文字（用于经纬度标签更新） */
function setSpriteText(sprite: THREE.Sprite, text: string) {
  const canvas = document.createElement('canvas');
  const dpr = 2;
  const fontPx = 40;
  const c = canvas.getContext('2d')!;
  c.font = `600 ${fontPx}px "PingFang SC","Microsoft YaHei",sans-serif`;
  const tw = c.measureText(text).width;
  canvas.width = Math.ceil((tw + 36) * dpr);
  canvas.height = Math.ceil((fontPx + 24) * dpr);
  const g = canvas.getContext('2d')!;
  g.scale(dpr, dpr);
  g.font = `600 ${fontPx}px "PingFang SC","Microsoft YaHei",sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(255,252,243,.92)';
  const w = canvas.width / dpr;
  const h = canvas.height / dpr;
  g.beginPath();
  g.roundRect ? g.roundRect(0, 0, w, h, 12) : g.rect(0, 0, w, h);
  g.fill();
  g.fillStyle = '#8a5a3f';
  g.fillText(text, w / 2, h / 2 + 1);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const old = sprite.material.map;
  sprite.material.map = tex;
  sprite.material.needsUpdate = true;
  old?.dispose();
  const scale = 0.0065;
  sprite.userData.labelBase = [w * scale, h * scale];
  applyLabelScale(sprite);
}
