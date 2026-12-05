import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, roundRectPath } from '../core/canvasKit';
import type { Section } from '../data/types';
import { note, readout, segmented, slider, chips, taskList } from '../ui/kit';
import { caption, cleanup, setFont, toast } from './helpers';

const DENSE = [
  { name: '东亚', lon: 118, lat: 34, r: 15, level: '稠密', why: '平原广阔、农业历史悠久、工业和城市集中。' },
  { name: '南亚', lon: 80, lat: 22, r: 14, level: '稠密', why: '人口大国集中，水热条件好，农业发达。' },
  { name: '欧洲西部', lon: 10, lat: 50, r: 11, level: '稠密', why: '经济发达，城市密集，交通便利。' },
  { name: '北美东部', lon: -80, lat: 40, r: 12, level: '稠密', why: '工业和城市带集中，沿海交通便利。' },
  { name: '东南亚', lon: 106, lat: 4, r: 8, level: '稠密', why: '气候湿热、农业发达，人口集中在沿海和河口。' },
];

const SPARSE = [
  { name: '撒哈拉沙漠', lon: 12, lat: 23, r: 12, why: '气候极端干旱，水源缺乏。' },
  { name: '亚马孙雨林', lon: -62, lat: -4, r: 10, why: '气候湿热，开发难度大。' },
  { name: '西伯利亚', lon: 100, lat: 64, r: 16, why: '气候严寒，冻土广布。' },
  { name: '青藏高原', lon: 88, lat: 33, r: 8, why: '海拔高、气温低、空气稀薄。' },
  { name: '澳大利亚中西部', lon: 132, lat: -25, r: 10, why: '沙漠广布，气候干旱。' },
];

const GROWTH: [number, number][] = [
  [1800, 10], [1850, 12.6], [1900, 16.5], [1950, 25.2], [1960, 30.2], [1970, 36.9],
  [1980, 44.4], [1990, 53.2], [2000, 61.4], [2011, 70], [2022, 80], [2024, 82],
];

const RACES = [
  { name: '黄色人种', color: '#e0c08a', regions: '亚洲东部、东南部，美洲的印第安人等', text: '皮肤呈淡黄色或棕黄色，头发黑直，面部扁平。' },
  { name: '白色人种', color: '#e8d9c8', regions: '欧洲、北美洲、大洋洲、西亚和北非', text: '皮肤较浅，头发多呈波状，鼻梁较高。' },
  { name: '黑色人种', color: '#8a6a55', regions: '非洲中部和南部，美洲也有分布', text: '皮肤呈黑色或深棕色，头发卷曲，嘴唇较厚。' },
];

