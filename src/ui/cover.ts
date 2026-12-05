import * as THREE from 'three';
import { el } from '../core/dom';
import { C, H } from '../core/palette';
import { createStage, globeMesh, latLonToVec3 } from '../core/threeKit';
import { globeTexture } from '../core/textures';

export function coverView(go: (hash: string) => void) {
  const root = el('div', { class: 'cover' });

  const text = el('div', { class: 'cover-text' });
  text.append(
    el('div', { class: 'cover-eyebrow', text: '人教版《地理》七年级上册 · 2024 年秋' }),
    el('h1', { class: 'cover-title' }, '课堂地理小册', el('span', { text: '会 动 的 地 理 书' })),
    el('p', {
      class: 'cover-lead',
      text: '把课本里的地球、地图、陆地和海洋、天气与气候……变成可以拖、可以点、可以滑的课堂现场。全书二十一个条目，一项一节，一节一处真交互。',
    }),
  );

  const actions = el(
    'div',
    { class: 'cover-actions' },
    el('button', { class: 'big-btn', type: 'button', onclick: () => go('#/s/first-class') }, '从地理第一课开始', el('span', { text: '→' })),
    el('button', { class: 'big-btn ghost', type: 'button', onclick: () => go('#/toc') }, '全书目录'),
    el('button', { class: 'big-btn ghost', type: 'button', onclick: () => go('#/') }, '← 选择教材'),
  );
  text.appendChild(actions);

  text.appendChild(
    el(
      'div',
      { class: 'cover-meta' },
      el('div', {}, el('b', { text: '课目' }), el('br'), document.createTextNode('地理第一课 · 六章 15 节 · 2 个跨学科主题 · 附录')),
      el('div', {}, el('b', { text: '交互' }), el('br'), document.createTextNode('3D 地球仪 · 地形剖面 · 气候图 · 校园设计')),
      el('div', {}, el('b', { text: '适配' }), el('br'), document.createTextNode('桌面双页书册 · 手机单栏')),
    ),
  );
  text.appendChild(
    el('p', {
      class: 'cover-note',
      text: '教学演示：依据人教版《地理》七年级上册（2024 年秋，根据 2022 年版课标修订）的课目结构制作，用于帮助学生理解这本课本；不是官方教材本身。课文插图与官方地图选自该教材，用于配套学习；标有「拓展」的内容为补充材料。',
    }),
  );

  const stageHost = el('div', { class: 'cover-stage' });
  root.append(text, stageHost);

  const stage = createStage(stageHost, { fov: 34, dist: 7.8, minDist: 5.2, maxDist: 11, autoRotate: 0.16 });
  const globe = globeMesh(2.1);
  globe.material = new THREE.MeshStandardMaterial({
    map: globeTexture(),
    roughness: 0.92,
    metalness: 0.0,
  });
  const tilt = new THREE.Group();
  tilt.rotation.z = (23.5 * Math.PI) / 180;
  tilt.add(globe);
  stage.root.add(tilt);

  // 大气光晕
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(2.28, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0xdfeeea, transparent: true, opacity: 0.16, side: THREE.BackSide }),
  );
  stage.root.add(halo);

  // 两极与地轴
  const axis = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 5.3, 8),
    new THREE.MeshBasicMaterial({ color: 0x8a7c63, transparent: true, opacity: 0.55 }),
  );
  tilt.add(axis);
  for (const lat of [90, -90]) {
    const p = latLonToVec3(lat, 0, 2.12);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshBasicMaterial({ color: C.clay }));
    cap.position.copy(p);
    stage.root.add(cap);
  }

  // 一圈淡淡的轨道点，暗示「在宇宙中」
  const ringPts: THREE.Vector3[] = [];
  for (let a = 0; a <= 360; a += 3) {
    ringPts.push(new THREE.Vector3(Math.cos((a * Math.PI) / 180) * 2.9, 0, Math.sin((a * Math.PI) / 180) * 2.9));
  }
  const ring = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(ringPts),
    new THREE.LineBasicMaterial({ color: 0xb9a889, transparent: true, opacity: 0.4 }),
  );
  ring.rotation.x = 0.32;
  stage.root.add(ring);

  stage.rig.pitch = 0.18;

  return {
    el: root,
    dispose() {
      stage.dispose();
    },
  };
}
