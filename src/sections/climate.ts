/** 气候类型资料与绘图工具（数据为中学教材常见口径的约值） */
import { C } from '../core/palette';
import { roundRectPath } from '../core/canvasKit';
import { setFont } from './helpers';

export type ClimateType = {
  id: string;
  name: string;
  color: string;
  desc: string;
  temp: number[];
  prec: number[];
  /** 用于世界分布示意的椭圆区域 */
  zones: [number, number, number, number][]; // lon, lat, rx, ry
};

const t = (arr: number[]) => arr;
const p = (arr: number[]) => arr;

export const CLIMATES: ClimateType[] = [
  {
    id: 'trf',
    name: '热带雨林气候',
    color: '#3f7a52',
    desc: '全年高温多雨，各月平均气温都在 25℃ 以上，年降水量很大。',
    temp: t([27, 27, 28, 28, 28, 27, 27, 27, 27, 27, 27, 27]),
    prec: p([260, 240, 280, 300, 320, 280, 240, 220, 240, 260, 280, 270]),
    zones: [
      [-62, -4, 16, 10],
      [20, 1, 14, 9],
      [110, 0, 14, 8],
    ],
  },
  {
    id: 'trs',
    name: '热带草原气候',
    color: '#a8a24e',
    desc: '全年高温，有明显的干季和湿季，湿季草木茂盛，干季一片枯黄。',
    temp: t([24, 25, 26, 26, 25, 24, 23, 24, 25, 26, 26, 25]),
    prec: p([8, 12, 40, 80, 120, 160, 180, 170, 120, 60, 20, 8]),
    zones: [
      [20, 10, 18, 8],
      [-60, -10, 12, 8],
      [135, -15, 10, 6],
    ],
  },
  {
    id: 'trd',
    name: '热带沙漠气候',
    color: '#d9b06a',
    desc: '全年炎热干燥，降水很少，气温日较差大，昼夜温差明显。',
    temp: t([16, 18, 22, 27, 31, 33, 34, 33, 30, 26, 21, 17]),
    prec: p([4, 3, 3, 1, 0, 0, 0, 1, 0, 1, 2, 4]),
    zones: [
      [10, 23, 22, 7],
      [45, 22, 10, 6],
      [-70, -24, 6, 8],
      [132, -25, 10, 6],
    ],
  },
  {
    id: 'trm',
    name: '热带季风气候',
    color: '#6f9a5a',
    desc: '全年高温，分旱雨两季，雨季降水集中，多对流雨和台风雨。',
    temp: t([22, 24, 27, 29, 29, 28, 27, 27, 27, 27, 25, 22]),
    prec: p([8, 15, 25, 60, 180, 320, 340, 320, 220, 90, 20, 6]),
    zones: [
      [78, 18, 12, 10],
      [102, 14, 10, 8],
    ],
  },
  {
    id: 'stm',
    name: '亚热带季风气候',
    color: '#7fa96a',
    desc: '夏季高温多雨，冬季温和少雨，四季分明，雨热同期。',
    temp: t([7, 9, 13, 18, 23, 26, 29, 29, 25, 19, 13, 8]),
    prec: p([50, 60, 90, 110, 150, 200, 170, 140, 100, 70, 55, 45]),
    zones: [
      [112, 28, 12, 7],
      [-82, 33, 8, 3],
    ],
  },
  {
    id: 'med',
    name: '地中海气候',
    color: '#c9a24e',
    desc: '夏季炎热干燥，冬季温和多雨，雨热不同期，是它最显著的标志。',
    temp: t([10, 11, 13, 16, 20, 24, 27, 27, 24, 19, 14, 11]),
    prec: p([80, 70, 60, 45, 30, 15, 8, 12, 35, 70, 95, 90]),
    zones: [
      [12, 38, 10, 5],
      [-120, 35, 5, 4],
      [140, -35, 8, 4],
    ],
  },
  {
    id: 'tm',
    name: '温带季风气候',
    color: '#8fae7a',
    desc: '夏季高温多雨，冬季寒冷干燥，最冷月平均气温在 0℃ 以下。',
    temp: t([-4, -1, 6, 14, 20, 24, 26, 25, 20, 13, 4, -2]),
    prec: p([3, 5, 10, 25, 45, 90, 180, 160, 60, 25, 10, 3]),
    zones: [
      [122, 42, 12, 8],
    ],
  },
  {
    id: 'tem',
    name: '温带海洋性气候',
    color: '#6f9aa8',
    desc: '全年温和湿润，气温年较差小，降水季节分配较均匀。',
    temp: t([4, 4, 6, 8, 11, 14, 16, 16, 14, 11, 7, 5]),
    prec: p([80, 60, 55, 50, 55, 60, 65, 70, 75, 85, 90, 85]),
    zones: [
      [-3, 52, 8, 6],
      [-125, 50, 5, 5],
    ],
  },
  {
    id: 'tec',
    name: '温带大陆性气候',
    color: '#b0a37e',
    desc: '冬冷夏热，气温年较差大，降水较少且集中在夏季。',
    temp: t([-16, -13, -4, 8, 16, 22, 24, 22, 15, 6, -5, -13]),
    prec: p([8, 7, 10, 15, 30, 60, 80, 70, 40, 20, 12, 9]),
    zones: [
      [60, 55, 22, 10],
      [-105, 50, 12, 10],
    ],
  },
  {
    id: 'polar',
    name: '寒带气候',
    color: '#cfe3e6',
    desc: '全年严寒，降水很少，多为冰雪，有极昼极夜现象。',
    temp: t([-28, -28, -26, -18, -8, 0, 3, 2, -3, -12, -20, -26]),
    prec: p([5, 5, 5, 8, 10, 15, 20, 20, 15, 10, 8, 5]),
    zones: [
      [0, 78, 60, 6],
      [0, -78, 60, 6],
    ],
  },
  {
    id: 'high',
    name: '高原山地气候',
    color: '#a89a86',
    desc: '气温随海拔升高而降低，垂直变化明显，「一山有四季」。',
    temp: t([-9, -6, 0, 4, 8, 12, 13, 12, 9, 3, -3, -8]),
    prec: p([8, 10, 20, 35, 60, 90, 110, 100, 70, 35, 15, 8]),
    zones: [
      [88, 33, 12, 6],
      [-70, -18, 4, 10],
    ],
  },
];

