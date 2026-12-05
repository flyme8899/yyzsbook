/** 2D 画布工具：高清屏适配、经纬投影、世界底图、指针拖动 */
import { LAND, type Ring } from '../data/world';
import { C } from './palette';

export type C2 = {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  dpr: number;
  clear: (bg?: string) => void;
  resize: () => void;
  destroy: () => void;
  onFrame?: (t: number) => void;
};

export function createCanvas(host: HTMLElement, opts: { ratio?: number } = {}): C2 {
  const canvas = document.createElement('canvas');
  canvas.className = 'stage-canvas';
  host.appendChild(canvas);
  const ctx = canvas.getContext('2d')!;
  const state: C2 = {
    canvas,
    ctx,
    w: 1,
    h: 1,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    clear(bg) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (bg) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.restore();
    },
    resize() {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      state.w = w;
      state.h = h;
      canvas.width = Math.round(w * state.dpr);
      canvas.height = Math.round(h * state.dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      if (state.onFrame) state.onFrame(performance.now());
    },
    destroy() {
      ro.disconnect();
      canvas.remove();
    },
  };
  // 注册绘制函数时先量一次尺寸并立刻重绘，避免用临时高度画完就停在半空
  let frameCb: ((t: number) => void) | undefined;
  Object.defineProperty(state, 'onFrame', {
    configurable: true,
    get: () => frameCb,
    set: (fn: ((t: number) => void) | undefined) => {
      frameCb = fn;
      // 等本轮构建结束再量尺寸重绘，避免绘制函数引用尚未初始化的变量
      requestAnimationFrame(() => state.resize());
    },
  });

  const ro = new ResizeObserver(() => state.resize());
  ro.observe(host);
  state.resize();
  // 首帧布局尚未稳定时画布可能只有临时高度：下一帧与稍后再量一次，保证按最终尺寸重绘
  requestAnimationFrame(() => requestAnimationFrame(() => state.resize()));
  setTimeout(() => state.resize(), 220);
  return state;
}

export function equirect(lon: number, lat: number, w: number, h: number) {
  return { x: ((lon + 180) / 360) * w, y: ((90 - lat) / 180) * h };
}

export function invEquirect(x: number, y: number, w: number, h: number) {
  return { lon: (x / w) * 360 - 180, lat: 90 - (y / h) * 180 };
}

export function ringPath(ctx: CanvasRenderingContext2D, ring: Ring, w: number, h: number) {
  ctx.beginPath();
  for (let i = 0; i < ring.length; i++) {
    const p = equirect(ring[i][0], ring[i][1], w, h);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.closePath();
}

export function drawLand(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: { fill?: string; stroke?: string; line?: number; rings?: Ring[]; shadow?: boolean } = {},
) {
  const rings = opts.rings ?? LAND;
  ctx.save();
  if (opts.shadow) {
    ctx.shadowColor = 'rgba(90,70,40,.18)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
  }
  ctx.fillStyle = opts.fill ?? C.land;
  ctx.strokeStyle = opts.stroke ?? 'rgba(120,105,75,.45)';
  ctx.lineWidth = opts.line ?? 0.8;
  for (const r of rings) {
    ringPath(ctx, r, w, h);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function drawGraticule(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: { step?: number; color?: string; emphasis?: number[]; dashes?: number[] } = {},
) {
  const step = opts.step ?? 30;
  ctx.save();
  ctx.strokeStyle = opts.color ?? 'rgba(120,135,130,.22)';
  ctx.lineWidth = 0.7;
  ctx.setLineDash(opts.dashes ?? []);
  for (let lon = -180; lon <= 180; lon += step) {
    const x = equirect(lon, 0, w, h).x;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let lat = -90; lat <= 90; lat += step) {
    const y = equirect(0, lat, w, h).y;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
  if (opts.emphasis) {
    ctx.save();
    ctx.strokeStyle = 'rgba(194,113,79,.55)';
    ctx.lineWidth = 1.2;
    for (const lat of opts.emphasis) {
      const y = equirect(0, lat, w, h).y;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = C.clay,
  width = 3,
  head = 9,
) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - Math.cos(a) * head * 0.7, y2 - Math.sin(a) * head * 0.7);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(a - 0.4) * head, y2 - Math.sin(a - 0.4) * head);
  ctx.lineTo(x2 - Math.cos(a + 0.4) * head, y2 - Math.sin(a + 0.4) * head);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  if (!isFinite(w) || !isFinite(h) || w <= 0 || h <= 0) {
    ctx.beginPath();
    return;
  }
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/** 指针交互：把事件换算成画布 CSS 像素坐标 */
export function pointerPos(c: C2, ev: PointerEvent) {
  const r = c.canvas.getBoundingClientRect();
  return { x: ev.clientX - r.left, y: ev.clientY - r.top };
}

export function dragHandler(
  c: C2,
  handlers: {
    hit: (x: number, y: number) => string | null;
    start?: (id: string, x: number, y: number) => void;
    move?: (id: string, x: number, y: number) => void;
    end?: (id: string, x: number, y: number) => void;
    tap?: (x: number, y: number) => void;
  },
) {
  let active: string | null = null;
  let moved = false;
  let downAt = { x: 0, y: 0 };

  const down = (ev: PointerEvent) => {
    const p = pointerPos(c, ev);
    active = handlers.hit(p.x, p.y);
    moved = false;
    downAt = p;
    if (active) {
      c.canvas.setPointerCapture(ev.pointerId);
      handlers.start?.(active, p.x, p.y);
    }
  };
  const move = (ev: PointerEvent) => {
    if (!active) return;
    const p = pointerPos(c, ev);
    if (Math.hypot(p.x - downAt.x, p.y - downAt.y) > 3) moved = true;
    handlers.move?.(active, p.x, p.y);
  };
  const up = (ev: PointerEvent) => {
    if (!active) {
      const p = pointerPos(c, ev);
      handlers.tap?.(p.x, p.y);
      return;
    }
    const p = pointerPos(c, ev);
    handlers.end?.(active, p.x, p.y);
    active = null;
  };
  c.canvas.addEventListener('pointerdown', down);
  c.canvas.addEventListener('pointermove', move);
  c.canvas.addEventListener('pointerup', up);
  return () => {
    c.canvas.removeEventListener('pointerdown', down);
    c.canvas.removeEventListener('pointermove', move);
    c.canvas.removeEventListener('pointerup', up);
  };
}

/** 屏幕坐标 -> 经纬度（等距圆柱投影） */
export function pickLonLat(c: C2, x: number, y: number) {
  return invEquirect(x, y, c.w, c.h);
}

/** 点是否在多边形内（用于地图点选） */
export function pointInRing(ring: Ring, lon: number, lat: number) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi) inside = !inside;
  }
  return inside;
}
