/** 校园平面示意（原创底图）：供「地图的阅读」与「美化校园」共用 */
import { C } from '../core/palette';
import { roundRectPath } from '../core/canvasKit';

export type Rect = { x: number; y: number; w: number; h: number };

export const CAMPUS = {
  widthM: 800,
  heightM: 560,
  name: '晨光中学（示意）',
  buildings: [
    { x: 0.1, y: 0.12, w: 0.18, h: 0.13, label: '教学楼' },
    { x: 0.1, y: 0.31, w: 0.12, h: 0.1, label: '实验楼' },
    { x: 0.34, y: 0.1, w: 0.14, h: 0.1, label: '图书馆' },
    { x: 0.56, y: 0.12, w: 0.16, h: 0.12, label: '体育馆' },
    { x: 0.72, y: 0.55, w: 0.14, h: 0.1, label: '食堂' },
    { x: 0.38, y: 0.62, w: 0.12, h: 0.08, label: '门卫' },
  ],
  green: [
    { x: 0.3, y: 0.58, w: 0.28, h: 0.16, label: '中心绿地' },
    { x: 0.08, y: 0.6, w: 0.16, h: 0.14, label: '东侧草地' },
    { x: 0.62, y: 0.3, w: 0.22, h: 0.16, label: '西侧林地' },
    { x: 0.1, y: 0.45, w: 0.1, h: 0.1, label: '花坛' },
  ],
  pond: { x: 0.78, y: 0.22, rx: 0.07, ry: 0.06, label: '荷塘' },
  roads: [
    { x1: 0.0, y1: 0.5, x2: 1, y2: 0.5, w: 0.022 },
    { x1: 0.46, y1: 0.0, x2: 0.46, y2: 1, w: 0.02 },
    { x1: 0.0, y1: 0.86, x2: 1, y2: 0.86, w: 0.018 },
  ],
  track: { x: 0.58, y: 0.62, rx: 0.12, ry: 0.09 },
};

export function mapRect(w: number, h: number, bottomInset = 0.3): Rect {
  const top = 48;
  const availH = h * (1 - bottomInset) - top - 10;
  const ratio = CAMPUS.widthM / CAMPUS.heightM;
  const avail = Math.max(60, availH);
  let mw = Math.max(60, w - 36);
  let mh = mw / ratio;
  if (mh > avail) {
    mh = avail;
    mw = mh * ratio;
  }
  return { x: Math.max(0, (w - mw) / 2), y: top + Math.max(0, (avail - mh) / 2), w: mw, h: mh };
}

export function drawCampus(
  ctx: CanvasRenderingContext2D,
  r: Rect,
  opts: { showLabels?: boolean; showGreen?: boolean; alpha?: number } = {},
) {
  const X = (v: number) => r.x + v * r.w;
  const Y = (v: number) => r.y + v * r.h;
  ctx.save();
  ctx.globalAlpha = opts.alpha ?? 1;

  // 底与边界
  ctx.fillStyle = '#f3ead6';
  roundRectPath(ctx, r.x, r.y, r.w, r.h, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(140,115,80,.5)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 绿地
  if (opts.showGreen !== false) {
    for (const g of CAMPUS.green) {
      ctx.fillStyle = '#cfdcc0';
      roundRectPath(ctx, X(g.x), Y(g.y), g.w * r.w, g.h * r.h, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(107,134,89,.5)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  }

  // 荷塘
  ctx.fillStyle = '#bcd7d9';
  ctx.beginPath();
  ctx.ellipse(X(CAMPUS.pond.x), Y(CAMPUS.pond.y), CAMPUS.pond.rx * r.w, CAMPUS.pond.ry * r.h, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,130,135,.55)';
  ctx.stroke();

  // 跑道
  ctx.strokeStyle = '#d9b98a';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(X(CAMPUS.track.x), Y(CAMPUS.track.y), CAMPUS.track.rx * r.w, CAMPUS.track.ry * r.h, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#efe5d2';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(X(CAMPUS.track.x), Y(CAMPUS.track.y), CAMPUS.track.rx * r.w, CAMPUS.track.ry * r.h, 0, 0, Math.PI * 2);
  ctx.stroke();

  // 道路
  for (const road of CAMPUS.roads) {
    ctx.strokeStyle = '#efe4cd';
    ctx.lineWidth = road.w * r.w;
    ctx.beginPath();
    ctx.moveTo(X(road.x1), Y(road.y1));
    ctx.lineTo(X(road.x2), Y(road.y2));
    ctx.stroke();
    ctx.strokeStyle = 'rgba(180,155,115,.45)';
    ctx.lineWidth = 0.8;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // 建筑
  for (const b of CAMPUS.buildings) {
    ctx.fillStyle = '#e6d3b3';
    roundRectPath(ctx, X(b.x), Y(b.y), b.w * r.w, b.h * r.h, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,110,70,.65)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    // 屋顶阴影
    ctx.fillStyle = 'rgba(160,130,90,.16)';
    ctx.beginPath();
    ctx.moveTo(X(b.x), Y(b.y + b.h));
    ctx.lineTo(X(b.x + b.w), Y(b.y + b.h));
    ctx.lineTo(X(b.x + b.w), Y(b.y + b.h) + 4);
    ctx.lineTo(X(b.x), Y(b.y + b.h) + 4);
    ctx.closePath();
    ctx.fill();
  }

  if (opts.showLabels !== false) {
    ctx.fillStyle = '#5b5040';
    ctx.font = '600 10.5px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const b of CAMPUS.buildings) {
      ctx.fillText(b.label, X(b.x + b.w / 2), Y(b.y + b.h / 2));
    }
    ctx.fillStyle = '#4f6b4a';
    for (const g of CAMPUS.green) {
      ctx.fillText(g.label, X(g.x + g.w / 2), Y(g.y + g.h / 2));
    }
    ctx.fillStyle = '#4a6b70';
    ctx.fillText(CAMPUS.pond.label, X(CAMPUS.pond.x), Y(CAMPUS.pond.y));
    ctx.fillStyle = 'rgba(90,75,50,.55)';
    ctx.font = '9.5px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText('校园主路', X(0.2), Y(0.5) - 7);
  }

  // 校门
  ctx.fillStyle = C.clay;
  ctx.fillRect(X(0.44), Y(0.985) - 3, 0.05 * r.w, 4);
  ctx.fillStyle = '#a4602f';
  ctx.font = '600 9.5px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('校门', X(0.465), Y(0.985) - 10);
  ctx.restore();
}

/** 指北针 */
export function northArrow(ctx: CanvasRenderingContext2D, x: number, y: number, angleDeg: number, label = '北') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((angleDeg * Math.PI) / 180);
  ctx.fillStyle = '#c2714f';
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(6, 6);
  ctx.lineTo(0, 2);
  ctx.lineTo(-6, 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,60,.5)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#8a5a3f';
  ctx.font = '600 10px "Songti SC","SimSun",serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 0, -21);
  ctx.restore();
}
