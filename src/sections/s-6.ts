import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, pointInRing, roundRectPath } from '../core/canvasKit';
import { COUNTRIES } from '../data/world';
import type { Section } from '../data/types';
import { note, readout, segmented, taskList } from '../ui/kit';
import { caption, cleanup, setFont, toast } from './helpers';

const DEVELOPED = new Set([
  'United States of America', 'Canada', 'United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'Portugal',
  'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Ireland',
  'Iceland', 'Japan', 'South Korea', 'Australia', 'New Zealand', 'Israel', 'Singapore', 'Czechia', 'Poland',
  'Greece', 'Hungary', 'Slovakia', 'Slovenia', 'Estonia', 'Latvia', 'Lithuania', 'Croatia',
]);

const ROUTES = [
  {
    name: '东亚—东南亚—苏伊士—欧洲',
    color: '#c2714f',
    points: [[121, 31], [110, 10], [80, 5], [55, 15], [43, 12], [32, 30], [10, 37], [4, 52]] as [number, number][],
    d: '经马六甲海峡、苏伊士运河，是亚欧之间最繁忙的航线之一，运量大、成本低。',
  },
  {
    name: '东亚—太平洋—巴拿马—北美东岸',
    color: '#3f6f8a',
    points: [[121, 31], [150, 40], [180, 45], [-140, 40], [-100, 20], [-79, 9], [-70, 30]] as [number, number][],
    d: '跨太平洋航线连接东亚与北美，巴拿马运河缩短了大西洋与太平洋之间的航程。',
  },
  {
    name: '波斯湾—印度洋—马六甲—东亚',
    color: '#7f9a6a',
    points: [[50, 27], [60, 20], [75, 8], [95, 5], [105, 15], [121, 31]] as [number, number][],
    d: '石油运输的重要通道，马六甲海峡是必经之地。',
  },
];

const ISSUES = [
  { name: '气候变化', d: '减少温室气体排放，需要各国共同承诺与协作。' },
  { name: '贫困', d: '消除贫困、改善教育医疗，是国际合作的长期目标。' },
  { name: '传染病', d: '疫情没有国界，信息共享和疫苗合作至关重要。' },
  { name: '粮食安全', d: '稳定粮食生产和贸易，帮助缺粮地区渡过难关。' },
];

