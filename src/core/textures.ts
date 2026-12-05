/** 生成等距圆柱投影的「贴图」：用于 3D 地球（奶油低多边形风格） */
import * as THREE from 'three';
import { LAND, type Ring } from '../data/world';
import { C } from './palette';

export function ringToPath(ctx: CanvasRenderingContext2D, ring: Ring, w: number, h: number) {
  ctx.beginPath();
  for (let i = 0; i < ring.length; i++) {
    const x = ((ring[i][0] + 180) / 360) * w;
    const y = ((90 - ring[i][1]) / 180) * h;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function equirectCanvas(w = 2048) {
  const h = w / 2;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { canvas: c, ctx: c.getContext('2d')!, w, h };
}

export type GlobePaint = {
  sea?: string;
  land?: string;
  stroke?: string;
  /** 每 2° 一格的值着色（0-1），返回颜色或 null */
  shade?: (lon: number, lat: number) => string | null;
  /** 高亮某个区域（经度、纬度、半径） */
  glow?: { lon: number; lat: number; r: number; color: string };
};

export function paintGlobe(o: GlobePaint = {}) {
  const { canvas, ctx, w, h } = equirectCanvas(2048);
  ctx.fillStyle = o.sea ?? C.sea;
  ctx.fillRect(0, 0, w, h);

  if (o.shade) {
    ctx.save();
    ctx.beginPath();
    for (const r of LAND) ringToPath(ctx, r, w, h);
    ctx.clip();
    const step = 2;
    for (let lon = -180; lon < 180; lon += step) {
      for (let lat = -90; lat < 90; lat += step) {
        const col = o.shade(lon + step / 2, lat + step / 2);
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(((lon + 180) / 360) * w, ((90 - lat) / 180) * h, (step / 360) * w + 1, (step / 180) * h + 1);
      }
    }
    ctx.restore();
  }

  if (o.glow) {
    const gx = ((o.glow.lon + 180) / 360) * w;
    const gy = ((90 - o.glow.lat) / 180) * h;
    const gr = (o.glow.r / 360) * w;
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
    g.addColorStop(0, o.glow.color);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = o.land ?? C.land;
  ctx.strokeStyle = o.stroke ?? 'rgba(110,95,65,.55)';
  ctx.lineWidth = 1.6;
  for (const r of LAND) {
    ringToPath(ctx, r, w, h);
    ctx.fill();
    ctx.stroke();
  }
  return canvas;
}

/** 用 2D 画布做一个 3D 地球贴图；shade 用于气候 / 气温 / 降水 / 人口等叠加 */
export function globeTexture(paint: GlobePaint = {}) {
  const c = paintGlobe(paint);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
