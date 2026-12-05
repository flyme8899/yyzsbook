/** 3D 书本：摊开双页、纸张弯曲翻页、纸堆厚度、插图热点
 *  点或拖书页翻页；点右页插图框打开活页；键盘 ← → 翻页。
 */
import * as THREE from 'three';
import type { Chapter, Section } from '../data/types';
import { leftPageTexture, rightPageTexture, PAGE_W, PAGE_H, FIG } from './pageTexture';
import type { View } from './desk';

const PW = 3.1; // 页宽（世界单位）
const PH = PW * (PAGE_H / PAGE_W);
const DIP = 0.3; // 书脊处下凹
const SEG = 24;

type Spread = { sec: Section; ch: Chapter };

/** 页面几何：side=1 右页（x ∈ [0, PW]），side=-1 左页（x ∈ [-PW, 0]）
 *  贴图 u=0 恒在页面左边缘：右页左缘即书脊，左页左缘即外缘 —— 两侧文字都不镜像
 */
function pageGeometry(side: 1 | -1 = 1) {
  const g = new THREE.PlaneGeometry(PW, PH, SEG, 1);
  g.rotateX(-Math.PI / 2);
  g.translate((side * PW) / 2, 0, 0);
  return g;
}

/** 弯曲：u 为「距书脊的归一化距离」，书脊处下凹；a 为翻动角（0 右侧 → π 左侧） */
function bend(geo: THREE.BufferGeometry, a: number) {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const curl = Math.sin(a) * 0.42;
  for (let i = 0; i < pos.count; i++) {
    const u = Math.abs(pos.getX(i)) / PW;
    const y = -DIP * (1 - u) * (1 - u) + curl * Math.sin(u * Math.PI) * PW * 0.3;
    pos.setY(i, y);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

function canvasTex(c: HTMLCanvasElement, mirror = false) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (mirror) {
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.x = -1;
    t.offset.x = 1;
  }
  return t;
}

export function bookView(
  spreads: Spread[],
  startIndex: number,
  onLeaf: (sid: string) => void,
  onBack: () => void,
): View & { goto: (i: number) => void; index: () => number } {
  const el = document.createElement('div');
  el.className = 'book3d';
  const mount = document.createElement('div');
  mount.className = 'book3d-stage';
  el.appendChild(mount);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a120c);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'book3d-canvas';
  mount.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xfff0dc, 0.55));
  const key = new THREE.DirectionalLight(0xfff2dc, 2.1);
  key.position.set(-2.5, 8, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -7;
  key.shadow.camera.right = 7;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.bias = -0.0006;
  key.shadow.radius = 4;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xbcd0e0, 0.4);
  fill.position.set(5, 3, -4);
  scene.add(fill);

  // 桌面
  const desk = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 30),
    new THREE.MeshStandardMaterial({ color: 0x5a3d27, roughness: 0.85 }),
  );
  desk.rotation.x = -Math.PI / 2;
  desk.position.y = -0.72;
  desk.receiveShadow = true;
  scene.add(desk);

  const book = new THREE.Group();
  scene.add(book);

  // 纸堆（左右）
  const stackMat = new THREE.MeshStandardMaterial({ color: 0xefe6d2, roughness: 0.95 });
  const stackL = new THREE.Mesh(new THREE.BoxGeometry(PW, 1, PH), stackMat);
  const stackR = new THREE.Mesh(new THREE.BoxGeometry(PW, 1, PH), stackMat);
  stackL.position.set(-PW / 2, 0, 0);
  stackR.position.set(PW / 2, 0, 0);
  stackL.castShadow = stackR.castShadow = true;
  stackL.receiveShadow = stackR.receiveShadow = true;
  book.add(stackL, stackR);
  // 封面底板
  const coverMat = new THREE.MeshStandardMaterial({ color: 0x1d6f73, roughness: 0.7 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(PW * 2 + 0.16, 0.06, PH + 0.14), coverMat);
  board.castShadow = true;
  board.receiveShadow = true;
  book.add(board);

  // 静态左右页
  const matL = new THREE.MeshStandardMaterial({ roughness: 0.92, side: THREE.DoubleSide });
  const matR = new THREE.MeshStandardMaterial({ roughness: 0.92, side: THREE.DoubleSide });
  const geoL = pageGeometry(-1);
  const geoR = pageGeometry(1);
  const pageL = new THREE.Mesh(geoL, matL);
  const pageR = new THREE.Mesh(geoR, matR);
  pageL.position.y = 0.035;
  pageR.position.y = 0.035;
  pageL.receiveShadow = pageR.receiveShadow = true;
  bend(geoL, Math.PI);
  bend(geoR, 0);
  book.add(pageL, pageR);

  // 翻动页：正面 = 离开的那页，背面 = 到达的那页
  const flipGeo = pageGeometry(1);
  const flipFront = new THREE.MeshStandardMaterial({ roughness: 0.92, side: THREE.FrontSide });
  const flipBack = new THREE.MeshStandardMaterial({ roughness: 0.92, side: THREE.BackSide });
  const flip = new THREE.Group();
  const flipMesh = new THREE.Mesh(flipGeo, [flipFront, flipBack]);
  flipMesh.castShadow = true;
  flipMesh.receiveShadow = true;
  flip.add(flipMesh);
  flip.visible = false;
  flip.position.y = 0.05;
  book.add(flip);

  // 热点发光框（贴在右页插图位置）
  const hot = new THREE.Mesh(
    new THREE.PlaneGeometry(PW * FIG.w, PH * FIG.h),
    new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.0, depthWrite: false }),
  );
  hot.rotation.x = -Math.PI / 2;
  hot.position.set(PW * (FIG.x + FIG.w / 2), 0.07, PH * (FIG.y + FIG.h / 2 - 0.5));
  book.add(hot);

  /* ───────── 状态 ───────── */
  let idx = Math.max(0, Math.min(spreads.length - 1, startIndex));
  let busy = false;
  const texCache = new Map<string, THREE.Texture>();
  const texOf = (key: string, make: () => HTMLCanvasElement, mirror = false) => {
    const k = key + (mirror ? ':m' : '');
    let t = texCache.get(k);
    if (!t) {
      t = canvasTex(make(), mirror);
      texCache.set(k, t);
    }
    return t;
  };

  const apply = (i: number) => {
    const s = spreads[i];
    matL.map = texOf(`L${s.sec.id}`, () => leftPageTexture(s.sec, s.ch));
    matR.map = texOf(`R${s.sec.id}`, () => rightPageTexture(s.sec, s.ch));
    matL.needsUpdate = matR.needsUpdate = true;
    // 纸堆厚度随页码变化
    const n = spreads.length;
    const tL = 0.05 + (i / n) * 0.22;
    const tR = 0.05 + ((n - 1 - i) / n) * 0.22;
    // 纸堆顶面必须低于页面弯曲最低点（0.035 - DIP），否则书脊附近的页面会被遮住
    stackL.scale.y = tL;
    stackL.position.y = -0.28 - tL / 2;
    stackR.scale.y = tR;
    stackR.position.y = -0.28 - tR / 2;
    board.position.y = -0.28 - Math.max(tL, tR) - 0.03;
  };
  apply(idx);

  const flipTo = (to: number, dur = 0.72) => {
    if (busy || to === idx || to < 0 || to >= spreads.length) return;
    busy = true;
    const from = idx;
    const next = to > from;
    const src = spreads[from];
    const dst = spreads[to];
    // 正面：离开的那一页（next → 右页；prev → 左页），背面：到达的那一页
    if (next) {
      flipFront.map = texOf(`R${src.sec.id}`, () => rightPageTexture(src.sec, src.ch));
      flipBack.map = texOf(`L${dst.sec.id}`, () => leftPageTexture(dst.sec, dst.ch), true);
    } else {
      flipFront.map = texOf(`L${src.sec.id}`, () => leftPageTexture(src.sec, src.ch), true);
      flipBack.map = texOf(`R${dst.sec.id}`, () => rightPageTexture(dst.sec, dst.ch));
    }
    flipFront.needsUpdate = flipBack.needsUpdate = true;
    flip.visible = true;
    const t0 = performance.now();
    const a0 = next ? 0 : Math.PI;
    const a1 = next ? Math.PI : 0;
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / (dur * 1000));
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const a = a0 + (a1 - a0) * e;
      flip.rotation.z = a;
      bend(flipGeo, a);
      if (k < 1) requestAnimationFrame(step);
      else {
        flip.visible = false;
        idx = to;
        apply(idx);
        busy = false;
        syncUi();
      }
    };
    requestAnimationFrame(step);
  };

  /* ───────── 拾取 ───────── */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pick = (ev: PointerEvent) => {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects([pageL, pageR], false)[0];
    if (!hit || !hit.uv) return null;
    const cx = hit.uv.x;
    const cy = 1 - hit.uv.y;
    const inFig = cx >= FIG.x && cx <= FIG.x + FIG.w && cy >= FIG.y && cy <= FIG.y + FIG.h;
    return { right: hit.object === pageR, inFig };
  };

  let downX = 0;
  let downT = 0;
  let dragging = false;
  const dom = renderer.domElement;
  const onDown = (e: PointerEvent) => {
    downX = e.clientX;
    downT = performance.now();
    dragging = true;
    dom.setPointerCapture(e.pointerId);
  };
  const onUp = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - downX;
    const dt = performance.now() - downT;
    const hit = pick(e);
    if (Math.abs(dx) > 60 && dt < 700) {
      flipTo(idx + (dx < 0 ? 1 : -1));
      return;
    }
    if (!hit) return;
    if (hit.right && hit.inFig) onLeaf(spreads[idx].sec.id);
    else if (hit.right) flipTo(idx + 1);
    else flipTo(idx - 1);
  };
  dom.addEventListener('pointerdown', onDown);
  dom.addEventListener('pointerup', onUp);

  const onMove = (e: PointerEvent) => {
    const hit = pick(e);
    dom.style.cursor = hit ? (hit.right && hit.inFig ? 'pointer' : 'grab') : 'default';
    hotHover = !!hit && hit.right && hit.inFig;
  };
  let hotHover = false;
  dom.addEventListener('pointermove', onMove);

  const onKey = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === 'ArrowRight') flipTo(idx + 1);
    if (e.key === 'ArrowLeft') flipTo(idx - 1);
  };
  window.addEventListener('keydown', onKey);

  /* ───────── 机位 ───────── */
  let zoom = 1;
  const basePos = new THREE.Vector3(0, 8.4, 6.5);
  const look = new THREE.Vector3(0, 0, 0.25);
  const resize = () => {
    const w = mount.clientWidth || 1;
    const h = mount.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 58 : w / h < 1.3 ? 46 : 36;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(mount);
  resize();

  let raf = 0;
  let disposed = false;
  let glow = 0;
  const loop = () => {
    if (disposed) return;
    raf = requestAnimationFrame(loop);
    glow += ((hotHover ? 1 : 0) - glow) * 0.12;
    (hot.material as THREE.MeshBasicMaterial).opacity = 0.1 + glow * 0.22 + Math.sin(performance.now() / 520) * 0.03;
    camera.position.set(basePos.x, basePos.y / zoom, basePos.z / zoom);
    camera.lookAt(look);
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(loop);

  /* ───────── 覆盖层 ───────── */
  const top = document.createElement('div');
  top.className = 'book3d-top';
  top.innerHTML = `<button type="button" class="b-back">‹ 书桌</button><span class="b-title"></span><span class="b-spacer"></span><button type="button" class="b-leaf">✦ 活页 <b>0/0</b></button>`;
  top.querySelector('.b-back')!.addEventListener('click', onBack);
  const titleEl = top.querySelector('.b-title') as HTMLElement;
  const leafBtn = top.querySelector('.b-leaf') as HTMLButtonElement;
  leafBtn.addEventListener('click', () => onLeaf(spreads[idx].sec.id));

  const hint = document.createElement('div');
  hint.className = 'book3d-hint';
  hint.textContent = '点击或拖动书页翻页 · 发光的图是一张活页，点一下翻开';

  const nav = document.createElement('div');
  nav.className = 'book3d-nav';
  nav.innerHTML = `<button type="button" class="b-prev" aria-label="上一页">‹</button><span class="b-page"></span><button type="button" class="b-next" aria-label="下一页">›</button>`;
  (nav.querySelector('.b-prev') as HTMLButtonElement).addEventListener('click', () => flipTo(idx - 1));
  (nav.querySelector('.b-next') as HTMLButtonElement).addEventListener('click', () => flipTo(idx + 1));

  const tools = document.createElement('div');
  tools.className = 'book3d-tools';
  tools.innerHTML = `<button type="button" aria-label="放大">＋</button><button type="button" aria-label="缩小">－</button><button type="button" aria-label="复位">⟲</button>`;
  const [zIn, zOut, zReset] = [...tools.querySelectorAll('button')] as HTMLButtonElement[];
  zIn.addEventListener('click', () => (zoom = Math.min(1.5, zoom + 0.12)));
  zOut.addEventListener('click', () => (zoom = Math.max(0.7, zoom - 0.12)));
  zReset.addEventListener('click', () => (zoom = 1));

  const foot = document.createElement('div');
  foot.className = 'book3d-foot';
  foot.textContent = '页面为程序化绘制的版式示意，非教材扫描页 · 教材版权归人民教育出版社';

  el.append(top, hint, nav, tools, foot);

  const syncUi = () => {
    const s = spreads[idx];
    titleEl.textContent = `${s.ch.no} ${s.ch.title} · ${s.sec.title}`;
    (nav.querySelector('.b-page') as HTMLElement).textContent = `第 ${s.sec.page}–${s.sec.page + 1} 页 · ${idx + 1}/${spreads.length}`;
    (nav.querySelector('.b-prev') as HTMLButtonElement).disabled = idx <= 0;
    (nav.querySelector('.b-next') as HTMLButtonElement).disabled = idx >= spreads.length - 1;
    leafBtn.querySelector('b')!.textContent = `${idx + 1}/${spreads.length}`;
  };
  syncUi();

  const dispose = () => {
    disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener('keydown', onKey);
    dom.removeEventListener('pointerdown', onDown);
    dom.removeEventListener('pointerup', onUp);
    dom.removeEventListener('pointermove', onMove);
    for (const t of texCache.values()) t.dispose();
    renderer.dispose();
  };

  return {
    el,
    dispose,
    goto: (i: number) => {
      if (!busy) {
        idx = Math.max(0, Math.min(spreads.length - 1, i));
        apply(idx);
        syncUi();
      }
    },
    index: () => idx,
  };
}