export const ch6: Section = {
  id: 'ch6',
  chapterId: 'ch6',
  kicker: '第六章',
  title: '发展与合作',
  page: 109,
  headings: ['不同国家发展水平差异', '交通运输的作用', '加强国际合作'],
  intro: '世界上的国家和地区，自然条件与开发历程不同，发展水平有差异；交通运输把世界连成一张网，合作则让这张网更结实。',
  points: [
    { h: '发展差异', t: '发达国家与发展中国家是综合发展程度的概括，不能用来评判民族或文化的优劣。' },
    { h: '交通运输', t: '海运运量大、成本低，是国际贸易的主要方式；港口、航线和陆路通道把不同地区联系起来。' },
    { h: '国际合作', t: '联合国是重要的国际组织，推动和平与发展；应对气候、贫困、疫病等问题需要各国合作。' },
    { h: '合作共赢', t: '合作有助于缩小发展差距、应对全球性问题，实现共同发展。' },
  ],
  figure: { slot: 'ch6/world-development', page: 110, caption: '发达国家与发展中国家的分布' },
  extend: [
    '联合国 2015 年提出 17 个可持续发展目标（SDGs），涵盖消除贫困、优质教育、气候行动等，是当今国际合作的重要框架。',
  ],
  hint: '避免把国家简单贴标签：说「发展水平」，不说「好国家／坏国家」；用具体指标解释差异。',
  build(stageHost, deck, side) {
    const done = {
      country: (_: boolean) => {},
      route: (_: boolean) => {},
      coop: (_: boolean) => {},
    };
    const modeSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '在地图上点一个国家，判断它属于哪一类', done: (f) => (done.country = f) },
        { text: '三条海运航线都看一遍，说出各自经过的港口', done: (f) => (done.route = f) },
        { text: '把一个国际议题拖进「共同解决」', done: (f) => (done.coop = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '点一个国家，看它的发展水平和位置。');
    let mode: 'country' | 'transport' | 'coop' = 'country';
    let routeIndex = 0;
    let read: ReturnType<typeof readout> | null = null;
    let animT = 0;
    let raf = 0;
    const placed: string[] = [];
    let dragIssue: string | null = null;
    let dragPos = { x: 0, y: 0 };

    const mapBox = () => {
      const w = Math.max(160, Math.min(c.w - 24, Math.max(200, c.h - 200) * 2));
      const h = w / 2;
      return { x: (c.w - w) / 2, y: 50 + Math.max(0, (c.h - 200 - h) / 2), w, h };
    };

    function drawCountries() {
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
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.18)' });
      drawLand(ctx, m.w, m.h, { fill: '#d9cba8', stroke: 'rgba(105,90,62,.25)' });
      for (const ct of COUNTRIES) {
        if (!ct.r[0]) continue;
        const dev = DEVELOPED.has(ct.n);
        ctx.fillStyle = dev ? 'rgba(47,111,106,.55)' : 'rgba(217,164,65,.45)';
        ctx.beginPath();
        ct.r[0].forEach(([lon, lat], i) => {
          const p = equirect(lon, lat, m.w, m.h);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      // 图例
      ctx.fillStyle = 'rgba(255,251,241,.9)';
      roundRectPath(ctx, m.x + 8, m.y + 8, 150, 44, 5);
      ctx.fill();
      ctx.fillStyle = 'rgba(47,111,106,.55)';
      ctx.fillRect(m.x + 16, m.y + 16, 12, 9);
      ctx.fillStyle = 'rgba(217,164,65,.45)';
      ctx.fillRect(m.x + 16, m.y + 33, 12, 9);
      setFont(ctx, 9, 500);
      ctx.fillStyle = '#4a4236';
      ctx.fillText('发达国家（示意）', m.x + 34, m.y + 24);
      ctx.fillText('发展中国家（示意）', m.x + 34, m.y + 41);
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText('发展水平差异（示意，不作政治边界判定）', m.x + 2, m.y - 8);
      cap.textContent = '发达国家多分布在欧洲、北美和大洋洲；发展中国家数量多，主要分布在亚洲、非洲和拉丁美洲。';
    }

    function drawTransport() {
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
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.18)' });
      drawLand(ctx, m.w, m.h, { fill: '#e3d6b8', stroke: 'rgba(105,90,62,.4)' });

      ROUTES.forEach((r, i) => {
        const active = i === routeIndex;
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = active ? 0.95 : 0.35;
        ctx.lineWidth = active ? 2.6 : 1.4;
        ctx.beginPath();
        r.points.forEach(([lon, lat], k) => {
          const p = equirect(lon, lat, m.w, m.h);
          if (k === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
        // 船只：船头朝航行方向，带集装箱、烟囱和尾迹
        const t = (animT * 0.06 + i * 0.3) % 1;
        const seg = Math.min(r.points.length - 2, Math.floor(t * (r.points.length - 1)));
        const p0 = equirect(r.points[seg][0], r.points[seg][1], m.w, m.h);
        const p1 = equirect(r.points[seg + 1][0], r.points[seg + 1][1], m.w, m.h);
        const ft = t * (r.points.length - 1) - seg;
        const x = p0.x + (p1.x - p0.x) * ft;
        const y = p0.y + (p1.y - p0.y) * ft;
        const heading = Math.atan2(p1.y - p0.y, p1.x - p0.x);
        ctx.globalAlpha = active ? 1 : 0.72;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(heading);
        ctx.scale(1.9, 1.9);
        // 尾迹
        ctx.strokeStyle = 'rgba(255,255,255,.75)';
        ctx.lineWidth = 1.1;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(-9, s * 1.5);
          ctx.lineTo(-19, s * 4.5);
          ctx.stroke();
        }
        // 船体
        ctx.fillStyle = active ? r.color : '#8c8272';
        ctx.beginPath();
        ctx.moveTo(10, 0);
        ctx.lineTo(5, 4);
        ctx.lineTo(-8, 4);
        ctx.lineTo(-8, -4);
        ctx.lineTo(5, -4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(40,45,50,.5)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
        // 集装箱
        ctx.fillStyle = 'rgba(255,253,246,.92)';
        ctx.fillRect(-3, -2.6, 5, 5.2);
        ctx.fillStyle = '#d9a441';
        ctx.fillRect(-2.4, -2.2, 2, 2.2);
        ctx.fillStyle = '#c2714f';
        ctx.fillRect(0.2, -2.2, 2, 2.2);
        ctx.fillStyle = '#3f7f78';
        ctx.fillRect(-2.4, 0.2, 2, 2);
        ctx.fillStyle = '#7d8f9c';
        ctx.fillRect(0.2, 0.2, 2, 2);
        // 驾驶楼与烟囱
        ctx.fillStyle = 'rgba(255,253,246,.95)';
        ctx.fillRect(-7.4, -2.4, 2.6, 4.8);
        ctx.fillStyle = '#4a4640';
        ctx.fillRect(-7, -0.9, 1.4, 1.8);
        ctx.restore();
      });
      ctx.globalAlpha = 1;
      // 港口
      const ports: [number, number, string][] = [
        [121, 31, '上海'], [104, 1, '新加坡'], [4, 52, '鹿特丹'], [-118, 34, '洛杉矶'], [55, 25, '迪拜'], [-79, 9, '巴拿马'],
      ];
      for (const [lon, lat, name] of ports) {
        const p = equirect(lon, lat, m.w, m.h);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#fffdf6';
        ctx.fill();
        ctx.strokeStyle = '#3f5b74';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        setFont(ctx, 8, 600);
        ctx.fillStyle = '#2f3f4a';
        ctx.fillText(name, p.x + 5, p.y - 3);
      }
      ctx.restore();
      ctx.fillStyle = 'rgba(255,251,241,.9)';
      roundRectPath(ctx, m.x + 8, m.y + 8, 200, 26, 4);
      ctx.fill();
      setFont(ctx, 9, 600);
      ctx.fillStyle = '#4a4236';
      ctx.fillText(ROUTES[routeIndex].name, m.x + 14, m.y + 24);
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText('世界主要海运航线（示意）', m.x + 2, m.y - 8);
      cap.textContent = ROUTES[routeIndex].d;
    }

    function drawCoop() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const w = Math.max(180, c.w - 28);
      const plateW = Math.min(w * 0.52, 340);
      const plateH = Math.min(c.h - 220, 240);
      const px = (c.w - plateW) / 2;
      const py = 70;
      ctx.fillStyle = 'rgba(47,111,106,.08)';
      roundRectPath(ctx, px, py, plateW, plateH, 16);
      ctx.fill();
      ctx.strokeStyle = 'rgba(47,111,106,.45)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      setFont(ctx, 12, 700);
      ctx.fillStyle = '#2f6f6a';
      ctx.textAlign = 'center';
      ctx.fillText('共同解决', px + plateW / 2, py + 22);
      ctx.textAlign = 'left';

      // 已放入
      placed.forEach((name, i) => {
        const iw = (plateW - 24) / 2;
        const x = px + 12 + (i % 2) * (iw + 4);
        const y = py + 34 + Math.floor(i / 2) * 46;
        ctx.fillStyle = 'rgba(255,253,246,.92)';
        roundRectPath(ctx, x, y, iw - 4, 38, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(47,111,106,.4)';
        ctx.stroke();
        setFont(ctx, 9.5, 600);
        ctx.fillStyle = '#2f5f5a';
        ctx.fillText(name, x + 7, y + 15);
        setFont(ctx, 7.6, 400);
        ctx.fillStyle = '#7a6c58';
        ctx.fillText(ISSUES.find((s) => s.name === name)!.d.slice(0, 16) + '…', x + 7, y + 29);
      });

      // 卡片
      const cardW = Math.min(96, (w - 24 - 12) / 4);
      const cardY = Math.min(c.h - 96, py + plateH + 24);
      ISSUES.forEach((it, i) => {
        if (placed.includes(it.name)) return;
        const x = 14 + i * (cardW + 6);
        const isDrag = dragIssue === it.name;
        const cx = isDrag ? dragPos.x - cardW / 2 : x;
        const cy2 = isDrag ? dragPos.y - 22 : cardY;
        ctx.fillStyle = '#fffdf6';
        roundRectPath(ctx, cx, cy2, cardW, 44, 6);
        ctx.fill();
        ctx.strokeStyle = isDrag ? C.teal : 'rgba(140,115,80,.35)';
        ctx.lineWidth = isDrag ? 2 : 1;
        ctx.stroke();
        setFont(ctx, 10, 600);
        ctx.fillStyle = '#4a4236';
        ctx.textAlign = 'center';
        ctx.fillText(it.name, cx + cardW / 2, cy2 + 20);
        setFont(ctx, 8, 400);
        ctx.fillStyle = '#9a8d7b';
        ctx.fillText('拖到盘子里', cx + cardW / 2, cy2 + 34);
        ctx.textAlign = 'left';
      });
      setFont(ctx, 9, 500);
      ctx.fillStyle = '#8a7c63';
      ctx.fillText(`已放入 ${placed.length} / 4 个议题`, 14, c.h - 18);
      cap.textContent = placed.length ? `已放入 ${placed.length} 个议题：全球性问题需要各国共同应对。` : '把下面的议题卡片拖进「共同解决」盘子里。';
    }

    function draw() {
      if (mode === 'country') drawCountries();
      else if (mode === 'transport') drawTransport();
      else drawCoop();
    }
    c.onFrame = draw;

    c.canvas.addEventListener('pointerup', (ev) => {
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      if (mode === 'country') {
        const m = mapBox();
        if (x < m.x || x > m.x + m.w || y < m.y || y > m.y + m.h) return;
        const lon = ((x - m.x) / m.w) * 360 - 180;
        const lat = 90 - ((y - m.y) / m.h) * 180;
        let hit = COUNTRIES.find((ct) => ct.r[0] && pointInRing(ct.r[0], lon, lat));
        if (!hit) hit = COUNTRIES.filter((ct) => ct.r[0]).sort((a, b) => dist(a) - dist(b))[0];
        function dist(ct: (typeof COUNTRIES)[number]) {
          return Math.hypot(ct.c[0] - lon, ct.c[1] - lat);
        }
        if (hit && dist(hit) < 30) {
          const dev = DEVELOPED.has(hit.n);
          const zh = hit.zh || hit.n;
          read?.set('n', zh);
          read?.set('s', dev ? '发达国家' : '发展中国家');
          read?.set('p', `${hit.c[0].toFixed(0)}°, ${hit.c[1].toFixed(0)}°`);
          toast(stageHost, `${zh}：${dev ? '发达国家' : '发展中国家'}（按综合发展程度概括）`, 2400);
        }
        return;
      }
      if (mode === 'transport') {
        const m = mapBox();
        const lon = ((x - m.x) / m.w) * 360 - 180;
        const lat = 90 - ((y - m.y) / m.h) * 180;
        let bi = -1;
        let bd = 1e9;
        ROUTES.forEach((rt, i) => {
          rt.points.forEach(([plon, plat]) => {
            const d = Math.hypot(plon - lon, lat - plat);
            if (d < bd) {
              bd = d;
              bi = i;
            }
          });
        });
        if (bi >= 0 && bd < 20) {
          routeIndex = bi;
          read?.set('r', ROUTES[bi].name);
          read?.set('d', ROUTES[bi].d);
          draw();
        }
        return;
      }
      if (mode === 'coop') {
        const w = Math.max(180, c.w - 28);
        const plateW = Math.min(w * 0.52, 340);
        const plateH = Math.min(c.h - 220, 240);
        const px = (c.w - plateW) / 2;
        const py = 70;
        if (dragIssue && x > px && x < px + plateW && y > py && y < py + plateH) {
          if (!placed.includes(dragIssue)) placed.push(dragIssue);
          dragIssue = null;
          drawCoop();
        }
        return;
      }
    });

    // 拖动议题
    c.canvas.addEventListener('pointerdown', (ev) => {
      if (mode !== 'coop') return;
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      const w = Math.max(180, c.w - 28);
      const cardW = Math.min(96, (w - 24 - 12) / 4);
      const cardY = Math.min(c.h - 96, 70 + Math.min(c.h - 220, 240) + 24);
      ISSUES.forEach((it, i) => {
        if (placed.includes(it.name)) return;
        const cx = 14 + i * (cardW + 6);
        if (x > cx && x < cx + cardW && y > cardY && y < cardY + 44) {
          dragIssue = it.name;
          dragPos = { x, y };
          c.canvas.setPointerCapture(ev.pointerId);
          drawCoop();
        }
      });
    });
    c.canvas.addEventListener('pointermove', (ev) => {
      if (!dragIssue) return;
      const r = c.canvas.getBoundingClientRect();
      dragPos = { x: ev.clientX - r.left, y: ev.clientY - r.top };
      drawCoop();
    });

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    function renderDeck() {
      body.innerHTML = '';
      if (mode === 'country') {
        read = readout(body, [
          { key: 'n', label: '国家', value: '点地图' },
          { key: 's', label: '发展水平', value: '—' },
          { key: 'p', label: '大致位置', value: '—' },
        ]);
        note(body, '「发达国家／发展中国家」是对综合发展程度的概括，不是对民族或文化的评价。');
      } else if (mode === 'transport') {
        read = readout(body, [
          { key: 'r', label: '当前航线', value: ROUTES[0].name },
          { key: 'd', label: '要点', value: ROUTES[0].d },
        ]);
        const row = el('div', { class: 'chip-row' });
        ROUTES.forEach((rt, i) => {
          const b = el('button', { class: `chip${i === routeIndex ? ' on' : ''}`, type: 'button', text: `航线 ${i + 1}` });
          b.addEventListener('click', () => {
            routeIndex = i;
            renderDeck();
            draw();
          });
          row.appendChild(b);
        });
        body.appendChild(row);
        note(body, '海运运量大、成本低，是国际贸易的主要运输方式；航线为示意。');
      } else {
        read = readout(body, [
          { key: 'n', label: '已放入', value: `${placed.length} / 4` },
          { key: 'd', label: '提示', value: '拖动卡片' },
        ]);
        note(body, '国际合作有助于应对气候变化、贫困、疫病和粮食安全等全球性问题。');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'country', label: '发展差异' },
        { v: 'transport', label: '交通运输' },
        { v: 'coop', label: '国际合作' },
      ],
      value: 'country',
      onChange: (v) => {
        mode = v as typeof mode;
        modeSeen.add(v);
        if (modeSeen.size >= 3) done.country(true);
        renderDeck();
        draw();
      },
    });

    const loop = () => {
      if (mode === 'transport') {
        animT += 0.016;
        drawTransport();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    renderDeck();
    draw();

    return cleanup(() => cancelAnimationFrame(raf), () => c.destroy());
  },
};
