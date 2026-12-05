/** Three.js 舞台：柔和光、低多边形材质、自写轨道控件（鼠标 / 触摸 / 双指缩放） */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { C, H } from './palette';

export type Stage = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  root: THREE.Group;
  rig: Rig;
  canvas: HTMLCanvasElement;
  onFrame: (cb: (dt: number, t: number) => void) => void;
  invalidate: () => void;
  resize: () => void;
  dispose: () => void;
};

class Rig {
  yaw = 0.6;
  private _pitch = 0.32;
  private _dist = 7;
  private _target = new THREE.Vector3(0, 0, 0);
  private pitchGoal = 0.32;
  private distGoal = 7;
  private targetGoal = new THREE.Vector3(0, 0, 0);
  /** 首帧之前赋值直接生效，之后的赋值平滑过渡 */
  private started = false;
  minDist = 2.2;
  maxDist = 24;
  autoRotate = 0;
  enabled = true;
  /** 相机缓动快慢：越大越跟手 */
  ease = 7;
  private vy = 0;
  private vp = 0;
  private pointers = new Map<number, { x: number; y: number }>();
  private pinchStart = 0;
  private distStart = 0;

  get pitch() {
    return this._pitch;
  }
  set pitch(v: number) {
    this.pitchGoal = clamp(v, -1.25, 1.25);
    if (!this.started) this._pitch = this.pitchGoal;
  }
  get dist() {
    return this._dist;
  }
  set dist(v: number) {
    this.distGoal = clamp(v, this.minDist, this.maxDist);
    if (!this.started) this._dist = this.distGoal;
  }
  get target() {
    return this._target;
  }
  set target(v: THREE.Vector3) {
    this.targetGoal.copy(v);
    if (!this.started) this._target.copy(v);
  }

  /** 立即到位（切换场景、重置时用） */
  snap() {
    this._dist = this.distGoal = clamp(this.distGoal, this.minDist, this.maxDist);
    this._pitch = this.pitchGoal;
    this._target.copy(this.targetGoal);
    this.vy = 0;
    this.vp = 0;
  }

  /** 一次性把镜头移到指定机位 */
  flyTo(o: { yaw?: number; pitch?: number; dist?: number; target?: THREE.Vector3 }) {
    if (o.yaw !== undefined) this.yaw = o.yaw;
    if (o.pitch !== undefined) this.pitch = o.pitch;
    if (o.dist !== undefined) this.dist = o.dist;
    if (o.target) this.target = o.target;
  }

  constructor(
    private camera: THREE.PerspectiveCamera,
    private dom: HTMLElement,
  ) {
    dom.style.touchAction = 'none';
    dom.addEventListener('pointerdown', this.down);
    dom.addEventListener('pointermove', this.move);
    dom.addEventListener('pointerup', this.up);
    dom.addEventListener('pointercancel', this.up);
    dom.addEventListener('wheel', this.wheel, { passive: false });
  }

