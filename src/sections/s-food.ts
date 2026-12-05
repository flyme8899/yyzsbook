import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, roundRectPath } from '../core/canvasKit';
import type { Section } from '../data/types';
import { note, readout, segmented, slider, taskList } from '../ui/kit';
import { caption, cleanup, setFont, toast } from './helpers';

type Crop = {
  name: string;
  origin: string;
  lon: number;
  lat: number;
  year: number;
  path: [number, number][];
  d: string;
  early?: boolean;
};

const CROPS: Crop[] = [
  {
    name: '玉米',
    origin: '美洲（墨西哥一带）',
    lon: -102,
    lat: 23,
    year: 1550,
    path: [[-102, 23], [-80, 15], [-40, 5], [-10, 10], [20, 20], [60, 10], [100, 5], [118, 30]],
    d: '原产美洲，明代传入中国，先在沿海和山区种植，后来成为重要的粮食和饲料作物。',
  },
  {
    name: '马铃薯',
    origin: '南美洲安第斯山区',
    lon: -72,
    lat: -15,
    year: 1600,
    path: [[-72, -15], [-60, -30], [-30, -35], [0, -20], [30, 0], [60, 15], [100, 20], [112, 32]],
    d: '原产南美洲安第斯山区，明清之际传入中国，适合高寒山区种植。',
  },
  {
    name: '番茄',
    origin: '南美洲西部',
    lon: -75,
    lat: -10,
    year: 1600,
    path: [[-75, -10], [-50, 0], [-20, 15], [10, 30], [50, 30], [90, 30], [118, 32]],
    d: '原产南美洲，最初作为观赏植物，后来成为常见蔬菜。',
  },
  {
    name: '辣椒',
    origin: '美洲热带地区',
    lon: -70,
    lat: 5,
    year: 1600,
    path: [[-70, 5], [-40, 10], [-10, 20], [30, 25], [70, 25], [105, 28], [115, 30]],
    d: '原产美洲，明代传入中国，深刻影响了四川、湖南等地的饮食。',
  },
  {
    name: '甘薯',
    origin: '美洲热带地区',
    lon: -85,
    lat: 15,
    year: 1593,
    path: [[-85, 15], [-60, 5], [-20, 10], [30, 15], [80, 15], [110, 23], [119, 26]],
    d: '原产美洲，明代经东南亚传入福建，耐旱高产，曾是重要的救荒作物。',
  },
  {
    name: '花生',
    origin: '南美洲',
    lon: -60,
    lat: -15,
    year: 1600,
    path: [[-60, -15], [-30, -10], [0, 5], [40, 10], [80, 15], [110, 22]],
    d: '原产南美洲，明代传入中国，是重要的油料作物。',
  },
  {
    name: '小麦',
    origin: '西亚（两河流域一带）',
    lon: 44,
    lat: 33,
    year: 0,
    path: [[44, 33], [60, 38], [80, 40], [100, 38], [112, 35]],
    d: '原产西亚，很早就传入中国，是中国北方的主要粮食作物。',
    early: true,
  },
  {
    name: '水稻',
    origin: '中国长江流域',
    lon: 112,
    lat: 30,
    year: 0,
    path: [[112, 30], [110, 22], [105, 15], [100, 10], [95, 15]],
    d: '中国是水稻的重要起源地之一，稻作文化历史悠久。',
    early: true,
  },
];

const INGREDIENTS = ['番茄', '辣椒', '玉米', '马铃薯', '花生', '小麦', '水稻', '甘薯'];

