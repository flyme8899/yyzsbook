import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import { circleAtLat, createStage, globeMesh, latLonToVec3, matte, textSprite } from '../core/threeKit';
import { globeTexture } from '../core/textures';
import type { Section } from '../data/types';
import { note, readout, segmented, slider, taskList } from '../ui/kit';
import { caption, cleanup } from './helpers';

const CITIES = [
  { name: '北京', lat: 39.9, lon: 116.4 },
  { name: '伦敦', lat: 51.5, lon: -0.1 },
  { name: '纽约', lat: 40.7, lon: -74.0 },
  { name: '悉尼', lat: -33.9, lon: 151.2 },
];

const SEASONS = [
  { v: 'chunfen', label: '春分', a: 270, dec: 0, date: '3 月 21 日前后' },
  { v: 'xiazhi', label: '夏至', a: 0, dec: 23.5, date: '6 月 22 日前后' },
  { v: 'qiufen', label: '秋分', a: 90, dec: 0, date: '9 月 23 日前后' },
  { v: 'dongzhi', label: '冬至', a: 180, dec: -23.5, date: '12 月 22 日前后' },
];

function dayLength(lat: number, dec: number) {
  const latR = (lat * Math.PI) / 180;
  const decR = (dec * Math.PI) / 180;
  const cosH = -Math.tan(latR) * Math.tan(decR);
  if (cosH <= -1) return 24;
  if (cosH >= 1) return 0;
  return (2 * Math.acos(cosH) * 180) / Math.PI / 15;
}

