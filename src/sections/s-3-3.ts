import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, roundRectPath } from '../core/canvasKit';
import { LAND } from '../data/world';
import type { Section } from '../data/types';
import { note, readout, segmented, slider, button, taskList } from '../ui/kit';
import { caption, cleanup, setFont } from './helpers';

type Poly = [number, number][];

const SHAPES: { name: string; color: string; now: Poly; home: [number, number] }[] = [
  {
    name: '北美洲',
    color: '#d9c49a',
    now: [
      [-168, 65], [-150, 71], [-110, 72], [-80, 63], [-55, 47], [-72, 40], [-82, 25], [-100, 18], [-115, 30], [-130, 50],
    ],
    home: [-28, 28],
  },
  {
    name: '南美洲',
    color: '#cfb483',
    now: [
      [-80, 10], [-62, 12], [-35, 5], [-38, -20], [-55, -35], [-70, -52], [-75, -30], [-80, -5],
    ],
    home: [-30, -12],
  },
  {
    name: '非洲',
    color: '#d8b98c',
    now: [
      [-17, 20], [-10, 35], [10, 37], [35, 32], [50, 12], [42, -5], [38, -30], [15, -35], [5, -20], [-8, 5],
    ],
    home: [5, 2],
  },
  {
    name: '欧洲',
    color: '#dbc9a3',
    now: [
      [-10, 36], [-5, 58], [10, 70], [30, 70], [40, 55], [40, 45], [28, 40], [15, 38],
    ],
    home: [22, 32],
  },
  {
    name: '亚洲',
    color: '#d3bd90',
    now: [
      [30, 45], [60, 55], [100, 55], [135, 50], [150, 40], [135, 25], [120, 20], [105, 5], [95, -8], [75, 8], [60, 25], [45, 35],
    ],
    home: [55, 30],
  },
  {
    name: '大洋洲',
    color: '#cdbb92',
    now: [
      [113, -10], [130, -12], [150, -20], [153, -35], [140, -40], [120, -35], [113, -25],
    ],
    home: [72, -40],
  },
  {
    name: '南极洲',
    color: '#e6e9e4',
    now: [
      [-180, -70], [-120, -72], [-60, -70], [0, -72], [60, -70], [120, -72], [180, -70], [180, -86], [-180, -86],
    ],
    home: [30, -55],
  },
];

const BOUNDARIES: Poly[] = [
  [[-170, 62], [-150, 56], [-130, 45], [-118, 32], [-105, 18], [-88, 8], [-75, -12], [-72, -35], [-62, -50]],
  [[165, 58], [150, 45], [142, 35], [130, 22], [118, 8], [105, -8], [135, -25], [160, -40], [-175, -50]],
  [[-30, 68], [-26, 45], [-18, 22], [-12, 0], [-8, -25], [-15, -48]],
  [[-10, 38], [15, 40], [40, 36], [65, 33], [90, 29], [115, 26], [135, 30]],
  [[35, 16], [35, 2], [32, -14], [30, -25]],
];

const QUAKES: [number, number, number][] = [
  [-155, 20, 8], [-122, 38, 7], [-105, 19, 8], [-75, -5, 8], [-70, -30, 8], [-60, -45, 7],
  [140, 38, 8], [130, 32, 7], [120, 15, 8], [105, -6, 8], [150, -6, 8], [175, -40, 7],
  [25, 38, 6], [45, 35, 6], [70, 32, 7], [95, 28, 7], [35, 5, 6], [-20, 63, 6],
];

