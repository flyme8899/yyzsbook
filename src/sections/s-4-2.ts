import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, roundRectPath } from '../core/canvasKit';
import type { Section } from '../data/types';
import { note, readout, segmented, slider, taskList } from '../ui/kit';
import { caption, cleanup, setFont, toast } from './helpers';

const CITIES = [
  { name: '北京', lon: 116.4, lat: 39.9, t: [-3.1, 0.3, 6.7, 14.8, 20.8, 24.9, 26.7, 25.5, 20.8, 13.7, 4.9, -1.0] },
  { name: '哈尔滨', lon: 126.6, lat: 45.8, t: [-18.3, -13.2, -3.6, 7.1, 15.0, 21.0, 23.2, 21.6, 15.8, 6.4, -4.8, -14.5] },
  { name: '广州', lon: 113.3, lat: 23.1, t: [13.9, 15.2, 18.1, 22.7, 26.2, 28.0, 28.9, 28.6, 27.4, 24.3, 19.6, 15.2] },
  { name: '新加坡', lon: 103.8, lat: 1.3, t: [26.6, 27.1, 27.5, 28.0, 28.3, 28.0, 27.7, 27.6, 27.5, 27.4, 26.8, 26.5] },
  { name: '伦敦', lon: -0.1, lat: 51.5, t: [5.2, 5.3, 7.6, 9.9, 13.3, 16.4, 18.7, 18.5, 15.7, 12.0, 8.0, 5.5] },
  { name: '悉尼', lon: 151.2, lat: -33.9, t: [23.5, 23.4, 22.1, 19.5, 16.6, 14.2, 13.3, 14.4, 16.9, 18.9, 20.6, 22.3] },
];

function modelTemp(lat: number, month: number) {
  const mean = 27 - 0.0043 * lat * lat;
  const amp = 1.2 + 0.27 * Math.abs(lat);
  const phase = lat >= 0 ? 7 : 1;
  return mean + amp * Math.cos(((month - phase) / 12) * Math.PI * 2);
}

function tempColor(t: number) {
  if (t < -20) return '#7a6f9a';
  if (t < -10) return '#6f88a8';
  if (t < 0) return '#86a9bd';
  if (t < 10) return '#a9c9c8';
  if (t < 18) return '#c5d9b0';
  if (t < 24) return '#e6d79a';
  if (t < 28) return '#e8c07a';
  return '#d98f5f';
}