  private down = (e: PointerEvent) => {
    if (!this.enabled) return;
    this.dom.setPointerCapture(e.pointerId);
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      this.pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
      this.distStart = this.distGoal;
    }
    this.vy = 0;
    this.vp = 0;
  };

  private move = (e: PointerEvent) => {
    if (!this.pointers.has(e.pointerId)) return;
    const prev = this.pointers.get(e.pointerId)!;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.pointers.size === 1 && this.enabled) {
      this.yaw -= dx * 0.006;
      this.pitch = clamp(this.pitch + dy * 0.005, -1.25, 1.25);
      this.vy = -dx * 0.006;
      this.vp = dy * 0.005;
    } else if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (this.pinchStart > 0) {
        this.distGoal = clamp((this.distStart * this.pinchStart) / Math.max(d, 1), this.minDist, this.maxDist);
      }
    }
  };

  private up = (e: PointerEvent) => {
    this.pointers.delete(e.pointerId);
    if (this.pointers.size < 2) this.pinchStart = 0;
  };

  private wheel = (e: WheelEvent) => {
    if (!this.enabled) return;
    e.preventDefault();
    this.distGoal = clamp(this.distGoal * Math.exp(e.deltaY * 0.0012), this.minDist, this.maxDist);
  };

  update(dt: number, elapsed: number) {
    this.started = true;
    if (this.autoRotate && this.pointers.size === 0) this.yaw += this.autoRotate * dt;
    if (this.pointers.size === 0) {
      this.yaw += this.vy;
      this.pitchGoal = clamp(this.pitchGoal + this.vp, -1.25, 1.25);
      this.vy *= 0.92;
      this.vp *= 0.92;
    }
    // 视距 / 俯仰 / 焦点平滑趋近目标值，切换模式时镜头是「滑」过去而不是跳变
    const k = 1 - Math.exp(-this.ease * dt);
    this._dist += (clamp(this.distGoal, this.minDist, this.maxDist) - this._dist) * k;
    this._pitch += (this.pitchGoal - this._pitch) * k;
    this._target.lerp(this.targetGoal, k);
    const p = this._pitch;
    const d = this._dist;
    this.camera.position.set(
      Math.sin(this.yaw) * Math.cos(p) * d + this._target.x,
      Math.sin(p) * d + this._target.y,
      Math.cos(this.yaw) * Math.cos(p) * d + this._target.z,
    );
    this.camera.lookAt(this._target);
  }

  dispose() {
    this.dom.removeEventListener('pointerdown', this.down);
    this.dom.removeEventListener('pointermove', this.move);
    this.dom.removeEventListener('pointerup', this.up);
    this.dom.removeEventListener('pointercancel', this.up);
    this.dom.removeEventListener('wheel', this.wheel);
  }
}

export function clamp(v: number, a: number, b: number) {
  return Math.min(b, Math.max(a, v));
}

export function createStage(
  host: HTMLElement,
  opts: {
    fov?: number;
    dist?: number;
    minDist?: number;
    maxDist?: number;
    autoRotate?: number;
    shadows?: boolean;
    /** 场景模型用：环境反射 + 色调映射 + 更细的阴影 */
    rich?: boolean;
  } = {},
): Stage {
  const scene = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.PerspectiveCamera(opts.fov ?? 38, 1, 0.1, 200);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = opts.shadows !== false;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'stage-canvas';
  host.appendChild(renderer.domElement);

  const rig = new Rig(camera, renderer.domElement);
  rig.dist = opts.dist ?? 7;
  rig.minDist = opts.minDist ?? 2;
  rig.maxDist = opts.maxDist ?? 26;
  rig.autoRotate = opts.autoRotate ?? 0;

  const hemi = new THREE.HemisphereLight(0xfff6e4, 0x9c8f76, 1.25);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff2d8, 2.0);
  key.position.set(5, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 40;
  const s = 12;
  key.shadow.camera.left = -s;
  key.shadow.camera.right = s;
  key.shadow.camera.top = s;
  key.shadow.camera.bottom = -s;
  key.shadow.bias = -0.0015;
  key.shadow.radius = 3;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd9e6e4, 0.5);
  fill.position.set(-6, 3, -5);
  scene.add(fill);

  let envTex: THREE.Texture | null = null;
  if (opts.rich) {
    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.05;
    const pmrem = new THREE.PMREMGenerator(renderer);
    envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    scene.environment = envTex;
    scene.environmentIntensity = 0.42;
    hemi.intensity = 0.95;
    hemi.groundColor.set(0x7d6f58);
    key.intensity = 2.5;
    key.color.set(0xffeccc);
    key.position.set(6, 9, 5);
    key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
    key.shadow.normalBias = 0.02;
    key.shadow.bias = -0.0004;
    fill.intensity = 0.35;
  }

  const root = new THREE.Group();
  scene.add(root);

  const frameCbs: ((dt: number, t: number) => void)[] = [];
  let raf = 0;
  let last = performance.now();
  let disposed = false;
  const start = performance.now();

  const loop = () => {
    if (disposed) return;
    raf = requestAnimationFrame(loop);
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = (now - start) / 1000;
    rig.update(dt, t);
    syncLabelScale(scene, camera, rig.dist);
    for (const cb of frameCbs) cb(dt, t);
    renderer.render(scene, camera);
  };

  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // 控制台浮在舞台下方：把投影中心略上移，避免模型下半部被面板压住
    const shift = host.closest('.page-right') ? 44 : 0;
    if (shift) camera.setViewOffset(w, h, 0, shift, w, h);
    else camera.clearViewOffset();
    // 竖长画布自动拉远一点，避免球体或模型左右被裁切
    const aspect = w / h;
    camera.zoom = aspect < 1.15 ? Math.max(0.58, aspect / 1.15) : 1;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  raf = requestAnimationFrame(loop);

  const onVis = () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  };
  document.addEventListener('visibilitychange', onVis);

  return {
    scene,
    camera,
    renderer,
    root,
    rig,
    canvas: renderer.domElement,
    onFrame(cb) {
      frameCbs.push(cb);
    },
    invalidate() {},
    resize,
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      rig.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else if (mat) {
          const anyMat = mat as THREE.MeshStandardMaterial;
          if (anyMat.map) anyMat.map.dispose();
          mat.dispose();
        }
      });
      envTex?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