function fmtHour(h: number) {
  const hh = Math.floor(((h % 24) + 24) % 24);
  const mm = Math.round((((h % 1) + 1) % 1) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm === 60 ? 0 : mm).padStart(2, '0')}`;
}

export const ch1_3: Section = {
  id: 'ch1-3',
  chapterId: 'ch1',
  kicker: '第一章 · 第三节',
  title: '地球的运动',
  page: 21,
  headings: ['地球的自转', '地球的公转', '四季与五带'],
  intro: '地球一边绕地轴自转，一边绕太阳公转。它自己转出了昼夜，又把地轴的倾斜带成了四季。',
  points: [
    { h: '自转', t: '绕地轴、自西向东，周期约一天，产生昼夜交替。任何时刻太阳只照亮地球的一半，形成昼半球和夜半球；不同经度的地方时不同。' },
    { h: '公转', t: '绕太阳、自西向东，周期约一年。地轴倾斜且空间指向基本不变，于是有了四季和昼夜长短的变化。' },
    { h: '二分二至', t: '夏至日北半球太阳高度大、白昼长，冬至日相反；南半球季节与北半球相反。' },
    { h: '五带', t: '热带、南北温带、南北寒带，以回归线和极圈为界。我国大部分地区位于北温带。' },
  ],
  figure: { slot: 'ch1-3/day-night', page: 22, caption: '昼夜交替与晨昏线示意' },
  extend: [
    '地球自转一周实际约为 23 小时 56 分 4 秒（恒星日），我们日常使用的一天是 24 小时（太阳日）。',
    '由于地轴倾斜，南北极圈内会出现极昼和极夜；我国南极科考站所在的南极圈以南地区，夏季可看到极昼。',
  ],
  hint: '讲昼夜时，把灯放在教室一侧、让学生转动地球仪，比只看图更容易理解「太阳只照亮一半」。',
  build(stageHost, deck, side) {
    const done = {
      hour: (_: boolean) => {},
      season: (_: boolean) => {},
      zones: (_: boolean) => {},
    };
    if (side) {
      taskList(side, '探究任务', [
        { text: '把时间从 0 时拖到 24 时，看昼与夜怎样交替', done: (f) => (done.hour = f) },
        { text: '切换四个节气，比较北京昼长的变化', done: (f) => (done.season = f) },
        { text: '打开五带，找出我国大部分地区在哪一带', done: (f) => (done.zones = f) },
      ]);
    }
    const stage = createStage(stageHost, { fov: 38, dist: 8.8, minDist: 4, maxDist: 16 });
    stage.rig.pitch = 0.16;
    const cap = caption(stageHost, '拖动地球：太阳只能照亮一半，另一半是黑夜。');

    // 太阳光与太阳
    const sunLight = new THREE.DirectionalLight(0xfff0d0, 2.4);
    sunLight.position.set(8, 1.5, 0);
    stage.scene.add(sunLight);
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), new THREE.MeshBasicMaterial({ color: 0xf3c16a }));
    sun.position.set(4.1, 0, 0);
    stage.root.add(sun);
    const sunLabel = textSprite('太阳光', { size: 0.5, color: '#8a6a22', bg: 'rgba(255,247,225,.85)' });
    sunLabel.position.set(3.95, 0.8, 0);
    stage.root.add(sunLabel);

    // 昼夜场景
    const dayGroup = new THREE.Group();
    stage.root.add(dayGroup);
    const tilt = new THREE.Group();
    tilt.rotation.z = (23.5 * Math.PI) / 180;
    dayGroup.add(tilt);
    const spin = new THREE.Group();
    tilt.add(spin);

    const globe = globeMesh(1.7);
    globe.material = new THREE.MeshStandardMaterial({ map: globeTexture(), roughness: 0.95 });
    spin.add(globe);

    const dots: { c: (typeof CITIES)[number]; mesh: THREE.Mesh; label: THREE.Sprite }[] = [];
    for (const c of CITIES) {
      const pos = latLonToVec3(c.lat, c.lon, 1.73);
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), matte(0xd9a441, { flat: false }));
      m.position.copy(pos);
      const lb = textSprite(c.name, { size: 0.42, bg: 'rgba(255,252,243,.9)', color: '#5b5040' });
      lb.position.copy(pos.clone().multiplyScalar(1.16));
      spin.add(m, lb);
      dots.push({ c, mesh: m, label: lb });
    }

    // 晨昏线（垂直于阳光的大圆）
    const termPts: THREE.Vector3[] = [];
    for (let a = 0; a <= 360; a += 3) {
      termPts.push(new THREE.Vector3(0, Math.cos((a * Math.PI) / 180) * 1.72, Math.sin((a * Math.PI) / 180) * 1.72));
    }
    const terminator = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(termPts),
      new THREE.LineBasicMaterial({ color: 0xc2714f, transparent: true, opacity: 0.85 }),
    );
    dayGroup.add(terminator);
    const termLabel = textSprite('晨昏线', { size: 0.44, color: '#a4602f', bg: 'rgba(255,250,240,.8)' });
    termLabel.position.set(0, 2.05, 0);
    dayGroup.add(termLabel);

    // 公转场景
    const rev = new THREE.Group();
    rev.visible = false;
    stage.root.add(rev);
    const orbitR = 4.0;
    const orbitPts: THREE.Vector3[] = [];
    for (let a = 0; a <= 360; a += 2) {
      orbitPts.push(new THREE.Vector3(Math.cos((a * Math.PI) / 180) * orbitR, 0, Math.sin((a * Math.PI) / 180) * orbitR));
    }
    rev.add(
      new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(orbitPts),
        new THREE.LineBasicMaterial({ color: 0x9a8d7b, transparent: true, opacity: 0.4 }),
      ),
    );
    const sun2 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14), new THREE.MeshBasicMaterial({ color: 0xf3c16a }));
    rev.add(sun2);
    const sun2Label = textSprite('太阳', { size: 0.5, color: '#8a6a22', bg: 'rgba(255,247,225,.85)' });
    sun2Label.position.set(0, 0.85, 0);
    rev.add(sun2Label);

    const earthPivot = new THREE.Group();
    rev.add(earthPivot);
    const earthTilt = new THREE.Group();
    earthTilt.rotation.z = (23.5 * Math.PI) / 180;
    earthPivot.add(earthTilt);
    const earth = globeMesh(0.55);
    earth.material = new THREE.MeshStandardMaterial({ map: globeTexture(), roughness: 0.92 });
    earthTilt.add(earth);

    // 五带（可开关）
    const zones = new THREE.Group();
    const zoneDefs = [
      { lat: 90, h: 23.5, color: 0xcfe3e6, name: '北寒带' },
      { lat: 66.5, h: 43, color: 0xa9c7a0, name: '北温带' },
      { lat: 23.5, h: 47, color: 0xe0c48c, name: '热带' },
      { lat: -23.5, h: 43, color: 0xa9c7a0, name: '南温带' },
      { lat: -66.5, h: 23.5, color: 0xcfe3e6, name: '南寒带' },
    ];
    for (const z of zoneDefs) {
      const phiStart = 0;
      const thetaStart = ((90 - z.lat) * Math.PI) / 180;
      const thetaLen = (z.h * Math.PI) / 180;
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.558, 32, 16, phiStart, Math.PI * 2, Math.max(0, thetaStart), thetaLen),
        new THREE.MeshBasicMaterial({ color: z.color, transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
      );
      zones.add(m);
    }
    zones.visible = false;
    earthTilt.add(zones);

    // 直射点标记
    const subMark = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.06, 16), new THREE.MeshBasicMaterial({ color: 0xc2714f, side: THREE.DoubleSide }));
    earthTilt.add(subMark);

    // 轨道方向箭头
    const arrowPts: THREE.Vector3[] = [];
    for (let a = 20; a <= 70; a += 2) {
      arrowPts.push(new THREE.Vector3(Math.cos((a * Math.PI) / 180) * (orbitR + 0.45), 0.02, Math.sin((a * Math.PI) / 180) * (orbitR + 0.45)));
    }
    rev.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arrowPts), new THREE.LineBasicMaterial({ color: 0x8a7c63 })));
    const dirLabel = textSprite('公转方向：自西向东', { size: 0.42, color: '#6b6154' });
    dirLabel.position.set(orbitR * 0.68, 0.35, orbitR * 0.68);
    rev.add(dirLabel);

    // 节气位置
    const seasonLabels: THREE.Sprite[] = [];
    for (const s of SEASONS) {
      const a = (s.a * Math.PI) / 180;
      const lb = textSprite(s.label, { size: 0.46, bg: 'rgba(255,252,243,.88)', color: '#5b5040' });
      lb.position.set(Math.cos(a) * (orbitR + 0.75), 0.25, Math.sin(a) * (orbitR + 0.75));
      rev.add(lb);
      seasonLabels.push(lb);
    }

    // 控制台
    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    let mode = 'day';
    let hour = 12;

    const cityRead = readout(body, []);
    function renderDay() {
      body.innerHTML = '';
      slider(body, {
        label: '北京时间',
        min: 0,
        max: 24,
        step: 0.25,
        value: hour,
        format: (v) => fmtHour(v),
        play: { speed: 2.2, loop: false },
        ticks: [
          { v: 0, label: '0 时' },
          { v: 6, label: '6 时' },
          { v: 12, label: '12 时' },
          { v: 18, label: '18 时' },
          { v: 24, label: '24 时' },
        ],
        onInput: (v) => {
          hour = v;
          if (v >= 21) done.hour(true);
          updateDay();
        },
      });
      const r = readout(body, CITIES.map((c) => ({ key: c.name, label: `${c.name} · 当地时间`, value: '—' })));
      cityReadEl = r;
      note(body, '太阳只能照亮地球的一半；不同经度的地方，地方时不同。');
      updateDay();
    }
    let cityReadEl: ReturnType<typeof readout> | null = null;

    function updateDay() {
      const utc = hour - 8;
      const subsolar = 180 - utc * 15;
      spin.rotation.y = (-subsolar * Math.PI) / 180;
      for (const d of dots) {
        const lst = (utc + d.c.lon / 15 + 24) % 24;
        const isDay = lst >= 6 && lst < 18;
        (d.mesh.material as THREE.MeshStandardMaterial).color.set(isDay ? 0xd9a441 : 0x4b6580);
        d.mesh.scale.setScalar(isDay ? 1 : 1.15);
        cityReadEl?.set(d.c.name, `${fmtHour(lst)} · ${isDay ? '昼' : '夜'}`);
        cityReadEl?.setTone(d.c.name, isDay ? 'day' : 'night');
      }
      cap.set(`北京时间 ${fmtHour(hour)}：太阳直射点大约在 ${Math.abs(subsolar).toFixed(0)}°${subsolar >= 0 ? 'E' : 'W'}，晨昏线把地球分成昼、夜两半。`);
    }

    let seasonRead: ReturnType<typeof readout> | null = null;
    function renderRev() {
      body.innerHTML = '';
      const seg = el('div');
      body.appendChild(seg);
      segmented(seg, {
        options: SEASONS.map((s) => ({ v: s.v, label: s.label })),
        value: 'xiazhi',
        onChange: (v) => setSeason(v),
      });
      seasonRead = readout(body, [
        { key: 'dec', label: '太阳直射点', value: '23.5°N' },
        { key: 'bj', label: '北京昼长', value: '14 小时 50 分' },
        { key: 'polar', label: '极昼极夜', value: '北极圈内极昼' },
      ]);
      const zoneRow = el('div', { class: 'chip-row' });
      const zb = el('button', { class: 'chip', type: 'button', text: '显示五带' });
      zb.addEventListener('click', () => {
        if (!zones.visible) done.zones(true);
        zones.visible = !zones.visible;
        zb.classList.toggle('on', zones.visible);
        cap.set(zones.visible ? '五带以回归线和极圈为界；我国大部分地区位于北温带。' : '切换节气，观察太阳直射点和昼夜长短的变化。');
      });
      zoneRow.appendChild(zb);
      body.appendChild(zoneRow);
      note(body, '地轴倾斜且指向基本不变，是四季和昼夜长短变化的根本原因。轨道与天体大小均为示意。');
      setSeason('xiazhi');
    }

    const seasonSeen = new Set<string>();
    function setSeason(v: string) {
      seasonSeen.add(v);
      if (seasonSeen.size >= 3) done.season(true);
      const s = SEASONS.find((x) => x.v === v) ?? SEASONS[1];
      const a = (s.a * Math.PI) / 180;
      earthPivot.position.set(Math.cos(a) * orbitR, 0, Math.sin(a) * orbitR);
      // 直射点
      const p = latLonToVec3(s.dec, 0, 0.56);
      subMark.position.copy(p);
      subMark.lookAt(p.clone().multiplyScalar(2));
      seasonLabels.forEach((lb, i) => (lb.material.opacity = SEASONS[i].v === v ? 1 : 0.55));
      const dl = dayLength(39.9, s.dec);
      const hours = Math.floor(dl);
      const mins = Math.round((dl - hours) * 60);
      seasonRead?.set('dec', `${Math.abs(s.dec)}°${s.dec >= 0 ? 'N' : 'S'}`);
      seasonRead?.set('bj', s.dec === 0 ? '12 小时' : `${hours} 小时 ${mins} 分`);
      seasonRead?.set('polar', s.dec > 0 ? '北极圈内极昼' : s.dec < 0 ? '北极圈内极夜' : '全球昼夜平分');
      cap.set(`${s.label}（${s.date}）：太阳直射${s.dec === 0 ? '赤道' : s.dec > 0 ? '北回归线' : '南回归线'}，北京昼长约 ${hours} 小时 ${mins} 分。`);
    }

    function applyMode(m: string) {
      mode = m;
      dayGroup.visible = m === 'day';
      rev.visible = m === 'rev';
      sun.visible = m === 'day';
      sunLabel.visible = m === 'day';
      stage.rig.dist = m === 'day' ? 8.8 : 11.5;
      stage.rig.pitch = m === 'day' ? 0.16 : 0.72;
      stage.rig.autoRotate = 0;
      if (m === 'day') {
        renderDay();
        cap.set('拖动地球，或滑动时间：阳光从画面右侧照来，只能照亮地球的一半。');
      } else {
        renderRev();
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'day', label: '昼夜交替' },
        { v: 'rev', label: '公转与四季' },
      ],
      value: 'day',
      onChange: applyMode,
    });

    applyMode('day');

    stage.onFrame((dt) => {
      if (mode === 'rev') {
        earth.rotation.y += dt * 0.25;
        earthTilt.rotation.y += dt * 0.05;
      }
    });

    return cleanup(() => stage.dispose());
  },
};
