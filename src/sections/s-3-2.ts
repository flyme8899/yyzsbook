import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, invEquirect, roundRectPath } from '../core/canvasKit';
import { createStage, matte, textSprite } from '../core/threeKit';
import type { Section } from '../data/types';
import { note, readout, segmented } from '../ui/kit';
import { caption, cleanup, pick, setFont, toast } from './helpers';

const LANDFORMS = [
  { key: '山地', h: '海拔较高（多在 500 米以上），峰峦起伏、坡度较陡，相对高度大。', ex: '喜马拉雅山脉、落基山脉' },
  { key: '高原', h: '海拔较高（多在 500 米以上），顶面较平坦，边缘陡峻，面积广大。', ex: '青藏高原、巴西高原' },
  { key: '丘陵', h: '海拔较低（一般在 500 米以下），起伏和缓，坡度和缓。', ex: '东南丘陵' },
  { key: '平原', h: '海拔很低（一般在 200 米以下），地面平坦广阔。', ex: '亚马孙平原、东北平原' },
  { key: '盆地', h: '四周高、中间低，周围常有山地或高原环绕。', ex: '四川盆地、刚果盆地' },
];

const SEA = [
  { name: '大陆架', depth: -180, d: '大陆向海洋自然延伸的部分，水深一般不超过 200 米，渔业资源丰富。' },
  { name: '大陆坡', depth: -1600, d: '大陆架外缘坡度明显变陡的斜坡。' },
  { name: '海沟', depth: -8800, d: '海底狭长而深凹的凹地，是海洋最深的地方。' },
  { name: '洋盆', depth: -4600, d: '海洋底部广阔的盆地，地形相对平坦。' },
  { name: '洋中脊', depth: -2600, d: '大洋中部绵延的海底山脉，板块在这里张裂。' },
];

