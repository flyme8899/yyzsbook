import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, roundRectPath } from '../core/canvasKit';
import type { Section } from '../data/types';
import { note, readout, segmented, slider, taskList } from '../ui/kit';
import { caption, cleanup, setFont, toast } from './helpers';

const CITIES = [
  { name: '新加坡', lon: 103.8, lat: 1.3, p: [240, 160, 180, 190, 170, 160, 160, 170, 170, 190, 250, 290] },
  { name: '北京', lon: 116.4, lat: 39.9, p: [3, 5, 10, 25, 45, 90, 180, 160, 60, 25, 10, 3] },
  { name: '伦敦', lon: -0.1, lat: 51.5, p: [55, 40, 42, 44, 49, 45, 45, 50, 49, 69, 59, 55] },
  { name: '开罗', lon: 31.2, lat: 30.0, p: [5, 3, 3, 1, 0, 0, 0, 0, 0, 1, 2, 4] },
];

function modelPrecip(lat: number) {
  const a = Math.abs(lat);
  if (a < 10) return 2100;
  if (a < 20) return 1100;
  if (a < 30) return 420;
  if (a < 45) return 780;
  if (a < 62) return 850;
  if (a < 72) return 430;
  return 200;
}

function precipColor(v: number) {
  if (v > 2000) return '#2f6f7a';
  if (v > 1000) return '#4f8f96';
  if (v > 600) return '#7fb0ad';
  if (v > 300) return '#bcd7cf';
  if (v > 150) return '#e3d8a8';
  return '#e8cf9a';
}

