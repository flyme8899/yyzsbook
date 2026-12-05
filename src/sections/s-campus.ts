import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, roundRectPath, type C2 } from '../core/canvasKit';
import type { Section } from '../data/types';
import { chips, note, readout, segmented, taskList } from '../ui/kit';
import { setFont } from './helpers';
import { CAMPUS, drawCampus, mapRect, northArrow, type Rect } from './campusMap';

type PlantKind = '乔木' | '灌木' | '草本';
type Plant = { x: number; y: number; kind: PlantKind };
type Patch = { x: number; y: number; w: number; h: number };

export const campus: Section = {
  id: 'campus',
  chapterId: 'campus',
  kicker: '跨学科主题学习',
  title: '美化校园',
  page: 41,
  headings: ['了解校园绿地', '调查校园植物', '提出改进方案'],
  intro: '把地图用在身边：先量一量校园的绿地，再调查植物，最后为校园画一张改进设计图。',
  points: [
    { h: '第一步', t: '在校园平面图上找出绿地，按比例尺估算各类绿地的面积，算出绿地率。' },
    { h: '第二步', t: '调查校园植物：按乔木、灌木、草本分类，记录数量与分布，看看哪里多、哪里少。' },
    { h: '第三步', t: '提出改进方案：指出绿化偏少或分布不合理的地方，在图上补绿，并写几句设计说明。' },
    { h: '方法', t: '用比例尺把图上面积换算成实地面积；用图例、方位和距离把设计表达清楚。' },
  ],
  figure: { slot: 'campus/school-plan', page: 41, caption: '校园平面图（跨学科主题学习「美化校园」）' },
  extend: [
    '真实调查可以用手机定位记录每棵乔木的位置，再导入地图软件生成分布图；注意不要采摘或破坏植物。',
    '绿地率只是指标之一，还要考虑遮阴、排水、生物多样性和日常使用是否方便。',
  ],
  hint: '把「面积」落到比例尺上：图上 1 厘米代表实地 20 米，学生就能算出自己量的小块绿地有多大。',
  build(stageHost, deck, side) {
    const done = {
      green: (_: boolean) => {},
      plant: (_: boolean) => {},
      design: (_: boolean) => {},
    };
    const stepSeen = new Set<number>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '点选一块绿地，读出它的面积和全校绿地率', done: (f) => (done.green = f) },
        { text: '乔木、灌木、草本各点记几株', done: (f) => (done.plant = f) },
        { text: '三步都走一遍，并导出一张设计图', done: (f) => (done.design = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = el('div', { class: 'stage-caption', text: '第一步：点一点校园里的绿地，按比例尺估算面积。' });
    stageHost.appendChild(cap);

    let step = 0;
    let selected: number[] = [];
    let plantKind: PlantKind = '乔木';
    let plants: Plant[] = [];
    let patches: Patch[] = [];
    let patchMode = false;

    const areaOf = (g: { w: number; h: number }) => g.w * g.h * CAMPUS.widthM * CAMPUS.heightM;

    function draw() {
      const r = c.w < 560 ? mapRect(c.w, c.h, 0.44) : mapRect(c.w, c.h, 0.3);
      c.clear('#f6eedd');
      const ctx = c.ctx;
      drawCampus(ctx, r, {});

      const X = (v: number) => r.x + v * r.w;
      const Y = (v: number) => r.y + v * r.h;

      // 选中绿地
      if (step === 0) {
        CAMPUS.green.forEach((g, i) => {
          const on = selected.includes(i);
          ctx.fillStyle = on ? 'rgba(47,111,106,.22)' : 'rgba(255,255,255,0)';
          roundRectPath(ctx, X(g.x), Y(g.y), g.w * r.w, g.h * r.h, 8);
          ctx.fill();
          if (on) {
            ctx.strokeStyle = C.teal;
            ctx.lineWidth = 1.8;
            ctx.stroke();
            setFont(ctx, 9.5, 700);
            ctx.fillStyle = '#1f514d';
            ctx.textAlign = 'center';
            ctx.fillText(`${Math.round(areaOf(g)).toLocaleString()} m²`, X(g.x + g.w / 2), Y(g.y) - 6);
            ctx.textAlign = 'left';
          }
        });
      }

      // 新增绿地
      for (const p of patches) {
        ctx.fillStyle = 'rgba(127,154,106,.55)';
        roundRectPath(ctx, X(p.x), Y(p.y), p.w * r.w, p.h * r.h, 6);
        ctx.fill();
        ctx.strokeStyle = '#5f7a4c';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // 植物标记
      for (const p of plants) {
        const px = X(p.x);
        const py = Y(p.y);
        if (p.kind === '乔木') {
          ctx.fillStyle = '#4f7048';
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(40,70,35,.6)';
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (p.kind === '灌木') {
          ctx.fillStyle = '#7f9a6a';
          ctx.beginPath();
          ctx.arc(px, py, 4.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#b3c39a';
          ctx.beginPath();
          ctx.arc(px, py, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 设计图例（第三步）
      if (step === 2) {
        const lw = 128;
        const lh = 74;
        const lx = r.x + r.w - lw - 10;
        const ly = r.y + 10;
        ctx.fillStyle = 'rgba(255,251,241,.92)';
        roundRectPath(ctx, lx, ly, lw, lh, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(140,115,80,.35)';
        ctx.stroke();
        setFont(ctx, 9.5, 700);
        ctx.fillStyle = '#5b5040';
        ctx.fillText('设计图例', lx + 8, ly + 14);
        const items: [string, string][] = [
          ['#7f9a6a', '新增绿地'],
          ['#4f7048', '乔木'],
          ['#c2714f', '指北针'],
        ];
        items.forEach(([col, t], i) => {
          ctx.fillStyle = col;
          ctx.fillRect(lx + 8, ly + 24 + i * 15, 11, 8);
          setFont(ctx, 9, 400);
          ctx.fillStyle = '#5b5142';
          ctx.fillText(t, lx + 25, ly + 32 + i * 15);
        });
        setFont(ctx, 8.5, 500);
        ctx.fillStyle = '#8a7c63';
        ctx.fillText('比例尺 1:2000', lx + 8, ly + 70);
      }

      northArrow(ctx, r.x + r.w - 30, r.y + r.h - 34, 0, '北');

      // 统计
      const totalGreen = CAMPUS.green.reduce((s, g) => s + areaOf(g), 0);
      const campusArea = CAMPUS.widthM * CAMPUS.heightM;
      const selectedArea = selected.reduce((s, i) => s + areaOf(CAMPUS.green[i]), 0);
      const newArea = patches.reduce((s, p) => s + p.w * p.h * campusArea, 0);

      if (step === 0) {
        cap.textContent =
          selected.length === 0
            ? '第一步：点一点校园里的绿地，按比例尺估算面积（图幅约 800 米 × 560 米）。'
            : `已选 ${selected.length} 块绿地，合计约 ${Math.round(selectedArea).toLocaleString()} 平方米；全校绿地率约 ${(((totalGreen + newArea) / campusArea) * 100).toFixed(1)}%。`;
        stats?.set('sel', `${selected.length} 块`);
        stats?.set('area', `${Math.round(selectedArea).toLocaleString()} m²`);
        stats?.set('rate', `${((totalGreen / campusArea) * 100).toFixed(1)}%`);
      } else if (step === 1) {
        cap.textContent = '第二步：选一种植物类型，在图上点一点，记录它长在哪里。';
      } else {
        cap.textContent = patchMode
          ? '第三步：在图上点一点，补一块绿地；再写几句设计说明。'
          : '第三步：打开「补绿地」，在需要改善的地方点一点，生成设计图。';
      }
    }

    c.onFrame = draw;

    c.canvas.addEventListener('pointerup', (ev) => {
      const rect = c.canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const r = c.w < 560 ? mapRect(c.w, c.h, 0.44) : mapRect(c.w, c.h, 0.3);
      const nx = (x - r.x) / r.w;
      const ny = (y - r.y) / r.h;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;

      if (step === 0) {
        CAMPUS.green.forEach((g, i) => {
          if (nx >= g.x && nx <= g.x + g.w && ny >= g.y && ny <= g.y + g.h) {
            selected = selected.includes(i) ? selected.filter((k) => k !== i) : [...selected, i];
          }
        });
        draw();
        updateStep0();
      } else if (step === 1) {
        plants.push({ x: nx, y: ny, kind: plantKind });
        draw();
        updateStep1();
      } else if (patchMode) {
        patches.push({ x: Math.max(0.02, Math.min(0.9, nx - 0.035)), y: Math.max(0.02, Math.min(0.9, ny - 0.025)), w: 0.07, h: 0.05 });
        draw();
        updateStep2();
      }
    });

    // 控制台
    const stepRow = el('div');
    deck.appendChild(stepRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    let stats: ReturnType<typeof readout> | null = null;
    let plantStats: ReturnType<typeof readout> | null = null;
    let designStats: ReturnType<typeof readout> | null = null;

    function updateStep0() {
      if (!stats) return;
      const totalGreen = CAMPUS.green.reduce((s, g) => s + areaOf(g), 0);
      const campusArea = CAMPUS.widthM * CAMPUS.heightM;
      const selectedArea = selected.reduce((s, i) => s + areaOf(CAMPUS.green[i]), 0);
      stats.set('sel', `${selected.length} 块`);
      stats.set('area', `${Math.round(selectedArea).toLocaleString()} m²`);
      stats.set('rate', `${((totalGreen / campusArea) * 100).toFixed(1)}%`);
    }

    function updateStep1() {
      if (!plantStats) return;
      const count = (k: PlantKind) => plants.filter((p) => p.kind === k).length;
      plantStats.set('tree', `${count('乔木')} 棵`);
      plantStats.set('shrub', `${count('灌木')} 丛`);
      plantStats.set('grass', `${count('草本')} 处`);
    }

    function updateStep2() {
      if (!designStats) return;
      const campusArea = CAMPUS.widthM * CAMPUS.heightM;
      const totalGreen = CAMPUS.green.reduce((s, g) => s + areaOf(g), 0);
      const newArea = patches.reduce((s, p) => s + p.w * p.h * campusArea, 0);
      designStats.set('p', `${patches.length} 块`);
      designStats.set('a', `${Math.round(newArea).toLocaleString()} m²`);
      designStats.set('r', `${(((totalGreen + newArea) / campusArea) * 100).toFixed(1)}%`);
    }

    function renderStep() {
      body.innerHTML = '';
      stats = null;
      plantStats = null;
      designStats = null;
      if (step === 0) {
        stats = readout(body, [
          { key: 'sel', label: '已选绿地', value: '0 块' },
          { key: 'area', label: '估算面积', value: '0 m²' },
          { key: 'rate', label: '全校绿地率', value: '11.2%' },
        ]);
        note(body, '校园总用地约 800 × 560 米。绿地面积按图上形状估算，属教学演示。');
        updateStep0();
      } else if (step === 1) {
        chips(body, [
          { label: '乔木', on: plantKind === '乔木', onClick: () => setPlant('乔木') },
          { label: '灌木', on: plantKind === '灌木', onClick: () => setPlant('灌木') },
          { label: '草本', on: plantKind === '草本', onClick: () => setPlant('草本') },
        ]);
        plantStats = readout(body, [
          { key: 'tree', label: '乔木', value: '0 棵' },
          { key: 'shrub', label: '灌木', value: '0 丛' },
          { key: 'grass', label: '草本', value: '0 处' },
        ]);
        const clear = el('button', { class: 'chip', type: 'button', text: '清空记录' });
        clear.addEventListener('click', () => {
          plants = [];
          draw();
          updateStep1();
        });
        body.appendChild(el('div', { class: 'chip-row' }, clear));
        note(body, '点图记录植物位置：乔木用大圆点、灌木用中圆点、草本用小圆点表示。');
      } else {
        const row = el('div', { class: 'chip-row' });
        const b = el('button', { class: `chip${patchMode ? ' on' : ''}`, type: 'button', text: '补绿地' });
        b.addEventListener('click', () => {
          patchMode = !patchMode;
          b.classList.toggle('on', patchMode);
          draw();
        });
        const clear = el('button', { class: 'chip', type: 'button', text: '清空新增' });
        clear.addEventListener('click', () => {
          patches = [];
          draw();
          updateStep2();
        });
        row.append(b, clear);
        body.appendChild(row);
        designStats = readout(body, [
          { key: 'p', label: '新增绿地', value: '0 块' },
          { key: 'a', label: '新增面积', value: '0 m²' },
          { key: 'r', label: '绿地率', value: '11.2%' },
        ]);
        const exportBtn = el('button', { class: 'btn solid', type: 'button', text: '保存设计图（PNG）' });
        exportBtn.addEventListener('click', () => exportDesign());
        body.appendChild(exportBtn);
        note(body, '设计图含方位、比例尺与图例；导出后可以打印或放进小组汇报。');
        updateStep2();
      }
    }

    function setPlant(k: PlantKind) {
      plantKind = k;
      renderStep();
      draw();
    }

    function exportDesign() {
      const out = document.createElement('canvas');
      out.width = 1240;
      out.height = 920;
      const g = out.getContext('2d')!;
      g.fillStyle = '#f8f1e1';
      g.fillRect(0, 0, out.width, out.height);
      g.strokeStyle = 'rgba(150,125,85,.4)';
      g.lineWidth = 2;
      g.strokeRect(24, 24, out.width - 48, out.height - 48);

      setFont(g, 26, 700, true);
      g.fillStyle = '#2f2b26';
      g.fillText('晨光中学校园绿化设计图', 56, 82);
      setFont(g, 12.5, 500);
      g.fillStyle = '#7a6c58';
      g.fillText('七年级地理 · 跨学科主题学习「美化校园」· 教学演示', 56, 106);

      const imgW = 820;
      const imgH = imgW * (c.canvas.height / c.canvas.width);
      g.drawImage(c.canvas, 56, 132, imgW, imgH);
      g.strokeStyle = 'rgba(150,125,85,.5)';
      g.lineWidth = 1;
      g.strokeRect(56, 132, imgW, imgH);

      const bx = 900;
      setFont(g, 15, 700, true);
      g.fillStyle = '#2f2b26';
      g.fillText('设计说明', bx, 152);
      setFont(g, 11.5, 500);
      g.fillStyle = '#5b5142';
      const lines = [
        '1. 校园绿地分布不均，西侧林地集中，',
        '   教学区南侧缺少成片绿地。',
        '2. 在中心绿地与教学楼之间补植乔木，',
        '   形成遮阴带，夏季更凉爽。',
        '3. 沿主路补种灌木与草本，丰富层次，',
        '   也减少地表径流。',
        '4. 保留荷塘与原有大树，不随意移栽。',
      ];
      lines.forEach((t, i) => g.fillText(t, bx, 182 + i * 21));

      setFont(g, 10, 500);
      g.fillStyle = '#8a7c63';
      g.fillText(`新增绿地 ${patches.length} 块`, bx, 360);
      const campusArea = CAMPUS.widthM * CAMPUS.heightM;
      const totalGreen = CAMPUS.green.reduce((s, gg) => s + areaOf(gg), 0);
      const newArea = patches.reduce((s, p) => s + p.w * p.h * campusArea, 0);
      g.fillText(`绿地率 ${(((totalGreen + newArea) / campusArea) * 100).toFixed(1)}%`, bx, 380);
      g.fillText('方位：上北下南', bx, 400);
      g.fillText('比例尺：1:2000', bx, 420);

      setFont(g, 9.5, 400);
      g.fillStyle = '#9a8d7b';
      g.fillText('本图为教学演示中的练习，不是真实校园规划。', 56, out.height - 40);

      const url = out.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = '晨光中学-校园绿化设计图.png';
      a.click();
    }

    segmented(stepRow, {
      options: [
        { v: '0', label: '① 绿地' },
        { v: '1', label: '② 植物' },
        { v: '2', label: '③ 方案' },
      ],
      value: '0',
      onChange: (v) => {
        step = Number(v);
        stepSeen.add(step);
        if (stepSeen.size >= 3) done.design(true);
        selected = [];
        patchMode = false;
        renderStep();
        draw();
      },
    });

    renderStep();
    draw();

    return () => c.destroy();
  },
};