export function climateById(id: string) {
  return CLIMATES.find((c) => c.id === id) ?? CLIMATES[0];
}

/** 画气候资料图：气温曲线 + 降水柱状 */
export function drawClimateChart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  type: ClimateType,
  month = -1,
  opts: { compact?: boolean } = {},
) {
  const padL = opts.compact ? 22 : 30;
  const padB = opts.compact ? 16 : 20;
  const padT = 8;
  const cw = w - padL - 6;
  const ch = h - padB - padT;
  const maxT = 40;
  const minT = -30;
  const maxP = 400;
  const X = (m: number) => x + padL + (m / 11) * cw;
  const YT = (v: number) => y + padT + ((maxT - v) / (maxT - minT)) * ch;
  const YP = (v: number) => y + padT + ch - (v / maxP) * ch;

  ctx.save();
  // 边框
  ctx.strokeStyle = 'rgba(140,115,80,.25)';
  ctx.lineWidth = 0.8;
  ctx.strokeRect(x, y, w, h);
  // 网格
  ctx.strokeStyle = 'rgba(140,115,80,.12)';
  for (let m = 0; m < 12; m++) {
    ctx.beginPath();
    ctx.moveTo(X(m), y + padT);
    ctx.lineTo(X(m), y + padT + ch);
    ctx.stroke();
  }
  // 降水柱
  for (let m = 0; m < 12; m++) {
    const bw = Math.max(2, cw / 12 - 2);
    ctx.fillStyle = 'rgba(111,154,168,.55)';
    ctx.fillRect(X(m) - bw / 2, YP(type.prec[m]), bw, y + padT + ch - YP(type.prec[m]));
    if (m === month) {
      ctx.fillStyle = 'rgba(47,111,106,.85)';
      ctx.fillRect(X(m) - bw / 2, YP(type.prec[m]), bw, y + padT + ch - YP(type.prec[m]));
    }
  }
  // 气温曲线
  ctx.beginPath();
  type.temp.forEach((v, m) => {
    const px = X(m);
    const py = YT(v);
    if (m === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = C.clay;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  type.temp.forEach((v, m) => {
    ctx.beginPath();
    ctx.arc(X(m), YT(v), m === month ? 4 : 2.2, 0, Math.PI * 2);
    ctx.fillStyle = m === month ? C.clay : '#fffdf6';
    ctx.fill();
    ctx.strokeStyle = C.clay;
    ctx.lineWidth = m === month ? 2 : 1;
    ctx.stroke();
  });
  // 标签
  setFont(ctx, opts.compact ? 7.5 : 8.5, 500);
  ctx.fillStyle = '#8a7c63';
  ctx.textAlign = 'center';
  for (let m = 0; m < 12; m += 1) {
    if (!opts.compact && m % 2 === 0) ctx.fillText(`${m + 1}`, X(m), y + h - 4);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = C.clay;
  ctx.fillText('气温 ℃', x + 2, y + 9);
  ctx.fillStyle = '#5b8a9a';
  ctx.fillText('降水 mm', x + 2, y + (opts.compact ? 18 : 22));
  ctx.restore();
}

/** 一小块气候景观（原创低多边形风格插画） */
export function drawLandscape(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  type: ClimateType,
  month = 6,
) {
  ctx.save();
  ctx.beginPath();
  roundRectPath(ctx, x, y, w, h, 6);
  ctx.clip();
  const season = Math.cos(((month - 6) / 12) * Math.PI * 2); // 6 月最暖
  const pal: Record<string, { sky: string; ground: string; tree: string; accent: string }> = {
    trf: { sky: '#d8ece6', ground: '#5f8a5c', tree: '#2f6b47', accent: '#d9a441' },
    trs: { sky: '#e6e4c8', ground: season > 0.2 ? '#a8a24e' : '#c2b47a', tree: '#7f8a45', accent: '#d9a441' },
    trd: { sky: '#f0dcc0', ground: '#d9b06a', tree: '#9a8a55', accent: '#e8c07a' },
    trm: { sky: '#d3e7e2', ground: '#5f8a5c', tree: '#356b3f', accent: '#cfe0dc' },
    stm: { sky: '#dbe9e4', ground: '#7fa96a', tree: '#4f7a45', accent: '#e8c07a' },
    med: { sky: '#e9e2c8', ground: '#c9a24e', tree: '#6f8a55', accent: '#d9c08a' },
    tm: { sky: '#dbe6ea', ground: season > 0.3 ? '#8fae7a' : '#cfd0b8', tree: '#5f7a55', accent: '#e6e9e4' },
    tem: { sky: '#cfdde3', ground: '#7f9a6a', tree: '#4f7048', accent: '#cfe0dc' },
    tec: { sky: '#dbe2e6', ground: season > 0.3 ? '#b0a37e' : '#e2dccb', tree: '#7a7a55', accent: '#d9c08a' },
    polar: { sky: '#e2eef0', ground: '#eef2ef', tree: '#8a9a8a', accent: '#ffffff' },
    high: { sky: '#cfe0e8', ground: '#a89a86', tree: '#6f7a6a', accent: '#f2f4f2' },
  };
  const c = pal[type.id] ?? pal.stm;
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, c.sky);
  g.addColorStop(0.62, c.sky);
  g.addColorStop(0.63, c.ground);
  g.addColorStop(1, c.ground);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);

  // 太阳
  const sunX = x + w * 0.78;
  const sunY = y + h * 0.2 - season * h * 0.04;
  ctx.fillStyle = 'rgba(240,193,106,.9)';
  ctx.beginPath();
  ctx.arc(sunX, sunY, h * 0.07, 0, Math.PI * 2);
  ctx.fill();

  // 地形
  ctx.fillStyle = c.accent;
  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.66);
  ctx.lineTo(x + w * 0.2, y + h * 0.42);
  ctx.lineTo(x + w * 0.42, y + h * 0.66);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // 树
  const treeN = type.id === 'trd' || type.id === 'polar' || type.id === 'high' ? 1 : 3;
  for (let i = 0; i < treeN; i++) {
    const tx = x + w * (0.18 + i * 0.24);
    const ty = y + h * 0.74;
    const s = h * 0.28 * (1 - i * 0.08);
    ctx.fillStyle = c.tree;
    if (type.id === 'trd') {
      // 仙人掌
      ctx.fillRect(tx - 2, ty - s * 0.6, 4, s * 0.7);
      ctx.fillRect(tx - 8, ty - s * 0.45, 4, s * 0.22);
      ctx.fillRect(tx + 4, ty - s * 0.55, 4, s * 0.25);
    } else if (type.id === 'polar') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(tx, ty, s * 0.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(tx, ty - s);
      ctx.lineTo(tx + s * 0.34, ty);
      ctx.lineTo(tx - s * 0.34, ty);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(tx - 2, ty - s * 0.05, 4, s * 0.2);
    }
  }

  // 天气点缀
  if (type.prec[Math.max(0, Math.min(11, month - 1))] > 150) {
    ctx.strokeStyle = 'rgba(255,255,255,.55)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 14; i++) {
      const rx = x + ((i * 37) % Math.floor(w));
      const ry = y + h * 0.15 + ((i * 53) % Math.floor(h * 0.35));
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 2, ry + 7);
      ctx.stroke();
    }
  }
  if (type.id === 'polar' || (type.id === 'tm' && season < -0.3)) {
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.arc(x + ((i * 41) % Math.floor(w)), y + ((i * 29) % Math.floor(h * 0.7)), 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // 标题
  ctx.fillStyle = 'rgba(255,253,246,.82)';
  roundRectPath(ctx, x + 6, y + 6, Math.min(w - 12, 96), 18, 4);
  ctx.fill();
  setFont(ctx, 9.5, 600);
  ctx.fillStyle = '#4a4236';
  ctx.fillText(type.name, x + 11, y + 18);
  ctx.restore();
}
