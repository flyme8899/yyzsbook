import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, roundRectPath, type C2 } from '../core/canvasKit';
import type { Section } from '../data/types';
import { chips, note, readout, segmented, taskList } from '../ui/kit';
import { setFont } from './helpers';

type Rect = { x: number; y: number; w: number; h: number };

const QUIZ = [
  {
    q: '想知道中国各省的位置和轮廓，应该选哪一幅图？',
    options: ['中国政区图', '中国水系图', '城市交通图'],
    answer: 0,
    why: '政区图用界线表示省、市、县的管辖范围，最适合看行政区划。',
  },
  {
    q: '想找长江、黄河干流经过哪些地方，应该选哪一幅图？',
    options: ['世界政区图', '中国水系图', '校园平面图'],
    answer: 1,
    why: '水系图突出河流、湖泊，能看出干流走向和支流汇入。',
  },
  {
    q: '要从学校去火车站，最实用的是哪一幅图？',
    options: ['中国地形图', '城市交通图', '世界气候图'],
    answer: 1,
    why: '交通图表示道路、站点和线路，便于规划出行路线。',
  },
  {
    q: '想知道澳大利亚在世界中的位置，应该选哪一幅图？',
    options: ['世界政区图', '本地导游图', '中国人口图'],
    answer: 0,
    why: '世界政区图能同时看到各大洲、大洋和国家的位置关系。',
  },
];

const POIS = [
  { id: 'school', name: '晨光中学', x: 0.2, y: 0.24, kind: 'school' },
  { id: 'park', name: '河滨公园', x: 0.72, y: 0.22, kind: 'park' },
  { id: 'hospital', name: '市医院', x: 0.46, y: 0.5, kind: 'hospital' },
  { id: 'station', name: '火车站', x: 0.82, y: 0.76, kind: 'station' },
  { id: 'market', name: '菜市场', x: 0.22, y: 0.74, kind: 'market' },
];

const ROADS_H = [0.2, 0.48, 0.76];
const ROADS_V = [0.18, 0.5, 0.82];
const CITY_W = 2400; // 图幅宽约 2.4 km

type Mode = 'quiz' | 'digital';