export const ch3_2: Section = {
  id: 'ch3-2',
  chapterId: 'ch3',
  kicker: '第三章 · 第二节',
  title: '世界的地形',
  page: 52,
  headings: ['陆地地形', '海底地形'],
  intro: '陆地上有高山、高原、丘陵、平原和盆地；海面之下，也有大陆架、大陆坡、海沟、洋盆和洋中脊。',
  points: [
    { h: '高低起伏', t: '地球表面高低起伏很大：珠穆朗玛峰海拔 8848.86 米，马里亚纳海沟最深处超过 11000 米。' },
    { h: '五种陆地地形', t: '山地、高原、丘陵、平原、盆地，形态不同，分布也不同。' },
    { h: '山脉呈带状', t: '许多高大山脉呈带状延伸，如喜马拉雅山脉、阿尔卑斯山脉、落基山脉、安第斯山脉。' },
    { h: '世界之最', t: '青藏高原是海拔最高的大高原，巴西高原是面积最大的高原，亚马孙平原是面积最大的平原。' },
    { h: '海底地形', t: '从海岸到大洋中部，依次出现大陆架、大陆坡、海沟、洋盆、洋中脊等。' },
  ],
  figure: { slot: 'ch3-2/world-relief', page: 53, caption: '世界地形图（分层设色）与主要山脉、高原、平原' },
  extend: [
    '2020 年，中国与尼泊尔共同宣布珠穆朗玛峰最新高程为 8848.86 米（课本多用 8844.43 米或 8848.86 米，以教材版本为准）。',
    '「奋斗者」号载人潜水器 2020 年在马里亚纳海沟坐底 10909 米，这是课本之后的新进展。',
  ],
  hint: '把「山高」和「海深」放在同一张剖面上：从珠峰顶到海沟底，落差接近 20 千米。',
  build(stageHost, deck) {
    const threeHost = el('div', { class: 'substage' });
    stageHost.appendChild(threeHost);
    const stage = createStage(threeHost, { fov: 40, dist: 22.5, minDist: 12, maxDist: 34, autoRotate: 0.06 });
    stage.rig.pitch = 0.3;
    const cap = caption(stageHost, '点一座地形模型：看看它的形态特征，再对照课本的五种陆地地形。');

    const pickables: THREE.Object3D[] = [];
    const groups: { key: string; g: THREE.Group; label: THREE.Sprite }[] = [];

    const defs: { key: string; build: (g: THREE.Group) => void }[] = [
      { key: '山地', build: buildMountains },
      { key: '高原', build: buildPlateau },
      { key: '丘陵', build: buildHills },
      { key: '平原', build: buildPlain },
      { key: '盆地', build: buildBasin },
    ];
    defs.forEach((d, i) => {
      const g = new THREE.Group();
      d.build(g);
      g.position.x = -6 + i * 3;
      stage.root.add(g);
      const lb = textSprite(d.key, { size: 0.52, bg: 'rgba(255,252,243,.92)', color: '#4a4236' });
      lb.position.set(-6 + i * 3, [2.95, 2.15, 1.35, 1.2, 1.62][i], 0);
      stage.root.add(lb);
      groups.push({ key: d.key, g, label: lb });
      g.traverse((o) => {
        if ((o as THREE.Mesh).isMesh) {
          o.userData.pick = d.key;
          pickables.push(o);
        }
      });
    });

    const base = new THREE.Mesh(new THREE.BoxGeometry(17, 0.25, 4.4), matte(0xe6d9bd));
    base.position.y = -0.12;
    stage.root.add(base);

    // 世界地形图
    const mapHost = el('div', { class: 'substage', style: { display: 'none' } });
    stageHost.appendChild(mapHost);
    const mc = createCanvas(mapHost);
    const mapCap = el('div', { class: 'stage-caption', text: '分层设色：绿色低、黄色较高、褐色最高。点一处山脉或平原。' });
    mapHost.appendChild(mapCap);

    const RELIEF = [
      { name: '喜马拉雅山脉', lon: 84, lat: 29, type: '山脉', d: '世界最高的山脉，主峰珠穆朗玛峰 8848.86 米。', color: '#8a5a3f' },
      { name: '青藏高原', lon: 88, lat: 33, type: '高原', d: '世界海拔最高的大高原，被称为「世界屋脊」。', color: '#a9714f' },
      { name: '阿尔卑斯山脉', lon: 10, lat: 46, type: '山脉', d: '欧洲南部的年轻褶皱山脉，山峰陡峻。', color: '#8a5a3f' },
      { name: '落基山脉', lon: -113, lat: 45, type: '山脉', d: '北美洲西部高大的山脉，呈西北—东南走向。', color: '#8a5a3f' },
      { name: '安第斯山脉', lon: -70, lat: -20, type: '山脉', d: '世界最长的山脉，纵贯南美洲西部。', color: '#8a5a3f' },
      { name: '亚马孙平原', lon: -62, lat: -4, type: '平原', d: '世界面积最大的平原，地势低平，热带雨林广布。', color: '#6f8a5e' },
      { name: '巴西高原', lon: -50, lat: -12, type: '高原', d: '世界面积最大的高原，地势起伏和缓。', color: '#b08a5e' },
      { name: '东欧平原', lon: 40, lat: 55, type: '平原', d: '欧洲东部广阔的平原，地势低平。', color: '#6f8a5e' },
    ];

    function drawMap() {
      mc.clear('#f6eedd');
      const ctx = mc.ctx;
      const w = Math.max(120, mc.w - 24);
      const h = Math.min(Math.max(120, mc.h - 120), w / 2);
      const x0 = 12;
      const y0 = 46;
      ctx.save();
      ctx.fillStyle = '#cfe0dc';
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, x0, y0, w, h, 8);
      ctx.clip();
      ctx.translate(x0, y0);
      drawGraticule(ctx, w, h, { step: 30, color: 'rgba(120,135,130,.18)' });
      drawLand(ctx, w, h, { fill: '#cbd6a9', stroke: 'rgba(105,90,62,.4)' });
      // 高程晕染
      for (const r of RELIEF) {
        const p = equirect(r.lon, r.lat, w, h);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r.type === '山脉' ? 40 : 55);
        g.addColorStop(0, `${r.color}cc`);
        g.addColorStop(1, `${r.color}00`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, r.type === '山脉' ? 42 : 55, r.type === '山脉' ? 16 : 34, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // 标注
      for (const r of RELIEF) {
        const p = equirect(r.lon, r.lat, w, h);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fffdf6';
        ctx.fill();
        ctx.strokeStyle = '#8a5a3f';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        setFont(ctx, 9, 600);
        ctx.fillStyle = '#4a3b2c';
        ctx.textAlign = 'center';
        ctx.fillText(r.name, p.x, p.y - 9);
      }
      ctx.restore();

      // 图例
      const lx = 12;
      const ly = y0 + h + 10;
      const items: [string, string][] = [
        ['#cbd6a9', '平原、低地'],
        ['#d9c58e', '丘陵、高原'],
        ['#a9714f', '高山、高原'],
        ['#cfe0dc', '海洋'],
      ];
      ctx.fillStyle = 'rgba(255,251,241,.9)';
      roundRectPath(ctx, lx, ly, w, 34, 6);
      ctx.fill();
      items.forEach(([col, t], i) => {
        const ix = lx + 10 + i * (w / 4);
        ctx.fillStyle = col;
        ctx.fillRect(ix, ly + 10, 12, 9);
        setFont(ctx, 9, 500);
        ctx.fillStyle = '#5b5142';
        ctx.fillText(t, ix + 17, ly + 18);
      });
      ctx.fillStyle = '#8a7c63';
      setFont(ctx, 9, 500);
      ctx.fillText('分层设色为示意，坡度与高度经过夸张', lx + 4, ly + 32);
    }
    mc.onFrame = drawMap;

    // 海底地形剖面
    const seaHost = el('div', { class: 'substage', style: { display: 'none' } });
    stageHost.appendChild(seaHost);
    const sc = createCanvas(seaHost);
    const seaCap = el('div', { class: 'stage-caption', text: '点选海底地形部位，或拖动小潜艇下潜，读出深度。' });
    seaHost.appendChild(seaCap);
    let diver = 0.5;
    let seaSel = 2;

    function drawSea() {
      sc.clear('#f6eedd');
      const ctx = sc.ctx;
      const w = Math.max(120, sc.w - 24);
      const h = Math.min(Math.max(120, sc.h - 140), 300);
      const x0 = 12;
      const y0 = 54;
      const maxDepth = 11000;
      const Y = (d: number) => y0 + (Math.abs(d) / maxDepth) * h;
      const X = (t: number) => x0 + t * w;

      // 海水
      const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
      g.addColorStop(0, '#bcd7d9');
      g.addColorStop(0.5, '#7fa9ab');
      g.addColorStop(1, '#3f6272');
      ctx.fillStyle = g;
      roundRectPath(ctx, x0, y0, w, h, 6);
      ctx.fill();

      // 剖面折线
      const pts: [number, number][] = [
        [0, -80],
        [0.12, -160],
        [0.18, -220],
        [0.24, -1500],
        [0.33, -2600],
        [0.38, -7600],
        [0.43, -9200],
        [0.47, -8600],
        [0.52, -4800],
        [0.62, -4400],
        [0.7, -3000],
        [0.74, -2300],
        [0.8, -3200],
        [0.88, -4600],
        [1, -4800],
      ];
      ctx.beginPath();
      ctx.moveTo(X(0), Y(0));
      pts.forEach(([t, d]) => ctx.lineTo(X(t), Y(d)));
      ctx.lineTo(X(1), Y(0));
      ctx.closePath();
      ctx.fillStyle = '#c9b18c';
      ctx.fill();
      ctx.strokeStyle = '#8a6a45';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      pts.forEach(([t, d], i) => (i === 0 ? ctx.moveTo(X(t), Y(d)) : ctx.lineTo(X(t), Y(d))));
      ctx.stroke();

      // 深度刻度
      ctx.strokeStyle = 'rgba(255,255,255,.18)';
      setFont(ctx, 8.5, 500);
      ctx.fillStyle = 'rgba(255,255,255,.8)';
      for (let d = 0; d <= 10000; d += 2000) {
        ctx.beginPath();
        ctx.moveTo(x0, Y(d));
        ctx.lineTo(x0 + w, Y(d));
        ctx.stroke();
        ctx.fillText(`${d}m`, x0 + 4, Y(d) - 3);
      }

      // 部位标记
      const zones = [
        { t: 0.1, d: -120, name: '大陆架' },
        { t: 0.26, d: -1800, name: '大陆坡' },
        { t: 0.42, d: -8200, name: '海沟' },
        { t: 0.56, d: -4300, name: '洋盆' },
        { t: 0.74, d: -2500, name: '洋中脊' },
      ];
      zones.forEach((z, i) => {
        const px = X(z.t);
        const py = Y(z.d);
        ctx.beginPath();
        ctx.arc(px, py, i === seaSel ? 7 : 5, 0, Math.PI * 2);
        ctx.fillStyle = i === seaSel ? '#d9a441' : 'rgba(255,253,246,.85)';
        ctx.fill();
        ctx.strokeStyle = '#8a5a3f';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        setFont(ctx, 9.5, 600);
        ctx.fillStyle = '#fffdf6';
        ctx.strokeStyle = 'rgba(40,50,55,.45)';
        ctx.lineWidth = 3;
        ctx.textAlign = 'center';
        ctx.strokeText(z.name, px, py - 12);
        ctx.fillText(z.name, px, py - 12);
      });

      // 潜艇
      const dx = X(diver);
      const dy = Y(-diver * 10000 + 300);
      ctx.save();
      ctx.translate(dx, dy);
      ctx.fillStyle = '#d9a441';
      roundRectPath(ctx, -14, -6, 28, 12, 6);
      ctx.fill();
      ctx.fillStyle = '#8a6a22';
      ctx.fillRect(-3, -10, 6, 5);
      ctx.fillStyle = 'rgba(255,253,246,.85)';
      ctx.beginPath();
      ctx.arc(7, 0, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      setFont(ctx, 9, 700);
      ctx.fillStyle = '#fffdf6';
      ctx.textAlign = 'left';
      ctx.fillText(`潜深 ${Math.round(diver * 10000)} m`, Math.min(dx + 18, x0 + w - 80), Math.max(dy - 10, y0 + 12));

      // 珠峰对比
      ctx.fillStyle = 'rgba(255,253,246,.85)';
      setFont(ctx, 9.5, 600);
      ctx.fillText('← 珠穆朗玛峰 8848.86 m（陆上最高）', x0 + 8, y0 + h - 10);
      ctx.textAlign = 'left';

      seaCap.textContent = `最深的海沟超过 11000 米，比珠峰的高度还多出约 2 千米。当前：${Math.round(diver * 10000)} 米。`;
      const z = zones[seaSel];
      if (z) {
        const rec = SEA.find((s) => s.name === z.name);
        if (rec) seaInfo?.set('z', `${rec.name}：${rec.d}`);
      }
    }
    sc.onFrame = drawSea;
    let seaInfo: ReturnType<typeof readout> | null = null;

    sc.canvas.addEventListener('pointerup', (ev) => {
      const r = sc.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      const w = Math.max(120, sc.w - 24);
      const h = Math.min(Math.max(120, sc.h - 140), 300);
      const x0 = 12;
      const y0 = 54;
      const zones = [
        { t: 0.1, d: -120, name: '大陆架' },
        { t: 0.26, d: -1800, name: '大陆坡' },
        { t: 0.42, d: -8200, name: '海沟' },
        { t: 0.56, d: -4300, name: '洋盆' },
        { t: 0.74, d: -2500, name: '洋中脊' },
      ];
      zones.forEach((z, i) => {
        const px = x0 + z.t * w;
        const py = y0 + (Math.abs(z.d) / 11000) * h;
        if (Math.hypot(x - px, y - py) < 22) {
          seaSel = i;
          const rec = SEA.find((s) => s.name === z.name)!;
          seaInfo?.set('z', `${rec.name}：${rec.d}`);
          seaCap.textContent = rec.d;
          drawSea();
        }
      });
    });

    // 控制台
    let mode = 'land';
    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    const info = readout(body, [{ key: 'f', label: '陆地地形', value: '点一座模型' }]);

    const onTap = (ev: PointerEvent) => {
      const key = pick(stage, ev, pickables);
      if (!key) return;
      const f = LANDFORMS.find((x) => x.key === key);
      if (f) {
        info.set('f', `${f.key}：${f.h} 例：${f.ex}`);
        cap.set(`${f.key}：${f.h}`);
        groups.forEach((g) => (g.label.material.opacity = g.key === key ? 1 : 0.4));
        toast(stageHost, f.key, 900);
      }
    };
    stage.canvas.addEventListener('pointerup', onTap);

    segmented(modeRow, {
      options: [
        { v: 'land', label: '陆地地形' },
        { v: 'map', label: '世界地形图' },
        { v: 'sea', label: '海底地形' },
      ],
      value: 'land',
      onChange: (v) => {
        mode = v;
        threeHost.style.display = v === 'land' ? '' : 'none';
        mapHost.style.display = v === 'map' ? '' : 'none';
        seaHost.style.display = v === 'sea' ? '' : 'none';
        body.innerHTML = '';
        if (v === 'land') {
          readout(body, [{ key: 'f', label: '陆地地形', value: '点一座模型' }]);
          note(body, '五种地形按海拔和起伏区分：山地、高原、丘陵、平原、盆地。');
        } else if (v === 'map') {
          readout(body, [
            { key: 'hi', label: '最高', value: '珠峰 8848.86 m' },
            { key: 'lo', label: '最深', value: '马里亚纳海沟 >11000 m' },
          ]);
          const row = el('div', { class: 'chip-row' });
          for (const r of RELIEF.slice(0, 6)) {
            const b = el('button', { class: 'chip', type: 'button', text: r.name });
            b.addEventListener('click', () => toast(mapHost, `${r.name} · ${r.d}`, 2600));
            row.appendChild(b);
          }
          body.appendChild(row);
          note(body, '底图为原创分层设色示意，山脉位置与课本一致；点小圆点读名称。');
        } else {
          seaInfo = readout(body, [{ key: 'z', label: '海底部位', value: SEA[0].name }]);
          const row = el('div', { class: 'chip-row' });
          for (const s of SEA) {
            const b = el('button', { class: 'chip', type: 'button', text: s.name });
            b.addEventListener('click', () => {
              seaSel = SEA.indexOf(s);
              seaInfo?.set('z', `${s.name}：${s.d} 米`);
              seaCap.textContent = s.d;
              drawSea();
            });
            row.appendChild(b);
          }
          body.appendChild(row);
          note(body, '拖动小潜艇可以下潜；剖面为示意，不是真实测深数据。');
        }
        if (v === 'map') drawMap();
        if (v === 'sea') drawSea();
      },
    });

    // 潜艇拖动
    let diving = false;
    sc.canvas.addEventListener('pointerdown', (ev) => {
      const r = sc.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      const w = Math.max(120, sc.w - 24);
      const h = Math.min(Math.max(120, sc.h - 140), 300);
      const dx = 12 + diver * w;
      const dy = 54 + ((diver * 10000 - 300) / 11000) * h;
      if (Math.hypot(x - dx, y - dy) < 30) diving = true;
    });
    sc.canvas.addEventListener('pointermove', (ev) => {
      if (!diving) return;
      const r = sc.canvas.getBoundingClientRect();
      const h = Math.min(Math.max(120, sc.h - 140), 300);
      const y = ev.clientY - r.top - 54;
      diver = Math.max(0.02, Math.min(1, y / h));
      drawSea();
    });
    sc.canvas.addEventListener('pointerup', () => (diving = false));

    return cleanup(
      () => stage.canvas.removeEventListener('pointerup', onTap),
      () => stage.dispose(),
      () => mc.destroy(),
      () => sc.destroy(),
    );
  },
};

/* ---------- 五种地形的低多边形模型 ---------- */
function buildMountains(g: THREE.Group) {
  const peaks = [
    { x: -0.7, h: 2.0, r: 0.85, c: 0x9a8d76 },
    { x: 0.15, h: 2.5, r: 1.0, c: 0x8d8069 },
    { x: 0.95, h: 1.7, r: 0.8, c: 0xa2957e },
  ];
  for (const p of peaks) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(p.r, p.h, 7), matte(p.c));
    m.position.set(p.x, p.h / 2 - 0.1, 0);
    m.castShadow = true;
    g.add(m);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(p.r * 0.34, p.h * 0.32, 7), matte(0xf2f2ea));
    cap.position.set(p.x, p.h * 0.83, 0);
    g.add(cap);
  }
}

