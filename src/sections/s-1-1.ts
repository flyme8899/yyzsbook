import * as THREE from 'three';
import { el } from '../core/dom';
import { C, H } from '../core/palette';
import { createStage, globeMesh, latLonToVec3, matte, textSprite } from '../core/threeKit';
import { globeTexture } from '../core/textures';
import { lander, moonTexture, planetTexture, ringGeometry, rocket, satellite, spaceStation } from '../core/models';
import type { Section } from '../data/types';
import { chips, note, readout, segmented, taskList } from '../ui/kit';
import { caption, cleanup, hoverable, pick, ripple } from './helpers';

type Planet = {
  name: string;
  r: number;
  orbit: number;
  color: number;
  fact: string;
  ang: number;
  speed: number;
  ring?: boolean;
  /** 自转轴倾角（度） */
  tilt?: number;
  tex?: 'rock' | 'gas' | 'ice' | 'desert';
  moons?: number;
};

const PLANETS: Planet[] = [
  { name: '水星', r: 0.12, orbit: 0.95, color: 0xb3a99a, fact: '离太阳最近，没有大气保温，昼夜温差很大。', ang: 0.4, speed: 0.55, tex: 'rock' },
  { name: '金星', r: 0.19, orbit: 1.28, color: 0xe0c08a, fact: '浓密的二氧化碳大气造成强烈温室效应，表面很热。', ang: 2.1, speed: 0.42, tex: 'desert' },
  { name: '地球', r: 0.21, orbit: 1.65, color: 0x7fa9ab, fact: '与太阳距离适中，有适宜的温度、大气和液态水，是目前已知唯一有生命的行星。', ang: 4.2, speed: 0.34, tilt: 23.5, moons: 1 },
  { name: '火星', r: 0.15, orbit: 2.0, color: 0xc08464, fact: '大气稀薄，表面寒冷干燥，是人类探测的重点。', ang: 5.4, speed: 0.29, tex: 'desert', tilt: 25 },
  { name: '木星', r: 0.44, orbit: 2.7, color: 0xcbb08c, fact: '太阳系中体积最大的行星，有著名的巨大风暴。', ang: 1.2, speed: 0.2, tex: 'gas', moons: 4 },
  { name: '土星', r: 0.36, orbit: 3.35, color: 0xd9c59a, fact: '有明亮的光环，主要由冰和岩石碎块组成。', ang: 3.6, speed: 0.16, ring: true, tex: 'gas', tilt: 27, moons: 2 },
  { name: '天王星', r: 0.27, orbit: 3.95, color: 0xa9c9c8, fact: '自转轴几乎「躺着」，是一颗远日行星。', ang: 5.9, speed: 0.12, tex: 'ice', tilt: 82 },
  { name: '海王星', r: 0.25, orbit: 4.5, color: 0x7d95b5, fact: '离太阳最远，表面寒冷，风速很大。', ang: 0.9, speed: 0.1, tex: 'ice', tilt: 28 },
];

const EVENTS = [
  { y: '1957', t: '第一颗人造地球卫星', d: '人类第一次把物体送上环绕地球的轨道，太空探索由此开始。', cn: false },
  { y: '1961', t: '首次载人航天', d: '加加林乘飞船绕地球飞行，人类第一次进入太空。', cn: false },
  { y: '1969', t: '阿波罗 11 号登月', d: '航天员第一次踏上月球，带回了月面岩石和土壤。', cn: false },
  { y: '1970', t: '东方红一号', d: '中国第一颗人造地球卫星发射成功，中国进入太空时代。', cn: true },
  { y: '2003', t: '神舟五号', d: '杨利伟乘神舟五号进入太空，中国成为第三个独立掌握载人航天技术的国家。', cn: true },
  { y: '2007', t: '嫦娥一号', d: '中国首次月球探测，获取了全月面影像。', cn: true },
  { y: '2019', t: '嫦娥四号', d: '人类探测器首次在月球背面软着陆，开展巡视探测。', cn: true },
  { y: '2021', t: '天和核心舱', d: '中国空间站天和核心舱发射成功，中国人在太空有了自己的「家」。', cn: true },
  { y: '2022', t: '中国空间站建成', d: '问天、梦天实验舱先后对接，中国空间站全面建成。', cn: true },
  { y: '2024', t: '嫦娥六号', d: '实现月球背面采样返回，带回月背样品。', cn: true, ext: true },
];

