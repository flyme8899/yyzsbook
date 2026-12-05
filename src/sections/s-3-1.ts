import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawLand, drawGraticule, equirect, roundRectPath } from '../core/canvasKit';
import { createStage, globeMesh, textSprite } from '../core/threeKit';
import { LAND } from '../data/world';
import { CONTINENTS, OCEANS, continentAt, inPolygon, oceanAt, type Continent } from '../data/continents';
import type { Section } from '../data/types';
import { note, readout, segmented, taskList } from '../ui/kit';
import { caption, cleanup, toast } from './helpers';

type Showing = 'both' | 'land' | 'ocean';

function paint(giant: number, selected: Continent | null, showing: Showing) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size / 2;
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width;
  const h = canvas.height;
  const sea = showing === 'land' ? '#efe4cd' : showing === 'ocean' ? '#6f9fa3' : C.sea;
  const land = showing === 'ocean' ? '#e7dbc2' : C.land;
  ctx.fillStyle = sea;
  ctx.fillRect(0, 0, w, h);
  // 海洋纹理
  if (showing !== 'land') {
    ctx.fillStyle = 'rgba(255,255,255,.06)';
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.ellipse(Math.random() * w, Math.random() * h, 30 + Math.random() * 60, 8 + Math.random() * 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = land;
  ctx.strokeStyle = 'rgba(105,90,62,.55)';
  ctx.lineWidth = 1.4;
  for (const r of LAND) {
    ctx.beginPath();
    r.forEach(([lon, lat], i) => {
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  if (selected) {
    ctx.save();
    ctx.beginPath();
    selected.mask.forEach(([lon, lat], i) => {
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = 'rgba(217,164,65,.55)';
    for (const r of LAND) {
      ctx.beginPath();
      r.forEach(([lon, lat], i) => {
        const x = ((lon + 180) / 360) * w;
        const y = ((90 - lat) / 180) * h;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = '#b98a2f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    selected.mask.forEach(([lon, lat], i) => {
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  giant = Math.max(giant, 1);
  return tex;
}

export const ch3_1: Section = {
  id: 'ch3-1',
  chapterId: 'ch3',
  kicker: '第三章 · 第一节',
  title: '大洲和大洋',
  page: 44,
  headings: ['海陆分布', '七大洲', '四大洋'],
  intro: '地球表面七分是海洋、三分是陆地。海洋连成一体，陆地被分成几块大的和许多小的。',
  points: [
    { h: '海陆分布', t: '海洋约占 71%，陆地约占 29%，常说「七分海洋、三分陆地」（约数）。海洋连成一体，陆地被分成若干大块。' },
    { h: '七大洲', t: '亚洲、非洲、北美洲、南美洲、南极洲、欧洲、大洋洲；面积由大到小，亚洲最大，大洋洲最小。' },
    { h: '四大洋', t: '太平洋、大西洋、印度洋、北冰洋；太平洋最大最深，北冰洋最小最浅。' },
    { h: '海陆概念', t: '大陆是面积广大的陆地，岛屿是四面环水的陆地，半岛是伸入海洋、三面环水的陆地。' },
  ],
  figure: { slot: 'ch3-1/world-ocean-land', page: 45, caption: '世界海陆分布（七大洲与四大洋）' },
  extend: [
    '人们把地球称为「蓝色星球」，因为从太空看，海洋占了大部分面积；海水约占总水量的 96.5%。',
  ],
  hint: '先让学生在世界地图上用手指「摸」一遍海岸线，再问「哪块陆地最大、哪片海洋最深」，比背名称有效。',
  build(stageHost, deck, side) {
    const done = {
      cont: (_: boolean) => {},
      ocean: (_: boolean) => {},
      puzzle: (_: boolean) => {},
    };
    const contSeen = new Set<string>();
    const oceanSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '在地球上点出三个大洲，读出它们的面积和排名', done: (f) => (done.cont = f) },
        { text: '找到两个大洋，说出哪个最大', done: (f) => (done.ocean = f) },
        { text: '把三个以上大洲拖回正确位置', done: (f) => (done.puzzle = f) },
      ]);
    }
    // 3D 地球
    const threeHost = el('div', { class: 'substage' });
    stageHost.appendChild(threeHost);
    const stage = createStage(threeHost, { fov: 36, dist: 9.2, minDist: 5, maxDist: 14, autoRotate: 0.1 });
    stage.rig.pitch = 0.2;
    const cap = caption(stageHost, '拖动地球，点亮一个大洲或一片大洋，看看它在世界上的位置。');

    const globe = globeMesh(1.9);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 });
    globe.material = mat;
    stage.root.add(globe);
    let showing: Showing = 'both';
    let selected: Continent | null = null;
    let tex = paint(1, null, 'both');
    mat.map = tex;
    mat.needsUpdate = true;

    const info = readout(deck, [
      { key: 'name', label: '点选结果', value: '试试点地球' },
      { key: 'type', label: '类型', value: '大洲 / 大洋' },
      { key: 'data', label: '面积', value: '—' },
    ]);

    const applyTex = () => {
      const old = mat.map;
      tex = paint(1, selected, showing);
      mat.map = tex;
      mat.needsUpdate = true;
      old?.dispose();
    };

    const ray = new THREE.Raycaster();
    const onClick = (ev: PointerEvent) => {
      const r = stage.canvas.getBoundingClientRect();
      const nx = ((ev.clientX - r.left) / r.width) * 2 - 1;
      const ny = -((ev.clientY - r.top) / r.height) * 2 + 1;
      ray.setFromCamera(new THREE.Vector2(nx, ny), stage.camera);
      const hit = ray.intersectObject(globe)[0];
      if (!hit) return;
      const local = globe.worldToLocal(hit.point.clone()).normalize();
      const lat = (Math.asin(local.y) * 180) / Math.PI;
      let lon = (Math.atan2(local.z, -local.x) * 180) / Math.PI - 180;
      while (lon < -180) lon += 360;
      while (lon > 180) lon -= 360;
      const cont = continentAt(lon, lat);
      if (cont) {
        contSeen.add(cont.id);
        if (contSeen.size >= 3) done.cont(true);
        selected = cont;
        applyTex();
        info.set('name', cont.name);
        info.set('type', '大洲');
        info.set('data', `${cont.area} 万 km² · 第 ${cont.rank} 大`);
        cap.set(`${cont.name}：${cont.fact}`);
      } else {
        const oc = oceanAt(lon, lat);
        selected = null;
        applyTex();
        if (oc) {
          const o = OCEANS.find((x) => x.name === oc)!;
          oceanSeen.add(o.name);
          if (oceanSeen.size >= 2) done.ocean(true);
          info.set('name', o.name);
          info.set('type', '大洋');
          info.set('data', `第 ${o.rank} 大`);
          cap.set(`${o.name}：${o.fact}`);
        } else {
          info.set('name', '海洋');
          info.set('type', '大洋');
          info.set('data', '—');
        }
      }
    };
    stage.canvas.addEventListener('pointerup', onClick);

    // 2D 拼世界
    const puzzleHost = el('div', { class: 'substage', style: { display: 'none' } });
    stageHost.appendChild(puzzleHost);
    const c = createCanvas(puzzleHost);
    const orders = CONTINENTS.map((x) => x.id).sort(() => Math.random() - 0.5);
    let dragId: string | null = null;
    let dragPos = { x: 0, y: 0 };
    const placed = new Set<string>();
    let finished = false;

    const puzzleCap = el('div', { class: 'stage-caption', text: '把打乱的大洲拖回大致位置；全部归位后，点和海都可以点读。' });
    puzzleHost.appendChild(puzzleCap);

    function layout() {
      const mapH = c.h * 0.52;
      const mapW = Math.min(c.w - 28, mapH * 2);
      const map = { x: (c.w - mapW) / 2, y: 44, w: mapW, h: mapH };
      const trayY = map.y + map.h + 14;
      const cardH = Math.min(58, c.h - trayY - 96);
      const cardW = Math.min(76, (c.w - 24 - 6 * 6) / 7);
      return { map, trayY, cardW, cardH };
    }

    function drawPuzzle() {
      const { map, trayY, cardW, cardH } = layout();
      c.clear('#f6eedd');
      const ctx = c.ctx;
      // 海洋
      ctx.fillStyle = showing === 'land' ? '#efe4cd' : '#cfe0dc';
      roundRectPath(ctx, map.x, map.y, map.w, map.h, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(120,100,70,.35)';
      ctx.stroke();
      ctx.save();
      ctx.translate(map.x, map.y);
      ctx.beginPath();
      roundRectPath(ctx, 0, 0, map.w, map.h, 8);
      ctx.clip();
      ctx.fillStyle = showing === 'land' ? '#efe4cd' : '#cfe0dc';
      ctx.fillRect(0, 0, map.w, map.h);
      drawGraticule(ctx, map.w, map.h, { step: 30, color: 'rgba(120,135,130,.18)', emphasis: [0, 23.5, -23.5, 66.5, -66.5] });
      drawLand(ctx, map.w, map.h, { fill: showing === 'ocean' ? '#e7dbc2' : C.land, stroke: 'rgba(105,90,62,.5)' });
      // 已放置
      for (const cont of CONTINENTS) {
        if (!placed.has(cont.id)) continue;
        ctx.save();
        ctx.beginPath();
        cont.mask.forEach(([lon, lat], i) => {
          const p = equirect(lon, lat, map.w, map.h);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.fillStyle = 'rgba(217,164,65,.32)';
        ctx.fill();
        ctx.strokeStyle = '#b98a2f';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        const cx = cont.mask.reduce((s, p) => s + p[0], 0) / cont.mask.length;
        const cy = cont.mask.reduce((s, p) => s + p[1], 0) / cont.mask.length;
        const pp = equirect(cx, cy, map.w, map.h);
        ctx.fillStyle = '#7a5a1e';
        ctx.font = '600 10.5px "PingFang SC","Microsoft YaHei",sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(cont.name, pp.x, pp.y);
        ctx.restore();
      }
      // 空位
      if (!finished) {
        for (const cont of CONTINENTS) {
          if (placed.has(cont.id)) continue;
          const cx = cont.mask.reduce((s, p) => s + p[0], 0) / cont.mask.length;
          const cy = cont.mask.reduce((s, p) => s + p[1], 0) / cont.mask.length;
          const pp = equirect(cx, cy, map.w, map.h);
          ctx.strokeStyle = 'rgba(150,125,85,.45)';
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(pp.x, pp.y, 16, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      ctx.restore();

      // 托盘
      let x = 14;
      let y = trayY;
      for (const id of orders) {
        if (placed.has(id) && !dragId) continue;
        const cont = CONTINENTS.find((x2) => x2.id === id)!;
        if (placed.has(id)) continue;
        if (x + cardW > c.w - 12) {
          x = 14;
          y += cardH + 6;
        }
        const isDrag = dragId === id;
        const bx = isDrag ? dragPos.x - cardW / 2 : x;
        const by = isDrag ? dragPos.y - cardH / 2 : y;
        ctx.fillStyle = isDrag ? '#fffdf6' : 'rgba(255,253,246,.9)';
        roundRectPath(ctx, bx, by, cardW, cardH, 6);
        ctx.fill();
        ctx.strokeStyle = isDrag ? C.teal : 'rgba(140,115,80,.4)';
        ctx.lineWidth = isDrag ? 2 : 1;
        ctx.stroke();
        // 小色块
        ctx.fillStyle = `#${cont.color.toString(16).padStart(6, '0')}`;
        roundRectPath(ctx, bx + 6, by + 6, cardW - 12, cardH * 0.34, 3);
        ctx.fill();
        ctx.fillStyle = '#4a4236';
        ctx.font = '600 10.5px "PingFang SC","Microsoft YaHei",sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(cont.name, bx + cardW / 2, by + cardH - 10);
        x += cardW + 6;
      }

      if (finished) {
        ctx.fillStyle = 'rgba(47,111,106,.9)';
        roundRectPath(ctx, map.x + 10, map.y + map.h - 30, 132, 22, 5);
        ctx.fill();
        ctx.fillStyle = '#fffdf6';
        ctx.font = '600 10.5px "PingFang SC","Microsoft YaHei",sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('已全部归位 · 点图读名称', map.x + 76, map.y + map.h - 15);
      }
    }
    c.onFrame = drawPuzzle;

    c.canvas.addEventListener('pointerdown', (ev) => {
      const rect = c.canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const { trayY, cardW, cardH } = layout();
      let cx = 14;
      let cy = trayY;
      for (const id of orders) {
        if (placed.has(id)) continue;
        if (cx + cardW > c.w - 12) {
          cx = 14;
          cy += cardH + 6;
        }
        if (x >= cx && x <= cx + cardW && y >= cy && y <= cy + cardH) {
          dragId = id;
          dragPos = { x, y };
          c.canvas.setPointerCapture(ev.pointerId);
          drawPuzzle();
          return;
        }
        cx += cardW + 6;
      }
    });
    c.canvas.addEventListener('pointermove', (ev) => {
      if (!dragId) return;
      const rect = c.canvas.getBoundingClientRect();
      dragPos = { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
      drawPuzzle();
    });
    c.canvas.addEventListener('pointerup', (ev) => {
      if (!dragId) {
        if (finished) {
          const rect = c.canvas.getBoundingClientRect();
          const { map } = layout();
          const x = ev.clientX - rect.left;
          const y = ev.clientY - rect.top;
          if (x > map.x && x < map.x + map.w && y > map.y && y < map.y + map.h) {
            const lon = ((x - map.x) / map.w) * 360 - 180;
            const lat = 90 - ((y - map.y) / map.h) * 180;
            const cont = continentAt(lon, lat);
            if (cont) toast(puzzleHost, cont.name, 1400);
            else {
              const oc = oceanAt(lon, lat);
              if (oc) toast(puzzleHost, oc, 1400);
            }
          }
        }
        return;
      }
      const rect = c.canvas.getBoundingClientRect();
      const { map } = layout();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const cont = CONTINENTS.find((k) => k.id === dragId)!;
      const cx = cont.mask.reduce((s, p) => s + p[0], 0) / cont.mask.length;
      const cy = cont.mask.reduce((s, p) => s + p[1], 0) / cont.mask.length;
      const pp = equirect(cx, cy, map.w, map.h);
      const tx = map.x + pp.x;
      const ty = map.y + pp.y;
      const inside = x > map.x && x < map.x + map.w && y > map.y && y < map.y + map.h;
      if (inside && Math.hypot(x - tx, y - ty) < 55) {
        placed.add(dragId);
        if (placed.size >= 3) done.puzzle(true);
        if (placed.size === CONTINENTS.length) {
          finished = true;
          puzzleCap.textContent = '七大洲都归位了！现在点图上任意位置，读出大洲或大洋的名称。';
        } else {
          puzzleCap.textContent = `${cont.name} 归位，还剩 ${CONTINENTS.length - placed.size} 个大洲。`;
        }
      }
      dragId = null;
      drawPuzzle();
    });

    // 控制台
    segmented(deck, {
      options: [
        { v: 'globe', label: '3D 地球' },
        { v: 'puzzle', label: '拼世界' },
      ],
      value: 'globe',
      onChange: (v) => {
        const isGlobe = v === 'globe';
        threeHost.style.display = isGlobe ? '' : 'none';
        puzzleHost.style.display = isGlobe ? 'none' : '';
        cap.style.display = isGlobe ? '' : 'none';
        if (!isGlobe) {
          c.resize();
          drawPuzzle();
        }
      },
    });

    const row = el('div', { class: 'chip-row' });
    for (const [k, label] of [
      ['both', '海陆一起'],
      ['land', '只看陆地'],
      ['ocean', '只看海洋'],
    ] as [Showing, string][]) {
      const b = el('button', { class: `chip${k === 'both' ? ' on' : ''}`, type: 'button', text: label });
      b.addEventListener('click', () => {
        showing = k;
        row.querySelectorAll('.chip').forEach((n) => n.classList.remove('on'));
        b.classList.add('on');
        applyTex();
        drawPuzzle();
      });
      row.appendChild(b);
    }
    deck.appendChild(row);
    note(deck, '海陆比例是约数；大洲范围与面积用于示意，边界不作判定。');

    return cleanup(
      () => stage.canvas.removeEventListener('pointerup', onClick),
      () => stage.dispose(),
      () => c.destroy(),
    );
  },
};