export const food: Section = {
  id: 'food',
  chapterId: 'food',
  kicker: '跨学科主题学习',
  title: '探索外来食料作物传播史',
  page: 117,
  headings: ['认识外来食料作物', '画出传播路径', '说说历史与影响'],
  intro: '餐桌上的番茄、辣椒、玉米、马铃薯，很多都不是中国原产。它们沿着航线漂洋过海，改变了一日三餐。',
  points: [
    { h: '第一步', t: '认识生活中的外来食料作物，查询至少几种常见作物的原产地。' },
    { h: '第二步', t: '选择一种作物，在地图上画出它传入中国（或走向世界）的大致路径，并标出时间。' },
    { h: '第三步', t: '用几句话说明与传播有关的历史背景，以及对饮食、农业的影响。' },
    { h: '收尾', t: '选几样食材，说一说它们分别来自哪里，今天的餐桌怎样被世界连接。' },
  ],
  figure: { slot: 'food/crop-origin', page: 118, caption: '外来食料作物原产地与传播路径' },
  extend: [
    '「哥伦布大交换」指 1492 年后美洲与欧亚非之间作物、牲畜、人口和疾病的双向流动，玉米、马铃薯、番茄都在这之后传到中国。',
    '今天我国的番茄产量居世界前列，但它的祖先来自南美洲安第斯山，是传播改变农业的典型例子。',
  ],
  hint: '先让学生看一顿午饭的照片，找一找「哪些食材是外来的」，再回到地图上找原产地。',
  build(stageHost, deck, side) {
    const done = {
      origin: (_: boolean) => {},
      route: (_: boolean) => {},
      table: (_: boolean) => {},
    };
    const modeSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '点三种作物，说出它们的原产地', done: (f) => (done.origin = f) },
        { text: '把时间从 1500 年拖到 1900 年，看传播路径怎样延伸', done: (f) => (done.route = f) },
        { text: '在餐桌上选三样食材，说说它们从哪来', done: (f) => (done.table = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '点一种作物：看它从哪里来，沿着什么路线传到中国。');
    let mode: 'origin' | 'route' | 'plate' = 'origin';
    let cropIndex = 0;
    let year = 1600;
    const picked: string[] = [];
    let read: ReturnType<typeof readout> | null = null;
    let t0 = 0;
    let raf = 0;

    const mapBox = () => {
      const w = Math.max(160, Math.min(c.w - 24, Math.max(200, c.h - 200) * 2));
      const h = w / 2;
      return { x: (c.w - w) / 2, y: 50 + Math.max(0, (c.h - 200 - h) / 2), w, h };
    };

    function baseMap() {
      const ctx = c.ctx;
      const m = mapBox();
      ctx.save();
      ctx.fillStyle = '#cfe0dc';
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.clip();
      ctx.translate(m.x, m.y);
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.18)' });
      drawLand(ctx, m.w, m.h, { fill: '#e6d8bb', stroke: 'rgba(105,90,62,.4)' });
      return m;
    }

    function drawOrigin() {
      c.clear('#f6eedd');
      const m = baseMap();
      const ctx = c.ctx;
      for (const cr of CROPS) {
        const p = equirect(cr.lon, cr.lat, m.w, m.h);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = cr.early ? '#7f9a6a' : C.clay;
        ctx.fill();
        ctx.strokeStyle = '#fffdf6';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        setFont(ctx, 8.5, 600);
        ctx.fillStyle = '#4a3b2c';
        ctx.fillText(cr.name, p.x + 6, p.y - 3);
      }
      ctx.restore();
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText('外来食料作物的原产地（示意）', m.x + 2, m.y - 8);
      ctx.fillStyle = 'rgba(255,251,241,.9)';
      roundRectPath(ctx, m.x + 8, m.y + m.h - 34, 196, 24, 4);
      ctx.fill();
      setFont(ctx, 8.5, 500);
      ctx.fillStyle = '#4a4236';
      ctx.fillText('● 美洲作物　● 早期传入作物', m.x + 14, m.y + m.h - 18);
      cap.textContent = '玉米、马铃薯、番茄、辣椒、甘薯、花生都来自美洲；小麦来自西亚，水稻起源于中国。';
    }

    function drawRoute() {
      c.clear('#f6eedd');
      const m = baseMap();
      const ctx = c.ctx;
      const cr = CROPS[cropIndex];
      // 路径
      ctx.beginPath();
      cr.path.forEach(([lon, lat], i) => {
        const p = equirect(lon, lat, m.w, m.h);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = 'rgba(194,113,79,.35)';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.strokeStyle = C.clay;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // 进度点
      const total = cr.path.length - 1;
      const prog = cr.early ? 1 : Math.max(0, Math.min(1, (year - 1500) / Math.max(1, cr.year - 1500)));
      const seg = Math.min(total - 1, Math.floor(prog * total));
      const ft = prog * total - seg;
      const p0 = equirect(cr.path[seg][0], cr.path[seg][1], m.w, m.h);
      const p1 = equirect(cr.path[seg + 1][0], cr.path[seg + 1][1], m.w, m.h);
      const mx = p0.x + (p1.x - p0.x) * ft;
      const my = p0.y + (p1.y - p0.y) * ft;
      // 已走过的部分
      ctx.beginPath();
      for (let i = 0; i <= seg; i++) {
        const p = equirect(cr.path[i][0], cr.path[i][1], m.w, m.h);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.lineTo(mx, my);
      ctx.strokeStyle = '#2f6f6a';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(mx, my, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#fffdf6';
      ctx.fill();
      ctx.strokeStyle = '#2f6f6a';
      ctx.lineWidth = 2;
      ctx.stroke();

      const op = equirect(cr.lon, cr.lat, m.w, m.h);
      ctx.beginPath();
      ctx.arc(op.x, op.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = C.clay;
      ctx.fill();
      setFont(ctx, 9, 700);
      ctx.fillStyle = '#8a5a3f';
      ctx.fillText(cr.origin, op.x + 7, op.y - 4);
      const ep = equirect(cr.path[cr.path.length - 1][0], cr.path[cr.path.length - 1][1], m.w, m.h);
      ctx.fillStyle = '#2f6f6a';
      ctx.fillText('中国', ep.x + 7, ep.y + 12);
      ctx.restore();
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText(`${cr.name}的传播路径（示意）`, m.x + 2, m.y - 8);
      if (cr.early) {
        cap.textContent = `${cr.name}属于早期传播的作物，无法用 1500 年后的时间轴表示；路线只表示大致方向。`;
        read?.set('y', '早期');
      } else {
        cap.textContent = `${cr.name}原产${cr.origin}，约在 ${cr.year} 年前后传入中国。拖动时间滑条看它一路走来。`;
        read?.set('y', `${Math.round(year)} 年`);
      }
      read?.set('o', cr.origin);
      read?.set('d', cr.d);
    }

    function drawPlate() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(180, c.w - 28);
      ctx.fillStyle = 'rgba(255,253,246,.7)';
      roundRectPath(ctx, 14, 56, w, 96, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,115,80,.3)';
      ctx.stroke();
      setFont(ctx, 11, 700);
      ctx.fillStyle = '#4a4236';
      ctx.fillText('我的餐桌', 28, 78);
      picked.forEach((name, i) => {
        const x = 28 + i * 86;
        ctx.fillStyle = 'rgba(127,154,106,.2)';
        roundRectPath(ctx, x, 92, 78, 46, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(107,134,89,.5)';
        ctx.stroke();
        setFont(ctx, 11, 600);
        ctx.fillStyle = '#3f5a35';
        ctx.fillText(name, x + 10, 112);
        const cr = CROPS.find((k) => k.name === name);
        setFont(ctx, 7.5, 500);
        ctx.fillStyle = '#6b6154';
        ctx.fillText(cr ? cr.origin.slice(0, 10) : '', x + 10, 128);
      });
      if (!picked.length) {
        setFont(ctx, 10, 500);
        ctx.fillStyle = '#9a8d7b';
        ctx.fillText('从下面选几样食材，看看它们分别来自哪里。', 28, 112);
      }

      // 食材
      const cols = 4;
      const cw = (w - 24) / cols;
      INGREDIENTS.forEach((name, i) => {
        const x = 14 + (i % cols) * (cw + 0);
        const y = 176 + Math.floor(i / cols) * 58;
        const on = picked.includes(name);
        ctx.fillStyle = on ? 'rgba(47,111,106,.14)' : '#fffdf6';
        roundRectPath(ctx, x + 4, y, cw - 10, 44, 6);
        ctx.fill();
        ctx.strokeStyle = on ? C.teal : 'rgba(140,115,80,.3)';
        ctx.lineWidth = on ? 1.8 : 1;
        ctx.stroke();
        setFont(ctx, 11, 600);
        ctx.fillStyle = on ? '#1f514d' : '#4a4236';
        ctx.textAlign = 'center';
        ctx.fillText(name, x + cw / 2 - 2, y + 18);
        const cr = CROPS.find((k) => k.name === name);
        setFont(ctx, 7.5, 500);
        ctx.fillStyle = '#8a7c63';
        ctx.fillText(cr ? (cr.early ? '早期传入' : '来自美洲') : '', x + cw / 2 - 2, y + 33);
        ctx.textAlign = 'left';
      });
      setFont(ctx, 9, 500);
      ctx.fillStyle = '#8a7c63';
      ctx.fillText('点食材加入餐桌，再点一次取消。', 14, c.h - 18);
      cap.textContent = picked.length
        ? `这一桌有 ${picked.length} 种食材，它们来自不同的大洲——餐桌也是世界联系的缩影。`
        : '选几样食材，看看它们分别来自哪里。';
    }

    function draw() {
      if (mode === 'origin') drawOrigin();
      else if (mode === 'route') drawRoute();
      else drawPlate();
    }
    c.onFrame = draw;

    c.canvas.addEventListener('pointerup', (ev) => {
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      if (mode === 'origin') {
        const m = mapBox();
        for (const cr of CROPS) {
          const p = equirect(cr.lon, cr.lat, m.w, m.h);
          if (Math.hypot(x - (m.x + p.x), y - (m.y + p.y)) < 20) {
            cropIndex = CROPS.indexOf(cr);
            year = cr.early ? 1600 : Math.max(1500, cr.year - 40);
            toast(stageHost, `${cr.name}：${cr.origin}`, 2200);
            read?.set('c', cr.name);
            read?.set('o', cr.origin);
            read?.set('y', cr.early ? '早期' : `约 ${cr.year} 年`);
          }
        }
        return;
      }
      if (mode === 'plate') {
        const w = Math.max(180, c.w - 28);
        const cols = 4;
        const cw = (w - 24) / cols;
        INGREDIENTS.forEach((name, i) => {
          const cx = 14 + (i % cols) * cw;
          const cy = 176 + Math.floor(i / cols) * 58;
          if (x > cx && x < cx + cw - 6 && y > cy && y < cy + 44) {
            const k = picked.indexOf(name);
            if (k >= 0) picked.splice(k, 1);
            else if (picked.length < 6) picked.push(name);
            drawPlate();
            read?.set('n', `${picked.length} 种`);
          }
        });
      }
    });

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    function renderDeck() {
      body.innerHTML = '';
      if (mode === 'origin') {
        read = readout(body, [
          { key: 'c', label: '作物', value: '点圆点' },
          { key: 'o', label: '原产地', value: '—' },
          { key: 'y', label: '传入中国', value: '—' },
        ]);
        note(body, '作物原产地为教材例表口径；路径为示意，不代表唯一路线。');
      } else if (mode === 'route') {
        read = readout(body, [
          { key: 'o', label: '原产地', value: CROPS[cropIndex].origin },
          { key: 'y', label: '时间', value: '1600 年' },
          { key: 'd', label: '说明', value: CROPS[cropIndex].d },
        ]);
        const row = el('div', { class: 'chip-row' });
        CROPS.forEach((cr, i) => {
          const b = el('button', { class: `chip${i === cropIndex ? ' on' : ''}`, type: 'button', text: cr.name });
          b.addEventListener('click', () => {
            cropIndex = i;
            renderDeck();
            draw();
          });
          row.appendChild(b);
        });
        body.appendChild(row);
        if (!CROPS[cropIndex].early) {
          slider(body, {
            label: '时间',
            min: 1500,
            max: 1900,
            step: 5,
            value: year,
            format: (v) => `${v} 年`,
            play: { speed: 55, loop: false },
            ticks: [
              { v: 1500, label: '1500' },
              { v: 1600, label: '1600' },
              { v: 1700, label: '1700' },
              { v: 1800, label: '1800' },
              { v: 1900, label: '1900' },
            ],
            onInput: (v) => {
              year = v;
              if (v >= 1880) done.route(true);
              drawRoute();
            },
          });
        }
      } else {
        read = readout(body, [
          { key: 'n', label: '已选食材', value: '0 种' },
          { key: 'd', label: '提示', value: '点击加入' },
        ]);
        note(body, '可做课堂收尾：每人说一句「我选了什么，它来自哪里」。');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'origin', label: '原产地' },
        { v: 'route', label: '传播路径' },
        { v: 'plate', label: '选食材' },
      ],
      value: 'origin',
      onChange: (v) => {
        mode = v as typeof mode;
        modeSeen.add(v);
        if (modeSeen.size >= 3) done.origin(true);
        renderDeck();
        draw();
      },
    });

    renderDeck();
    draw();

    return cleanup(() => cancelAnimationFrame(raf), () => c.destroy());
  },
};
