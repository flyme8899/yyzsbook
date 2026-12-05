import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, roundRectPath } from '../core/canvasKit';
import { createStage, lowPolyTree, matte, textSprite } from '../core/threeKit';
import type { Section } from '../data/types';
import { note, readout } from '../ui/kit';
import { caption, cleanup, setFont } from './helpers';

type Weather = 'sunny' | 'cloudy' | 'overcast' | 'rain' | 'snow' | 'wind';

const WEATHERS: { v: Weather; label: string; temp: string; wind: string; vis: string }[] = [
  { v: 'sunny', label: '晴', temp: '26 ℃', wind: '2 级', vis: '20 km' },
  { v: 'cloudy', label: '多云', temp: '24 ℃', wind: '3 级', vis: '15 km' },
  { v: 'overcast', label: '阴', temp: '21 ℃', wind: '3 级', vis: '10 km' },
  { v: 'rain', label: '小雨', temp: '18 ℃', wind: '4 级', vis: '6 km' },
  { v: 'snow', label: '雪', temp: '−3 ℃', wind: '3 级', vis: '4 km' },
  { v: 'wind', label: '大风', temp: '15 ℃', wind: '6 级', vis: '12 km' },
];

type Sym = 'sunny' | 'cloudy' | 'overcast' | 'rain' | 'snow' | 'wind';
const SYMBOLS: { v: Sym; label: string }[] = [
  { v: 'sunny', label: '晴' },
  { v: 'cloudy', label: '多云' },
  { v: 'overcast', label: '阴' },
  { v: 'rain', label: '小雨' },
  { v: 'snow', label: '雪' },
  { v: 'wind', label: '大风' },
];