const LIFE = [
  { name: '金星', dist: '0.72', temp: '约 464 ℃', air: '浓密，以二氧化碳为主', water: '无液态水' },
  { name: '地球', dist: '1.00', temp: '平均约 15 ℃', air: '厚度适中，以氮、氧为主', water: '有大量液态水' },
  { name: '火星', dist: '1.52', temp: '平均约 −65 ℃', air: '稀薄，以二氧化碳为主', water: '无液态水' },
];

export const ch1_1: Section = {
  id: 'ch1-1',
  chapterId: 'ch1',
  kicker: '第一章 · 第一节',
  title: '地球的宇宙环境',
  page: 6,
  headings: ['地球在宇宙中', '人类的太空探索'],
  intro: '把地球放回宇宙里看：它只是太阳系中的一颗行星，而太阳系又只是银河系里的一小部分。',
  points: [
    { h: '地球在宇宙中', t: '太阳是一颗恒星，地球是太阳系中的一颗行星。太阳系是银河系的一部分，银河系又只是宇宙的一小部分。' },
    { h: '八颗行星', t: '太阳系有八颗行星，由近及远依次是水星、金星、地球、火星、木星、土星、天王星、海王星。' },
    { h: '生命的家园', t: '地球与太阳的距离适中，又有适宜的温度、大气和液态水，才成为有生命的家园。' },
    { h: '太空探索', t: '人类从发射卫星、载人航天到探测月球与行星，不断加深对地球和宇宙的认识，也更能体会保护家园的意义。' },
  ],
  figure: { slot: 'ch1-1/solar-system', page: 7, caption: '太阳系示意（八颗行星与太阳的相对位置）' },
  extend: [
    '截至 2024 年，人类已发现五千多颗太阳系外行星；詹姆斯·韦布空间望远镜等新设备正在观测更远的宇宙（来源：NASA 系外行星档案，更新数据，非课本原文）。',
    '中国「天问一号」于 2021 年成功着陆火星，「祝融号」巡视探测，这是课本之后的新进展，属于拓展。',
  ],
  hint: '先在黑板上画一个「太阳—地球—月球」的层级，再放大到太阳系，学生更容易建立尺度感。模型中的距离经过压缩，只表示顺序，不表示真实比例。',
  build(stageHost, deck, side) {
    const stage = createStage(stageHost, { fov: 40, dist: 13.6, minDist: 3.2, maxDist: 24, autoRotate: 0.05 });
    stage.rig.pitch = 0.55;

    const cap = caption(stageHost, '拖动旋转太阳系，滚轮或双指缩放；点一颗行星看它的名字和顺序。');

    // —— 太阳系 ——
    const solar = new THREE.Group();
    stage.root.add(solar);
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 24, 18),
      new THREE.MeshStandardMaterial({ color: 0xf0b855, emissive: 0xd98b2b, emissiveIntensity: 0.9, roughness: 0.6 }),
    );
    solar.add(sun);
    const sunGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture(),
        color: 0xf3c979,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    sunGlow.scale.set(3.0, 3.0, 1);
    solar.add(sunGlow);
    solar.add(textSprite('太阳', { size: 0.52, bg: 'rgba(255,247,225,.9)', color: '#8a6a22' }).translateY(0.68));

    const pickables: THREE.Object3D[] = [];
    const bodies: { p: Planet; mesh: THREE.Mesh; holder: THREE.Group; label: THREE.Sprite; moons: THREE.Object3D[] }[] = [];

    for (const p of PLANETS) {
      const orbitPts: THREE.Vector3[] = [];
      for (let a = 0; a <= 360; a += 2) {
        orbitPts.push(new THREE.Vector3(Math.cos((a * Math.PI) / 180) * p.orbit, 0, Math.sin((a * Math.PI) / 180) * p.orbit));
      }
      const orbit = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(orbitPts),
        new THREE.LineBasicMaterial({ color: 0x9a8d7b, transparent: true, opacity: 0.28 }),
      );
      solar.add(orbit);

      const holder = new THREE.Group();
      // 自转轴倾斜：让「躺着转」的天王星、斜着转的地球都看得出来
      const axis = new THREE.Group();
      axis.rotation.z = ((p.tilt ?? 3) * Math.PI) / 180;
      holder.add(axis);
      const map = p.name === '地球' ? globeTexture() : planetTexture(p.tex ?? 'rock', p.color, p.name.length + p.r * 50);
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(p.r, 28, 20),
        new THREE.MeshStandardMaterial({ color: p.name === '地球' ? 0xffffff : 0xffffff, map, roughness: 0.85, flatShading: false }),
      );
      mesh.userData.pick = p.name;
      mesh.castShadow = true;
      axis.add(mesh);
      if (p.ring) {
        const ring = new THREE.Mesh(
          ringGeometry(p.r * 1.35, p.r * 2.15),
          new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.82 }),
        );
        ring.userData.pick = p.name;
        axis.add(ring);
      }
      // 主要卫星：地球 1 颗、木星 4 颗、土星 2 颗（示意，不按比例）
      const moons: THREE.Object3D[] = [];
      for (let i = 0; i < (p.moons ?? 0); i++) {
        const pivot = new THREE.Group();
        pivot.rotation.y = i * 1.7;
        pivot.rotation.x = (i % 2 ? 0.16 : -0.1);
        const m = new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.022, p.r * 0.11), 8, 6), matte(0xcfcabd));
        m.position.x = p.r * (1.55 + i * 0.42);
        m.castShadow = true;
        pivot.add(m);
        axis.add(pivot);
        moons.push(pivot);
      }
      const label = textSprite(p.name, { size: 0.42, bg: p.name === '地球' ? 'rgba(47,111,106,.92)' : 'rgba(255,252,243,.86)', color: p.name === '地球' ? '#fffdf6' : '#5b5040' });
      label.position.y = p.r + 0.24;
      holder.add(label);
      solar.add(holder);
      pickables.push(mesh);
      bodies.push({ p, mesh, holder, label, moons });
    }

    // 银河系的暗示：远处一圈散点
    const starGeo = new THREE.BufferGeometry();
    const starPos: number[] = [];
    for (let i = 0; i < 700; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 14 + Math.random() * 18;
      starPos.push(Math.cos(a) * r, (Math.random() - 0.5) * 9, Math.sin(a) * r);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xb9a889, size: 0.16, transparent: true, opacity: 0.5, sizeAttenuation: true }),
    );
    solar.add(stars);

    // —— 生命条件：金星 / 地球 / 火星 一排 ——
    const life = new THREE.Group();
    life.visible = false;
    stage.root.add(life);
    const trio = [
      { name: '金星', color: 0xe0c08a, r: 0.62, x: -1.9, tex: null as THREE.Texture | null },
      { name: '地球', color: 0x7fa9ab, r: 0.68, x: 0, tex: globeTexture() },
      { name: '火星', color: 0xc08464, r: 0.5, x: 1.9, tex: null },
    ];
    const trioMeshes: THREE.Mesh[] = [];
    for (const t of trio) {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(t.r, 32, 24),
        new THREE.MeshStandardMaterial({ color: t.color, map: t.tex, roughness: 0.9 }),
      );
      m.position.set(t.x, 0.1, 0);
      m.castShadow = true;
      life.add(m);
      trioMeshes.push(m);
      const lb = textSprite(t.name, { size: 0.6, bg: 'rgba(255,252,243,.9)', color: '#3c352c' });
      lb.position.set(t.x, t.r + 0.4, 0);
      life.add(lb);
    }
    const lifeCaption = (text: string) => textSprite(text, { size: 0.5, color: '#6b6154' });

    // —— 太空探索：地球 + 月球 + 航天器 ——
    const space = new THREE.Group();
    space.visible = false;
    stage.root.add(space);
    const earth = globeMesh(1.0);
    earth.material = new THREE.MeshStandardMaterial({ map: globeTexture(), roughness: 0.9 });
    earth.position.x = -1.9;
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 32, 22),
      new THREE.MeshStandardMaterial({ map: moonTexture(7), roughness: 1 }),
    );
    moon.position.x = 2.3;
    moon.position.y = 0.2;
    space.add(earth, moon);
    const eLb = textSprite('地球', { size: 0.6, bg: 'rgba(255,252,243,.9)', color: '#2f6f6a' });
    eLb.position.set(-1.9, 1.32, 0);
    const mLb = textSprite('月球', { size: 0.6, bg: 'rgba(255,252,243,.9)', color: '#6b6154' });
    mLb.position.set(2.3, -0.42, 0);
    space.add(eLb, mLb);

    // 按年份切换的航天器：卫星 / 载人飞船 / 登月舱 / 空间站
    const sat = satellite({ scale: 2.2 });
    const rocketModel = rocket({ scale: 1.35 });
    const station = spaceStation(2.3);
    const moonLander = lander(0.8);
    const probes: THREE.Object3D[] = [sat, rocketModel, moonLander, station];
    const probeLabel = textSprite('人造卫星', { size: 0.46, bg: 'rgba(255,252,243,.9)', color: '#3c352c' });
    for (const p of probes) {
      p.visible = false;
      space.add(p);
    }
    space.add(probeLabel);
    const probeText = (t: string) => {
      probeLabel.visible = true;
      probeLabel.material.map?.dispose();
      const fresh = textSprite(t, { size: 0.46, bg: 'rgba(255,252,243,.9)', color: '#3c352c' });
      probeLabel.material.map = fresh.material.map;
      probeLabel.material.needsUpdate = true;
    };
    // 卫星绕地球的轨道
    const satOrbit = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 90 }, (_, i) => {
          const a = (i / 90) * Math.PI * 2;
          return new THREE.Vector3(-1.9 + Math.cos(a) * 1.5, Math.sin(a) * 0.3, Math.sin(a) * 1.5);
        }),
      ),
      new THREE.LineBasicMaterial({ color: 0x2f6f6a, transparent: true, opacity: 0.35 }),
    );
    satOrbit.visible = false;
    space.add(satOrbit);
    const moonNote = textSprite('无大气 · 昼夜温差大 · 重力小', { size: 0.44, color: '#8a7c63' });
    moonNote.position.set(2.3, -0.78, 0);
    space.add(moonNote);

    // —— 时间线（HTML 叠加） ——
    const timeline = el('div', { class: 'timeline' });
    const tlHead = el('div', { class: 'tl-head' }, el('span', { text: '太空探索时间线' }), el('span', { class: 'tl-tip', text: '点年份' }));
    timeline.appendChild(tlHead);
    const tlRow = el('div', { class: 'tl-row' });
    timeline.appendChild(tlRow);
    const tlCard = el('div', { class: 'tl-card' });
    timeline.appendChild(tlCard);
    timeline.style.display = 'none';
    stageHost.appendChild(timeline);

    let activeEvent = 3;
    // 每个年代对应哪件航天器（0 卫星 / 1 火箭 / 2 月面着陆器 / 3 空间站）
    const probeOf = (i: number) => (i <= 3 ? 0 : i <= 5 ? 1 : i === 6 ? 2 : i === 7 || i === 8 ? 3 : 2);
    const PROBE_NAMES = ['人造卫星', '载人飞船', '月球探测器', '空间站'];
    const renderEvent = (i: number) => {
      activeEvent = i;
      const e = EVENTS[i];
      tlRow.querySelectorAll<HTMLElement>('.tl-year').forEach((b, k) => b.classList.toggle('on', k === i));
      tlCard.innerHTML = '';
      tlCard.append(el('div', { class: 'tl-card-y', text: `${e.y} · ${e.t}` }), el('div', { class: 'tl-card-d', text: e.d }));
      if (e.ext) tlCard.append(el('span', { class: 'tl-ext', text: '拓展' }));
      else if (e.cn) tlCard.append(el('span', { class: 'tl-cn', text: '中国航天' }));
      cap.set(`${e.y}年：${e.t}。${e.d}`);
      const kind = probeOf(i);
      probes.forEach((p, k) => (p.visible = k === kind));
      satOrbit.visible = kind === 0 || kind === 3;
      probeText(PROBE_NAMES[kind]);
      done.space(true);
    };
    EVENTS.forEach((e, i) => {
      const b = el('button', { class: `tl-year${e.cn ? ' cn' : ''}`, type: 'button', text: e.y });
      b.addEventListener('click', () => renderEvent(i));
      tlRow.appendChild(b);
    });

    // —— 控制台 ——
    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);
    const taskBox = side ?? el('div');

    /** 探究任务完成标记：各模式把「做到了」记在这里 */
    const done = {
      planet: (_: boolean) => {},
      order: (_: boolean) => {},
      life: (_: boolean) => {},
      space: (_: boolean) => {},
    };
    taskList(taskBox, '探究任务', [
      {
        text: '按由近及远数出八颗行星',
        done: (flag) => {
          done.order = flag;
        },
      },
      {
        text: '点一颗行星，说出它的特点',
        done: (flag) => {
          done.planet = flag;
        },
      },
      {
        text: '比一比：地球比金星、火星多了什么',
        done: (flag) => {
          done.life = flag;
        },
      },
      {
        text: '找到中国航天的第一个节点',
        done: (flag) => {
          done.space = flag;
        },
      },
    ]);

    let ro: ReturnType<typeof readout> | null = null;
    let curMode = 'solar';
    let seen = new Set<string>();

    const onTap = (ev: PointerEvent) => {
      if (curMode !== 'solar') return;
      const name = pick(stage, ev, pickables);
      if (!name) return;
      ripple(stageHost, ev);
      const i = PLANETS.findIndex((p) => p.name === name);
      const p = PLANETS[i];
      if (!ro) return;
      ro.set('name', p.name);
      ro.set('order', `第 ${i + 1} 颗`);
      ro.set('fact', p.fact);
      cap.set(`${p.name}：距太阳第 ${i + 1} 近。${p.fact}`);
      bodies.forEach((b) => (b.label.material.opacity = b.p.name === name ? 1 : 0.45));
      seen.add(name);
      done.planet(true);
      if (seen.size >= 4) done.order(true);
    };
    stage.canvas.addEventListener('pointerup', onTap);
    const offHover = hoverable(stage, pickables, (name) => {
      if (curMode !== 'solar' || !name) return;
      const i = PLANETS.findIndex((p) => p.name === name);
      cap.set(`${name}：距太阳第 ${i + 1} 近 —— 点一下看要点`);
      void i;
    });

    function applyMode(mode: string) {
      curMode = mode;
      solar.visible = mode === 'solar';
      life.visible = mode === 'life';
      space.visible = mode === 'space';
      stage.rig.autoRotate = mode === 'solar' ? 0.05 : 0.09;
      timeline.style.display = mode === 'space' ? 'flex' : 'none';
      body.innerHTML = '';

      if (mode === 'solar') {
        stage.rig.dist = 13.6;
        stage.rig.pitch = 0.55;
        cap.set('拖动旋转太阳系，滚轮或双指缩放；点一颗行星看它的名字和顺序。距离已压缩，只表示顺序。');
        ro = readout(body, [
          { key: 'name', label: '行星', value: '—' },
          { key: 'order', label: '由近及远', value: '第 3 颗' },
          { key: 'fact', label: '要点', value: '点一颗行星' },
        ]);
        bodies.forEach((b) => (b.label.material.opacity = 1));
      } else if (mode === 'life') {
        stage.rig.dist = 6.0;
        stage.rig.pitch = 0.12;
        cap.set('同样的太阳，不同的距离与大气：地球恰好留住了液态水。开关下面的条件，比较三颗行星。');
        const conds = [
          { v: 'dist', label: '与太阳的距离' },
          { v: 'temp', label: '表面温度' },
          { v: 'air', label: '大气' },
          { v: 'water', label: '液态水' },
        ];
        const state: Record<string, boolean> = { dist: true, temp: true, air: true, water: true };
        const info = el('div', { class: 'cond-table' });
        body.appendChild(info);
        const drawTable = () => {
          info.innerHTML = '';
          const head = el('div', { class: 'cond-row head' });
          head.append(el('span', { text: '行星' }), el('span', { text: '距日（AU）' }), el('span', { text: '平均温度' }), el('span', { text: '大气' }), el('span', { text: '液态水' }));
          info.appendChild(head);
          for (const l of LIFE) {
            const row = el('div', { class: `cond-row${l.name === '地球' ? ' earth' : ''}` });
            row.append(
              el('span', { text: l.name }),
              el('span', { text: state.dist ? l.dist : '—' }),
              el('span', { text: state.temp ? l.temp : '—' }),
              el('span', { text: state.air ? l.air : '—' }),
              el('span', { text: state.water ? l.water : '—' }),
            );
            info.appendChild(row);
          }
        };
        drawTable();
        const chipRow = el('div', { class: 'chip-row' });
        body.appendChild(chipRow);
        for (const c of conds) {
          const b = el('button', { class: 'chip on', type: 'button', text: c.label });
          b.addEventListener('click', () => {
            state[c.v] = !state[c.v];
            b.classList.toggle('on', state[c.v]);
            drawTable();
            const on = Object.values(state).filter(Boolean).length;
            cap.set(
              on === 4
                ? '四个条件同时具备，地球才留住了液态水，也留住了生命。'
                : `已显示 ${on} / 4 个条件：对比看看，哪一颗行星缺了关键的一项？`,
            );
            if (on <= 2) done.life(true);
          });
          chipRow.appendChild(b);
        }
        note(body, '数据为课本图表口径的约值，用于比较，不作精确引用。');
      } else {
        stage.rig.dist = 7.6;
        stage.rig.pitch = 0.14;
        stage.rig.target.set(0, 1.0, 0);
        cap.set('点下面的年份，看人类怎样一步步走向太空；红色年份是中国航天成就。');
        renderEvent(activeEvent);
        note(body, '课文插图与时间线线索与课本一致；2024 年嫦娥六号为课本之后的新进展，标为拓展。');
        note(body, '月面没有大气保温，昼夜温差很大；地球有大气和液态水，适合生命生存。', '');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'solar', label: '太阳系' },
        { v: 'life', label: '生命条件' },
        { v: 'space', label: '太空探索' },
      ],
      value: 'solar',
      onChange: applyMode,
    });

    applyMode('solar');

    stage.onFrame((dt, t) => {
      if (curMode === 'solar') {
        for (const b of bodies) {
          b.p.ang += b.p.speed * dt * 0.5;
          b.holder.position.set(Math.cos(b.p.ang) * b.p.orbit, 0, Math.sin(b.p.ang) * b.p.orbit);
          b.mesh.rotation.y += dt * 0.6;
          b.moons.forEach((m, i) => (m.rotation.y += dt * (1.6 - i * 0.22)));
        }
        sun.rotation.y += dt * 0.1;
        sunGlow.material.opacity = 0.5 + Math.sin(t * 1.2) * 0.06;
      } else if (curMode === 'life') {
        trioMeshes[1].rotation.y += dt * 0.3;
        trioMeshes.forEach((m, i) => (m.position.y = 0.1 + Math.sin(t * 0.8 + i) * 0.04));
      } else {
        earth.rotation.y += dt * 0.18;
        moon.rotation.y += dt * 0.08;
        // 卫星沿轨道绕地球；空间站缓慢自转；探测器停在月面
        const a = t * 0.5;
        sat.position.set(-1.9 + Math.cos(a) * 1.5, Math.sin(a) * 0.3, Math.sin(a) * 1.5);
        sat.rotation.set(0.3, -a, 0.2);
        station.position.set(-1.9 + Math.cos(a * 0.5) * 1.5, 0.25, Math.sin(a * 0.5) * 1.5);
        station.rotation.set(0.15, t * 0.2, 0);
        rocketModel.position.set(0.52, -0.5 + ((t * 0.3) % 0.7), 0.2);
        rocketModel.rotation.y = t * 0.6;
        moonLander.position.set(2.3, 0.2 + 0.42 + 0.01, 0);
        moonLander.rotation.y = t * 0.15;
        const vis = probes.findIndex((p) => p.visible);
        if (vis >= 0) {
          probeLabel.position.copy(probes[vis].position);
          probeLabel.position.y += vis === 2 ? 0.3 : 0.42;
        }
      }
    });

    return cleanup(
      () => stage.canvas.removeEventListener('pointerup', onTap),
      offHover,
      () => timeline.remove(),
      () => stage.dispose(),
    );
  },
};

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(255,244,214,1)');
  grd.addColorStop(0.35, 'rgba(250,214,140,.55)');
  grd.addColorStop(1, 'rgba(250,214,140,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