/** 低多边形标准材质 */
export function matte(color: number, opts: { rough?: number; opacity?: number; flat?: boolean; metal?: number } = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.rough ?? 0.9,
    metalness: opts.metal ?? 0.02,
    flatShading: opts.flat ?? true,
    transparent: opts.opacity !== undefined,
    opacity: opts.opacity ?? 1,
  });
}

export function latLonToVec3(lat: number, lon: number, r: number, out = new THREE.Vector3()) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return out.set(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

export function globeMesh(r: number, color = C.sea) {
  const g = new THREE.SphereGeometry(r, 48, 32);
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0.0 });
  return new THREE.Mesh(g, m);
}

/** 经纬网格线（可单独控制显示） */
export function graticule(r: number, color = 0x8fa9a4, opacity = 0.5) {
  const g = new THREE.Group();
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  const mk = (pts: THREE.Vector3[]) => {
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    return new THREE.Line(geo, mat);
  };
  for (let lon = -180; lon < 180; lon += 30) {
    const pts: THREE.Vector3[] = [];
    for (let lat = -90; lat <= 90; lat += 3) pts.push(latLonToVec3(lat, lon, r * 1.002));
    g.add(mk(pts));
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const pts: THREE.Vector3[] = [];
    for (let lon = -180; lon <= 180; lon += 4) pts.push(latLonToVec3(lat, lon, r * 1.002));
    g.add(mk(pts));
  }
  return g;
}

export function circleAtLat(lat: number, r: number, color = 0xd9a441, opacity = 1, width = 1.4) {
  const pts: THREE.Vector3[] = [];
  for (let lon = -180; lon <= 180; lon += 2) pts.push(latLonToVec3(lat, lon, r * 1.004));
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity, linewidth: width }));
}

export function meridianAtLon(lon: number, r: number, color = 0x8fa9a4, opacity = 1) {
  const pts: THREE.Vector3[] = [];
  for (let lat = -90; lat <= 90; lat += 2) pts.push(latLonToVec3(lat, lon, r * 1.004));
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
}

/** 文本贴片（用于 3D 中的地名 / 行星名） */
/** 标签基准视高：在该视距下（约 10.6 单位、fov 40）标签的屏幕大小即设计值 */
const LABEL_REF_VIS = 7.7;
let labelFactor = 1;

/** 让所有文字精灵在不同相机视距 / 缩放下保持接近一致的屏幕大小 */
function syncLabelScale(scene: THREE.Scene, camera: THREE.PerspectiveCamera, dist: number) {
  const vis = 2 * dist * Math.tan((camera.fov * Math.PI) / 360);
  const f = Math.max(vis, 0.001) / LABEL_REF_VIS / Math.max(camera.zoom, 0.4);
  if (Math.abs(f - labelFactor) < 0.002) return;
  labelFactor = f;
  scene.traverse((o) => {
    const base = o.userData.labelBase as [number, number] | undefined;
    if (base) (o as THREE.Sprite).scale.set(base[0] * f, base[1] * f, 1);
  });
}

/** 重建精灵贴图后重新套用当前缩放系数 */
export function applyLabelScale(sp: THREE.Sprite) {
  const base = sp.userData.labelBase as [number, number] | undefined;
  if (base) sp.scale.set(base[0] * labelFactor, base[1] * labelFactor, 1);
}