function buildPlateau(g: THREE.Group) {
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 1.5, 7), matte(0xb08a5e));
  body.position.y = 0.65;
  body.castShadow = true;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.12, 7), matte(0xc9b07f));
  top.position.y = 1.44;
  g.add(body, top);
}

function buildHills(g: THREE.Group) {
  for (let i = 0; i < 5; i++) {
    const h = 0.5 + Math.random() * 0.5;
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.55 + Math.random() * 0.2, 10, 7), matte(0x9bb081));
    m.scale.y = h;
    m.position.set(-1.1 + i * 0.55, h * 0.28, Math.sin(i) * 0.3);
    m.castShadow = true;
    g.add(m);
  }
}

function buildPlain(g: THREE.Group) {
  const ground = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 2.4), matte(0xa9bd8b));
  ground.position.y = 0.08;
  ground.receiveShadow = true;
  g.add(ground);
  for (let i = 0; i < 7; i++) {
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.26, 5), matte(0x7f9a6a));
    t.position.set(-1.3 + i * 0.42, 0.28, (i % 2 ? 0.5 : -0.4));
    g.add(t);
  }
}

function buildBasin(g: THREE.Group) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.42, 6, 9), matte(0x9b9078));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.5;
  ring.scale.z = 0.8;
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.12, 16), matte(0xa9bd8b));
  floor.position.y = 0.12;
  g.add(ring, floor);
}
