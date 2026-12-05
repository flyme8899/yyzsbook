import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { createStage, globeMesh, latLonToVec3, matte, textSprite } from '../core/threeKit';
import { globeTexture } from '../core/textures';
import type { Section } from '../data/types';
import { segmented, note, taskList } from '../ui/kit';
import { arcCurve, caption, cleanup, hoverable, lineOfCurve, pick, ripple, toast } from './helpers';

const MODES = [
  { v: 'what', label: '学什么' },
  { v: 'why', label: '为什么学' },
  { v: 'how', label: '怎么学' },
];

const STUDY_NOTE: Record<string, string> = {
  观察: '留心身边的地理现象，提出问题。',
  读图: '会读地图、会用图表，从图里找答案。',
  联系生活: '把课本知识和日常生活连起来。',
};

const NOTES: Record<string, string> = {
  what: '拖动地球：地理既看自然，也看区域、家乡和经济文化。点一点标记，看看它们分别属于哪一类。',
  why: '看这些联系：一件商品、一次旅行、一场天气，都把不同地方连在一起——这就是全球眼光。',
  how: '观察、读图、联系生活：把这三件「工具」拖进你的学习里。',
};

export const firstClass: Section = {
  id: 'first-class',
  chapterId: 'start',
  kicker: '地理第一课',
  title: '与同学们谈地理',
  page: 1,
  headings: ['地理课学习些什么', '学习地理有什么用', '怎样学好地理'],
  intro: '地理是一门「看世界」的课。它把地球的自然环境、不同区域、祖国与家乡，以及人们的经济文化活动，放进同一张图里来看。',
  points: [
    { h: '学什么', t: '既看地球的自然环境（地形、气候、河湖），也看世界不同区域、祖国和家乡，还看经济、文化现象，并关注人类活动与地理环境的关系。' },
    { h: '有什么用', t: '认识并尊重自然规律；热爱家乡和祖国；具备全球眼光；学会用综合和区域的方法看问题；练就读图、用数据、观察身边环境的技能。' },
    { h: '怎么学', t: '善于观察、提出问题；会读图、用图；把知识联系生活实际；不断拓宽视野。' },
  ],
  figure: {
    slot: 'lesson/first-class',
    page: 1,
    caption: '地理第一课课文插图（与同学们谈地理）',
  },
  extend: [
    '今天的地理不只用纸图：卫星影像、定位导航、气象雷达都在提供新资料。把课本教的方法用在这些新资料上，就是很好的拓展练习。',
  ],
  hint: '先请学生说说「上学路上看到的一件事」，再回到三个板块，比直接讲定义更容易进入。',
  build(stageHost, deck, side) {
    const narrow = window.matchMedia('(max-width: 900px)').matches;
    /** 探究任务完成标记 */
    const done = {
      marks: (_: boolean) => {},
      modes: (_: boolean) => {},
      study: (_: boolean) => {},
    };
    const seen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '点 3 个地球标记，说说它们属于哪一类', done: (f) => (done.marks = f) },
        { text: '三个板块都看一遍：学什么 / 为什么学 / 怎么学', done: (f) => (done.modes = f) },
        { text: '把三件学习工具都点一遍', done: (f) => (done.study = f) },
      ]);
    }
    const zoomOut = narrow ? 1.45 : 1;
    const stage = createStage(stageHost, { fov: 36, dist: 6.6 * zoomOut, minDist: 4.4, maxDist: 14, autoRotate: 0.12 });
    stage.rig.pitch = 0.24;

    const globe = globeMesh(2.05);
    globe.material = new THREE.MeshStandardMaterial({ map: globeTexture(), roughness: 0.93 });
    const tilt = new THREE.Group();
    tilt.rotation.z = 0.15;
    tilt.add(globe);
    stage.root.add(tilt);

    const cap = caption(stageHost, '');

    // 标记：自然 / 区域 / 家乡 / 经济文化
    const marks: { p: [number, number]; label: string; kind: string; color: number; fact: string }[] = [
      { p: [39.9, 116.4], label: '北京', kind: '祖国 · 城市', color: 0xc2714f, fact: '祖国的首都，也是我们身边的地理课堂。' },
      { p: [29.7, 91.1], label: '青藏高原', kind: '自然环境', color: 0x6d8659, fact: '高海拔、低气温，是理解地形影响气候的好例子。' },
      { p: [-3.1, -60.0], label: '亚马孙雨林', kind: '自然环境', color: 0x4f7d55, fact: '湿热的气候孕育了世界最大的热带雨林。' },
      { p: [51.9, 4.5], label: '鹿特丹港', kind: '经济 · 交通', color: 0x3a6f8a, fact: '港口把欧洲与世界各地连成一张贸易网。' },
      { p: [40.7, -74.0], label: '纽约', kind: '区域 · 城市', color: 0x8a7ba8, fact: '不同区域的人口、产业与景观差异很大。' },
      { p: [-33.9, 18.4], label: '开普敦', kind: '区域 · 家乡', color: 0xd9a441, fact: '每个地方都有自己的自然环境与生活方式。' },
    ];

    const markGroup = new THREE.Group();
    const pickables: THREE.Object3D[] = [];
    for (const m of marks) {
      const pos = latLonToVec3(m.p[0], m.p[1], 2.09);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), matte(m.color, { flat: false }));
      dot.position.copy(pos);
      dot.userData.pick = m.label;
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.07, 0.095, 20),
        new THREE.MeshBasicMaterial({ color: m.color, transparent: true, opacity: 0.5, side: THREE.DoubleSide }),
      );
      ring.position.copy(pos.clone().multiplyScalar(1.002));
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      const lb = textSprite(m.label, { size: 0.4, bg: 'rgba(255,252,243,.9)', color: '#3c352c' });
      lb.position.copy(pos.clone().multiplyScalar(1.02));
      markGroup.add(dot, ring, lb);
      pickables.push(dot);
    }
    stage.root.add(markGroup);

    // 全球联系弧线
    const arcs = new THREE.Group();
    const bj = latLonToVec3(39.9, 116.4, 2.06);
    const targets: [number, number][] = [
      [51.9, 4.5],
      [40.7, -74.0],
      [-33.9, 18.4],
      [-3.1, -60.0],
    ];
    for (const t of targets) {
      const curve = arcCurve(bj, latLonToVec3(t[0], t[1], 2.06), 0.32);
      arcs.add(lineOfCurve(curve, 0xc2714f, 0.7));
    }
    arcs.visible = false;
    stage.root.add(arcs);

    // 「怎么学」三件小道具
    const study = new THREE.Group();
    const glass = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 18), matte(0xd9a441));
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.26, 8), matte(0xb98a2f));
    handle.position.set(0, -0.26, 0);
    handle.rotation.z = 0.4;
    glass.add(rim, handle);
    glass.position.set(-1.25, 1.45, 0.5);

    const mapPlane = new THREE.Group();
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.02, 0.38), matte(0xf4ecd8));
    const line1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.005, 0.02), matte(0x8aa273));
    line1.position.set(0, 0.015, 0.06);
    const line2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.005, 0.02), matte(0xc2714f));
    line2.position.set(-0.05, 0.015, -0.06);
    mapPlane.add(sheet, line1, line2);
    mapPlane.position.set(0, 1.62, 0.35);
    mapPlane.rotation.y = 0.4;

    const book = new THREE.Group();
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.44), matte(0x2f6f6a));
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.4), matte(0xf7f0e0));
    pages.position.y = 0.055;
    book.add(cover, pages);
    book.position.set(1.15, 1.5, 0.55);
    book.rotation.y = -0.35;
    glass.userData.pick = '观察';
    mapPlane.userData.pick = '读图';
    book.userData.pick = '联系生活';
    study.add(glass, mapPlane, book);
    study.visible = false;
    stage.root.add(study);

    const labelMap: Record<string, THREE.Sprite> = {};
    const howLabels = ['观察', '读图', '联系生活'];
    study.children.forEach((o, i) => {
      const s = textSprite(howLabels[i], { size: 0.4, bg: 'rgba(255,252,243,.86)', color: '#5b5040' });
      s.position.copy(o.position).add(new THREE.Vector3(0, 0.34, 0));
      stage.root.add(s);
      labelMap[howLabels[i]] = s;
    });

    let mode = 'what';
    const modesSeen = new Set<string>();
    const studySeen = new Set<string>();
    function applyMode(next: string) {
      mode = next;
      modesSeen.add(next);
      if (modesSeen.size >= 3) done.modes(true);
      markGroup.visible = next !== 'how';
      arcs.visible = next === 'why';
      study.visible = next === 'how';
      Object.values(labelMap).forEach((s) => (s.visible = next === 'how'));
      if (next === 'what') {
        tilt.rotation.z = 0.15;
        stage.rig.autoRotate = 0.12;
        stage.rig.dist = 6.6 * zoomOut;
      } else if (next === 'why') {
        tilt.rotation.z = 0.05;
        stage.rig.autoRotate = 0.05;
        stage.rig.dist = 7.2 * zoomOut;
      } else {
        study.rotation.y = 0;
        stage.rig.autoRotate = 0;
        stage.rig.dist = 6.2 * zoomOut;
      }
      cap.set(NOTES[next]);
    }

    segmented(deck, { options: MODES, value: 'what', onChange: applyMode });
    const hint = note(deck, '点按地球上的圆点，读一条与这个地点有关的小知识。');
    applyMode('what');

    const onTap = (ev: PointerEvent) => {
      if (mode === 'how') {
        // 三件学习工具：点中哪一件，就把它记进任务里
        const hit = pick(stage, ev, study.children);
        if (hit) {
          ripple(stageHost, ev);
          studySeen.add(hit);
          cap.set(`${hit}：${STUDY_NOTE[hit] ?? ''}`);
          if (studySeen.size >= 3) done.study(true);
        }
        return;
      }
      const p = pick(stage, ev, pickables);
      if (!p) return;
      const m = marks.find((x) => x.label === p);
      if (m) {
        ripple(stageHost, ev);
        toast(stageHost, `${m.label} · ${m.kind}｜${m.fact}`, 2600);
        hint.textContent = `${m.label}：${m.kind}`;
        seen.add(p);
        if (seen.size >= 3) done.marks(true);
      }
    };
    stage.canvas.addEventListener('pointerup', onTap);
    const offHover = hoverable(stage, pickables, (name) => {
      if (!name) return;
      const m = marks.find((x) => x.label === name);
      if (m) hint.textContent = `${m.label}：${m.kind} —— 点一下读一条`;
    });

    stage.onFrame((_dt, t) => {
      if (mode === 'how') {
        study.children.forEach((o, i) => {
          o.position.y = [1.45, 1.62, 1.5][i] + Math.sin(t * 1.1 + i * 1.7) * 0.05;
          o.rotation.y += 0.004;
        });
      }
    });

    return cleanup(
      () => stage.canvas.removeEventListener('pointerup', onTap),
      offHover,
      () => stage.dispose(),
    );
  },
};