export function textSprite(text: string, opts: { color?: string; bg?: string; size?: number; pad?: number } = {}) {
  const dpr = 2;
  const fontPx = 44;
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d')!;
  ctx.font = `600 ${fontPx}px "PingFang SC","Microsoft YaHei",sans-serif`;
  const tw = ctx.measureText(text).width;
  const padX = 22;
  c.width = Math.ceil((tw + padX * 2) * dpr);
  c.height = Math.ceil((fontPx + 26) * dpr);
  const g = c.getContext('2d')!;
  g.scale(dpr, dpr);
  g.font = `600 ${fontPx}px "PingFang SC","Microsoft YaHei",sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (opts.bg) {
    g.fillStyle = opts.bg;
    roundRect(g, 0, 0, c.width / dpr, c.height / dpr, 14);
    g.fill();
  }
  g.fillStyle = opts.color ?? '#2f2b26';
  g.fillText(text, c.width / dpr / 2, c.height / dpr / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
  const sp = new THREE.Sprite(mat);
  const scale = (opts.size ?? 1) * 0.0065;
  sp.userData.labelBase = [(c.width / dpr) * scale, (c.height / dpr) * scale];
  applyLabelScale(sp);
  sp.renderOrder = 10;
  return sp;
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/** 低多边形针叶树 */
export function lowPolyTree(h = 1, color = H.green) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * h, 0.07 * h, 0.32 * h, 6), matte(0x7a5a3c));
  trunk.position.y = 0.16 * h;
  trunk.castShadow = true;
  const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.32 * h, 0.48 * h, 7), matte(color));
  c1.position.y = 0.48 * h;
  c1.castShadow = true;
  const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.24 * h, 0.4 * h, 7), matte(color));
  c2.position.y = 0.78 * h;
  c2.castShadow = true;
  g.add(trunk, c1, c2);
  return g;
}

/** 阔叶树：树冠分成几团，避免一棵树只是一个圆锥 */
export function broadleaf(h = 1, color = H.green) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.04 * h, 0.075 * h, 0.42 * h, 6), matte(0x7a5a3c));
  trunk.position.y = 0.21 * h;
  trunk.castShadow = true;
  const leaf = matte(color);
  const a = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28 * h, 1), leaf);
  a.position.y = 0.58 * h;
  a.castShadow = true;
  const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18 * h, 0), matte(color));
  b.position.set(0.16 * h, 0.64 * h, 0.05 * h);
  b.castShadow = true;
  const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16 * h, 0), matte(color));
  c.position.set(-0.14 * h, 0.52 * h, -0.05 * h);
  c.castShadow = true;
  g.add(trunk, a, b, c);
  return g;
}

/** 双坡屋顶的低矮房屋（乡村、小镇），不是方块上扣一个棱锥 */
export function gableHouse(
  o: { w?: number; d?: number; wallH?: number; wall?: number; roof?: number } = {},
) {
  const w = o.w ?? 1.25;
  const d = o.d ?? 1.05;
  const wallH = o.wallH ?? 0.82;
  const g = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), matte(o.wall ?? 0xefe2c9));
  wall.position.y = wallH / 2;
  wall.castShadow = true;
  wall.receiveShadow = true;
  const roofH = Math.max(0.34, wallH * 0.46);
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2 - 0.08, 0);
  shape.lineTo(w / 2 + 0.08, 0);
  shape.lineTo(0, roofH);
  shape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(shape, { depth: d + 0.18, bevelEnabled: false });
  roofGeo.translate(0, 0, -(d + 0.18) / 2);
  roofGeo.computeVertexNormals();
  const roof = new THREE.Mesh(roofGeo, matte(o.roof ?? 0xa8674f));
  roof.position.y = wallH;
  roof.castShadow = true;
  const door = new THREE.Mesh(new THREE.BoxGeometry(w * 0.16, wallH * 0.46, 0.04), matte(0x6e5338));
  door.position.set(-w * 0.12, wallH * 0.22, d / 2 + 0.02);
  const glass = matte(0x9ec4c6, { flat: false, rough: 0.22 });
  const win = new THREE.Mesh(new THREE.BoxGeometry(w * 0.16, wallH * 0.2, 0.04), glass);
  win.position.set(w * 0.24, wallH * 0.58, d / 2 + 0.02);
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.12, roofH * 0.72, 0.12), matte(0x8a6a52));
  chimney.position.set(w * 0.26, wallH + roofH * 0.42, -d * 0.12);
  chimney.castShadow = true;
  g.add(wall, roof, door, win, chimney);
  return g;
}
