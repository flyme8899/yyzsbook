import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, pointInRing, roundRectPath } from '../core/canvasKit';
import { COUNTRIES } from '../data/world';
import type { Section } from '../data/types';
import { note, readout, segmented, taskList } from '../ui/kit';
import { caption, cleanup, setFont, toast } from './helpers';

const SYMBOLS: { name: string; draw: (ctx: CanvasRenderingContext2D, x: number, y: number, s: number) => void; d: string }[] = [
  {
    name: '首都',
    d: '国家首都，常用双圈或带星的圆点表示。',
    draw: (ctx, x, y, s) => {
      ctx.strokeStyle = '#8a5a3f';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, s * 0.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, s * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = '#8a5a3f';
      ctx.fill();
    },
  },
  {
    name: '城市',
    d: '一般居民点，用小圆点表示，大小可表示等级。',
    draw: (ctx, x, y, s) => {
      ctx.fillStyle = '#5b5040';
      ctx.beginPath();
      ctx.arc(x, y, s * 0.12, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    name: '铁路',
    d: '黑白相间的线段，表示铁路线。',
    draw: (ctx, x, y, s) => {
      ctx.strokeStyle = '#4a4236';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - s * 0.4, y);
      ctx.lineTo(x + s * 0.4, y);
      ctx.stroke();
      ctx.strokeStyle = '#fffdf6';
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(x + i * s * 0.11, y - 2.4);
        ctx.lineTo(x + i * s * 0.11, y + 2.4);
        ctx.stroke();
      }
    },
  },
  {
    name: '公路',
    d: '双线或粗线表示公路，等级不同线宽不同。',
    draw: (ctx, x, y, s) => {
      ctx.strokeStyle = '#b98a2f';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x - s * 0.4, y);
      ctx.lineTo(x + s * 0.4, y);
      ctx.stroke();
      ctx.strokeStyle = '#fffdf6';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    },
  },
  {
    name: '河流',
    d: '蓝色曲线，由粗到细表示流向。',
    draw: (ctx, x, y, s) => {
      ctx.strokeStyle = '#4f8f9a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - s * 0.4, y + 1);
      ctx.bezierCurveTo(x - s * 0.1, y - 6, x + s * 0.1, y + 6, x + s * 0.4, y);
      ctx.stroke();
    },
  },
  {
    name: '湖泊',
    d: '蓝色面状符号，表示湖泊、水库。',
    draw: (ctx, x, y, s) => {
      ctx.fillStyle = '#a9c9c8';
      ctx.beginPath();
      ctx.ellipse(x, y, s * 0.28, s * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4f8f9a';
      ctx.stroke();
    },
  },
  {
    name: '山峰',
    d: '三角形加高程数字，表示山峰及海拔。',
    draw: (ctx, x, y, s) => {
      ctx.fillStyle = '#8a6a45';
      ctx.beginPath();
      ctx.moveTo(x, y - s * 0.28);
      ctx.lineTo(x + s * 0.26, y + s * 0.2);
      ctx.lineTo(x - s * 0.26, y + s * 0.2);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    name: '洲界',
    d: '粗虚线，表示大洲之间的界线。',
    draw: (ctx, x, y, s) => {
      ctx.strokeStyle = '#8a7ba8';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 3]);
      ctx.beginPath();
      ctx.moveTo(x - s * 0.4, y);
      ctx.lineTo(x + s * 0.4, y);
      ctx.stroke();
      ctx.setLineDash([]);
    },
  },
  {
    name: '国界',
    d: '细实线或点划线，表示国家之间的界线。',
    draw: (ctx, x, y, s) => {
      ctx.strokeStyle = '#5b5040';
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 2, 1, 2]);
      ctx.beginPath();
      ctx.moveTo(x - s * 0.4, y);
      ctx.lineTo(x + s * 0.4, y);
      ctx.stroke();
      ctx.setLineDash([]);
    },
  },
  {
    name: '等高线',
    d: '闭合曲线，标注海拔，越密坡越陡。',
    draw: (ctx, x, y, s) => {
      ctx.strokeStyle = '#8a6a45';
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(x, y, s * (0.12 + i * 0.1), s * (0.08 + i * 0.07), 0.2, 0, Math.PI * 2);
        ctx.stroke();
      }
    },
  },
  {
    name: '沙漠',
    d: '沙丘状符号或黄色底纹，表示沙漠。',
    draw: (ctx, x, y, s) => {
      ctx.strokeStyle = '#c9a35e';
      ctx.lineWidth = 1.2;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.arc(x + i * s * 0.18, y + s * 0.1, s * 0.13, Math.PI, 0);
        ctx.stroke();
      }
    },
  },
  {
    name: '晴',
    d: '太阳符号表示晴天。',
    draw: (ctx, x, y, s) => {
      ctx.fillStyle = '#e0a83f';
      ctx.beginPath();
      ctx.arc(x, y, s * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e0a83f';
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * s * 0.24, y + Math.sin(a) * s * 0.24);
        ctx.lineTo(x + Math.cos(a) * s * 0.32, y + Math.sin(a) * s * 0.32);
        ctx.stroke();
      }
    },
  },
  {
    name: '降雨',
    d: '云和雨滴，表示降雨。',
    draw: (ctx, x, y, s) => {
      ctx.fillStyle = '#8a9a9e';
      ctx.beginPath();
      ctx.arc(x - s * 0.1, y - s * 0.05, s * 0.14, 0, Math.PI * 2);
      ctx.arc(x + s * 0.08, y - s * 0.08, s * 0.17, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5b8a9a';
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(x + i * s * 0.14, y + s * 0.1);
        ctx.lineTo(x + i * s * 0.14 - 2, y + s * 0.24);
        ctx.stroke();
      }
    },
  },
  {
    name: '港口',
    d: '锚形符号，表示港口。',
    draw: (ctx, x, y, s) => {
      ctx.strokeStyle = '#3f5b74';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(x, y - s * 0.18, s * 0.07, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y - s * 0.1);
      ctx.lineTo(x, y + s * 0.2);
      ctx.moveTo(x - s * 0.16, y + s * 0.08);
      ctx.lineTo(x + s * 0.16, y + s * 0.08);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y + s * 0.02, s * 0.18, 0.2, Math.PI - 0.2);
      ctx.stroke();
    },
  },
];

