import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { createStage, matte, textSprite } from '../core/threeKit';
import type { Section } from '../data/types';
import { chips, note, readout, slider, taskList } from '../ui/kit';
import { caption, cleanup, hoverable, pick, ripple } from './helpers';

const SIZE = 60;
const GRID = 96;
const VSCALE = 0.021; // 1 米 => 0.021 单位（垂直略放大，便于读图）

function height(x: number, z: number) {
  const p1 = 690 * Math.exp(-((x - 9.5) ** 2 / 62 + (z + 4) ** 2 / 52));
  const p2 = 560 * Math.exp(-((x + 10.5) ** 2 / 78 + (z + 2) ** 2 / 58));
  const cliff = (230 / (1 + Math.exp((x - 15.6) * 2.4))) * Math.exp(-((z + 4) ** 2) / 90);
  const valley = 130 * Math.exp(-((z - 7) ** 2) / 10) * Math.exp(-((x - 1) ** 2) / 700);
  const ridge = 150 * Math.exp(-((x - 10) ** 2) / 90 + 0) * Math.exp(-((z - 10) ** 2) / 40);
  return 45 + p1 + p2 + cliff - valley + ridge;
}

function contourSegments(level: number): number[] {
  const out: number[] = [];
  const step = SIZE / GRID;
  for (let i = 0; i < GRID; i++) {
    for (let j = 0; j < GRID; j++) {
      const x0 = -SIZE / 2 + i * step;
      const z0 = -SIZE / 2 + j * step;
      const x1 = x0 + step;
      const z1 = z0 + step;
      const h00 = height(x0, z0);
      const h10 = height(x1, z0);
      const h11 = height(x1, z1);
      const h01 = height(x0, z1);
      const pts: [number, number][] = [];
      const interp = (a: number, b: number, pa: number, pb: number) => pa + ((level - a) / (b - a)) * (pb - pa);
      if ((h00 - level) * (h10 - level) < 0) pts.push([interp(h00, h10, x0, x1), z0]);
      if ((h10 - level) * (h11 - level) < 0) pts.push([x1, interp(h10, h11, z0, z1)]);
      if ((h01 - level) * (h11 - level) < 0) pts.push([interp(h01, h11, x0, x1), z1]);
      if ((h00 - level) * (h01 - level) < 0) pts.push([x0, interp(h00, h01, z0, z1)]);
      if (pts.length >= 2) {
        out.push(pts[0][0], level * VSCALE + 0.12, pts[0][1], pts[1][0], level * VSCALE + 0.12, pts[1][1]);
        if (pts.length === 4) out.push(pts[2][0], level * VSCALE + 0.12, pts[2][1], pts[3][0], level * VSCALE + 0.12, pts[3][1]);
      }
    }
  }
  return out;
}

const FEATURES = [
  { name: '山顶甲', x: 9.5, z: -4, text: '闭合等高线，数值由外向内增大，中心就是山顶。' },
  { name: '山顶乙', x: -10.5, z: -2, text: '另一处闭合等高线的高值中心，海拔比甲低。' },
  { name: '鞍部', x: -0.4, z: -3, text: '两个山顶之间的低处，形状像马鞍，是翻山的通道。' },
  { name: '山脊', x: 10, z: 10, text: '等高线向低处凸出，连起来就是山脊（分水线）。' },
  { name: '山谷', x: 2, z: 7, text: '等高线向高处凸出，谷线是集水线，容易发育河流。' },
  { name: '陡崖', x: 15.2, z: -4, text: '等高线重叠或非常密集处，坡陡，往往形成陡崖。' },
];