export const ch2_3: Section = {
  id: 'ch2-3',
  chapterId: 'ch2',
  kicker: '第二章 · 第三节',
  title: '地图的选择和应用',
  page: 37,
  headings: ['选择适用的地图', '数字地图的应用'],
  intro: '地图不止一种。看行政区划、找河湖、规划出行，要用不同的图；今天还可以用数字地图查站点、规划路线。',
  points: [
    { h: '按目的选图', t: '了解行政区划用政区图，了解河湖分布用水系图，规划出行用交通图，了解世界国家和地区位置用世界政区图。' },
    { h: '比例尺大小', t: '图幅相近时，比例尺越大，表示的范围越小、内容越详细；比例尺越小，表示的范围越大、内容越概略。' },
    { h: '数字地图', t: '数字地图和卫星导航可以查询站点、规划路线，也用于城市管理、资源调查和灾害监测。' },
    { h: '读图习惯', t: '先看图名、比例尺、方向和图例，再读内容；需要精确距离时，用比例尺换算。' },
  ],
  figure: { slot: 'ch2-3/map-types', page: 38, caption: '不同用途的地图（政区图、水系图、交通图等）' },
  extend: [
    '数字地图的「图层」可以叠加：道路、卫星影像、实时路况、地形晕渲能自由组合，这比纸图灵活，但也需要判断信息是否可靠。',
  ],
  hint: '让学生先说出「我要解决什么问题」，再选图；先选图、再看内容，是本节最重要的习惯。',
  build(stageHost, deck, side) {
    const done = {
      quiz: (_: boolean) => {},
      route: (_: boolean) => {},
      layer: (_: boolean) => {},
    };
    if (side) {
      taskList(side, '探究任务', [
        { text: '四道「选对地图」题全部答对', done: (f) => (done.quiz = f) },
        { text: '在数字地图上选起点和终点，规划一条路线', done: (f) => (done.route = f) },
        { text: '把道路、地形、监测三个图层都打开看一遍', done: (f) => (done.layer = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = el('div', { class: 'stage-caption', text: '先想清楚要解决什么问题，再选一幅合适的地图。' });
    stageHost.appendChild(cap);

    let mode: Mode = 'quiz';
    let qIndex = 0;
    let picked = -1;
    let correctCount = 0;
    let layer: 'road' | 'terrain' | 'monitor' = 'road';
    let startPoi: string | null = null;
    let endPoi: string | null = null;
    let hover: string | null = null;

    const mapArea = (bottomRatio = c.w < 560 ? 0.46 : 0.34): Rect => {
      const top = 46;
      const bottom = c.h * bottomRatio;
      const h = c.h - top - bottom;
      const w = Math.max(180, c.w - 28);
      return { x: 14, y: top, w, h };
    };

    function drawQuiz() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const r = mapArea(0.1);
      const q = QUIZ[qIndex];
      ctx.save();
      setFont(ctx, 13.5, 700);
      ctx.fillStyle = '#3c352c';
      ctx.fillText(q.q, r.x + 4, r.y + 8);
      setFont(ctx, 10, 500);
      ctx.fillStyle = '#8a7c63';
      ctx.fillText(`第 ${qIndex + 1} / ${QUIZ.length} 题 · 已答对 ${correctCount} 题`, r.x + 4, r.y + 26);

      const gap = 10;
      const cardW = (r.w - gap * 2) / 3;
      const cardH = Math.min(r.h - 44, 380);
      const top = r.y + 40;
      for (let i = 0; i < 3; i++) {
        const x = r.x + i * (cardW + gap);
        const isPicked = picked === i;
        const isRight = isPicked && i === q.answer;
        const isWrong = isPicked && i !== q.answer;
        ctx.fillStyle = '#fffdf6';
        roundRectPath(ctx, x, top, cardW, cardH, 8);
        ctx.fill();
        ctx.strokeStyle = isRight ? '#2f6f6a' : isWrong ? '#c2714f' : 'rgba(140,115,80,.35)';
        ctx.lineWidth = isRight || isWrong ? 2 : 1;
        ctx.stroke();

        // 缩略图
        const ix = x + 8;
        const iy = top + 8;
        const iw = cardW - 16;
        const ih = cardH - 42;
        ctx.fillStyle = '#f1e7d2';
        roundRectPath(ctx, ix, iy, iw, ih, 5);
        ctx.fill();
        drawThumb(ctx, i, ix, iy, iw, ih);

        // 名称
        setFont(ctx, 11.5, 600);
        ctx.fillStyle = isRight ? '#1f514d' : '#4a4236';
        ctx.textAlign = 'center';
        ctx.fillText(q.options[i], x + cardW / 2, top + cardH - 12);
        ctx.textAlign = 'left';
        if (isRight) {
          ctx.fillStyle = '#2f6f6a';
          setFont(ctx, 9.5, 700);
          ctx.fillText('✓ 选对了', x + 8, top + 18);
        } else if (isWrong) {
          ctx.fillStyle = '#c2714f';
          setFont(ctx, 9.5, 700);
          ctx.fillText('再想想', x + 8, top + 18);
        }
      }

      if (picked >= 0) {
        const y = top + cardH + 16;
        ctx.fillStyle = 'rgba(47,111,106,.08)';
        roundRectPath(ctx, r.x, y, r.w, 40, 6);
        ctx.fill();
        setFont(ctx, 10.5, 500);
        ctx.fillStyle = '#3c5f5a';
        ctx.fillText(q.why, r.x + 10, y + 17);
        setFont(ctx, 9.5, 500);
        ctx.fillStyle = '#7a6c58';
        ctx.fillText('点空白处继续下一题', r.x + 10, y + 33);
      }
      ctx.restore();
      cap.textContent = picked >= 0 ? q.why : q.q;
    }

    function drawThumb(ctx: CanvasRenderingContext2D, i: number, x: number, y: number, w: number, h: number) {
      ctx.save();
      ctx.beginPath();
      roundRectPath(ctx, x, y, w, h, 5);
      ctx.clip();
      if (i === 0) {
        // 政区：色块
        const cols = ['#dcc9a4', '#c9d6b4', '#e3c3a8', '#bfd0d6', '#e8d7ae'];
        for (let k = 0; k < 5; k++) {
          ctx.fillStyle = cols[k];
          ctx.beginPath();
          ctx.moveTo(x + 6 + k * (w / 5), y + 8);
          ctx.lineTo(x + 6 + (k + 1) * (w / 5) - 2, y + 14 + (k % 2) * 6);
          ctx.lineTo(x + 6 + (k + 1) * (w / 5), y + h - 10);
          ctx.lineTo(x + 6 + k * (w / 5) + 2, y + h - 16 - (k % 2) * 5);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(90,75,50,.35)';
          ctx.stroke();
        }
      } else if (i === 1) {
        // 水系
        ctx.strokeStyle = '#7fa9ab';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + 8, y + h * 0.3);
        ctx.bezierCurveTo(x + w * 0.3, y + h * 0.1, x + w * 0.5, y + h * 0.7, x + w - 8, y + h * 0.55);
        ctx.stroke();
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x + w * 0.35, y + h * 0.28);
        ctx.bezierCurveTo(x + w * 0.45, y + h * 0.4, x + w * 0.55, y + h * 0.5, x + w * 0.62, y + h * 0.62);
        ctx.stroke();
        ctx.fillStyle = '#bcd7d9';
        ctx.beginPath();
        ctx.ellipse(x + w * 0.78, y + h * 0.62, 10, 6, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (i === 2) {
        // 交通
        ctx.strokeStyle = '#e0cba6';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(x + 4, y + h * 0.4);
        ctx.lineTo(x + w - 4, y + h * 0.6);
        ctx.moveTo(x + w * 0.4, y + 4);
        ctx.lineTo(x + w * 0.55, y + h - 4);
        ctx.stroke();
        ctx.strokeStyle = '#c2714f';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(x + 10, y + h - 12);
        ctx.lineTo(x + w * 0.5, y + h * 0.5);
        ctx.lineTo(x + w - 10, y + 10);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        // 世界
        ctx.strokeStyle = 'rgba(90,120,125,.35)';
        ctx.lineWidth = 0.8;
        for (let k = 1; k < 4; k++) {
          ctx.beginPath();
          ctx.moveTo(x + (k * w) / 4, y);
          ctx.lineTo(x + (k * w) / 4, y + h);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x, y + (k * h) / 4);
          ctx.lineTo(x + w, y + (k * h) / 4);
          ctx.stroke();
        }
        ctx.fillStyle = '#d5cba6';
        ctx.beginPath();
        ctx.ellipse(x + w * 0.35, y + h * 0.45, w * 0.16, h * 0.2, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x + w * 0.68, y + h * 0.55, w * 0.12, h * 0.16, -0.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawDigital() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const r = mapArea();

      // 底图
      ctx.save();
      ctx.fillStyle = '#f0e7d3';
      roundRectPath(ctx, r.x, r.y, r.w, r.h, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,115,80,.4)';
      ctx.stroke();

      if (layer === 'terrain') {
        const g = ctx.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h);
        g.addColorStop(0, '#d9e2c8');
        g.addColorStop(0.5, '#e9e0c2');
        g.addColorStop(1, '#d6c7a6');
        ctx.fillStyle = g;
        ctx.fillRect(r.x + 1, r.y + 1, r.w - 2, r.h - 2);
        ctx.strokeStyle = 'rgba(150,120,80,.22)';
        ctx.lineWidth = 0.8;
        for (let i = 0; i < 9; i++) {
          ctx.beginPath();
          for (let x = 0; x <= r.w; x += 6) {
            const y = r.y + r.h * (0.12 + i * 0.1) + Math.sin((x / r.w) * 6 + i) * 8;
            if (x === 0) ctx.moveTo(r.x + x, y);
            else ctx.lineTo(r.x + x, y);
          }
          ctx.stroke();
        }
      }

      // 道路
      ctx.strokeStyle = layer === 'terrain' ? 'rgba(255,250,238,.9)' : '#efe4cd';
      ctx.lineWidth = 13;
      for (const y of ROADS_H) {
        ctx.beginPath();
        ctx.moveTo(r.x + 4, r.y + y * r.h);
        ctx.lineTo(r.x + r.w - 4, r.y + y * r.h);
        ctx.stroke();
      }
      for (const x of ROADS_V) {
        ctx.beginPath();
        ctx.moveTo(r.x + x * r.w, r.y + 4);
        ctx.lineTo(r.x + x * r.w, r.y + r.h - 4);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(180,155,115,.5)';
      ctx.lineWidth = 0.8;
      ctx.setLineDash([6, 6]);
      for (const y of ROADS_H) {
        ctx.beginPath();
        ctx.moveTo(r.x + 4, r.y + y * r.h);
        ctx.lineTo(r.x + r.w - 4, r.y + y * r.h);
        ctx.stroke();
      }
      for (const x of ROADS_V) {
        ctx.beginPath();
        ctx.moveTo(r.x + x * r.w, r.y + 4);
        ctx.lineTo(r.x + x * r.w, r.y + r.h - 4);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // 河流
      ctx.strokeStyle = '#a9c9c8';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(r.x + 2, r.y + r.h * 0.9);
      ctx.bezierCurveTo(r.x + r.w * 0.3, r.y + r.h * 0.82, r.x + r.w * 0.6, r.y + r.h * 0.95, r.x + r.w - 2, r.y + r.h * 0.86);
      ctx.stroke();

      // 监测图层
      if (layer === 'monitor') {
        for (const p of POIS.slice(0, 4)) {
          const px = r.x + p.x * r.w;
          const py = r.y + p.y * r.h;
          ctx.fillStyle = 'rgba(58,111,138,.6)';
          for (let k = 0; k < 3; k++) {
            ctx.beginPath();
            ctx.arc(px, py, 12 + k * 10, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(58,111,138,${0.5 - k * 0.13})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = 'rgba(58,111,138,.1)';
        ctx.fillRect(r.x, r.y + r.h * 0.72, r.w, r.h * 0.28);
      }

      // 路线
      if (startPoi && endPoi) {
        const a = POIS.find((p) => p.id === startPoi)!;
        const b = POIS.find((p) => p.id === endPoi)!;
        const roadY = nearestRoad(a.y, b.y);
        const pts: [number, number][] = [
          [r.x + a.x * r.w, r.y + a.y * r.h],
          [r.x + a.x * r.w, r.y + roadY * r.h],
          [r.x + b.x * r.w, r.y + roadY * r.h],
          [r.x + b.x * r.w, r.y + b.y * r.h],
        ];
        ctx.strokeStyle = 'rgba(194,113,79,.28)';
        ctx.lineWidth = 8;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.stroke();
        ctx.strokeStyle = '#c2714f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.stroke();
        // 距离
        let dist = 0;
        for (let i = 1; i < pts.length; i++) dist += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        const meters = (dist / r.w) * CITY_W;
        const dx = (b.x - a.x) * CITY_W;
        const dy = (b.y - a.y) * CITY_W * 0.7;
        const bearing = (Math.atan2(dx, dy) * 180) / Math.PI;
        const dirs = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];
        const dirName = dirs[((Math.round(bearing / 45) % 8) + 8) % 8];
        routeInfo?.set('len', `${(meters / 1000).toFixed(1)} km`);
        routeInfo?.set('dir', dirName);
        routeInfo?.set('time', `约 ${Math.max(3, Math.round(meters / 80))} 分钟`);
      }

      // POI
      for (const p of POIS) {
        const px = r.x + p.x * r.w;
        const py = r.y + p.y * r.h;
        const active = p.id === startPoi || p.id === endPoi || p.id === hover;
        ctx.beginPath();
        ctx.arc(px, py, active ? 9 : 7, 0, Math.PI * 2);
        ctx.fillStyle = p.id === startPoi ? '#2f6f6a' : p.id === endPoi ? '#c2714f' : '#fffdf6';
        ctx.fill();
        ctx.strokeStyle = p.id === startPoi ? '#2f6f6a' : p.id === endPoi ? '#c2714f' : 'rgba(120,100,70,.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#5b5040';
        setFont(ctx, 9.8, 600);
        ctx.textAlign = 'center';
        ctx.fillText(p.name, px, py - 13);
        if (p.id === startPoi) {
          ctx.fillStyle = '#2f6f6a';
          setFont(ctx, 8.5, 700);
          ctx.fillText('起点', px, py + 21);
        }
        if (p.id === endPoi) {
          ctx.fillStyle = '#c2714f';
          setFont(ctx, 8.5, 700);
          ctx.fillText('终点', px, py + 21);
        }
      }
      ctx.textAlign = 'left';
      ctx.restore();

      // 指北与比例
      ctx.save();
      ctx.fillStyle = '#8a7c63';
      setFont(ctx, 9, 500);
      ctx.fillText('数字地图 · 示意', r.x + 8, r.y + 14);
      ctx.fillText('图幅约 2.4 千米', r.x + r.w - 96, r.y + r.h - 8);
      ctx.restore();
      cap.textContent =
        layer === 'monitor'
          ? '监测图层：站点和积水范围可以叠加在地图上，用于城市管理、灾害监测。'
          : layer === 'terrain'
            ? '地形图层：用晕渲表示高低起伏，便于看地势。'
            : startPoi && endPoi
              ? '路线沿道路连接两点；读一读距离和方向。'
              : '点两个地点安排路线；也可以切换图层，看数字地图的不同用途。';
    }

    function nearestRoad(a: number, b: number) {
      return ROADS_H.reduce((best, y) => (Math.abs(y - a) + Math.abs(y - b) < Math.abs(best - a) + Math.abs(best - b) ? y : best), ROADS_H[0]);
    }

    function draw() {
      if (mode === 'quiz') drawQuiz();
      else drawDigital();
    }
    c.onFrame = draw;

    // 指针
    c.canvas.addEventListener('pointermove', (ev) => {
      if (mode !== 'digital') return;
      const rect = c.canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const r = mapArea();
      let found: string | null = null;
      for (const p of POIS) {
        if (Math.hypot(x - (r.x + p.x * r.w), y - (r.y + p.y * r.h)) < 18) found = p.id;
      }
      if (found !== hover) {
        hover = found;
        c.canvas.style.cursor = found ? 'pointer' : 'default';
        draw();
      }
    });

    c.canvas.addEventListener('pointerup', (ev) => {
      const rect = c.canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const r = mapArea();
      if (mode === 'quiz') {
        if (picked >= 0) {
          qIndex = (qIndex + 1) % QUIZ.length;
          picked = -1;
          if (qIndex === 0) correctCount = 0;
          drawQuiz();
          updateQuizDeck();
          return;
        }
        const gap = 10;
        const cardW = (r.w - gap * 2) / 3;
        const cardH = Math.min(r.h - 44, 380);
        const top = r.y + 40;
        if (y >= top && y <= top + cardH) {
          const i = Math.floor((x - r.x) / (cardW + gap));
          if (i >= 0 && i < 3) {
            picked = i;
            if (i === QUIZ[qIndex].answer) {
              correctCount++;
              if (correctCount >= QUIZ.length) done.quiz(true);
            }
            drawQuiz();
          }
        }
        return;
      }
      for (const p of POIS) {
        if (Math.hypot(x - (r.x + p.x * r.w), y - (r.y + p.y * r.h)) < 18) {
          if (!startPoi || (startPoi && endPoi)) {
            startPoi = p.id;
            endPoi = null;
          } else if (p.id !== startPoi) {
            endPoi = p.id;
          }
          drawDigital();
          return;
        }
      }
    });

    // 控制台
    const modeRow = el('div');
    deck.appendChild(modeRow);
    const layerSeen = new Set<string>();
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    let routeInfo: ReturnType<typeof readout> | null = null;

    function updateQuizDeck() {
      body.innerHTML = '';
      note(body, '四道题换着练：先判断要解决什么问题，再选图。');
      note(body, `当前第 ${qIndex + 1} 题，已答对 ${correctCount} 题。`);
    }

    function renderDigital() {
      body.innerHTML = '';
      routeInfo = readout(body, [
        { key: 'len', label: '路线长度', value: '—' },
        { key: 'dir', label: '大致方向', value: '—' },
        { key: 'time', label: '步行时间', value: '—' },
      ]);
      chips(
        body,
        POIS.map((p) => ({
          label: p.name,
          onClick: () => {
            if (!startPoi || (startPoi && endPoi)) {
              startPoi = p.id;
              endPoi = null;
            } else if (p.id !== startPoi) endPoi = p.id;
            if (startPoi && endPoi) done.route(true);
            drawDigital();
          },
        })),
      );
      segmented(body, {
        options: [
          { v: 'road', label: '道路' },
          { v: 'terrain', label: '地形' },
          { v: 'monitor', label: '监测' },
        ],
        value: layer,
        label: '图层',
        onChange: (v) => {
          layer = v as typeof layer;
          layerSeen.add(v);
          if (layerSeen.size >= 3) done.layer(true);
          drawDigital();
        },
      });
      const resetRow = el('div', { class: 'chip-row' });
      const reset = el('button', { class: 'chip', type: 'button', text: '清除路线' });
      reset.addEventListener('click', () => {
        startPoi = null;
        endPoi = null;
        routeInfo?.set('len', '—');
        routeInfo?.set('dir', '—');
        routeInfo?.set('time', '—');
        drawDigital();
      });
      resetRow.appendChild(reset);
      body.appendChild(resetRow);
      note(body, '底图为原创数字地图示意，不接入任何商业地图平台。');
    }

    segmented(modeRow, {
      options: [
        { v: 'quiz', label: '选对地图' },
        { v: 'digital', label: '数字地图' },
      ],
      value: 'quiz',
      onChange: (v) => {
        mode = v as Mode;
        picked = -1;
        if (mode === 'quiz') {
          updateQuizDeck();
          drawQuiz();
        } else {
          renderDigital();
          drawDigital();
        }
      },
    });

    updateQuizDeck();
    drawQuiz();

    return () => c.destroy();
  },
};
