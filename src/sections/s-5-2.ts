import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { createStage, lowPolyTree, matte, textSprite } from '../core/threeKit';
import type { Section } from '../data/types';
import { note, readout, segmented } from '../ui/kit';
import { caption, cleanup, pick } from './helpers';

export const ch5_2: Section = {
  id: 'ch5-2',
  chapterId: 'ch5',
  kicker: '第五章 · 第二节',
  title: '城镇与乡村',
  page: 98,
  headings: ['乡村景观与城镇景观', '城乡的变化与联系'],
  intro: '同样一块土地，可以是农田环绕的村庄，也可以是高楼林立的城镇。景观的差别，来自人们生产生活方式的不同。',
  points: [
    { h: '乡村', t: '人口较少，多与农业生产相关，房屋密度较低，商业和公共服务相对较少，周围常有农田，自然风貌保留较多。' },
    { h: '城镇', t: '人口较多，多与工业、服务业相关，建筑更高更密，商业和公共服务更集中。' },
    { h: '选址', t: '聚落的形成常考虑水源、地形、交通、资源等条件；河流沿岸、平原和交通便利处更容易发展。' },
    { h: '联系', t: '城乡之间有人口、产品、信息的流动；城镇化过程中也会出现交通、住房、环境等问题，需要合理规划。' },
  ],
  figure: { slot: 'ch5-2/village-city', page: 99, caption: '乡村景观与城镇景观对比' },
  extend: ['我国常住人口城镇化率 2023 年约 66%，不同地区差异较大（更新数据，非课本原文）。'],
  hint: '让学生对比两张照片里的「房子高度、道路密度、土地利用」，再归纳乡村与城镇的差别。',
  build(stageHost, deck) {
    const stage = createStage(stageHost, { fov: 38, dist: 19, minDist: 12, maxDist: 34, autoRotate: 0.03 });
    stage.rig.pitch = 0.5;
    stage.rig.yaw = 0.28;
    stage.rig.target.set(-2.2, 0, 0);
    const cap = caption(stageHost, '切换乡村与城镇：同一块土地上，房子、道路和用地都变了。');

    // 地形
    const ground = new THREE.Mesh(new THREE.BoxGeometry(26, 0.4, 20), matte(0xa9bd8b));
    ground.position.y = -0.2;
    ground.receiveShadow = true;
    stage.root.add(ground);

    const river = new THREE.Mesh(new THREE.BoxGeometry(26, 0.06, 2.2), new THREE.MeshStandardMaterial({ color: 0x8fb6b8, roughness: 0.3 }));
    river.position.set(0, 0.02, 4.4);
    stage.root.add(river);
    const bank = new THREE.Mesh(new THREE.BoxGeometry(26, 0.1, 0.3), matte(0xd9c9a6));
    bank.position.set(0, 0.04, 3.2);
    stage.root.add(bank);
    const road = new THREE.Mesh(new THREE.BoxGeometry(26, 0.05, 1.1), matte(0xe6d9bd));
    road.position.set(0, 0.03, 1.6);
    stage.root.add(road);

    // 乡村
    const village = new THREE.Group();
    stage.root.add(village);
    const vHousePos: [number, number][] = [
      [-6.0, -2.4],
      [-4.3, -3.6],
      [-2.2, -2.0],
      [-5.2, -0.6],
    ];
    for (const [x, z] of vHousePos) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.8, 0.9), matte(0xefe2c9));
      body.position.y = 0.4;
      body.castShadow = true;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.86, 0.6, 4), matte(0xa8674f));
      roof.position.y = 1.05;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      g.add(body, roof);
      g.position.set(x, 0, z);
      village.add(g);
    }
    // 农田
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.05, 1.4), matte(i % 2 ? 0xc9cf8e : 0xb3c39a));
      f.position.set(-6.4 + (i % 2) * 2.7, 0.03, -6 + Math.floor(i / 2) * 1.7);
      village.add(f);
    }
    for (let i = 0; i < 6; i++) {
      const t = lowPolyTree(0.75 + (i % 3) * 0.15, 0x6d8659);
      t.position.set(-7.4 + i * 0.9, 0, -4.6 + Math.sin(i) * 0.5);
      village.add(t);
    }

    // 城镇
    const city = new THREE.Group();
    stage.root.add(city);
    const buildings: [number, number, number][] = [
      [-6.2, -2.6, 3.0],
      [-4.2, -3.4, 2.2],
      [-2.0, -2.2, 3.6],
      [-5.6, -0.4, 1.8],
      [-0.4, -3.4, 2.8],
      [1.4, -2.4, 2.0],
    ];
    buildings.forEach(([x, z, height], i) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(1.3, height, 1.2), matte(i % 3 === 0 ? 0xd9cdb4 : i % 3 === 1 ? 0xcbbda4 : 0xe2d6bd));
      b.position.set(x, height / 2, z);
      b.castShadow = true;
      city.add(b);
      // 窗
      const winMat = new THREE.MeshStandardMaterial({ color: 0x8fb3b5, emissive: 0x2a3a3a, emissiveIntensity: 0.2 });
      for (let r = 0; r < Math.floor(height / 0.55); r++) {
        for (let cwin = 0; cwin < 2; cwin++) {
          const w = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.03), winMat);
          w.position.set(x - 0.28 + cwin * 0.56, 0.5 + r * 0.55, z + 0.61);
          city.add(w);
        }
      }
    });
    const plaza = new THREE.Mesh(new THREE.BoxGeometry(6, 0.06, 3), matte(0xe6d9c0));
    plaza.position.set(0.6, 0.03, -4.6);
    city.add(plaza);
    const shop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 1.4), matte(0xd9a441));
    shop.position.set(3.4, 0.45, -3.6);
    shop.castShadow = true;
    city.add(shop);

    // 选址标记
    const sites = [
      { name: '甲地', x: -3.2, z: 2.5, pros: '靠近河流，取水方便，地形平坦', cons: '离河太近，洪水期有被淹的风险' },
      { name: '乙地', x: 3.8, z: 0.2, pros: '紧邻道路，交通便利，便于运输', cons: '占用耕地，噪声和尾气影响较大' },
      { name: '丙地', x: 6.2, z: -4.8, pros: '地势较高，排水好，远离洪水', cons: '离水源和道路较远，取水运输不便' },
    ];
    const siteGroup = new THREE.Group();
    const pickables: THREE.Object3D[] = [];
    for (const s of sites) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.2, 8), matte(0x8a6a45));
      pole.position.set(s.x, 0.6, s.z);
      const flagMesh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.04), matte(0xc2714f));
      flagMesh.position.set(s.x + 0.27, 1.05, s.z);
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 0.62, 0.06, 18),
        new THREE.MeshStandardMaterial({ color: 0xf3e4c4, transparent: true, opacity: 0.85 }),
      );
      pad.position.set(s.x, 0.03, s.z);
      pad.userData.pick = s.name;
      pole.userData.pick = s.name;
      flagMesh.userData.pick = s.name;
      const lb = textSprite(s.name, { size: 0.5, bg: 'rgba(255,252,243,.9)', color: '#8a5a3f' });
      lb.position.set(s.x, 1.6, s.z);
      siteGroup.add(pole, flagMesh, pad, lb);
      pickables.push(pad, pole, flagMesh);
    }
    siteGroup.visible = false;
    stage.root.add(siteGroup);

    // 城乡联系
    const flows = new THREE.Group();
    const flowDefs = [
      { from: new THREE.Vector3(-6, 1.4, -1), to: new THREE.Vector3(-1.5, 2.6, -3), label: '农产品', color: 0x7f9a6a },
      { from: new THREE.Vector3(-4.5, 1.0, -2.5), to: new THREE.Vector3(1.0, 2.2, -3.6), label: '劳动力', color: 0xc2714f },
      { from: new THREE.Vector3(0.5, 1.8, -3.4), to: new THREE.Vector3(-5.4, 1.2, -1.8), label: '服务', color: 0x3f6f8a },
    ];
    const dots: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; t: number; speed: number }[] = [];
    for (const f of flowDefs) {
      const mid = f.from.clone().add(f.to).multiplyScalar(0.5);
      mid.y += 2.4;
      const curve = new THREE.QuadraticBezierCurve3(f.from, mid, f.to);
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
        new THREE.LineBasicMaterial({ color: f.color, transparent: true, opacity: 0.8 }),
      );
      flows.add(line);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), matte(f.color, { flat: false }));
      flows.add(dot);
      dots.push({ mesh: dot, curve, t: Math.random(), speed: 0.18 });
      const lb = textSprite(f.label, { size: 0.46, bg: 'rgba(255,252,243,.86)', color: '#4a4236' });
      lb.position.copy(mid).add(new THREE.Vector3(0, 0.4, 0));
      flows.add(lb);
    }
    flows.visible = false;
    stage.root.add(flows);

    // 控制
    let mode: 'land' | 'site' | 'flow' = 'land';
    let isCity = false;
    const info = readout(deck, [
      { key: 'a', label: '人口', value: '较少' },
      { key: 'b', label: '主要产业', value: '农业' },
      { key: 'c', label: '建筑', value: '低、稀疏' },
    ]);

    function applyLandscape(city2: boolean) {
      isCity = city2;
      village.visible = !city2;
      city.visible = city2;
      info.set('a', city2 ? '较多' : '较少');
      info.set('b', city2 ? '工业、服务业' : '农业');
      info.set('c', city2 ? '高、密集' : '低、稀疏');
      cap.textContent = city2
        ? '城镇：人口多，建筑高而密，商业和公共服务集中，道路网密集。'
        : '乡村：人口少，房屋矮而疏，周围是农田，自然风貌保留较多。';
      stage.rig.dist = city2 ? 19 : 20;
    }

    // 3D 点击
    const onTap = (ev: PointerEvent) => {
      if (mode !== 'site') return;
      const key = pick(stage, ev, pickables);
      if (!key) return;
      const s = sites.find((x) => x.name === key);
      if (s) {
        info.set('a', s.name);
        info.set('b', s.pros);
        info.set('c', s.cons);
        cap.textContent = `${s.name}：优点是${s.pros}；不足是${s.cons}。`;
      }
    };
    stage.canvas.addEventListener('pointerup', onTap);

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const landRow = el('div', { class: 'chip-row' });
    const bV = el('button', { class: 'chip on', type: 'button', text: '乡村景观' });
    const bC = el('button', { class: 'chip', type: 'button', text: '城镇景观' });
    bV.addEventListener('click', () => {
      bV.classList.add('on');
      bC.classList.remove('on');
      applyLandscape(false);
    });
    bC.addEventListener('click', () => {
      bC.classList.add('on');
      bV.classList.remove('on');
      applyLandscape(true);
    });
    landRow.append(bV, bC);
    deck.insertBefore(landRow, modeRow);

    const renderDeck = () => {
      if (mode === 'land') {
        landRow.style.display = '';
        info.set('a', isCity ? '较多' : '较少');
        info.set('b', isCity ? '工业、服务业' : '农业');
        info.set('c', isCity ? '高、密集' : '低、稀疏');
        note(deck, '景观差异来自生产生活方式：农业需要大面积土地，工业和服务业更依赖集聚。');
      } else if (mode === 'site') {
        landRow.style.display = 'none';
        info.set('a', '点一处甲/乙/丙');
        info.set('b', '—');
        info.set('c', '—');
        note(deck, '选址要考虑水源、地形、交通和灾害风险；没有十全十美的地点，要权衡利弊。');
      } else {
        landRow.style.display = 'none';
        info.set('a', '农产品');
        info.set('b', '劳动力');
        info.set('c', '服务');
        note(deck, '城乡联系：农产品、劳动力流向城镇，服务、资金和信息回流乡村。');
      }
    };

    segmented(modeRow, {
      options: [
        { v: 'land', label: '景观对比' },
        { v: 'site', label: '聚落选址' },
        { v: 'flow', label: '城乡联系' },
      ],
      value: 'land',
      onChange: (v) => {
        mode = v as typeof mode;
        siteGroup.visible = v === 'site';
        flows.visible = v === 'flow';
        village.visible = v === 'flow' ? true : v === 'land' ? !isCity : false;
        city.visible = v === 'flow' ? true : v === 'land' ? isCity : false;
        if (v === 'site') {
          village.visible = false;
          city.visible = false;
          cap.textContent = '点一处标记：把聚落放在哪里更合适？看看它的利与弊。';
        }
        if (v === 'flow') cap.textContent = '两条弧线把乡村和城镇连起来：产品、劳动力和服务在流动。';
        if (v === 'land') applyLandscape(isCity);
        renderDeck();
      },
    });

    // 让 info 重新挂到 deck 顶部（segmented 已追加）
    deck.insertBefore(info.row, landRow);
    renderDeck();
    applyLandscape(false);

    stage.onFrame((dt) => {
      if (mode === 'flow') {
        for (const d of dots) {
          d.t = (d.t + dt * d.speed) % 1;
          d.mesh.position.copy(d.curve.getPointAt(d.t));
        }
      }
    });

    return cleanup(() => stage.canvas.removeEventListener('pointerup', onTap), () => stage.dispose());
  },
};