const VOLCANOES: { lon: number; lat: number; name: string }[] = [
  { lon: 138.7, lat: 35.4, name: '富士山' },
  { lon: -122.2, lat: 46.2, name: '圣海伦斯火山' },
  { lon: 14.4, lat: 40.8, name: '维苏威火山' },
  { lon: 15.0, lat: 37.7, name: '埃特纳火山' },
  { lon: 120.4, lat: 15.1, name: '皮纳图博火山' },
  { lon: 105.4, lat: -6.1, name: '喀拉喀托火山' },
  { lon: 37.3, lat: -3.1, name: '乞力马扎罗山' },
  { lon: -78.4, lat: -0.7, name: '科托帕希火山' },
  { lon: 167.2, lat: -77.5, name: '埃里伯斯火山' },
  { lon: 128.1, lat: 42.0, name: '长白山天池火山' },
];

export const ch3_3: Section = {
  id: 'ch3-3',
  chapterId: 'ch3',
  kicker: '第三章 · 第三节',
  title: '海陆的变迁',
  page: 57,
  headings: ['沧海桑田', '板块运动', '火山与地震'],
  intro: '今天的海陆轮廓不是从来就有的。地壳在动，海平面在变，人类活动也在局部改变着海岸。',
  points: [
    { h: '沧海桑田', t: '海陆分布不是固定不变的。地壳运动、海平面升降会带来巨大变化，填海造陆等人类活动也会造成局部改变。' },
    { h: '证据', t: '在喜马拉雅山岩层中发现海洋生物化石，说明这里曾经是海洋；海岸线的变化、地层错动也是证据。' },
    { h: '板块构造', t: '岩石圈分成若干大板块，板块在不断地运动：张裂处多形成裂谷或新的洋盆，碰撞处多形成山脉、岛弧。' },
    { h: '火山地震', t: '世界上的火山和地震多分布在板块交界地带，尤其是环太平洋地带和地中海—喜马拉雅地带。' },
  ],
  figure: { slot: 'ch3-3/fossil', page: 58, caption: '喜马拉雅山海洋生物化石与海陆变迁的证据' },
  extend: [
    '板块运动的速度通常只有每年几厘米，和指甲生长的速度差不多；但积累上千万年，就能造出高山和深海。',
    '2022 年汤加海底火山喷发、2023 年土耳其地震都发生在板块交界附近，可作为课堂上的新例子。',
  ],
  hint: '用两张纸板对推、对拉，学生马上能看懂「碰撞成山、张裂成谷」，再回到地图上找实例。',
  build(stageHost, deck, side) {
    const done = {
      drift: (_: boolean) => {},
      plate: (_: boolean) => {},
      quake: (_: boolean) => {},
    };
    const modeSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '把时间从 2.5 亿年前拖到今天，看大陆怎样漂移', done: (f) => (done.drift = f) },
        { text: '看一次板块碰撞和一次张裂，说出各自的地形', done: (f) => (done.plate = f) },
        { text: '打开火山地震分布，看它们是否沿着板块边界', done: (f) => (done.quake = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '拖动时间滑条，看联合古陆一点点漂成今天的海陆轮廓。');
    let mode: 'drift' | 'plate' | 'quake' = 'drift';
    let t = 0;
    let plateMode: 'rift' | 'collide' = 'collide';
    let showQuakes = true;
    let showVolcanoes = true;
    let animT = 0;
    let raf = 0;

    const homeCentroid = (p: Poly): [number, number] => {
      const sx = p.reduce((s, q) => s + q[0], 0) / p.length;
      const sy = p.reduce((s, q) => s + q[1], 0) / p.length;
      return [sx, sy];
    };

    function drawDrift() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(160, Math.min(c.w - 24, Math.max(200, c.h - 120) * 2));
      const h = w / 2;
      const x0 = (c.w - w) / 2;
      const y0 = 50 + Math.max(0, (c.h - 130 - h) / 2);
      ctx.save();
      ctx.fillStyle = '#cfe0dc';
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.clip();
      ctx.translate(x0, y0);
      drawGraticule(ctx, w, h, { step: 30, color: 'rgba(255,255,255,.22)', emphasis: [0, 23.5, -23.5] });

      for (const s of SHAPES) {
        const [cx, cy] = homeCentroid(s.now);
        const shifted = s.now.map(([lon, lat]) => {
          const plon = lon + (s.home[0] - cx) * 0.78;
          const plat = lat + (s.home[1] - cy) * 0.78;
          return [lon + (plon - lon) * (1 - t), lat + (plat - lat) * (1 - t)] as [number, number];
        });
        ctx.beginPath();
        shifted.forEach(([lon, lat], i) => {
          const p = equirect(lon, lat, w, h);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.fillStyle = s.color;
        ctx.globalAlpha = t > 0.85 ? 0.9 : 0.95;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(105,90,62,.55)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        const labelAt = equirect(shifted[0][0], shifted[0][1], w, h);
        if (t > 0.55) {
          setFont(ctx, 9, 600);
          ctx.fillStyle = '#4a3b2c';
          ctx.textAlign = 'center';
          ctx.fillText(s.name, labelAt.x, labelAt.y - 5);
        }
      }

      // 化石证据
      if (t < 0.4) {
        for (const [lon, lat] of [
          [-55, -10],
          [10, -10],
          [75, -15],
          [60, -65],
        ] as [number, number][]) {
          const p = equirect(lon, lat, w, h);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#c2714f';
          ctx.fill();
        }
        setFont(ctx, 9, 500);
        ctx.fillStyle = '#fdf9ee';
        ctx.textAlign = 'left';
        ctx.fillText('红点：舌羊齿等古生物化石的分布', 10, h - 12);
      }
      ctx.restore();

      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.textAlign = 'left';
      ctx.fillText(t < 0.05 ? '约 2.5 亿年前：联合古陆（示意）' : t > 0.95 ? '今天：七大洲、四大洋' : '大陆在缓慢漂移……', x0 + 2, y0 - 10);
      cap.textContent =
        t < 0.05
          ? '约 2.5 亿年前，今天的各大洲连在一起，被称为联合古陆。拖时间滑条，看它慢慢分开。'
          : t > 0.95
            ? '大陆漂移到现在的位置。海陆轮廓仍在缓慢变化，只是我们一生中很难察觉。'
            : `时间滑条 ${Math.round(t * 100)}%：大陆一边分离，一边移动，海洋在中间张开。`;
    }

    function drawPlate() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(180, c.w - 28);
      const h = Math.min(c.h - 150, 300);
      const x0 = 14;
      const y0 = 56;
      ctx.save();
      // 地幔底色
      const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
      g.addColorStop(0, '#efe2c9');
      g.addColorStop(1, '#b08a6a');
      ctx.fillStyle = g;
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();
      ctx.clip();

      const mid = x0 + w / 2;
      const surface = y0 + 54;
      const push = (Math.sin(animT * 1.4) * 0.5 + 0.5) * 26;

      // 软流层
      ctx.fillStyle = 'rgba(194,113,79,.28)';
      ctx.beginPath();
      ctx.moveTo(x0, y0 + h);
      for (let x = x0; x <= x0 + w; x += 8) {
        ctx.lineTo(x, surface + 120 + Math.sin(x * 0.03 + animT) * 8);
      }
      ctx.lineTo(x0 + w, y0 + h);
      ctx.closePath();
      ctx.fill();

      // 两块板块
      ctx.fillStyle = '#cbb98f';
      ctx.beginPath();
      ctx.moveTo(x0, surface);
      ctx.lineTo(mid - (plateMode === 'collide' ? push : -push), surface + (plateMode === 'collide' ? -push * 0.5 : 0));
      ctx.lineTo(mid - (plateMode === 'collide' ? push : -push), y0 + h);
      ctx.lineTo(x0, y0 + h);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#8a6a45';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = '#bfae86';
      ctx.beginPath();
      ctx.moveTo(x0 + w, surface);
      ctx.lineTo(mid + (plateMode === 'collide' ? push : -push), surface + (plateMode === 'collide' ? -push * 0.5 : 0));
      ctx.lineTo(mid + (plateMode === 'collide' ? push : -push), y0 + h);
      ctx.lineTo(x0 + w, y0 + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 岩浆上涌 / 山脉
      if (plateMode === 'rift') {
        const gap = push * 2;
        ctx.fillStyle = '#c2714f';
        ctx.beginPath();
        ctx.ellipse(mid, y0 + h * 0.62, gap * 0.9 + 10, h * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(217,164,65,.55)';
        ctx.beginPath();
        ctx.ellipse(mid, y0 + h * 0.66, gap * 0.55 + 4, h * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8a5a3f';
        setFont(ctx, 11, 700);
        ctx.textAlign = 'center';
        ctx.fillText('裂谷 / 新洋盆', mid, surface - 22);
        setFont(ctx, 9.5, 500);
        ctx.fillText('板块张裂，岩浆上涌', mid, surface - 6);
      } else {
        ctx.fillStyle = '#a9906c';
        ctx.beginPath();
        ctx.moveTo(mid - 90, surface);
        ctx.lineTo(mid - 20, surface - 40 - push * 0.6);
        ctx.lineTo(mid + 10, surface - 10);
        ctx.lineTo(mid + 70, surface - 26 - push * 0.3);
        ctx.lineTo(mid + 100, surface);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#7a5a3f';
        ctx.stroke();
        ctx.fillStyle = '#8a5a3f';
        setFont(ctx, 11, 700);
        ctx.textAlign = 'center';
        ctx.fillText('山脉隆起', mid, surface - 58 - push * 0.5);
        setFont(ctx, 9.5, 500);
        ctx.fillText('板块碰撞，地壳抬升', mid, surface - 42 - push * 0.5);
      }

      // 箭头
      const ay = surface + 26;
      ctx.strokeStyle = '#3f5b74';
      ctx.fillStyle = '#3f5b74';
      ctx.lineWidth = 2.2;
      const dir = plateMode === 'collide' ? 1 : -1;
      for (const sx of [-1, 1]) {
        const from = mid + sx * (90 + push);
        const to = mid + sx * (60 + push * 0.4);
        ctx.beginPath();
        ctx.moveTo(from, ay);
        ctx.lineTo(to, ay);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(to + sx * 8 * dir, ay);
        ctx.lineTo(to, ay - 6);
        ctx.lineTo(to, ay + 6);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();

      setFont(ctx, 9.5, 500);
      ctx.fillStyle = '#8a7c63';
      ctx.fillText('剖面示意 · 不按真实比例', x0, y0 + h + 16);
      cap.textContent =
        plateMode === 'collide'
          ? '板块碰撞：两板块相向挤压，地壳抬升，形成山脉、岛弧，也常伴随地震。'
          : '板块张裂：两板块背向分离，岩浆上涌，形成裂谷或新的洋盆。';
    }

    function drawQuake() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(160, Math.min(c.w - 24, Math.max(200, c.h - 120) * 2));
      const h = w / 2;
      const x0 = (c.w - w) / 2;
      const y0 = 50 + Math.max(0, (c.h - 130 - h) / 2);
      ctx.save();
      ctx.fillStyle = '#cfe0dc';
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.clip();
      ctx.translate(x0, y0);
      drawGraticule(ctx, w, h, { step: 30, color: 'rgba(255,255,255,.2)' });
      drawLand(ctx, w, h, { fill: '#d5c9a2', stroke: 'rgba(105,90,62,.4)' });

      // 板块边界
      ctx.strokeStyle = 'rgba(194,113,79,.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 3]);
      for (const b of BOUNDARIES) {
        ctx.beginPath();
        b.forEach(([lon, lat], i) => {
          const p = equirect(lon, lat, w, h);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
      }
      ctx.setLineDash([]);

      if (showQuakes) {
        for (const [lon, lat, mag] of QUAKES) {
          const p = equirect(lon, lat, w, h);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2 + mag * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(63,91,116,.75)';
          ctx.fill();
        }
      }
      if (showVolcanoes) {
        for (const v of VOLCANOES) {
          const p = equirect(v.lon, v.lat, w, h);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - 5);
          ctx.lineTo(p.x + 4.4, p.y + 3);
          ctx.lineTo(p.x - 4.4, p.y + 3);
          ctx.closePath();
          ctx.fillStyle = '#c2714f';
          ctx.fill();
        }
      }
      ctx.restore();
      setFont(ctx, 9.5, 500);
      ctx.fillStyle = '#8a7c63';
      ctx.fillText('▲ 火山　● 地震（震级越大点越大）　虚线：板块边界示意', x0, y0 + h + 16);
      cap.textContent = '世界上的火山和地震大多沿板块交界分布，尤其是环太平洋地带和地中海—喜马拉雅地带。';
    }

    function draw() {
      if (mode === 'drift') drawDrift();
      else if (mode === 'plate') drawPlate();
      else drawQuake();
    }
    c.onFrame = draw;

    // 动画循环（仅板块模式）
    const loop = () => {
      if (mode === 'plate') {
        animT += 0.016;
        drawPlate();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // 控制台
    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    function renderDeck() {
      body.innerHTML = '';
      if (mode === 'drift') {
        slider(body, {
          label: '时间',
          min: 0,
          max: 100,
          step: 1,
          value: t * 100,
          play: { speed: 9, loop: false },
          ticks: [
            { v: 0, label: '2.5 亿年前' },
            { v: 50, label: '1.25 亿年前' },
            { v: 100, label: '今天' },
          ],
          format: (v) => (v < 3 ? '2.5 亿年前' : v > 97 ? '今天' : `${(2.5 * (1 - v / 100)).toFixed(1)} 亿年前`),
          onInput: (v) => {
            t = v / 100;
            if (v >= 95) done.drift(true);
            drawDrift();
          },
        });
        note(body, '大陆漂移为示意复原，位置与形状经过简化，不用于地质研究。');
        note(body, '证据：在喜马拉雅山岩层中发现海洋生物化石，说明这里曾是海洋。');
      } else if (mode === 'plate') {
        segmented(body, {
          options: [
            { v: 'collide', label: '板块碰撞' },
            { v: 'rift', label: '板块张裂' },
          ],
          value: plateMode,
          onChange: (v) => {
        modeSeen.add(v);
        if (modeSeen.size >= 3) done.plate(true);
            plateMode = v as typeof plateMode;
            drawPlate();
          },
        });
        note(body, '碰撞处多形成山脉、岛弧；张裂处多形成裂谷或新的洋盆。动画为示意。');
      } else {
        const row = el('div', { class: 'chip-row' });
        const b1 = el('button', { class: `chip${showQuakes ? ' on' : ''}`, type: 'button', text: '地震' });
        b1.addEventListener('click', () => {
          showQuakes = !showQuakes;
          b1.classList.toggle('on', showQuakes);
          drawQuake();
        });
        const b2 = el('button', { class: `chip${showVolcanoes ? ' on' : ''}`, type: 'button', text: '火山' });
        b2.addEventListener('click', () => {
          showVolcanoes = !showVolcanoes;
          b2.classList.toggle('on', showVolcanoes);
          drawQuake();
        });
        row.append(b1, b2);
        body.appendChild(row);
        note(body, '火山、地震带多沿板块交界分布；点标记可以读名称。');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'drift', label: '大陆漂移' },
        { v: 'plate', label: '板块运动' },
        { v: 'quake', label: '火山地震' },
      ],
      value: 'drift',
      onChange: (v) => {
        mode = v as typeof mode;
        renderDeck();
        draw();
      },
    });

    renderDeck();
    draw();

    return cleanup(() => cancelAnimationFrame(raf), () => c.destroy());
  },
};