const CITIES = ['北京', '上海', '广州'];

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
    const stage = createStage(threeHost, { fov: 38, dist: 14, minDist: 8, maxDist: 24, autoRotate: 0.04 });
    stage.rig.pitch = 0.42;
    const cap = caption(stageHost, '拖动看看小镇：换一种天气，景物会跟着变。');

    // 地面
    const ground = new THREE.Mesh(new THREE.BoxGeometry(14, 0.3, 10), matte(0xa9bd8b));
    ground.position.y = -0.15;
    ground.receiveShadow = true;
    stage.root.add(ground);
    const road = new THREE.Mesh(new THREE.BoxGeometry(14, 0.04, 1.4), matte(0xe6d9bd));
    road.position.set(0, 0.03, 2.2);
    stage.root.add(road);

    // 房子
    const houses: THREE.Group[] = [];
    const housePos: [number, number][] = [
      [-4.2, -1.6],
      [-1.2, -2.2],
      [2.0, -1.4],
      [4.6, -2.4],
      [-3.2, 0.6],
    ];
    housePos.forEach(([x, z], i) => {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, 1.1), matte(i % 2 ? 0xefe2c9 : 0xe6d3b3));
      body.position.y = 0.5;
      body.castShadow = true;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.7, 4), matte(i % 3 === 0 ? 0xc2714f : 0xa8674f));
      roof.position.y = 1.33;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.04), matte(0x8a6a45));
      door.position.set(0, 0.21, 0.56);
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.04), matte(0x8fb3b5));
      win.position.set(0.38, 0.62, 0.56);
      g.add(body, roof, door, win);
      g.position.set(x, 0, z);
      stage.root.add(g);
      houses.push(g);
    });

    // 树
    const trees: THREE.Group[] = [];
    for (let i = 0; i < 7; i++) {
      const t = lowPolyTree(0.9 + Math.random() * 0.5, i % 2 ? 0x6d8659 : 0x5f7a4c);
      t.position.set(-5.8 + i * 1.9, 0, 1.0 + Math.sin(i) * 0.4);
      stage.root.add(t);
      trees.push(t);
    }

    // 太阳
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.6, 20, 14), new THREE.MeshBasicMaterial({ color: 0xf3c16a }));
    sun.position.set(4.6, 5.4, -3.2);
    stage.root.add(sun);
    const sunLight = new THREE.DirectionalLight(0xfff0d0, 2.2);
    sunLight.position.set(4, 7, 3);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.left = -9;
    sunLight.shadow.camera.right = 9;
    sunLight.shadow.camera.top = 9;
    sunLight.shadow.camera.bottom = -9;
    stage.scene.add(sunLight);
    const hemi = new THREE.HemisphereLight(0xfff6e4, 0x9c8f76, 1.2);
    stage.scene.add(hemi);

    // 云
    const clouds: THREE.Group[] = [];
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group();
      for (let k = 0; k < 3; k++) {
        const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5 + k * 0.12, 1), matte(0xfbf7ec, { rough: 1 }));
        p.position.set(k * 0.55 - 0.5, Math.sin(k) * 0.15, 0);
        g.add(p);
      }
      g.position.set(-6 + i * 3.4, 4.2 + Math.sin(i) * 0.4, -1 + (i % 2) * 1.6);
      g.scale.setScalar(0.9 + (i % 2) * 0.3);
      stage.root.add(g);
      clouds.push(g);
    }

    // 雨
    const rainCount = 700;
    const rainPos = new Float32Array(rainCount * 3);
    for (let i = 0; i < rainCount; i++) {
      rainPos[i * 3] = (Math.random() - 0.5) * 15;
      rainPos[i * 3 + 1] = Math.random() * 8;
      rainPos[i * 3 + 2] = (Math.random() - 0.5) * 11;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
    const rain = new THREE.Points(
      rainGeo,
      new THREE.PointsMaterial({ color: 0x7fa9ab, size: 0.07, transparent: true, opacity: 0.85 }),
    );
    rain.visible = false;
    stage.root.add(rain);

    // 雪
    const snowCount = 500;
    const snowPos = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 15;
      snowPos[i * 3 + 1] = Math.random() * 8;
      snowPos[i * 3 + 2] = (Math.random() - 0.5) * 11;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, opacity: 0.95 }));
    snow.visible = false;
    stage.root.add(snow);

    // 风线
    const windLines: THREE.Line[] = [];
    for (let i = 0; i < 8; i++) {
      const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-6, 1 + i * 0.5, -3 + i), new THREE.Vector3(-2, 1 + i * 0.5, -3 + i)]);
      const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xbcd7d9, transparent: true, opacity: 0.7 }));
      l.visible = false;
      stage.root.add(l);
      windLines.push(l);
    }

    // 天气状态
    let state: Weather = 'sunny';
    const info = readout(deck, [
      { key: 't', label: '气温', value: '26 ℃' },
      { key: 'w', label: '风力', value: '2 级' },
      { key: 'v', label: '能见度', value: '20 km' },
    ]);

    function apply(w: Weather) {
      state = w;
      const isRain = w === 'rain';
      const isSnow = w === 'snow';
      const isCloudy = w === 'cloudy';
      const isOvercast = w === 'overcast';
      const isWind = w === 'wind';
      rain.visible = isRain;
      snow.visible = isSnow;
      sun.visible = w === 'sunny' || isCloudy;
      clouds.forEach((c, i) => {
        c.visible = !(w === 'sunny');
        c.scale.setScalar(isOvercast || isRain || isSnow ? 1.25 : 0.95 + (i % 2) * 0.2);
      });
      sunLight.intensity = w === 'sunny' ? 2.4 : isCloudy ? 1.7 : isOvercast ? 1.0 : isRain ? 0.8 : isSnow ? 1.2 : 1.4;
      hemi.intensity = w === 'sunny' ? 1.25 : 0.95;
      (ground.material as THREE.MeshStandardMaterial).color.set(isSnow ? 0xeef2ef : isRain ? 0x8fa77a : 0xa9bd8b);
      houses.forEach((h) => (h.rotation.z = 0));
      windLines.forEach((l) => (l.visible = isWind));
      const rec = WEATHERS.find((x) => x.v === w)!;
      info.set('t', rec.temp);
      info.set('w', rec.wind);
      info.set('v', rec.vis);
      cap.textContent = `当前：${rec.label}。${describe(w)}`;
      stage.scene.background = new THREE.Color(w === 'sunny' ? 0xf3e6cc : isRain ? 0xcdd8d6 : isSnow ? 0xe9eef0 : 0xdfe2dc);
    }

    function describe(w: Weather) {
      switch (w) {
        case 'sunny':
          return '天空少云，阳光充足，能见度好。';
        case 'cloudy':
          return '云量增多，阳光时隐时现。';
        case 'overcast':
          return '云层布满天空，光线变暗，可能降水。';
        case 'rain':
          return '云中水滴增大，落到地面形成降雨。';
        case 'snow':
          return '气温低于 0℃ 时，水汽凝华成雪花。';
        default:
          return '空气流动加快，大树和云都被吹动。';
      }
    }

    const wRow = el('div', { class: 'chip-row' });
    for (const w of WEATHERS) {
      const b = el('button', { class: `chip${w.v === 'sunny' ? ' on' : ''}`, type: 'button', text: w.label });
      b.addEventListener('click', () => {
        wRow.querySelectorAll('.chip').forEach((n) => n.classList.remove('on'));
        b.classList.add('on');
        apply(w.v);
      });
      wRow.appendChild(b);
    }
    deck.appendChild(wRow);
    note(deck, '天气要素：气温、风力风向、降水、能见度。小镇与数值为教学示意。');

    apply('sunny');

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

      // 托盘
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
      }
      if (dragSym) {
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
      return `${city}：${uniq.join('转')}，风力 3 级`;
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

    // ===== 概念对比卡 =====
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

    // 控制台模式
    const modeRow = el('div');
    deck.insertBefore(modeRow, deck.firstChild);
    let mode: 'town' | 'symbol' | 'concept' = 'town';
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);
    const chipsRow = wRow;

    function setMode(m: string) {
      mode = m as typeof mode;
      threeHost.style.display = m === 'town' ? '' : 'none';
      symHost.style.display = m === 'symbol' ? '' : 'none';
      cardHost.style.display = m === 'concept' ? '' : 'none';
      chipsRow.style.display = m === 'town' ? '' : 'none';
      if (m === 'symbol') {
        c.resize();
        drawSymbols();
        symCap.textContent = '把下面的天气符号拖到城市卡片上，组成一句天气预报。';
      }
      if (m === 'concept') cap.style.display = 'none';
      else cap.style.display = '';
    }

    // 简易分段
    const seg = el('div', { class: 'seg-row' });
    modeRow.appendChild(seg);
    const opts: [string, string][] = [
      ['town', '天气小镇'],
      ['symbol', '天气符号'],
      ['concept', '天气≠气候'],
    ];
    opts.forEach(([v, label], i) => {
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