export const ch2_2: Section = {
  id: 'ch2-2',
  chapterId: 'ch2',
  kicker: '第二章 · 第二节',
  title: '地形图的判读',
  page: 32,
  headings: ['等高线地形图', '分层设色地形图', '地形剖面图'],
  intro: '把一座山「切」成一层一层的水平面，切口落在纸上就是等高线。会读等高线，就能从平面图上看出一座山的高低起伏。',
  points: [
    { h: '海拔与相对高度', t: '海拔是某点高出海平面的垂直距离；相对高度是两点海拔之差。' },
    { h: '等高线', t: '把海拔相同的点连成线就是等高线。等高线越密，坡越陡；越疏，坡越缓。' },
    { h: '五种部位', t: '闭合且数值向内增大多为山峰；等高线向低处凸为山脊，向高处凸为山谷；重叠处为陡崖；两峰之间的低处为鞍部。' },
    { h: '分层设色与剖面', t: '用不同颜色表示高度，便于看出地势；沿一条直线切开，可画出地形剖面图。' },
  ],
  figure: { slot: 'ch2-2/contour', page: 33, caption: '等高线地形图（山峰、山脊、山谷、鞍部、陡崖）' },
  extend: [
    '真实地形图常用 1:5 万、1:1 万等比例尺，等高距可能是 10 米或 20 米；等高距越小，图上信息越细。',
    '手机里的等高线图层可以叠加在卫星影像上，登山前查看能帮助判断坡度和路线。',
  ],
  hint: '先让学生用手指「灌水」：水位每升高一层，水面与山坡的交线就是一条等高线。',
  build(stageHost, deck, side) {
    const done = {
      parts: (_: boolean) => {},
      flood: (_: boolean) => {},
      profile: (_: boolean) => {},
    };
    if (side) {
      taskList(side, '探究任务', [
        { text: '点出山峰、山脊、山谷、鞍部、陡崖', done: (f) => (done.parts = f) },
        { text: '把水位调到 200 米以上，看哪里先被淹', done: (f) => (done.flood = f) },
        { text: '拖动剖面线，读出沿途最高与最低处', done: (f) => (done.profile = f) },
      ]);
    }
    const stage = createStage(stageHost, { fov: 40, dist: 86, minDist: 46, maxDist: 130, autoRotate: 0 });
    stage.rig.pitch = 0.62;
    const cap = caption(stageHost, '拖动地形，滑动水位：水面与山坡的交线，就是一条等高线。');

    // 地形网格
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, 140, 140);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors: number[] = [];
    const cLow = new THREE.Color(0x9fb98c);
    const cMid = new THREE.Color(0xd9d3a6);
    const cHigh = new THREE.Color(0xc3a179);
    const cTop = new THREE.Color(0xefece0);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = height(x, z);
      pos.setY(i, h * VSCALE);
      const t = Math.min(1, Math.max(0, h / 800));
      const col = t < 0.35 ? cLow.clone().lerp(cMid, t / 0.35) : t < 0.7 ? cMid.clone().lerp(cHigh, (t - 0.35) / 0.35) : cHigh.clone().lerp(cTop, (t - 0.7) / 0.3);
      colors.push(col.r, col.g, col.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const terrain = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true }),
    );
    terrain.receiveShadow = true;
    terrain.castShadow = true;
    stage.root.add(terrain);

    // 底座
    const base = new THREE.Mesh(new THREE.BoxGeometry(SIZE, 0.6, SIZE), matte(0xe8dcc2));
    base.position.y = -0.55;
    stage.root.add(base);

    // 等高线
    const contourGroup = new THREE.Group();
    for (let level = 100; level <= 800; level += 100) {
      const segs = contourSegments(level);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
      const major = level % 200 === 0;
      const line = new THREE.LineSegments(
        g,
        new THREE.LineBasicMaterial({ color: major ? 0x6b4f31 : 0x8a6a45, transparent: true, opacity: major ? 0.95 : 0.6 }),
      );
      contourGroup.add(line);
    }
    stage.root.add(contourGroup);

    // 水面
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(SIZE, SIZE),
      new THREE.MeshStandardMaterial({
        color: 0x7fb0b5,
        transparent: true,
        opacity: 0.48,
        roughness: 0.25,
        side: THREE.DoubleSide,
      }),
    );
    water.rotation.x = -Math.PI / 2;
    stage.root.add(water);

    // 水位交线（高亮）
    let waterLine: THREE.LineSegments | null = null;
    function updateWater(level: number) {
      water.position.y = level * VSCALE;
      water.visible = level > 5;
      if (waterLine) {
        stage.root.remove(waterLine);
        waterLine.geometry.dispose();
      }
      const segs = contourSegments(level);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
      waterLine = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xc2714f }));
      stage.root.add(waterLine);
    }

    // 特征点
    const markers = new THREE.Group();
    const pickables: THREE.Object3D[] = [];
    for (const f of FEATURES) {
      const h = height(f.x, f.z);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 10), matte(0xc2714f, { flat: false }));
      dot.position.set(f.x, h * VSCALE + 0.8, f.z);
      dot.userData.pick = f.name;
      const lb = textSprite(f.name, { size: 0.5, bg: 'rgba(255,252,243,.9)', color: '#8a5a3f' });
      lb.position.set(f.x, h * VSCALE + (f.name === '陡崖' ? -1.9 : 2.2), f.z);
      markers.add(dot, lb);
      pickables.push(dot);
    }
    stage.root.add(markers);

    // 剖面线
    let profileAngle = 20;
    let profileCenter = { x: 0, z: 0 };
    const profileLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
      new THREE.LineBasicMaterial({ color: 0x2f6f6a }),
    );
    stage.root.add(profileLine);

    const profCanvas = el('canvas', { class: 'profile-canvas' });
    stageHost.appendChild(profCanvas);
    const pctx = profCanvas.getContext('2d')!;

    function profilePoints() {
      const a = (profileAngle * Math.PI) / 180;
      const half = 27;
      const dx = Math.cos(a) * half;
      const dz = Math.sin(a) * half;
      const pts: { x: number; z: number; h: number }[] = [];
      for (let i = 0; i <= 120; i++) {
        const t = i / 120;
        const x = profileCenter.x - dx + 2 * dx * t;
        const z = profileCenter.z - dz + 2 * dz * t;
        pts.push({ x, z, h: height(x, z) });
      }
      return pts;
    }

    function drawProfile() {
      const pts = profilePoints();
      const w = profCanvas.clientWidth || 220;
      const h = profCanvas.clientHeight || 110;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      profCanvas.width = w * dpr;
      profCanvas.height = h * dpr;
      pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pctx.clearRect(0, 0, w, h);
      pctx.fillStyle = 'rgba(255,251,241,.92)';
      pctx.fillRect(0, 0, w, h);
      pctx.strokeStyle = 'rgba(150,125,85,.35)';
      pctx.strokeRect(0.5, 0.5, w - 1, h - 1);

      const padL = 26;
      const padB = 16;
      const padT = 18;
      const maxH = 900;
      const X = (i: number) => padL + (i / 120) * (w - padL - 8);
      const Y = (hh: number) => h - padB - (hh / maxH) * (h - padB - padT);

      // 网格
      pctx.strokeStyle = 'rgba(150,125,85,.18)';
      pctx.lineWidth = 0.6;
      for (let lv = 0; lv <= 800; lv += 200) {
        pctx.beginPath();
        pctx.moveTo(padL, Y(lv));
        pctx.lineTo(w - 8, Y(lv));
        pctx.stroke();
        pctx.fillStyle = '#9a8d7b';
        pctx.font = '8px "PingFang SC",sans-serif';
        pctx.fillText(String(lv), 2, Y(lv) + 3);
      }
      // 剖面
      pctx.beginPath();
      pts.forEach((p, i) => {
        const x = X(i);
        const y = Y(p.h);
        if (i === 0) pctx.moveTo(x, y);
        else pctx.lineTo(x, y);
      });
      pctx.lineTo(X(120), h - padB);
      pctx.lineTo(X(0), h - padB);
      pctx.closePath();
      const grad = pctx.createLinearGradient(0, padT, 0, h - padB);
      grad.addColorStop(0, 'rgba(195,161,121,.85)');
      grad.addColorStop(1, 'rgba(159,185,140,.55)');
      pctx.fillStyle = grad;
      pctx.fill();
      pctx.strokeStyle = '#8a5a3f';
      pctx.lineWidth = 1.4;
      pctx.beginPath();
      pts.forEach((p, i) => {
        const x = X(i);
        const y = Y(p.h);
        if (i === 0) pctx.moveTo(x, y);
        else pctx.lineTo(x, y);
      });
      pctx.stroke();

      pctx.fillStyle = '#5b5040';
      pctx.font = '600 8.5px "PingFang SC",sans-serif';
      pctx.fillText('甲', padL + 2, h - 4);
      pctx.fillText('乙', w - 16, h - 4);
      pctx.fillStyle = '#8a7c63';
      pctx.font = '8px "PingFang SC",sans-serif';
      pctx.fillText('海拔/m', 2, 10);
      pctx.fillText('剖面线 甲—乙', w - 74, 10);
    }

    function updateProfile() {
      const pts = profilePoints();
      const a = (profileAngle * Math.PI) / 180;
      const half = 27;
      const p1 = new THREE.Vector3(profileCenter.x - Math.cos(a) * half, 0, profileCenter.z - Math.sin(a) * half);
      const p2 = new THREE.Vector3(profileCenter.x + Math.cos(a) * half, 0, profileCenter.z + Math.sin(a) * half);
      p1.y = height(p1.x, p1.z) * VSCALE + 0.35;
      p2.y = height(p2.x, p2.z) * VSCALE + 0.35;
      profileLine.geometry.dispose();
      profileLine.geometry = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      drawProfile();
    }

    // 控制台
    let level = 300;
    slider(deck, {
      label: '水位 / 高度切面',
      min: 0,
      max: 800,
      step: 10,
      value: level,
      format: (v) => `${v} m`,
      onInput: (v) => {
        level = v;
        if (v >= 200) done.flood(true);
        updateWater(v);
        cap.set(v <= 0 ? '拖动地形，滑动水位：水面与山坡的交线，就是一条等高线。' : `水位 ${v} 米时，水面与山坡的交线就是海拔 ${v} 米的等高线；水下的等高线一层层套在一起。`);
        drawProfile();
      },
    });
    updateWater(level);

    slider(deck, {
      label: '剖面线方向',
      min: 0,
      max: 180,
      step: 5,
      value: profileAngle,
      format: (v) => `${v}°`,
      onInput: (v) => {
        profileAngle = v;
        if (Math.abs(v - 20) >= 30) done.profile(true);
        updateProfile();
      },
    });

    const info = readout(deck, [{ key: 'f', label: '点选地形部位', value: '试试点红色标记' }]);
    const row = el('div', { class: 'chip-row' });
    const hideBtn = el('button', { class: 'chip on', type: 'button', text: '显示部位标记' });
    hideBtn.addEventListener('click', () => {
      markers.visible = !markers.visible;
      hideBtn.classList.toggle('on', markers.visible);
    });
    row.appendChild(hideBtn);
    const contourBtn = el('button', { class: 'chip on', type: 'button', text: '显示等高线' });
    contourBtn.addEventListener('click', () => {
      contourGroup.visible = !contourGroup.visible;
      contourBtn.classList.toggle('on', contourGroup.visible);
    });
    row.appendChild(contourBtn);
    deck.appendChild(row);
    note(deck, '等高距 100 米；地形与剖面为原创示意，垂直方向略有放大，便于观察。');

    const onTap = (ev: PointerEvent) => {
      const name = pick(stage, ev, pickables);
      if (!name) return;
      ripple(stageHost, ev);
      const f = FEATURES.find((x) => x.name === name);
      if (f) {
        info.set('f', `${f.name}：${f.text}`);
        cap.set(`${f.name}：${f.text}`);
        done.parts(true);
      }
    };
    stage.canvas.addEventListener('pointerup', onTap);
    const offHover = hoverable(stage, pickables, (name) => {
      if (!name) return;
      const f = FEATURES.find((x) => x.name === name);
      if (f) cap.set(`${f.name}：点一下看它在地形图上的特征`);
    });

    // 拖动剖面线中心
    let dragging = false;
    const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    stage.canvas.addEventListener('pointerdown', () => (dragging = true));
    stage.canvas.addEventListener('pointerup', () => (dragging = false));
    const ray = new THREE.Raycaster();
    stage.canvas.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      const r = stage.canvas.getBoundingClientRect();
      const nx = ((ev.clientX - r.left) / r.width) * 2 - 1;
      const ny = -((ev.clientY - r.top) / r.height) * 2 + 1;
      ray.setFromCamera(new THREE.Vector2(nx, ny), stage.camera);
      const hit = new THREE.Vector3();
      if (ray.ray.intersectPlane(ground, hit)) {
        profileCenter.x = Math.max(-18, Math.min(18, hit.x));
        profileCenter.z = Math.max(-18, Math.min(18, hit.z));
        updateProfile();
      }
    });

    updateProfile();
    const onResize = () => drawProfile();
    window.addEventListener('resize', onResize);

    return cleanup(
      () => stage.canvas.removeEventListener('pointerup', onTap),
      () => window.removeEventListener('resize', onResize),
      () => profCanvas.remove(),
      () => stage.dispose(),
    );
  },
};
