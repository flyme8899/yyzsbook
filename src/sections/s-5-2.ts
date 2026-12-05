import * as THREE from 'three';
import { el } from '../core/dom';
import { broadleaf, createStage, gableHouse, lowPolyTree, matte, textSprite } from '../core/threeKit';
import type { Section } from '../data/types';
import { note, readout, segmented, slider } from '../ui/kit';
import { caption, cleanup, pick } from './helpers';

function smooth(x: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a || 1)));
  return t * t * (3 - 2 * t);
}

function setOpacity(obj: THREE.Object3D, opacity: number) {
  obj.visible = opacity > 0.04;
  obj.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.material) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) {
      const sm = m as THREE.MeshStandardMaterial;
      sm.transparent = opacity < 0.98;
      sm.opacity = opacity;
      if ('depthWrite' in sm) sm.depthWrite = opacity > 0.9;
    }
  });
}

function furrowMaterial(base: string, line: string) {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 64;
  const g = c.getContext('2d')!;
  g.fillStyle = base;
  g.fillRect(0, 0, 32, 64);
  g.fillStyle = line;
  for (let y = 0; y < 64; y += 6) g.fillRect(0, y, 32, 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.96 });
}

function windowTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e6dcc6';
  g.fillRect(0, 0, 64, 128);
  for (let y = 8; y < 122; y += 18) {
    for (let x = 6; x < 58; x += 16) {
      g.fillStyle = (x + y) % 32 === 0 ? '#f4e2a6' : '#7eafb4';
      g.fillRect(x, y, 10, 12);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function tower(w: number, d: number, h: number, color: number, facade: THREE.Material) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matte(color));
  body.position.y = h / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  const lip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.08, d + 0.1), matte(0x6d6256));
  lip.position.y = h + 0.02;
  const front = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.84, h * 0.76), facade);
  front.position.set(0, h * 0.5, d / 2 + 0.02);
  const side = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.84, h * 0.76), facade);
  side.position.set(w / 2 + 0.02, h * 0.5, 0);
  side.rotation.y = Math.PI / 2;
  g.add(body, lip, front, side);
  return g;
}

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
    const stage = createStage(stageHost, { fov: 36, dist: 18, minDist: 10, maxDist: 36, autoRotate: 0 });
    stage.rig.pitch = 0.56;
    stage.rig.yaw = 0.48;
    stage.rig.target.set(-0.4, 0.2, -0.4);
    const cap = caption(stageHost, '拖动城镇化：同一块土地上，农田减少，房子变高变密。');

    const key = stage.scene.children.find((o) => (o as THREE.DirectionalLight).isDirectionalLight) as THREE.DirectionalLight | undefined;
    if (key) {
      const s = 16;
      key.shadow.camera.left = -s;
      key.shadow.camera.right = s;
      key.shadow.camera.top = s;
      key.shadow.camera.bottom = -s;
      key.shadow.camera.updateProjectionMatrix();
    }

    const ground = new THREE.Mesh(new THREE.BoxGeometry(30, 0.35, 18), matte(0x9aaf78));
    ground.position.y = -0.18;
    ground.receiveShadow = true;
    stage.root.add(ground);

    const river = new THREE.Mesh(
      new THREE.BoxGeometry(30, 0.06, 1.7),
      new THREE.MeshStandardMaterial({ color: 0x7eaeae, roughness: 0.22, metalness: 0.04 }),
    );
    river.position.set(0, 0.02, 3.35);
    stage.root.add(river);
    const bank = new THREE.Mesh(new THREE.BoxGeometry(30, 0.05, 0.28), matte(0xe0d2b0));
    bank.position.set(0, 0.04, 2.4);
    stage.root.add(bank);

    const roadMat = matte(0xd7c4a0);
    const road = new THREE.Mesh(new THREE.BoxGeometry(30, 0.05, 1.15), roadMat);
    road.position.set(0, 0.035, 0.55);
    road.receiveShadow = true;
    stage.root.add(road);

    const hill = new THREE.Mesh(new THREE.IcosahedronGeometry(1.85, 1), matte(0x8aa06c));
    hill.scale.set(1.4, 0.46, 1.2);
    hill.position.set(5.6, 0.02, -4.35);
    hill.castShadow = true;
    hill.receiveShadow = true;
    stage.root.add(hill);

    const fields = new THREE.Group();
    const plots: [number, number, number, number, string, string][] = [
      [-1.5, -2.15, 2.2, 1.45, '#c6c86e', '#8aa04a'],
      [0.9, -2.15, 2.2, 1.45, '#b7c48a', '#6f8a42'],
      [-1.5, -3.75, 2.2, 1.35, '#d2cb78', '#8a9848'],
      [0.9, -3.75, 2.2, 1.35, '#c2c47a', '#7a9444'],
      [3.3, -2.9, 2.0, 2.3, '#b9c46e', '#6d8840'],
    ];
    for (const [x, z, w, d, a, b] of plots) {
      const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), furrowMaterial(a, b));
      f.rotation.x = -Math.PI / 2;
      f.position.set(x, 0.03, z);
      f.receiveShadow = true;
      fields.add(f);
    }
    stage.root.add(fields);

    const village = new THREE.Group();
    const homes: [number, number, number][] = [
      [-6.3, -1.55, 0],
      [-4.7, -2.7, 0.4],
      [-5.5, 0.15, -0.2],
      [-3.5, -1.35, 0.15],
      [-6.8, -3.3, 0.2],
    ];
    homes.forEach(([x, z, rot], i) => {
      const h = gableHouse({
        w: 1.05,
        d: 0.9,
        wallH: 0.72,
        wall: i % 2 ? 0xf3e6cf : 0xe7d3b4,
        roof: i % 3 === 0 ? 0x8f5a42 : 0xa86b48,
      });
      h.position.set(x, 0, z);
      h.rotation.y = rot;
      village.add(h);
    });
    for (let i = 0; i < 7; i++) {
      const t = i % 2 ? broadleaf(0.7 + (i % 3) * 0.08, 0x4e7844) : lowPolyTree(0.75, 0x3e6844);
      t.position.set(-7.2 + i * 0.55, 0, -4.15 + Math.sin(i) * 0.25);
      village.add(t);
    }
    const pond = new THREE.Mesh(
      new THREE.CircleGeometry(0.55, 18),
      new THREE.MeshStandardMaterial({ color: 0x7eaeae, roughness: 0.18, metalness: 0.05 }),
    );
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(-4.2, 0.04, 1.7);
    village.add(pond);
    const well = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.28, 8), matte(0xcbb89a));
    ring.position.y = 0.14;
    const wellWater = new THREE.Mesh(
      new THREE.CircleGeometry(0.16, 12),
      new THREE.MeshStandardMaterial({ color: 0x6a96a0, roughness: 0.15 }),
    );
    wellWater.rotation.x = -Math.PI / 2;
    wellWater.position.y = 0.26;
    well.add(ring, wellWater);
    well.position.set(-5.9, 0, -0.85);
    village.add(well);
    stage.root.add(village);

    const facadeEast = new THREE.MeshStandardMaterial({ map: windowTexture(), roughness: 0.55 });
    const facadeWest = new THREE.MeshStandardMaterial({ map: facadeEast.map, roughness: 0.55 });
    const cityEast = new THREE.Group();
    const eastSpecs: [number, number, number, number, number, number][] = [
      [-0.4, -2.3, 1.15, 0.95, 2.4, 0xd9cdb4],
      [1.15, -2.15, 1.25, 1.05, 3.6, 0xcfc3aa],
      [2.7, -3.35, 1.1, 0.95, 2.8, 0xe2d6c0],
      [0.2, -3.7, 1.2, 1.0, 4.4, 0xd5c8b0],
    ];
    for (const [x, z, w, d, h, col] of eastSpecs) {
      const b = tower(w, d, h, col, facadeEast);
      b.position.set(x, 0, z);
      cityEast.add(b);
    }
    const shop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 1.15), matte(0xd9a441));
    shop.position.set(3.2, 0.42, -1.15);
    shop.castShadow = true;
    cityEast.add(shop);
    const school = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.15, 1.3), matte(0xe7dcc8));
    school.position.set(-1.6, 0.58, -0.85);
    school.castShadow = true;
    cityEast.add(school);
    stage.root.add(cityEast);
    const cityLabels = new THREE.Group();
    const shopSign = textSprite('商店', { size: 0.4, bg: 'rgba(255,252,243,.9)', color: '#8a5a32' });
    shopSign.position.set(3.2, 1.35, -1.15);
    const schoolSign = textSprite('学校', { size: 0.4, bg: 'rgba(255,252,243,.9)', color: '#2f6f6a' });
    schoolSign.position.set(-1.6, 1.55, -0.85);
    cityLabels.add(shopSign, schoolSign);
    stage.root.add(cityLabels);

    const cityWest = new THREE.Group();
    const westSpecs: [number, number, number][] = [
      [-6.2, -1.6, 3.2],
      [-4.6, -2.6, 4.6],
      [-5.4, 0.1, 2.6],
      [-3.4, -1.3, 5.2],
    ];
    for (const [x, z, h] of westSpecs) {
      const b = tower(1.15, 1.0, h, 0xd5cbb6, facadeWest);
      b.position.set(x, 0, z);
      cityWest.add(b);
    }
    stage.root.add(cityWest);

    const avenue = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.04, 6.4), matte(0xb7b3aa));
    avenue.position.set(1.15, 0.04, -2.2);
    stage.root.add(avenue);

    const truck = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.28, 0.26), matte(0xc2714f));
    truck.position.set(0, 0.2, 0.55);
    stage.root.add(truck);

    const sites = [
      { name: '甲地', x: -1.6, z: 2.35, y: 0, pros: '靠近河流，取水方便，地形平坦', cons: '离河太近，洪水期有被淹的风险' },
      { name: '乙地', x: 2.5, z: 0.55, y: 0, pros: '紧邻道路，交通便利，便于运输', cons: '占用耕地，噪声和尾气影响较大' },
      { name: '丙地', x: 5.6, z: -4.2, y: 0.85, pros: '地势较高，排水好，远离洪水', cons: '离水源和道路较远，取水运输不便' },
    ];
    const siteGroup = new THREE.Group();
    const pickables: THREE.Object3D[] = [];
    for (const s of sites) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.15, 6), matte(0x8a6a45));
      pole.position.set(s.x, s.y + 0.55, s.z);
      const flagMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.04), matte(0xc2714f));
      flagMesh.position.set(s.x + 0.22, s.y + 0.95, s.z);
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.55, 0.05, 16),
        new THREE.MeshStandardMaterial({ color: 0xf3e4c4, transparent: true, opacity: 0.9 }),
      );
      pad.position.set(s.x, 0.04 + (s.name === '丙地' ? 0.55 : 0), s.z);
      pad.userData.pick = s.name;
      pole.userData.pick = s.name;
      flagMesh.userData.pick = s.name;
      const lb = textSprite(s.name, { size: 0.46, bg: 'rgba(255,252,243,.92)', color: '#8a5a3f' });
      lb.position.set(s.x, s.y + 1.45, s.z);
      siteGroup.add(pole, flagMesh, pad, lb);
      pickables.push(pad, pole, flagMesh);
    }
    siteGroup.visible = false;
    stage.root.add(siteGroup);

    const flows = new THREE.Group();
    const flowDefs = [
      { from: new THREE.Vector3(-10.5, 1.2, -1.2), to: new THREE.Vector3(6.5, 2.4, -2.2), label: '农产品', color: 0x7f9a6a },
      { from: new THREE.Vector3(-9.2, 1.0, -2.4), to: new THREE.Vector3(7.2, 2.8, -1.2), label: '劳动力', color: 0xc2714f },
      { from: new THREE.Vector3(5.4, 2.2, -1.6), to: new THREE.Vector3(-10.2, 1.3, -0.6), label: '服务', color: 0x3f6f8a },
    ];
    const dots: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; t: number; speed: number }[] = [];
    for (const f of flowDefs) {
      const mid = f.from.clone().add(f.to).multiplyScalar(0.5);
      mid.y += 2.2;
      const curve = new THREE.QuadraticBezierCurve3(f.from, mid, f.to);
      flows.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
          new THREE.LineBasicMaterial({ color: f.color, transparent: true, opacity: 0.85 }),
        ),
      );
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), matte(f.color, { flat: false }));
      flows.add(dot);
      dots.push({ mesh: dot, curve, t: Math.random(), speed: 0.16 });
      const lb = textSprite(f.label, { size: 0.42, bg: 'rgba(255,252,243,.9)', color: '#4a4236' });
      lb.position.copy(mid).add(new THREE.Vector3(0, 0.35, 0));
      flows.add(lb);
    }
    flows.visible = false;
    stage.root.add(flows);

    let mode: 'land' | 'site' | 'flow' = 'land';
    let urban = 0;

    const info = readout(deck, [
      { key: 'a', label: '人口', value: '较少' },
      { key: 'b', label: '主要产业', value: '农业' },
      { key: 'c', label: '用地', value: '农田为主' },
    ]);

    function paintUrban(u: number) {
      urban = u;
      const separated = mode === 'flow';
      village.position.x = separated ? -6.5 : 0;
      fields.position.x = separated ? -6.5 : 0;
      cityEast.position.x = separated ? 6.2 : 0;
      cityWest.position.x = separated ? 6.2 : 0;
      cityLabels.position.x = cityEast.position.x;
      if (mode === 'site') {
        setOpacity(village, 1);
        setOpacity(fields, 1);
        setOpacity(cityEast, 0);
        setOpacity(cityWest, 0);
        setOpacity(cityLabels, 0);
        setOpacity(avenue, 0);
        roadMat.color.set(0xd7c4a0);
        return;
      }
      if (separated) {
        setOpacity(village, 1);
        setOpacity(fields, 1);
        setOpacity(cityEast, 1);
        setOpacity(cityWest, 1);
        setOpacity(cityLabels, 1);
        setOpacity(avenue, 1);
        cityEast.scale.y = 1;
        cityWest.scale.y = 1;
        roadMat.color.set(0xb7b3aa);
        return;
      }
      setOpacity(fields, 1 - smooth(u, 0.16, 0.82));
      setOpacity(village, 1 - smooth(u, 0.48, 0.84));
      setOpacity(cityEast, smooth(u, 0.14, 0.55));
      setOpacity(cityWest, smooth(u, 0.58, 0.9));
      setOpacity(cityLabels, smooth(u, 0.42, 0.72));
      setOpacity(avenue, smooth(u, 0.3, 0.7));
      cityEast.scale.y = 0.4 + 0.6 * smooth(u, 0.14, 0.92);
      cityWest.scale.y = 0.45 + 0.55 * smooth(u, 0.58, 1);
      roadMat.color.set(u > 0.45 ? 0xb7b3aa : 0xd7c4a0);
    }

    function describe(u: number) {
      const farm = Math.round(76 - 62 * u);
      if (mode === 'site') return;
      if (mode === 'flow') {
        info.set('a', '双向');
        info.set('b', '产品 · 劳动力 · 服务');
        info.set('c', '城乡都在');
        cap.set('左边仍是乡村，右边已是城镇：农产品和劳动力进城，服务和信息回到乡村。');
        return;
      }
      let pop = '较少';
      let ind = '农业';
      let land = `农田约 ${farm}%`;
      let line = '乡村：人口少，房屋矮而疏，周围是农田，自然风貌保留较多。';
      if (u >= 0.66) {
        pop = '较多';
        ind = '工业、服务业';
        land = `农田约 ${farm}%`;
        line = '城镇：人口多，建筑高而密，商店和学校集中，农田所剩不多。';
      } else if (u >= 0.28) {
        pop = '变多';
        ind = '农业 + 商业';
        line = '城镇化进行中：一部分农田变成街道和楼房，商店、学校出现，人口向这里聚集。';
      }
      info.set('a', pop);
      info.set('b', ind);
      info.set('c', land);
      cap.set(`${line}（人口与农田比例为示意）`);
    }

    const onTap = (ev: PointerEvent) => {
      if (mode !== 'site') return;
      const keyName = pick(stage, ev, pickables);
      if (!keyName) return;
      const s = sites.find((x) => x.name === keyName);
      if (!s) return;
      info.set('a', s.name);
      info.set('b', s.pros);
      info.set('c', s.cons);
      cap.set(`${s.name}：优点是${s.pros}；不足是${s.cons}。`);
    };
    stage.canvas.addEventListener('pointerup', onTap);

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const landPanel = el('div', { class: 'ctl-group' });
    deck.appendChild(landPanel);
    const urbanSlider = slider(landPanel, {
      label: '城镇化',
      min: 0,
      max: 100,
      step: 1,
      value: 0,
      format: (v) => `${v}%`,
      onInput: (v) => {
        if (mode !== 'land') return;
        paintUrban(v / 100);
        describe(v / 100);
        bV.classList.toggle('on', v < 8);
        bC.classList.toggle('on', v > 92);
      },
    });
    const landRow = el('div', { class: 'chip-row' });
    const bV = el('button', { class: 'chip on', type: 'button', text: '乡村景观' }) as HTMLButtonElement;
    const bC = el('button', { class: 'chip', type: 'button', text: '城镇景观' }) as HTMLButtonElement;
    bV.addEventListener('click', () => urbanSlider.set(0));
    bC.addEventListener('click', () => urbanSlider.set(100));
    landRow.append(bV, bC);
    landPanel.appendChild(landRow);
    const foot = note(landPanel, '景观差异来自生产生活方式。拖到中间，能看见农田怎样一点点变成街道和楼房。');

    function renderDeck() {
      const land = mode === 'land';
      landPanel.style.display = land ? '' : 'none';
      if (mode === 'land') {
        foot.textContent = '景观差异来自生产生活方式。拖到中间，能看见农田怎样一点点变成街道和楼房。';
        describe(urban);
      } else if (mode === 'site') {
        info.set('a', '点甲 / 乙 / 丙');
        info.set('b', '—');
        info.set('c', '—');
        foot.textContent = '选址要权衡水源、地形、交通和灾害，没有十全十美的地点。';
        cap.set('点一处标记：河岸、路边和高地，各有什么利弊？');
      } else {
        foot.textContent = '城乡联系：农产品、劳动力流向城镇，服务和信息回流乡村。';
        describe(1);
      }
    }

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
        paintUrban(mode === 'land' ? urban : mode === 'flow' ? 1 : 0);
        if (v === 'flow') {
          stage.rig.dist = 28;
          stage.rig.target.set(0, 0.6, -0.2);
        } else if (v === 'site') {
          stage.rig.dist = 20;
          stage.rig.target.set(1.2, 0.4, -0.4);
        } else {
          stage.rig.dist = 18;
          stage.rig.target.set(-0.4, 0.2, -0.4);
        }
        renderDeck();
      },
    });

    deck.insertBefore(info.row, modeRow);
    paintUrban(0);
    describe(0);

    stage.onFrame((dt, t) => {
      truck.visible = mode === 'flow' || urban > 0.32;
      if (truck.visible) truck.position.x = Math.sin(t * 0.35) * (mode === 'flow' ? 10 : 6);
      if (mode === 'flow') {
        for (const d of dots) {
          d.t = (d.t + dt * d.speed) % 1;
          d.mesh.position.copy(d.curve.getPoint(d.t));
        }
      }
    });

    return cleanup(() => stage.canvas.removeEventListener('pointerup', onTap), () => stage.dispose());
  },
};