export const ch4_3: Section = {
  id: 'ch4-3',
  chapterId: 'ch4',
  kicker: '第四章 · 第三节',
  title: '降水的变化与分布',
  page: 79,
  headings: ['降水的变化', '降水的分布'],
  intro: '雨、雪、冰雹都叫降水，用毫米量。一个地方降水的季节分配和空间分布，都有规律可循。',
  points: [
    { h: '降水', t: '从大气中降落的雨、雪、冰雹等统称降水，雨和雪是主要形式；降水量用毫米表示，用雨量器测量。' },
    { h: '季节变化', t: '有的地方全年多雨，有的全年少雨，有的夏季多雨，有的冬季多雨；用降水柱状图表示。' },
    { h: '分布', t: '赤道附近降水多，两极地区降水少；南北回归线附近，大陆西岸和内陆降水少，东岸降水多；中纬内陆降水少，沿海降水多。' },
    { h: '地形影响', t: '湿润气流受山地阻挡，迎风坡降水多，背风坡降水少。' },
  ],
  figure: { slot: 'ch4-3/world-precip', page: 80, caption: '世界年降水量分布图' },
  extend: [
    '「雨极」乞拉朋齐年降水量常超过 11000 毫米，位于喜马拉雅山南麓的迎风坡，是地形影响降水的典型例子。',
  ],
  hint: '先看柱状图的「雨季在哪几个月」，再和地图上的位置对应，学生就能把季节分配与气候类型联系起来。',
  build(stageHost, deck, side) {
    const done = {
      month: (_: boolean) => {},
      bar: (_: boolean) => {},
      slope: (_: boolean) => {},
    };
    const modeSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '在降水分布图上点两座城市，比较年降水量', done: (f) => (done.month = f) },
        { text: '把月份拖过全年，看新加坡和北京的雨季差在哪', done: (f) => (done.bar = f) },
        { text: '把气流含水量调到最大，看迎风坡与背风坡的差别', done: (f) => (done.slope = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '颜色越深，年降水量越大。点一点城市，读出它的降水数据。');
    let mode: 'map' | 'bar' | 'mountain' = 'map';
    let month = 7;
    let humidity = 70;
    let read: ReturnType<typeof readout> | null = null;

    const mapBox = () => {
      const w = Math.max(160, Math.min(c.w - 24, Math.max(200, c.h - 190) * 2));
      const h = w / 2;
      return { x: (c.w - w) / 2, y: 50 + Math.max(0, (c.h - 200 - h) / 2), w, h };
    };

    function drawMap() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const m = mapBox();
      ctx.save();
      ctx.fillStyle = '#e8f0ea';
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.clip();
      ctx.translate(m.x, m.y);
      const step = 3;
      for (let lon = -180; lon < 180; lon += step) {
        for (let lat = -90; lat < 90; lat += step) {
          ctx.fillStyle = precipColor(modelPrecip(lat + step / 2));
          const p = equirect(lon, lat + step, m.w, m.h);
          ctx.fillRect(p.x, p.y, (step / 360) * m.w + 1, (step / 180) * m.h + 1);
        }
      }
      drawLand(ctx, m.w, m.h, { fill: 'rgba(255,253,246,.12)', stroke: 'rgba(90,75,50,.35)', line: 0.8 });
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.25)', emphasis: [0, 23.5, -23.5, 66.5, -66.5] });
      for (const ct of CITIES) {
        const p = equirect(ct.lon, ct.lat, m.w, m.h);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = '#fffdf6';
        ctx.fill();
        ctx.strokeStyle = '#3f5b74';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        setFont(ctx, 8.5, 600);
        ctx.fillStyle = '#2f3f4a';
        ctx.fillText(ct.name, p.x + 5, p.y - 4);
      }
      ctx.restore();
      // 图例
      const lx = m.x + 8;
      const ly = m.y + m.h - 24;
      const vals = [2500, 1500, 800, 400, 200, 50];
      ctx.save();
      ctx.fillStyle = 'rgba(255,251,241,.92)';
      roundRectPath(ctx, lx - 4, ly - 13, 190, 27, 4);
      ctx.fill();
      vals.forEach((v, i) => {
        ctx.fillStyle = precipColor(v);
        ctx.fillRect(lx + i * 31, ly - 7, 31, 10);
      });
      setFont(ctx, 7.5, 500);
      ctx.fillStyle = '#4a4236';
      ctx.fillText('少 ← 年降水量（mm）→ 多', lx, ly + 13);
      ctx.restore();
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText('世界年降水量分布示意', m.x + 2, m.y - 8);
      cap.textContent = '赤道附近降水多，两极地区少；回归线附近大陆西岸和内陆少，东岸多。';
    }

    function drawBar() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(180, c.w - 32);
      const h = Math.min(c.h - 200, 290);
      const x0 = 16;
      const y0 = 60;
      const cities = [CITIES[0], CITIES[1]];
      const maxP = 320;
      const padL = 30;
      const padB = 20;
      const groupW = (w - padL - 10) / 2;
      ctx.save();
      cities.forEach((ct, gi) => {
        const gx = x0 + padL + gi * groupW;
        const bw = (groupW - 16) / 12;
        ctx.fillStyle = 'rgba(255,253,246,.7)';
        roundRectPath(ctx, gx - 6, y0, groupW - 6, h - padB - 10, 6);
        ctx.fill();
        ct.p.forEach((v, mi) => {
          const bh = Math.max(1, (v / maxP) * (h - padB - 30));
          const x = gx + mi * bw;
          const y = y0 + (h - padB - 10) - bh;
          ctx.fillStyle = mi === month - 1 ? C.teal : 'rgba(111,154,168,.6)';
          ctx.fillRect(x + 1, y, bw - 2, bh);
          setFont(ctx, 6.5, 500);
          ctx.fillStyle = '#8a7c63';
          ctx.textAlign = 'center';
          ctx.fillText(String(mi + 1), x + bw / 2, y0 + h - padB + 2);
        });
        setFont(ctx, 10.5, 700);
        ctx.fillStyle = '#3c352c';
        ctx.textAlign = 'left';
        ctx.fillText(ct.name, gx, y0 + 14);
        const total = ct.p.reduce((s, v) => s + v, 0);
        setFont(ctx, 8.5, 500);
        ctx.fillStyle = '#7a6c58';
        ctx.fillText(`年降水约 ${total} mm`, gx, y0 + 27);
      });
      // 标题与刻度
      setFont(ctx, 8, 500);
      ctx.fillStyle = '#8a7c63';
      ctx.textAlign = 'left';
      ctx.fillText('月降水量（mm）· 最多 320', x0 + 2, y0 - 8);
      ctx.restore();
      const a = cities[0].p[month - 1];
      const b = cities[1].p[month - 1];
      read?.set('a', `${a} mm`);
      read?.set('b', `${b} mm`);
      cap.textContent = `${month} 月：新加坡 ${a} mm，北京 ${b} mm。新加坡全年多雨，北京夏季多雨、冬季少雨。`;
    }

    function drawMountain() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(180, c.w - 32);
      const h = Math.min(c.h - 200, 300);
      const x0 = 16;
      const y0 = 58;
      ctx.save();
      const sky = ctx.createLinearGradient(0, y0, 0, y0 + h);
      sky.addColorStop(0, '#dfe9e6');
      sky.addColorStop(1, '#f2ead8');
      ctx.fillStyle = sky;
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.clip();

      // 山
      ctx.beginPath();
      ctx.moveTo(x0, y0 + h);
      ctx.lineTo(x0 + w * 0.18, y0 + h * 0.5);
      ctx.lineTo(x0 + w * 0.42, y0 + h * 0.16);
      ctx.lineTo(x0 + w * 0.62, y0 + h * 0.46);
      ctx.lineTo(x0 + w * 0.78, y0 + h * 0.35);
      ctx.lineTo(x0 + w, y0 + h);
      ctx.closePath();
      ctx.fillStyle = '#b7a98e';
      ctx.fill();
      ctx.strokeStyle = '#8a7c63';
      ctx.stroke();

      // 云与雨
      const cloudX = x0 + w * 0.08;
      const cloudY = y0 + h * 0.22;
      ctx.fillStyle = 'rgba(250,250,245,.9)';
      ctx.beginPath();
      ctx.arc(cloudX + 18, cloudY, 12, 0, Math.PI * 2);
      ctx.arc(cloudX + 34, cloudY - 4, 15, 0, Math.PI * 2);
      ctx.arc(cloudX + 50, cloudY + 2, 11, 0, Math.PI * 2);
      ctx.fill();

      const intensity = humidity / 100;
      ctx.strokeStyle = 'rgba(79,143,150,.75)';
      ctx.lineWidth = 1.1;
      const drops = Math.round(14 + intensity * 26);
      for (let i = 0; i < drops; i++) {
        const dx = x0 + w * 0.18 + ((i * 37) % Math.floor(w * 0.24));
        const dy = y0 + h * 0.3 + ((i * 53) % Math.floor(h * 0.32));
        if (dx > x0 + w * 0.42) continue;
        ctx.beginPath();
        ctx.moveTo(dx, dy);
        ctx.lineTo(dx - 2, dy + 8);
        ctx.stroke();
      }
      // 背风坡枯黄
      ctx.fillStyle = 'rgba(217,164,65,.25)';
      ctx.beginPath();
      ctx.moveTo(x0 + w * 0.42, y0 + h * 0.16);
      ctx.lineTo(x0 + w, y0 + h);
      ctx.lineTo(x0 + w * 0.62, y0 + h);
      ctx.closePath();
      ctx.fill();

      // 箭头
      ctx.strokeStyle = '#3f5b74';
      ctx.fillStyle = '#3f5b74';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x0 + 8, y0 + h * 0.36);
      ctx.lineTo(x0 + w * 0.24, y0 + h * 0.36);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x0 + w * 0.24, y0 + h * 0.36);
      ctx.lineTo(x0 + w * 0.24 - 8, y0 + h * 0.36 - 5);
      ctx.lineTo(x0 + w * 0.24 - 8, y0 + h * 0.36 + 5);
      ctx.closePath();
      ctx.fill();
      setFont(ctx, 9.5, 600);
      ctx.fillStyle = '#2f4a5a';
      ctx.fillText('湿润气流', x0 + 8, y0 + h * 0.32);
      ctx.fillStyle = 'rgba(47,111,106,.85)';
      ctx.fillText('迎风坡：降水多', x0 + w * 0.1, y0 + h * 0.86);
      ctx.fillStyle = 'rgba(169,115,45,.9)';
      ctx.fillText('背风坡：降水少', x0 + w * 0.62, y0 + h * 0.86);
      ctx.restore();
      const windward = Math.round(400 + intensity * 1600);
      const lee = Math.round(120 + (1 - intensity) * 260);
      read?.set('w', `${windward} mm`);
      read?.set('l', `${lee} mm`);
      cap.textContent = '湿润气流爬坡时冷却凝结，迎风坡多雨；翻过山脊后下沉增温，背风坡少雨。';
    }

    function draw() {
      if (mode === 'map') drawMap();
      else if (mode === 'bar') drawBar();
      else drawMountain();
    }
    c.onFrame = draw;

    c.canvas.addEventListener('pointerup', (ev) => {
      if (mode !== 'map') return;
      const m = mapBox();
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      for (const ct of CITIES) {
        const p = equirect(ct.lon, ct.lat, m.w, m.h);
        if (Math.hypot(x - (m.x + p.x), y - (m.y + p.y)) < 22) {
          const total = ct.p.reduce((s, v) => s + v, 0);
          read?.set('c', ct.name);
          read?.set('v', `${total} mm`);
          read?.set('s', `${Math.max(...ct.p)} mm（${ct.p.indexOf(Math.max(...ct.p)) + 1} 月）`);
          toast(stageHost, `${ct.name}：年降水量约 ${total} 毫米`, 2000);
        }
      }
    });

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    function renderDeck() {
      body.innerHTML = '';
      if (mode === 'map') {
        read = readout(body, [
          { key: 'c', label: '地点', value: '点城市' },
          { key: 'v', label: '年降水量', value: '—' },
          { key: 's', label: '最多月', value: '—' },
        ]);
        note(body, '底图为原创降水示意；城市数据为公开气候资料约值。');
      } else if (mode === 'bar') {
        slider(body, {
          label: '月份',
          min: 1,
          max: 12,
          step: 1,
          value: month,
          format: (v) => `${v} 月`,
          play: { speed: 1.6, loop: true },
          ticks: [
            { v: 1, label: '1 月' },
            { v: 4, label: '4 月' },
            { v: 7, label: '7 月' },
            { v: 10, label: '10 月' },
          ],
          onInput: (v) => {
            month = v;
            if (v >= 11) done.bar(true);
            drawBar();
          },
        });
        read = readout(body, [
          { key: 'a', label: '新加坡', value: '—' },
          { key: 'b', label: '北京', value: '—' },
        ]);
        note(body, '新加坡全年多雨；北京夏季多雨、冬季少雨，季风气候显著。');
      } else {
        slider(body, {
          label: '气流含水量',
          min: 0,
          max: 100,
          step: 5,
          value: humidity,
          format: (v) => `${v}%`,
          onInput: (v) => {
            humidity = v;
            if (v >= 80) done.slope(true);
            drawMountain();
          },
        });
        read = readout(body, [
          { key: 'w', label: '迎风坡', value: '—' },
          { key: 'l', label: '背风坡', value: '—' },
        ]);
        note(body, '数据为示意，用来说明迎风坡与背风坡的降水差异，不是实测值。');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'map', label: '世界降水' },
        { v: 'bar', label: '降水柱状图' },
        { v: 'mountain', label: '迎风坡' },
      ],
      value: 'map',
      onChange: (v) => {
        modeSeen.add(v);
        if (modeSeen.size >= 3) done.month(true);
        mode = v as typeof mode;
        renderDeck();
        draw();
      },
    });

    renderDeck();
    draw();

    return () => c.destroy();
  },
};