export const ch5_1: Section = {
  id: 'ch5-1',
  chapterId: 'ch5',
  kicker: '第五章 · 第一节',
  title: '人口与人种',
  page: 92,
  headings: ['世界人口数量的变化', '人口分布', '人种'],
  intro: '世界人口在增长，但分布很不均匀；人种之间的差异只是长期适应环境的结果，同属人类，没有优劣。',
  points: [
    { h: '人口增长', t: '世界人口数量在历史中总体增长，不同时期快慢不同。人口自然增长率与出生率、死亡率有关。' },
    { h: '人口密度', t: '人口密度 = 人口数 ÷ 面积。东亚、南亚、欧洲西部、北美东部稠密；干旱、高寒、湿热雨林地区稀疏。' },
    { h: '人口问题', t: '不同地区面临的问题不同：有的增长过快，有的老龄化严重，都要因地制宜地应对。' },
    { h: '人种', t: '人种是根据体质特征的大致划分，差异是长期适应环境的结果。同属人类，没有优劣之分。' },
  ],
  figure: { slot: 'ch5-1/population-density', page: 93, caption: '世界人口密度分布图' },
  extend: [
    '联合国《世界人口展望 2024》估计，全球人口在 2024 年约 82 亿，预计 2080 年代达到约 103 亿的峰值（更新数据，非课本原文）。',
    '我国 2022 年起人口出现负增长，老龄化程度加深，这是正在发生的人口变化。',
  ],
  hint: '讲人种时坚持「差异—适应—平等」三个词：差异来自环境适应，人与人在人格和权利上没有高低。',
  build(stageHost, deck, side) {
    const done = {
      dense: (_: boolean) => {},
      growth: (_: boolean) => {},
      race: (_: boolean) => {},
    };
    const modeSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '点一处人口稠密区和一处稀疏区，说出原因', done: (f) => (done.dense = f) },
        { text: '把年份拖到 2024，看人口增长曲线变陡还是变缓', done: (f) => (done.growth = f) },
        { text: '三种人种分布都看一遍', done: (f) => (done.race = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '颜色越深人口越稠密。点一点区域，看看稠密或稀疏的原因。');
    let mode: 'density' | 'growth' | 'race' = 'density';
    let year = 2024;
    let read: ReturnType<typeof readout> | null = null;
    let growthRead: ReturnType<typeof readout> | null = null;

    const mapBox = () => {
      const w = Math.max(160, Math.min(c.w - 24, Math.max(200, c.h - 200) * 2));
      const h = w / 2;
      return { x: (c.w - w) / 2, y: 50 + Math.max(0, (c.h - 200 - h) / 2), w, h };
    };

    function drawDensity() {
      c.clear('#f6eedd');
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
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.2)' });
      drawLand(ctx, m.w, m.h, { fill: '#e3d6b8', stroke: 'rgba(105,90,62,.4)' });

      // 稠密区
      ctx.save();
      ctx.beginPath();
      for (const r of DENSE) {
        const p = equirect(r.lon, r.lat, m.w, m.h);
        ctx.moveTo(p.x, p.y);
        ctx.arc(p.x, p.y, (r.r / 360) * m.w, 0, Math.PI * 2);
      }
      ctx.clip();
      ctx.globalCompositeOperation = 'multiply';
      for (const r of DENSE) {
        const p = equirect(r.lon, r.lat, m.w, m.h);
        const rad = (r.r / 360) * m.w;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        g.addColorStop(0, 'rgba(150,75,45,.85)');
        g.addColorStop(0.6, 'rgba(180,110,70,.5)');
        g.addColorStop(1, 'rgba(180,110,70,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 稀疏标记
      for (const r of SPARSE) {
        const p = equirect(r.lon, r.lat, m.w, m.h);
        ctx.strokeStyle = 'rgba(90,110,120,.55)';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, (r.r / 360) * m.w, (r.r / 360) * m.w * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      // 标签
      for (const r of DENSE) {
        const p = equirect(r.lon, r.lat, m.w, m.h);
        setFont(ctx, 9, 700);
        ctx.fillStyle = '#fffdf6';
        ctx.strokeStyle = 'rgba(90,50,30,.6)';
        ctx.lineWidth = 2.4;
        ctx.textAlign = 'center';
        ctx.strokeText(r.name, p.x, p.y);
        ctx.fillText(r.name, p.x, p.y);
      }
      for (const r of SPARSE) {
        const p = equirect(r.lon, r.lat, m.w, m.h);
        setFont(ctx, 8, 600);
        ctx.fillStyle = 'rgba(60,80,90,.85)';
        ctx.textAlign = 'center';
        ctx.fillText(r.name, p.x, p.y - 4);
      }
      ctx.textAlign = 'left';
      ctx.restore();

      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText('世界人口密度分布示意（颜色越深越稠密）', m.x + 2, m.y - 8);
      // 图例
      const lx = m.x + m.w - 138;
      const ly = m.y + m.h - 30;
      const g2 = ctx.createLinearGradient(lx, 0, lx + 80, 0);
      g2.addColorStop(0, 'rgba(180,110,70,.15)');
      g2.addColorStop(1, 'rgba(150,75,45,.9)');
      ctx.fillStyle = 'rgba(255,251,241,.9)';
      roundRectPath(ctx, lx - 6, ly - 14, 136, 26, 4);
      ctx.fill();
      ctx.fillStyle = g2;
      ctx.fillRect(lx, ly - 8, 80, 9);
      setFont(ctx, 7.5, 500);
      ctx.fillStyle = '#4a4236';
      ctx.fillText('疏 → 密', lx + 30, ly + 9);
      cap.textContent = '人口稠密区多分布在平原、沿海和气候适宜的地方；干旱、高寒、湿热地区人口稀疏。';
    }

    function drawGrowth() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(180, c.w - 40);
      const h = Math.min(c.h - 210, 280);
      const x0 = 20;
      const y0 = 62;
      const padL = 40;
      const padB = 24;
      const X = (yr: number) => x0 + padL + ((yr - 1800) / 224) * (w - padL - 10);
      const Y = (pop: number) => y0 + (1 - pop / 90) * (h - padB - 8);
      ctx.save();
      ctx.fillStyle = 'rgba(255,253,246,.72)';
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,115,80,.25)';
      ctx.stroke();
      for (let p = 0; p <= 80; p += 20) {
        ctx.strokeStyle = 'rgba(140,115,80,.12)';
        ctx.beginPath();
        ctx.moveTo(x0 + padL, Y(p));
        ctx.lineTo(x0 + w - 10, Y(p));
        ctx.stroke();
        setFont(ctx, 8, 500);
        ctx.fillStyle = '#8a7c63';
        ctx.fillText(`${p} 亿`, x0 + 4, Y(p) + 3);
      }
      // 面积
      ctx.beginPath();
      ctx.moveTo(X(1800), Y(0));
      GROWTH.forEach(([yr, p]) => ctx.lineTo(X(yr), Y(p)));
      ctx.lineTo(X(2024), Y(0));
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, y0, 0, y0 + h);
      grad.addColorStop(0, 'rgba(194,113,79,.45)');
      grad.addColorStop(1, 'rgba(194,113,79,.06)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.beginPath();
      GROWTH.forEach(([yr, p], i) => (i === 0 ? ctx.moveTo(X(yr), Y(p)) : ctx.lineTo(X(yr), Y(p))));
      ctx.strokeStyle = C.clay;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      // 当前
      const pop = interp(year);
      ctx.strokeStyle = 'rgba(47,111,106,.5)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(X(year), y0 + 6);
      ctx.lineTo(X(year), y0 + h - padB);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(X(year), Y(pop), 5.5, 0, Math.PI * 2);
      ctx.fillStyle = C.teal;
      ctx.fill();
      ctx.strokeStyle = '#fffdf6';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // 轴
      for (const yr of [1800, 1900, 1950, 2000, 2024]) {
        setFont(ctx, 8, 500);
        ctx.fillStyle = '#8a7c63';
        ctx.textAlign = 'center';
        ctx.fillText(String(yr), X(yr), y0 + h - 8);
      }
      ctx.textAlign = 'left';
      ctx.restore();
      growthRead?.set('y', `${year} 年`);
      growthRead?.set('p', `${pop.toFixed(1)} 亿`);
      growthRead?.set('g', year < 1950 ? '较慢' : year < 2000 ? '加快' : '放缓');
      cap.textContent = `${year} 年，世界人口约 ${pop.toFixed(1)} 亿。人口增长先慢后快，近几十年速度开始放缓。`;
    }

    function interp(year: number) {
      for (let i = 1; i < GROWTH.length; i++) {
        if (year <= GROWTH[i][0]) {
          const [y0, p0] = GROWTH[i - 1];
          const [y1, p1] = GROWTH[i];
          return p0 + ((year - y0) / (y1 - y0)) * (p1 - p0);
        }
      }
      return GROWTH[GROWTH.length - 1][1];
    }

    function drawRace() {
      c.clear('#f6eedd');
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
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.2)' });
      drawLand(ctx, m.w, m.h, { fill: '#eee4cc', stroke: 'rgba(105,90,62,.4)' });
      const zones: [number, number, number, number, string][] = [
        [110, 30, 32, 20, '#e0c08a'],
        [78, 20, 16, 12, '#e0c08a'],
        [15, 50, 22, 14, '#e8d9c8'],
        [-100, 45, 22, 16, '#e8d9c8'],
        [10, 0, 22, 22, '#8a6a55'],
        [25, -20, 14, 16, '#8a6a55'],
      ];
      for (const [lon, lat, rx, ry, col] of zones) {
        const p = equirect(lon, lat, m.w, m.h);
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, (rx / 360) * m.w, (ry / 180) * m.h, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText('三大人种的大致分布（示意）', m.x + 2, m.y - 8);
      setFont(ctx, 9, 500);
      ctx.fillStyle = '#7a6c58';
      ctx.fillText('人种差异是长期适应环境形成的外貌差异；同属人类，没有优劣。', m.x, m.y + m.h + 18);
      cap.textContent = '三大人种只是根据体质特征的大致划分，分布呈交错状态，并不存在「纯血统」的界线。';
    }

    function draw() {
      if (mode === 'density') drawDensity();
      else if (mode === 'growth') drawGrowth();
      else drawRace();
    }
    c.onFrame = draw;

    c.canvas.addEventListener('pointerup', (ev) => {
      if (mode !== 'density') return;
      const m = mapBox();
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      const lon = ((x - m.x) / m.w) * 360 - 180;
      const lat = 90 - ((y - m.y) / m.h) * 180;
      let best: { name: string; level: string; why: string } | null = null;
      let bd = 1e9;
      for (const d of DENSE) {
        const dd = ((lon - d.lon) / d.r) ** 2 + ((lat - d.lat) / d.r) ** 2;
        if (dd < 1 && dd < bd) {
          bd = dd;
          best = { name: d.name, level: d.level, why: d.why };
        }
      }
      for (const s of SPARSE) {
        const dd = ((lon - s.lon) / s.r) ** 2 + ((lat - s.lat) / (s.r * 0.6)) ** 2;
        if (dd < 1 && dd < bd) {
          bd = dd;
          best = { name: s.name, level: '稀疏', why: s.why };
        }
      }
      if (best) {
        read?.set('r', best.name);
        read?.set('l', best.level);
        read?.set('w', best.why);
        toast(stageHost, `${best.name}：${best.level}｜${best.why}`, 2400);
      }
    });

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    function renderDeck() {
      body.innerHTML = '';
      if (mode === 'density') {
        read = readout(body, [
          { key: 'r', label: '区域', value: '点地图' },
          { key: 'l', label: '疏密', value: '—' },
          { key: 'w', label: '原因', value: '—' },
        ]);
        note(body, '人口密度 = 人口数 ÷ 面积。底图为示意，颜色深浅表示相对疏密。');
      } else if (mode === 'growth') {
        slider(body, {
          label: '年份',
          min: 1800,
          max: 2024,
          step: 1,
          value: year,
          format: (v) => `${v}`,
          play: { speed: 30, loop: false },
          ticks: [
            { v: 1800, label: '1800' },
            { v: 1900, label: '1900' },
            { v: 1950, label: '1950' },
            { v: 2000, label: '2000' },
            { v: 2024, label: '2024' },
          ],
          onInput: (v) => {
            year = v;
            if (v >= 2020) done.growth(true);
            drawGrowth();
          },
        });
        growthRead = readout(body, [
          { key: 'y', label: '年份', value: '2024 年' },
          { key: 'p', label: '世界人口', value: '82 亿' },
          { key: 'g', label: '增长速度', value: '放缓' },
        ]);
        note(body, '数据为联合国人口司等公开资料的约值；2024 年约 82 亿属于更新数据。');
      } else {
        chips(body, RACES.map((r) => ({ label: r.name, onClick: () => toast(stageHost, `${r.name}：${r.regions}`, 2600) })));
        for (const r of RACES) body.appendChild(el('p', { class: 'ctl-note', text: `${r.name}：${r.regions}。${r.text}` }));
        note(body, '人种划分只反映体质特征的地区差异，不表示智力或文化的高低。');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'density', label: '人口分布' },
        { v: 'growth', label: '人口增长' },
        { v: 'race', label: '人种' },
      ],
      value: 'density',
      onChange: (v) => {
        mode = v as typeof mode;
        modeSeen.add(v);
        if (modeSeen.size >= 3) done.race(true);
        renderDeck();
        draw();
      },
    });

    renderDeck();
    draw();

    return () => c.destroy();
  },
};
