import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawArrow, roundRectPath, type C2 } from '../core/canvasKit';
import type { Section } from '../data/types';
import { chips, note, segmented, taskList } from '../ui/kit';
import { setFont } from './helpers';
import { CAMPUS, drawCampus, mapRect, northArrow, type Rect } from './campusMap';

type Pt = { x: number; y: number };

export const ch2_1: Section = {
  id: 'ch2-1',
  chapterId: 'ch2',
  kicker: '第二章 · 第一节',
  title: '地图的阅读',
  page: 28,
  headings: ['地图的语言'],
  intro: '地图把地面按比例缩小，画在平面上。读懂它，要先学会它的三种「语言」：比例尺、方向、图例和注记。',
  points: [
    { h: '比例尺', t: '比例尺 = 图上距离 ÷ 实地距离。比例尺越大，图上一厘米代表的实地距离越短，内容越详细。' },
    { h: '方向', t: '一般定向是「上北下南、左西右东」；有指向标时按箭头判断；有经纬网时按经纬线判断。' },
    { h: '图例和注记', t: '图例是地图上符号和颜色的说明，注记是文字与数字，它们共同帮助我们把符号读成地理事物。' },
    { h: '量算', t: '用直尺量出图上距离，再按比例尺换算实地距离；量折线要分段量、再相加。' },
  ],
  figure: { slot: 'ch2-1/campus-map', page: 29, caption: '校园平面图与比例尺、指向标、图例' },
  extend: [
    '手机地图可以实时缩放：缩小看范围，放大看细节，本质上就是不断更换比例尺。',
    '在图上量曲线距离（如小路）时，可用细线贴合曲线后再拉直量算，误差更小。',
  ],
  hint: '先让学生在图上找出校门和教学楼，再问「从校门到教学楼怎么走、大约多远」，量算就有了真实目的。',
  build(stageHost, deck, side) {
    const done = {
      ruler: (_: boolean) => {},
      dir: (_: boolean) => {},
      legend: (_: boolean) => {},
    };
    if (side) {
      taskList(side, '探究任务', [
        { text: '拖动直尺两端，量出教学楼到操场的实地距离', done: (f) => (done.ruler = f) },
        { text: '三种定向法都试一遍，说说哪种最准', done: (f) => (done.dir = f) },
        { text: '打开图例，找出「操场」用的是哪个符号', done: (f) => (done.legend = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = el('div', { class: 'stage-caption', text: '拖动直尺两端的圆点，量一量两点之间的实地距离。' });
    stageHost.appendChild(cap);

    let dirMode: 'general' | 'arrow' | 'grid' = 'general';
    let showLegend = true;
    const A: Pt = { x: 0.18, y: 0.66 };
    const B: Pt = { x: 0.66, y: 0.4 };
    let dragTarget: 'A' | 'B' | null = null;

    const X = (r: Rect, v: number) => r.x + v * r.w;
    const Y = (r: Rect, v: number) => r.y + v * r.h;

    function draw() {
      const r = c.w < 560 ? mapRect(c.w, c.h, 0.42) : mapRect(c.w, c.h, 0.3);
      c.clear('#f6eedd');
      // 纸面网格
      c.ctx.save();
      c.ctx.strokeStyle = 'rgba(170,145,105,.12)';
      c.ctx.lineWidth = 0.6;
      for (let x = 0; x < c.w; x += 24) {
        c.ctx.beginPath();
        c.ctx.moveTo(x, 0);
        c.ctx.lineTo(x, c.h);
        c.ctx.stroke();
      }
      c.ctx.restore();

      drawCampus(c.ctx, r, {});
      const ctx = c.ctx;

      // 经纬网模式
      if (dirMode === 'grid') {
        ctx.save();
        ctx.strokeStyle = 'rgba(47,111,106,.4)';
        ctx.lineWidth = 0.8;
        ctx.setLineDash([4, 4]);
        for (let i = 1; i < 6; i++) {
          const x = r.x + (i / 6) * r.w;
          ctx.beginPath();
          ctx.moveTo(x, r.y);
          ctx.lineTo(x, r.y + r.h);
          ctx.stroke();
        }
        for (let i = 1; i < 5; i++) {
          const y = r.y + (i / 5) * r.h;
          ctx.beginPath();
          ctx.moveTo(r.x, y);
          ctx.lineTo(r.x + r.w, y);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        setFont(ctx, 9, 500);
        ctx.fillStyle = '#2f6f6a';
        for (let i = 0; i < 6; i++) {
          ctx.fillText(`${116 + i * 0.002}°E`, r.x + (i / 6) * r.w + 3, r.y + 10);
        }
        for (let i = 0; i < 5; i++) {
          ctx.fillText(`${39.99 - i * 0.002}°N`, r.x + 3, r.y + (i / 5) * r.h + 11);
        }
        ctx.restore();
      }

      // 指北针
      if (dirMode === 'arrow') {
        northArrow(ctx, r.x + r.w - 34, r.y + 34, 38, '北');
        ctx.save();
        ctx.fillStyle = 'rgba(138,90,63,.85)';
        setFont(ctx, 9.5, 500);
        ctx.textAlign = 'center';
        ctx.fillText('指向标所指为北', r.x + r.w - 40, r.y + 60);
        ctx.restore();
      } else if (dirMode === 'general') {
        northArrow(ctx, r.x + r.w - 32, r.y + 34, 0, '北');
      } else {
        northArrow(ctx, r.x + r.w - 32, r.y + 34, 0, '北');
      }

      // 比例尺
      const pxPerM = r.w / CAMPUS.widthM;
      const barM = 100;
      const barPx = barM * pxPerM;
      const bx = r.x + 12;
      const by = r.y + r.h - 22;
      ctx.save();
      ctx.fillStyle = 'rgba(255,251,241,.88)';
      roundRectPath(ctx, bx - 6, by - 18, barPx + 42, 30, 5);
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,115,80,.28)';
      ctx.stroke();
      ctx.fillStyle = '#3c352c';
      ctx.fillRect(bx, by - 2, barPx / 2, 5);
      ctx.fillStyle = '#fdf9ee';
      ctx.fillRect(bx + barPx / 2, by - 2, barPx / 2, 5);
      ctx.strokeStyle = '#3c352c';
      ctx.lineWidth = 0.8;
      ctx.strokeRect(bx, by - 2, barPx, 5);
      setFont(ctx, 9, 500);
      ctx.fillStyle = '#4c4335';
      ctx.textAlign = 'center';
      ctx.fillText('0', bx, by - 7);
      ctx.fillText('50', bx + barPx / 2, by - 7);
      ctx.fillText('100 米', bx + barPx, by - 7);
      ctx.textAlign = 'left';
      ctx.fillText('比例尺 1:2000', bx + barPx + 8, by + 2);
      ctx.restore();

      // 图例
      if (showLegend) {
        const items: [string, string][] = [
          ['#e6d3b3', '建筑'],
          ['#cfdcc0', '绿地'],
          ['#bcd7d9', '水域'],
          ['#d9b98a', '跑道'],
          ['#efe4cd', '道路'],
        ];
        const itemW = 52;
        const lw = items.length * itemW + 34;
        const lh = 20;
        const lx = r.x + r.w - lw - 8;
        const ly = r.y + r.h - lh - 6;
        ctx.save();
        ctx.fillStyle = 'rgba(255,251,241,.92)';
        roundRectPath(ctx, lx, ly, lw, lh, 4);
        ctx.fill();
        ctx.strokeStyle = 'rgba(140,115,80,.3)';
        ctx.stroke();
        setFont(ctx, 8.5, 600);
        ctx.fillStyle = '#5b5040';
        ctx.fillText('图例', lx + 7, ly + 13);
        items.forEach(([col, label], i) => {
          const ix = lx + 30 + i * itemW;
          ctx.fillStyle = col;
          ctx.fillRect(ix, ly + 6, 10, 8);
          ctx.strokeStyle = 'rgba(90,75,50,.25)';
          ctx.strokeRect(ix, ly + 6, 10, 8);
          setFont(ctx, 8.5, 400);
          ctx.fillStyle = '#5b5142';
          ctx.fillText(label, ix + 14, ly + 13);
        });
        ctx.restore();
      }

      // 直尺
      const ax = X(r, A.x);
      const ay = Y(r, A.y);
      const bx2 = X(r, B.x);
      const by2 = Y(r, B.y);
      const distPx = Math.hypot(bx2 - ax, by2 - ay);
      const distM = (distPx / r.w) * CAMPUS.widthM;

      ctx.save();
      ctx.strokeStyle = 'rgba(47,111,106,.25)';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx2, by2);
      ctx.stroke();
      ctx.strokeStyle = C.teal;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx2, by2);
      ctx.stroke();
      for (const [px, py, t] of [
        [ax, ay, 'A'],
        [bx2, by2, 'B'],
      ] as [number, number, string][]) {
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#fffdf6';
        ctx.fill();
        ctx.strokeStyle = C.teal;
        ctx.lineWidth = 2;
        ctx.stroke();
        setFont(ctx, 10, 700);
        ctx.fillStyle = C.teal;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(t, px, py + 0.5);
      }
      // 距离标签
      const mx = (ax + bx2) / 2;
      const my = (ay + by2) / 2;
      const label = `${distM.toFixed(0)} 米`;
      setFont(ctx, 11.5, 700);
      const tw = ctx.measureText(label).width;
      ctx.fillStyle = 'rgba(255,252,243,.95)';
      roundRectPath(ctx, mx - tw / 2 - 8, my - 24, tw + 16, 20, 5);
      ctx.fill();
      ctx.strokeStyle = 'rgba(47,111,106,.45)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.fillStyle = '#1f514d';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, mx, my - 14);
      ctx.restore();

      // 方位读数
      const angle = (Math.atan2(-(by2 - ay), bx2 - ax) * 180) / Math.PI;
      const dirs = ['正东', '东北', '正北', '西北', '正西', '西南', '正南', '东南'];
      const idx = ((Math.round(angle / 45) % 8) + 8) % 8;
      const dirName = dirs[idx];
      cap.textContent =
        dirMode === 'general'
          ? `一般定向：上北下南。A 到 B 的图上距离约 ${distM.toFixed(0)} 米，方向大致是${dirName}。`
          : dirMode === 'arrow'
            ? `指向标定向：箭头指向北方（此图偏转约 38°）。A 到 B 约 ${distM.toFixed(0)} 米。`
            : `经纬网定向：经线指示南北、纬线指示东西。A 到 B 约 ${distM.toFixed(0)} 米。`;
    }

    c.onFrame = draw;

    // 拖动
    c.canvas.addEventListener('pointerdown', (ev) => {
      const rect = c.canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const r = c.w < 560 ? mapRect(c.w, c.h, 0.42) : mapRect(c.w, c.h, 0.3);
      const ax = X(r, A.x), ay = Y(r, A.y), bx = X(r, B.x), by = Y(r, B.y);
      const da = Math.hypot(x - ax, y - ay);
      const db = Math.hypot(x - bx, y - by);
      if (da < 24 && da <= db) dragTarget = 'A';
      else if (db < 24) dragTarget = 'B';
      else dragTarget = null;
      if (dragTarget) c.canvas.setPointerCapture(ev.pointerId);
    });
    c.canvas.addEventListener('pointermove', (ev) => {
      if (!dragTarget) return;
      const rect = c.canvas.getBoundingClientRect();
      const r = c.w < 560 ? mapRect(c.w, c.h, 0.42) : mapRect(c.w, c.h, 0.3);
      const nx = Math.min(0.98, Math.max(0.02, (ev.clientX - rect.left - r.x) / r.w));
      const ny = Math.min(0.98, Math.max(0.02, (ev.clientY - rect.top - r.y) / r.h));
      if (dragTarget === 'A') {
        A.x = nx;
        A.y = ny;
      } else {
        B.x = nx;
        B.y = ny;
      }
      draw();
    });
    c.canvas.addEventListener('pointerup', () => (dragTarget = null));

    segmented(deck, {
      options: [
        { v: 'general', label: '一般定向' },
        { v: 'arrow', label: '指向标' },
        { v: 'grid', label: '经纬网' },
      ],
      value: 'general',
      label: '方向判读',
      onChange: (v) => {
        dirMode = v as typeof dirMode;
        dirSeen.add(v);
        if (dirSeen.size >= 3) done.dir(true);
        draw();
      },
    });

    const dirSeen = new Set<string>();
    const row = el('div', { class: 'chip-row' });
    const legBtn = el('button', { class: 'chip on', type: 'button', text: '显示图例' });
    legBtn.addEventListener('click', () => {
      if (!showLegend) done.legend(true);
      showLegend = !showLegend;
      legBtn.classList.toggle('on', showLegend);
      draw();
    });
    row.appendChild(legBtn);
    const resetBtn = el('button', { class: 'chip', type: 'button', text: '复位直尺' });
    resetBtn.addEventListener('click', () => {
      A.x = 0.18;
      A.y = 0.66;
      B.x = 0.66;
      B.y = 0.4;
      draw();
    });
    row.appendChild(resetBtn);
    deck.appendChild(row);
    note(deck, '底图为原创校园示意（晨光中学），比例尺 1:2000，图幅宽约 800 米。');

    return () => c.destroy();
  },
};