const RELIEF = [
  { name: '喜马拉雅山脉', lon: 84, lat: 29, type: '山脉' },
  { name: '青藏高原', lon: 88, lat: 34, type: '高原' },
  { name: '阿尔卑斯山脉', lon: 10, lat: 46, type: '山脉' },
  { name: '落基山脉', lon: -113, lat: 45, type: '山脉' },
  { name: '安第斯山脉', lon: -70, lat: -20, type: '山脉' },
  { name: '亚马孙平原', lon: -62, lat: -4, type: '平原' },
  { name: '巴西高原', lon: -50, lat: -12, type: '高原' },
  { name: '东欧平原', lon: 40, lat: 55, type: '平原' },
  { name: '刚果盆地', lon: 20, lat: 0, type: '盆地' },
  { name: '大自流盆地', lon: 140, lat: -25, type: '盆地' },
];

export const appendix: Section = {
  id: 'appendix',
  chapterId: 'appendix',
  kicker: '附录',
  title: '读图工具页',
  page: 120,
  headings: ['本书常用地图图例', '世界的国家和地区', '世界地形图'],
  intro: '把全册用到的图例、国家和地区、地形底图集中在这里，随时查、随时用。',
  points: [
    { h: '图例', t: '图例是地图符号和颜色的说明，读图第一步就是看图例。' },
    { h: '国家和地区', t: '世界上有 200 多个国家和地区，名称与位置可以在地图上检索。' },
    { h: '世界地形图', t: '用分层设色表示高低起伏，是读地形、找山脉和平原的常用工具。' },
  ],
  figure: { slot: 'appendix/world-relief', page: 122, caption: '世界地形图（附录）' },
  extend: ['不同地图对同一地区的名称和范围可能有不同处理，课堂使用时应以我国官方地图为准。'],
  hint: '把附录当作工具页：讲到哪一节，就回来查一次图例或地形，不必单独讲。',
  build(stageHost, deck, side) {
    const done = {
      symbol: (_: boolean) => {},
      search: (_: boolean) => {},
      relief: (_: boolean) => {},
    };
    const modeSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '点三个图例符号，说出它们的含义', done: (f) => (done.symbol = f) },
        { text: '检索一个国家或地区，并在地图上找到它', done: (f) => (done.search = f) },
        { text: '在世界地形示意上点一处地形', done: (f) => (done.relief = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '点一个图例，看看它在地图里表示什么。');
    let mode: 'legend' | 'country' | 'relief' = 'legend';
    let selected: (typeof COUNTRIES)[number] | null = null;
    let legendSel = 0;
    let query = '';
    let read: ReturnType<typeof readout> | null = null;

    const mapBox = () => {
      const w = Math.max(160, Math.min(c.w - 24, Math.max(200, c.h - 200) * 2));
      const h = w / 2;
      return { x: (c.w - w) / 2, y: 50 + Math.max(0, (c.h - 200 - h) / 2), w, h };
    };

    function draw() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      if (mode === 'legend') {
        const cols = c.w < 560 ? 4 : 5;
        const cellW = (c.w - 28) / cols;
        const rows = Math.ceil(SYMBOLS.length / cols);
        const cellH = Math.max(60, Math.min(150, (c.h - 110) / rows));
        const startY = 54 + Math.max(0, (c.h - 110 - rows * cellH) / 2);
        SYMBOLS.forEach((s, i) => {
          const x = 14 + (i % cols) * cellW;
          const y = startY + Math.floor(i / cols) * cellH;
          const on = i === legendSel;
          ctx.fillStyle = on ? 'rgba(47,111,106,.10)' : 'rgba(255,253,246,.85)';
          roundRectPath(ctx, x + 3, y, cellW - 8, cellH - 8, 6);
          ctx.fill();
          ctx.strokeStyle = on ? '#2f6f6a' : 'rgba(140,115,80,.25)';
          ctx.lineWidth = on ? 1.8 : 1;
          ctx.stroke();
          s.draw(ctx, x + cellW / 2 - 4, y + (cellH - 8) * 0.36, Math.max(12, Math.min(56, cellH * 0.4)));
          setFont(ctx, 9.5, 600);
          ctx.fillStyle = '#4a4236';
          ctx.textAlign = 'center';
          ctx.fillText(s.name, x + cellW / 2 - 4, y + cellH - 20);
        });
        ctx.textAlign = 'left';
        setFont(ctx, 10, 600);
        ctx.fillStyle = '#5b5040';
        ctx.fillText('本书常用图例（与教材附录一致）', 14, 40);
        cap.textContent = '图例是地图的「词典」：先认符号，再读地图。';
        return;
      }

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
      drawLand(ctx, m.w, m.h, { fill: '#e6d8bb', stroke: 'rgba(105,90,62,.35)' });

      if (mode === 'country') {
        for (const ct of COUNTRIES) {
          if (!ct.r[0]) continue;
          const on = selected && ct.n === selected.n;
          ctx.fillStyle = on ? 'rgba(217,164,65,.85)' : 'rgba(255,253,246,.06)';
          ctx.beginPath();
          ct.r[0].forEach(([lon, lat], i) => {
            const p = equirect(lon, lat, m.w, m.h);
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          });
          ctx.closePath();
          ctx.fill();
          if (on) {
            ctx.strokeStyle = '#8a5a3f';
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
        }
        if (selected) {
          const p = equirect(selected.c[0], selected.c[1], m.w, m.h);
          setFont(ctx, 11, 700);
          ctx.fillStyle = '#4a3b2c';
          ctx.textAlign = 'center';
          ctx.fillText(selected.zh || selected.n, p.x, p.y - 8);
          ctx.textAlign = 'left';
        }
      } else {
        for (const r of RELIEF) {
          const p = equirect(r.lon, r.lat, m.w, m.h);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 46);
          const col = r.type === '山脉' ? '138,90,63' : r.type === '高原' ? '169,113,79' : r.type === '盆地' ? '176,138,96' : '111,138,94';
          g.addColorStop(0, `rgba(${col},.8)`);
          g.addColorStop(1, `rgba(${col},0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, r.type === '山脉' ? 42 : 52, r.type === '山脉' ? 15 : 30, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = '#fffdf6';
          ctx.fill();
          setFont(ctx, 8, 600);
          ctx.fillStyle = '#4a3b2c';
          ctx.textAlign = 'center';
          ctx.fillText(r.name, p.x, p.y - 8);
        }
        ctx.textAlign = 'left';
      }
      ctx.restore();
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText(mode === 'country' ? '世界的国家和地区（示意，不作边界判定）' : '世界地形图（分层设色示意）', m.x + 2, m.y - 8);
      cap.textContent =
        mode === 'country'
          ? '输入国家名称搜索，或直接点地图；有争议的名称保持中性、简略。'
          : '点一处山脉或高原，读出名称与所在大洲。';
    }
    c.onFrame = draw;

    c.canvas.addEventListener('pointerup', (ev) => {
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      if (mode === 'legend') {
        const cols = c.w < 560 ? 4 : 5;
        const cellW = (c.w - 28) / cols;
        const rows = Math.ceil(SYMBOLS.length / cols);
        const cellH = Math.max(60, Math.min(150, (c.h - 110) / rows));
        const startY = 54 + Math.max(0, (c.h - 110 - rows * cellH) / 2);
        const i = Math.floor((x - 14) / cellW) + Math.floor((y - startY) / cellH) * cols;
        const s = SYMBOLS[i];
        if (s && x >= 14 && y >= startY && i < SYMBOLS.length) {
          legendSel = i;
          read?.set('s', s.name);
          read?.set('d', s.d);
          draw();
          toast(stageHost, `${s.name}：${s.d}`, 2400);
        }
        return;
      }
      const m = mapBox();
      if (x < m.x || x > m.x + m.w || y < m.y || y > m.y + m.h) return;
      const lon = ((x - m.x) / m.w) * 360 - 180;
      const lat = 90 - ((y - m.y) / m.h) * 180;
      if (mode === 'country') {
        const hit = COUNTRIES.find((ct) => ct.r[0] && pointInRing(ct.r[0], lon, lat));
        if (hit) {
          selected = hit;
          read?.set('n', hit.zh || hit.n);
          read?.set('e', hit.n);
          read?.set('p', `${hit.c[0].toFixed(0)}°, ${hit.c[1].toFixed(0)}°`);
          draw();
        }
      } else {
        let best: (typeof RELIEF)[number] | null = null;
        let bd = 1e9;
        for (const rl of RELIEF) {
          const d = Math.hypot(rl.lon - lon, rl.lat - lat);
          if (d < bd) {
            bd = d;
            best = rl;
          }
        }
        if (best && bd < 18) {
          read?.set('n', best.name);
          read?.set('t', best.type);
          read?.set('p', `${best.lon.toFixed(0)}°, ${best.lat.toFixed(0)}°`);
          draw();
        }
      }
    });

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    function renderDeck() {
      body.innerHTML = '';
      if (mode === 'legend') {
        read = readout(body, [
          { key: 's', label: '图例', value: SYMBOLS[legendSel].name },
          { key: 'd', label: '含义', value: SYMBOLS[legendSel].d },
        ]);
        note(body, '本页图例与教材附录、正文常见符号对应，供随时查阅。');
      } else if (mode === 'country') {
        const input = el('input', { class: 'search-input', type: 'search', placeholder: '输入国家或地区名称', value: query }) as HTMLInputElement;
        body.appendChild(input);
        const list = el('div', { class: 'chip-row' });
        body.appendChild(list);
        const update = () => {
          query = input.value.trim();
          list.innerHTML = '';
          if (!query) return;
          const res = COUNTRIES.filter((ct) => (ct.zh && ct.zh.includes(query)) || ct.n.toLowerCase().includes(query.toLowerCase())).slice(0, 8);
          for (const ct of res) {
            const b = el('button', { class: 'chip', type: 'button', text: ct.zh || ct.n });
            b.addEventListener('click', () => {
              selected = ct;
              read?.set('n', ct.zh || ct.n);
              read?.set('e', ct.n);
              read?.set('p', `${ct.c[0].toFixed(0)}°, ${ct.c[1].toFixed(0)}°`);
              draw();
            });
            list.appendChild(b);
          }
          if (!res.length) list.appendChild(el('span', { class: 'ctl-note', text: '没有找到，试试更短的关键词。' }));
        };
        input.addEventListener('input', update);
        update();
        read = readout(body, [
          { key: 'n', label: '名称', value: '—' },
          { key: 'e', label: '英文名', value: '—' },
          { key: 'p', label: '大致位置', value: '—' },
        ]);
        note(body, '底图仅用于教学示意，不作边界判定；有争议的名称保持中性、简略。');
      } else {
        read = readout(body, [
          { key: 'n', label: '地形区', value: '点地图' },
          { key: 't', label: '类型', value: '—' },
          { key: 'p', label: '大致位置', value: '—' },
        ]);
        note(body, '世界地形图为分层设色示意，与第三章读图一致。');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'legend', label: '图例' },
        { v: 'country', label: '国家地区' },
        { v: 'relief', label: '世界地形' },
      ],
      value: 'legend',
      onChange: (v) => {
        mode = v as typeof mode;
        modeSeen.add(v);
        if (modeSeen.size >= 3) done.relief(true);
        renderDeck();
        draw();
      },
    });

    renderDeck();
    draw();

    return () => c.destroy();
  },
};