export const ch4_2: Section = {
  id: 'ch4-2',
  chapterId: 'ch4',
  kicker: '第四章 · 第二节',
  title: '气温的变化与分布',
  page: 72,
  headings: ['气温的变化', '气温的分布'],
  intro: '气温用温度计测量，用曲线记录。它随一天、一年变化，也随纬度、海陆和海拔而变化。',
  points: [
    { h: '气温', t: '气温是空气的温度。常用日平均气温、月平均气温、年平均气温来描述一个地方的气温。' },
    { h: '日变化', t: '一天中最高气温出现在午后 2 时左右，最低气温出现在日出前后；两者之差是日较差。' },
    { h: '年变化', t: '一年中月平均气温的最高值与最低值之差是年较差；用气温曲线图表示最直观。' },
    { h: '分布', t: '世界气温大致由低纬向高纬降低；同纬度地区，夏季陆地气温高、海洋低，冬季相反；海拔升高，气温降低（约每升高 100 米降低 0.6℃）。' },
  ],
  figure: { slot: 'ch4-2/world-temp', page: 73, caption: '世界年平均气温分布图' },
  extend: [
    '城市热岛效应会让城区气温比郊区高 1–3℃；增加绿地和水面可以缓解。',
    '气温垂直递减率约 0.6℃/100 米是平均值，实际会随天气和湿度变化。',
  ],
  hint: '让学生先读「哪个月最热、哪个月最冷」，再算年较差，比直接讲定义更清楚。',
  build(stageHost, deck, side) {
    const done = {
      month: (_: boolean) => {},
      city: (_: boolean) => {},
      mountain: (_: boolean) => {},
    };
    const modeSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '把月份从 1 月拖到 7 月，看等温线怎样移动', done: (f) => (done.month = f) },
        { text: '点两座城市，比较同一个月的气温差', done: (f) => (done.city = f) },
        { text: '把海拔拉到 3000 米，算出气温降了多少', done: (f) => (done.mountain = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '拖动月份滑条，看世界气温的分布怎样随季节变化。');
    let mode: 'map' | 'curve' | 'mountain' = 'map';
    let month = 7;
    let mountainH = 1500;
    let tempRead: ReturnType<typeof readout> | null = null;
    let curveRead: ReturnType<typeof readout> | null = null;
    let mtnRead: ReturnType<typeof readout> | null = null;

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
      ctx.fillStyle = '#cfe0dc';
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.clip();
      ctx.translate(m.x, m.y);
      // 温度底色
      const step = 3;
      for (let lon = -180; lon < 180; lon += step) {
        for (let lat = -90; lat < 90; lat += step) {
          const t = modelTemp(lat + step / 2, month);
          ctx.fillStyle = tempColor(t);
          const p = equirect(lon, lat + step, m.w, m.h);
          ctx.fillRect(p.x, p.y, (step / 360) * m.w + 1, (step / 180) * m.h + 1);
        }
      }
      // 陆地轮廓（半透明）
      drawLand(ctx, m.w, m.h, { fill: 'rgba(255,253,246,0.18)', stroke: 'rgba(90,75,50,.35)', line: 0.8 });
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.25)', emphasis: [0, 23.5, -23.5, 66.5, -66.5] });
      // 城市
      for (const ct of CITIES) {
        const p = equirect(ct.lon, ct.lat, m.w, m.h);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = '#fffdf6';
        ctx.fill();
        ctx.strokeStyle = '#8a5a3f';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        setFont(ctx, 8.5, 600);
        ctx.fillStyle = '#4a3b2c';
        ctx.fillText(ct.name, p.x + 5, p.y - 4);
      }
      ctx.restore();

      // 图例
      const lx = m.x + 8;
      const ly = m.y + m.h - 24;
      const stops = [-20, -10, 0, 10, 18, 24, 28, 34];
      ctx.save();
      ctx.fillStyle = 'rgba(255,251,241,.9)';
      roundRectPath(ctx, lx - 4, ly - 12, 190, 26, 4);
      ctx.fill();
      stops.forEach((t, i) => {
        ctx.fillStyle = tempColor(t);
        ctx.fillRect(lx + i * 21, ly - 6, 21, 10);
        setFont(ctx, 7, 500);
        ctx.fillStyle = '#4a4236';
        ctx.fillText(String(t), lx + i * 21 + 3, ly + 12);
      });
      ctx.restore();
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText(`${month} 月 · 气温分布示意（℃）`, m.x + 2, m.y - 8);
      cap.textContent = `${month} 月：低纬气温高、高纬气温低；同纬度地区海陆气温也有差异。`;
    }

    function drawCurve() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(180, c.w - 32);
      const h = Math.min(c.h - 200, 300);
      const x0 = 16;
      const y0 = 60;
      const cities = [CITIES[1], CITIES[2]]; // 哈尔滨、广州
      const padL = 38;
      const padB = 24;
      const maxT = 30;
      const minT = -20;
      const X = (m: number) => x0 + padL + (m / 11) * (w - padL - 10);
      const Y = (t: number) => y0 + ((maxT - t) / (maxT - minT)) * (h - padB - 10);
      ctx.save();
      ctx.fillStyle = 'rgba(255,253,246,.75)';
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,115,80,.25)';
      ctx.stroke();
      // 网格
      for (let t = -20; t <= 30; t += 10) {
        ctx.strokeStyle = 'rgba(140,115,80,.12)';
        ctx.beginPath();
        ctx.moveTo(x0 + padL, Y(t));
        ctx.lineTo(x0 + w - 10, Y(t));
        ctx.stroke();
        setFont(ctx, 8, 500);
        ctx.fillStyle = '#8a7c63';
        ctx.fillText(`${t}`, x0 + 6, Y(t) + 3);
      }
      for (let mth = 0; mth < 12; mth++) {
        setFont(ctx, 8, 500);
        ctx.fillStyle = '#8a7c63';
        ctx.textAlign = 'center';
        ctx.fillText(`${mth + 1}`, X(mth), y0 + h - 8);
      }
      ctx.textAlign = 'left';
      // 当前月
      ctx.strokeStyle = 'rgba(47,111,106,.4)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(X(month - 1), y0 + 6);
      ctx.lineTo(X(month - 1), y0 + h - padB);
      ctx.stroke();
      ctx.setLineDash([]);
      // 曲线
      const cols = [C.clay, C.teal];
      cities.forEach((ct, i) => {
        ctx.beginPath();
        ct.t.forEach((t, k) => (k === 0 ? ctx.moveTo(X(k), Y(t)) : ctx.lineTo(X(k), Y(t))));
        ctx.strokeStyle = cols[i];
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ct.t.forEach((t, k) => {
          ctx.beginPath();
          ctx.arc(X(k), Y(t), k === month - 1 ? 4.5 : 2, 0, Math.PI * 2);
          ctx.fillStyle = k === month - 1 ? cols[i] : '#fffdf6';
          ctx.fill();
          ctx.strokeStyle = cols[i];
          ctx.lineWidth = 1.2;
          ctx.stroke();
        });
        setFont(ctx, 10, 600);
        ctx.fillStyle = cols[i];
        ctx.fillText(ct.name, X(11) - 34, Y(ct.t[11]) + (i ? 14 : -6));
      });
      ctx.restore();
      const haer = cities[0].t[month - 1];
      const gz = cities[1].t[month - 1];
      curveRead?.set('h', `${haer.toFixed(1)} ℃`);
      curveRead?.set('g', `${gz.toFixed(1)} ℃`);
      curveRead?.set('d', `${(gz - haer).toFixed(1)} ℃`);
      cap.textContent = `${month} 月：哈尔滨 ${haer.toFixed(1)}℃，广州 ${gz.toFixed(1)}℃。纬度越高，气温越低；两地年较差差别很大。`;
    }

    function drawMountain() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(180, c.w - 32);
      const h = Math.min(c.h - 200, 300);
      const x0 = 16;
      const y0 = 58;
      ctx.save();
      // 天空
      const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
      g.addColorStop(0, '#dfe9e6');
      g.addColorStop(1, '#f2ead8');
      ctx.fillStyle = g;
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();
      // 山
      ctx.beginPath();
      ctx.moveTo(x0, y0 + h);
      ctx.lineTo(x0 + w * 0.18, y0 + h * 0.62);
      ctx.lineTo(x0 + w * 0.36, y0 + h * 0.3);
      ctx.lineTo(x0 + w * 0.52, y0 + h * 0.55);
      ctx.lineTo(x0 + w * 0.7, y0 + h * 0.18);
      ctx.lineTo(x0 + w * 0.9, y0 + h * 0.6);
      ctx.lineTo(x0 + w, y0 + h);
      ctx.closePath();
      ctx.fillStyle = '#b7a98e';
      ctx.fill();
      ctx.strokeStyle = '#8a7c63';
      ctx.lineWidth = 1;
      ctx.stroke();
      // 雪线
      const snowY = y0 + h * 0.28;
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.beginPath();
      ctx.moveTo(x0 + w * 0.3, snowY);
      ctx.lineTo(x0 + w * 0.36, y0 + h * 0.3);
      ctx.lineTo(x0 + w * 0.42, snowY);
      ctx.lineTo(x0 + w * 0.36, snowY - 6);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x0 + w * 0.64, snowY - 4);
      ctx.lineTo(x0 + w * 0.7, y0 + h * 0.18);
      ctx.lineTo(x0 + w * 0.76, snowY - 4);
      ctx.closePath();
      ctx.fill();

      // 高度标尺
      const bx = x0 + 18;
      const by = y0 + h - 26;
      const bh = h - 60;
      ctx.strokeStyle = 'rgba(90,75,50,.5)';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx, by - bh);
      ctx.stroke();
      for (let i = 0; i <= 5; i++) {
        const yy = by - (i / 5) * bh;
        ctx.beginPath();
        ctx.moveTo(bx - 4, yy);
        ctx.lineTo(bx + 4, yy);
        ctx.stroke();
        setFont(ctx, 7.5, 500);
        ctx.fillStyle = '#6b6154';
        ctx.fillText(`${i}000`, bx + 7, yy + 3);
      }
      // 当前高度
      const hy = by - (mountainH / 5000) * bh;
      ctx.strokeStyle = C.teal;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(bx - 30, hy);
      ctx.lineTo(x0 + w - 10, hy);
      ctx.stroke();
      const tAt = 26 - (mountainH / 100) * 0.6;
      ctx.fillStyle = 'rgba(255,253,246,.92)';
      roundRectPath(ctx, x0 + w - 150, hy - 22, 140, 20, 4);
      ctx.fill();
      ctx.strokeStyle = 'rgba(47,111,106,.35)';
      ctx.stroke();
      setFont(ctx, 9, 600);
      ctx.fillStyle = C.teal;
      ctx.fillText(`海拔 ${mountainH} m：约 ${tAt.toFixed(1)} ℃`, x0 + w - 144, hy - 8);
      ctx.restore();

      mtnRead?.set('h', `${mountainH} m`);
      mtnRead?.set('t', `${tAt.toFixed(1)} ℃`);
      mtnRead?.set('d', `${(26 - tAt).toFixed(1)} ℃`);
      cap.textContent = '山脚 26℃ 时，每升高 100 米气温约降低 0.6℃；滑动海拔，读出山顶大约多冷。';
    }

    function draw() {
      if (mode === 'map') drawMap();
      else if (mode === 'curve') drawCurve();
      else drawMountain();
    }
    c.onFrame = draw;

    c.canvas.addEventListener('pointerup', (ev) => {
      if (mode !== 'map') return;
      const m = mapBox();
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      let hit: (typeof CITIES)[number] | null = null;
      for (const ct of CITIES) {
        const p = equirect(ct.lon, ct.lat, m.w, m.h);
        if (Math.hypot(x - (m.x + p.x), y - (m.y + p.y)) < 22) hit = ct;
      }
      if (hit) {
        const t = hit.t[month - 1];
        tempRead?.set('c', hit.name);
        tempRead?.set('t', `${t.toFixed(1)} ℃`);
        tempRead?.set('m', `${month} 月`);
        toast(stageHost, `${hit.name}：${month} 月平均气温 ${t.toFixed(1)}℃`, 2000);
      }
    });

    // 控制台
    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    function renderDeck() {
      body.innerHTML = '';
      if (mode === 'map' || mode === 'curve') {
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
            if (v >= 7) done.month(true);
            draw();
          },
        });
      }
      if (mode === 'map') {
        tempRead = readout(body, [
          { key: 'c', label: '地点', value: '点城市' },
          { key: 't', label: '月平均气温', value: '—' },
          { key: 'm', label: '月份', value: `${month} 月` },
        ]);
        note(body, '底图为原创气温示意；城市读数为公开气候资料约值（多年平均）。');
      } else if (mode === 'curve') {
        curveRead = readout(body, [
          { key: 'h', label: '哈尔滨', value: '—' },
          { key: 'g', label: '广州', value: '—' },
          { key: 'd', label: '温差', value: '—' },
        ]);
        note(body, '哈尔滨年较差约 41.5℃，广州约 15℃：纬度越高，年较差越大。');
      } else {
        slider(body, {
          label: '海拔',
          min: 0,
          max: 5000,
          step: 100,
          value: mountainH,
          format: (v) => `${v} m`,
          onInput: (v) => {
            mountainH = v;
            if (v >= 3000) done.mountain(true);
            drawMountain();
          },
        });
        mtnRead = readout(body, [
          { key: 'h', label: '海拔', value: '1500 m' },
          { key: 't', label: '气温', value: '17.0 ℃' },
          { key: 'd', label: '比山脚低', value: '9.0 ℃' },
        ]);
        note(body, '采用的递减率是 0.6℃/100 米，属平均值；示意相间，不是某座真实山峰。');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'map', label: '世界气温' },
        { v: 'curve', label: '气温曲线' },
        { v: 'mountain', label: '山地气温' },
      ],
      value: 'map',
      onChange: (v) => {
        modeSeen.add(v);
        if (modeSeen.size >= 3) done.city(true);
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
