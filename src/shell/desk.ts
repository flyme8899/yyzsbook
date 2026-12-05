/** 书桌首页：一摞课本 + 地球仪 + 窗格光斑 + 学科卡片
 *  固定机位，鼠标移动带轻微视差；点书堆或卡片进入书页。
 */
import * as THREE from 'three';
import { woodTexture, lightPoolTexture, coverTexture, globeTexture } from './textures';

export type View = { el: HTMLElement; dispose: () => void };

const BOOKS = [
  { title: '地理', sub: '必修 第一册', base: '#a8684a', accent: '#8a4f38', art: 'plain' as const },
  { title: '地理', sub: '八年级 下册', base: '#7f6a9a', accent: '#5f4d7c', art: 'globe' as const },
  { title: '地理', sub: '八年级 上册', base: '#8a7a4e', accent: '#6f6238', art: 'wave' as const },
  { title: '地理', sub: '七年级 下册', base: '#3a7d9a', accent: '#2a5f7c', art: 'wave' as const },
  { title: '地理', sub: '七年级 上册', base: '#2f8f86', accent: '#1d6f73', art: 'globe' as const },
];

export function deskView(go: (hash: string) => void, onOverview: () => void): View {
  const el = document.createElement('div');
  el.className = 'desk';
  const mount = document.createElement('div');
  mount.className = 'desk-stage';
  el.appendChild(mount);

  /* ───────── 场景 ───────── */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'desk-canvas';
  mount.appendChild(renderer.domElement);

  scene.background = new THREE.Color(0x1a120c);
  scene.add(new THREE.AmbientLight(0xffe2c0, 0.34));
  const lamp = new THREE.SpotLight(0xffc98a, 62, 30, 0.62, 0.75, 1.4);
  lamp.position.set(-3.4, 8.2, 3.2);
  lamp.target.position.set(0, 0, 0);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(2048, 2048);
  lamp.shadow.bias = -0.0004;
  lamp.shadow.radius = 5;
  scene.add(lamp, lamp.target);
  const rim = new THREE.DirectionalLight(0x9db8d8, 0.35);
  rim.position.set(5, 4, -5);
  scene.add(rim);

  // 桌面
  const desk = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 20),
    new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.82, metalness: 0.02 }),
  );
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  scene.add(desk);

  // 窗格光斑
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(17, 14),
    new THREE.MeshBasicMaterial({
      map: lightPoolTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.9,
    }),
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0.2, 0.012, 0.5);
  scene.add(pool);

  /* ───────── 书堆 ───────── */
  const stack = new THREE.Group();
  const BW = 2.25;
  const BD = 3.1;
  const BH = 0.24;
  const pageMat = new THREE.MeshStandardMaterial({ color: 0xf2ead8, roughness: 0.9 });
  let y = 0;
  BOOKS.forEach((b, i) => {
    const cover = coverTexture(b);
    const spineMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(b.base).multiplyScalar(0.8), roughness: 0.75 });
    const top = new THREE.MeshStandardMaterial({ map: cover, roughness: 0.62 });
    const mats = [pageMat, spineMat, top, spineMat, spineMat, spineMat];
    const book = new THREE.Mesh(new THREE.BoxGeometry(BW, BH, BD), mats);
    book.position.set((i % 2 ? 0.05 : -0.04) * (i + 1) * 0.5, y + BH / 2, 0);
    book.rotation.y = ((i % 3) - 1) * 0.035 + i * 0.012;
    book.castShadow = true;
    book.receiveShadow = true;
    stack.add(book);
    y += BH;
  });
  stack.position.set(-0.55, 0, 0.1);
  scene.add(stack);

  /* ───────── 地球仪 ───────── */
  const globe = new THREE.Group();
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.56, 48, 32),
    new THREE.MeshStandardMaterial({ map: globeTexture(), roughness: 0.55, metalness: 0.05 }),
  );
  ball.castShadow = true;
  const tilt = new THREE.Group();
  tilt.rotation.z = 0.41; // 23.5°
  tilt.add(ball);
  const arc = new THREE.Mesh(
    new THREE.TorusGeometry(0.64, 0.02, 8, 48),
    new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.45, metalness: 0.6 }),
  );
  arc.rotation.y = Math.PI / 2;
  arc.rotation.x = 0.41;
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.42, 10),
    new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.45, metalness: 0.6 }),
  );
  neck.position.y = -0.62;
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.44, 0.1, 28),
    new THREE.MeshStandardMaterial({ color: 0x24201c, roughness: 0.4, metalness: 0.55 }),
  );
  pedestal.position.y = -0.86;
  pedestal.castShadow = true;
  globe.add(tilt, arc, neck, pedestal);
  globe.position.set(2.05, 0.9, -0.3);
  scene.add(globe);

  /* ───────── 机位与视差 ───────── */
  const base = new THREE.Vector3(0.1, 8.4, 9.4);
  const look = new THREE.Vector3(0.1, 0.2, 0.3);
  const mouse = { x: 0, y: 0, gx: 0, gy: 0 };
  const onMove = (e: PointerEvent) => {
    const r = mount.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1;
    mouse.y = ((e.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1;
  };
  window.addEventListener('pointermove', onMove);

  const resize = () => {
    const w = mount.clientWidth || 1;
    const h = mount.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // 竖屏拉远一点，保证书堆与地球仪都在画面里
    camera.fov = w / h < 0.9 ? 52 : w / h < 1.3 ? 42 : 34;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(mount);
  resize();

  let raf = 0;
  let disposed = false;
  const t0 = performance.now();
  const loop = () => {
    if (disposed) return;
    raf = requestAnimationFrame(loop);
    const t = (performance.now() - t0) / 1000;
    mouse.gx += (mouse.x - mouse.gx) * 0.06;
    mouse.gy += (mouse.y - mouse.gy) * 0.06;
    camera.position.set(base.x + mouse.gx * 0.55, base.y - mouse.gy * 0.32, base.z);
    camera.lookAt(look);
    ball.rotation.y = t * 0.22;
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(loop);

  /* ───────── 覆盖层 ───────── */
  const brand = document.createElement('div');
  brand.className = 'desk-brand';
  brand.innerHTML = '<b>活页课本</b><span>纸上得来，不再浅</span>';

  const search = document.createElement('div');
  search.className = 'desk-search';
  search.innerHTML = '<input type="search" placeholder="搜一节课或一张活页，比如「等高线」「地球公转」" /><button type="button">活页总览</button>';
  search.querySelector('button')!.addEventListener('click', onOverview);

  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'desk-card';
  card.innerHTML = '<b>地理</b><span>人教版 · 七年级上册 · 2024 年版</span><em>点一下，翻开课本</em>';
  card.addEventListener('click', () => go('#/book'));

  const start = document.createElement('button');
  start.type = 'button';
  start.className = 'desk-start';
  start.innerHTML = '<i>从这里开始</i><b>地球的宇宙环境</b><span>人教版 地理 七年级上册 · 第一章 · 第 5 页</span>';
  start.addEventListener('click', () => go('#/book'));

  const foot = document.createElement('div');
  foot.className = 'desk-foot';
  foot.innerHTML = '<span>课堂地理小册 · 活页版</span><span>课本页面为程序化绘制的版式示意，教材版权归人民教育出版社</span>';

  const vignette = document.createElement('div');
  vignette.className = 'desk-vignette';

  el.append(vignette, brand, search, card, start, foot);

  const dispose = () => {
    disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener('pointermove', onMove);
    renderer.dispose();
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        for (const mm of mats) {
          const t = (mm as THREE.MeshStandardMaterial).map;
          if (t) t.dispose();
          mm.dispose();
        }
      }
    });
  };

  return { el, dispose };
}
