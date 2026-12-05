import * as THREE from 'three';
import { el } from '../core/dom';
import { C } from '../core/palette';
import type { Stage } from '../core/threeKit';

/** 在舞台上方放一条浮动说明，返回可更新的句柄 */
export function caption(stage: HTMLElement, text: string) {
  const node = el('div', { class: 'stage-caption', text }) as unknown as HTMLElement & { set: (t: string) => void };
  node.set = (t: string) => {
    node.textContent = t;
  };
  stage.appendChild(node);
  return node;
}

/** 合并多个清理函数 */
export function cleanup(...fns: (void | (() => void))[]) {
  return () => {
    for (const fn of fns) if (typeof fn === 'function') fn();
  };
}

/** 叠加式提示（在舞台中央底部） */
export function toast(stage: HTMLElement, text: string, ms = 1600) {
  const n = el('div', {
    class: 'stage-caption',
    style: {
      top: 'auto',
      bottom: '50%',
      left: '50%',
      transform: 'translate(-50%, 50%)',
      maxWidth: '80%',
      textAlign: 'center',
      fontSize: '12px',
    },
    text,
  });
  stage.appendChild(n);
  window.setTimeout(() => n.remove(), ms);
}

/** 3D 射线拾取：返回被点中的对象上挂的 userData.pick 值 */
export function pick(stage: Stage, ev: PointerEvent, objects: THREE.Object3D[]) {
  const r = stage.canvas.getBoundingClientRect();
  const x = ((ev.clientX - r.left) / r.width) * 2 - 1;
  const y = -((ev.clientY - r.top) / r.height) * 2 + 1;
  const ray = new THREE.Raycaster();
  ray.setFromCamera(new THREE.Vector2(x, y), stage.camera);
  const hits = ray.intersectObjects(objects, true);
  for (const h of hits) {
    let o: THREE.Object3D | null = h.object;
    while (o) {
      if (o.userData && o.userData.pick) return o.userData.pick as string;
      o = o.parent;
    }
  }
  return null;
}

/** 悬停高亮：鼠标移到可点对象上时指针变手型，并给对象加一圈暖色轮廓光 */
export function hoverable(stage: Stage, objects: THREE.Object3D[], onHover?: (name: string | null) => void) {
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let current: THREE.Object3D | null = null;
  let raf = 0;
  let lastEv: PointerEvent | null = null;

  const rootOf = (o: THREE.Object3D | null) => {
    while (o && !(o.userData && o.userData.pick)) o = o.parent;
    return o;
  };

  const apply = (next: THREE.Object3D | null) => {
    if (next === current) return;
    if (current) {
      current.traverse((m) => {
        const mat = (m as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
        if (mat && mat.userData.hoverSaved !== undefined) {
          mat.emissive.setHex(mat.userData.hoverSaved as number);
          mat.emissiveIntensity = mat.userData.hoverInt ?? 1;
        }
      });
    }
    current = next;
    stage.canvas.style.cursor = next ? 'pointer' : 'grab';
    if (next) {
      next.traverse((m) => {
        const mesh = m as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
        if (!mat || !mat.emissive) return;
        if (!mesh.userData.hoverOwn) {
          mesh.material = mat.clone();
          mesh.userData.hoverOwn = true;
        }
        const own = mesh.material as THREE.MeshStandardMaterial;
        own.userData.hoverSaved = own.emissive.getHex();
        own.userData.hoverInt = own.emissiveIntensity;
        own.emissive.setHex(0xffe2a8);
        own.emissiveIntensity = Math.max(own.emissiveIntensity, 0.32);
      });
    }
    onHover?.(next ? (next.userData.pick as string) : null);
  };

  const scan = () => {
    raf = 0;
    const ev = lastEv;
    if (!ev) return;
    const r = stage.canvas.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, stage.camera);
    const hit = ray.intersectObjects(objects, true)[0];
    apply(rootOf(hit?.object ?? null));
  };

  const move = (ev: PointerEvent) => {
    lastEv = ev;
    if (!raf) raf = requestAnimationFrame(scan);
  };
  const leave = () => {
    lastEv = null;
    apply(null);
  };
  stage.canvas.style.cursor = 'grab';
  stage.canvas.addEventListener('pointermove', move);
  stage.canvas.addEventListener('pointerleave', leave);
  return () => {
    if (raf) cancelAnimationFrame(raf);
    stage.canvas.removeEventListener('pointermove', move);
    stage.canvas.removeEventListener('pointerleave', leave);
    apply(null);
    stage.canvas.style.cursor = '';
  };
}

/** 点击处泛起一圈涟漪，让「点到了」看得见 */
export function ripple(stage: HTMLElement, ev: PointerEvent, color = 'rgba(47,111,106,.55)') {
  const r = stage.getBoundingClientRect();
  const n = el('span', {
    class: 'tap-ripple',
    style: { left: `${ev.clientX - r.left}px`, top: `${ev.clientY - r.top}px`, borderColor: color },
  });
  stage.appendChild(n);
  window.setTimeout(() => n.remove(), 620);
}

/** 低多边形「小旗」标记 */
export function flag(color = C.clay, h = 0.3) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, h, 6), new THREE.MeshBasicMaterial({ color: 0x6b6154 }));
  pole.position.y = h / 2;
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(h * 0.55, h * 0.32), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
  cloth.position.set(h * 0.28, h * 0.82, 0);
  g.add(pole, cloth);
  return g;
}

/** 三维圆弧（用于航线 / 联系） */
export function arcCurve(a: THREE.Vector3, b: THREE.Vector3, lift = 0.6) {
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const len = a.distanceTo(b);
  mid.normalize().multiplyScalar(a.length() + len * lift);
  return new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone());
}

export function lineOfCurve(curve: THREE.Curve<THREE.Vector3>, color: number, opacity = 0.8, width = 1) {
  const pts = curve.getPoints(50);
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity, linewidth: width }));
}

/** 便于在 2D 画布上绘制中文字 */
export function setFont(ctx: CanvasRenderingContext2D, size: number, weight = 500, serif = false) {
  ctx.font = `${weight} ${size}px ${serif ? '"Songti SC","STSong","SimSun",serif' : '"PingFang SC","Microsoft YaHei",sans-serif'}`;
}
