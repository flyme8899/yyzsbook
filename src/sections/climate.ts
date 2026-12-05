/** 气候类型资料与绘图工具（数据为中学教材常见口径的约值） */
import { C } from '../core/palette';
import { roundRectPath } from '../core/canvasKit';
import { LAND } from '../data/world';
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

/** 每种气候只标一处教科书里最常指到的地方，避免满图标签叠在一起 */
export const CLIMATE_ANCHORS: Record<string, [number, number]> = {
  trf: [-62, -3],
  trs: [20, 8],
  trd: [8, 23],
  trm: [78, 20],
  stm: [114, 28],
  med: [12, 40],
  tm: [124, 42],
  tem: [2, 52],
  tec: [68, 52],
  polar: [-40, 72],
  high: [90, 33],
};

/**
 * 教材口径的简化气候分区：同一地点只归一类，用来画不重叠的分布示意。
 * 边界经过简化，课堂对照以课本第 85 页分布图为准。
 */
export function climateIdAt(lon: number, lat: number): string {
  lon = ((((lon + 180) % 360) + 360) % 360) - 180;

  if (lat >= 66 || lat <= -62) return 'polar';

  // 高原山地：青藏高原、安第斯山脉
  if (lon > 75 && lon < 102 && lat > 28 && lat < 40) return 'high';
  if (lat > -55 && lat < 12) {
    const axis = -69.5 - lat * 0.12;
    if (Math.abs(lon - axis) < 2.4 && lon < -66 && lon > -80) return 'high';
  }

  // 热带沙漠
  if (lon > -16 && lon < 33 && lat > 16 && lat < 30) return 'trd';
  if (lon > 35 && lon < 60 && lat > 14 && lat < 31) return 'trd';
  if (lon > 118 && lon < 146 && lat > -32 && lat < -20) return 'trd';
  if (lon > 12 && lon < 24 && lat > -30 && lat < -18) return 'trd';
  if (lon > -75 && lon < -68 && lat > -28 && lat < -18) return 'trd';
  if (lon > -117 && lon < -106 && lat > 24 && lat < 34) return 'trd';

  // 地中海气候（副热带大陆西岸）
  if (lon > -10 && lon < 38 && lat > 30 && lat < 44 && !(lon > 30 && lat > 38)) return 'med';
  if (lon > -124 && lon < -116 && lat > 32 && lat < 42) return 'med';
  if (lon > -75 && lon < -68 && lat > -40 && lat < -30) return 'med';
  if (lon > 114 && lon < 122 && lat > -36 && lat < -30) return 'med';
  if (lon > 17 && lon < 26 && lat > -35 && lat < -31) return 'med';

  // 热带雨林
  if (lon > -76 && lon < -48 && lat > -8 && lat < 5) return 'trf';
  if (lon > 8 && lon < 30 && lat > -5 && lat < 5) return 'trf';
  if (lon > 95 && lon < 145 && lat > -8 && lat < 6) return 'trf';
  if (lon > -90 && lon < -78 && lat > 8 && lat < 16) return 'trf';

  // 热带季风（含华南沿海、海南）
  if (lon > 68 && lon < 90 && lat > 8 && lat < 27) return 'trm';
  if (lon > 92 && lon < 110 && lat > 10 && lat < 24) return 'trm';
  if (lon > 108 && lon < 122 && lat > 18 && lat < 23.5) return 'trm';
  if (lon > 120 && lon < 128 && lat > 6 && lat < 18) return 'trm';
  if (lon > 128 && lon < 146 && lat > -16 && lat < -11) return 'trm';

  // 热带草原
  if (lon > -17 && lon < 42 && lat > 5 && lat < 16) return 'trs';
  if (lon > 10 && lon < 42 && lat > -20 && lat < -5) return 'trs';
  if (lon > 30 && lon < 44 && lat > -6 && lat < 8) return 'trs';
  if (lon > -65 && lon < -38 && lat > -24 && lat < -8) return 'trs';
  if (lon > -72 && lon < -60 && lat > 4 && lat < 12) return 'trs';
  if (lon > 122 && lon < 146 && lat > -20 && lat < -12) return 'trs';

  // 亚热带季风（大陆东岸）
  if (lon > 104 && lon < 123 && lat > 22 && lat < 34) return 'stm';
  if (lon > 128 && lon < 142 && lat > 30 && lat < 36) return 'stm';
  if (lon > -98 && lon < -75 && lat > 25 && lat < 37) return 'stm';
  if (lon > 145 && lon < 154 && lat > -38 && lat < -24) return 'stm';
  if (lon > -60 && lon < -40 && lat > -35 && lat < -22) return 'stm';

  // 温带季风（亚洲东部）
  if (lon > 110 && lon < 145 && lat > 34 && lat < 53) return 'tm';

  // 温带海洋性（大陆西岸）
  if (lon > -12 && lon < 12 && lat > 43 && lat < 63) return 'tem';
  if (lon > -130 && lon < -122 && lat > 40 && lat < 58) return 'tem';
  if (lon > -76 && lon < -68 && lat > -56 && lat < -40) return 'tem';
  if (lon > 166 && lon < 180 && lat > -48 && lat < -34) return 'tem';
  if (lon > 144 && lon < 149 && lat > -44 && lat < -40) return 'tem';

  if (lat >= 35 && lat < 66) return 'tec';
  if (lat <= -32 && lat > -62) return 'tec';
  if (Math.abs(lat) < 23) return 'trs';
  if (Math.abs(lat) < 35) return 'stm';
  return 'tec';
}

const GW = 360;
const GH = 180;
let climateGrid: Uint8Array | null = null;

/** 用画布填陆地，再只给陆地上的格子分配气候，避免逐点做多边形判断 */
export function ensureClimateGrid() {
  if (climateGrid) return climateGrid;
  const canvas = document.createElement('canvas');
  canvas.width = GW;
  canvas.height = GH;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, GW, GH);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  for (const ring of LAND) {
    for (let i = 0; i < ring.length; i++) {
      const x = ((ring[i][0] + 180) / 360) * GW;
      const y = ((90 - ring[i][1]) / 180) * GH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
  ctx.fill();
  const pixels = ctx.getImageData(0, 0, GW, GH).data;
  const indexById = new Map(CLIMATES.map((c, i) => [c.id, i + 1]));
  const grid = new Uint8Array(GW * GH);
  for (let i = 0; i < GW * GH; i++) {
    if (pixels[i * 4] < 128) continue;
    const ix = i % GW;
    const iy = (i / GW) | 0;
    const lon = -180 + (ix + 0.5) * (360 / GW);
    const lat = 90 - (iy + 0.5) * (180 / GH);
    grid[i] = indexById.get(climateIdAt(lon, lat)) ?? 0;
  }
  climateGrid = grid;
  return grid;
}

/** 按经纬度取分布图上的气候；海洋返回 null */
export function sampleClimate(lon: number, lat: number): ClimateType | null {
  const grid = ensureClimateGrid();
  const ix = Math.floor(((lon + 180) / 360) * GW);
  const iy = Math.floor(((90 - lat) / 180) * GH);
  if (ix < 0 || iy < 0 || ix >= GW || iy >= GH) return null;
  const id = grid[iy * GW + ix];
  return id ? CLIMATES[id - 1] : null;
}

/** 把不重叠的气候区涂进当前地图矩形 */
export function paintClimateCells(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  selected: string | null,
) {
  const grid = ensureClimateGrid();
  const cw = w / GW;
  const ch = h / GH;
  for (let iy = 0; iy < GH; iy++) {
    let runStart = -1;
    let runId = 0;
    const flush = (end: number) => {
      if (runStart < 0 || runId <= 0) return;
      const cl = CLIMATES[runId - 1];
      ctx.globalAlpha = !selected || cl.id === selected ? 0.92 : 0.2;
      ctx.fillStyle = cl.color;
      ctx.fillRect(x + runStart * cw, y + iy * ch, (end - runStart) * cw + 0.6, ch + 0.6);
      runStart = -1;
    };
    for (let ix = 0; ix <= GW; ix++) {
      const id = ix < GW ? grid[iy * GW + ix] : 0;
      if (id !== runId) {
        flush(ix);
        runId = id;
        runStart = id ? ix : -1;
      }
    }
  }
  ctx.globalAlpha = 1;
}

export type ClimateRead = {
  hotI: number;
  coldI: number;
  hot: number;
  cold: number;
  belt: string;
  beltWhy: string;
  rain: string;
  rainWhy: string;
  rainMonths: number[];
  year: number;
  conclusion: string;
};

/** 按课本顺序判读：先最热月、最冷月定温度带，再看降水季节分配 */
export function judgeClimate(type: ClimateType): ClimateRead {
  let hotI = 0;
  let coldI = 0;
  type.temp.forEach((v, i) => {
    if (v > type.temp[hotI]) hotI = i;
    if (v < type.temp[coldI]) coldI = i;
  });
  const hot = type.temp[hotI];
  const cold = type.temp[coldI];
  const year = type.prec.reduce((a, b) => a + b, 0);
  const summer = type.prec[5] + type.prec[6] + type.prec[7];
  const winter = type.prec[11] + type.prec[0] + type.prec[1];

  let belt = '温带';
  let beltWhy = `最热月 ${hotI + 1} 月 ${hot}℃，最冷月 ${coldI + 1} 月 ${cold}℃`;
  if (type.id === 'high') {
    belt = '高原山地';
    beltWhy = `${beltWhy}。图上气温偏低，还要看是否位于高原或高山，垂直变化明显`;
  } else if (hot < 10) {
    belt = '寒带';
    beltWhy = `${beltWhy}，最热月也很低，属于寒带`;
  } else if (cold >= 15) {
    belt = '热带';
    beltWhy = `${beltWhy}，最冷月 ≥ 15℃，属于热带`;
  } else if (cold >= 0 && hot < 20) {
    belt = '温带';
    beltWhy = `${beltWhy}，全年温和、年较差小，是温带海洋性的气温特征`;
  } else if (cold >= 0) {
    belt = '亚热带';
    beltWhy = `${beltWhy}，最冷月在 0℃ 以上、夏季高温，属于亚热带`;
  } else {
    belt = '温带';
    beltWhy = `${beltWhy}，最冷月在 0℃ 以下，属于温带`;
  }

  let rain = '降水季节分配较均匀';
  let rainMonths: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  if (year < 280) {
    rain = '全年少雨';
    rainMonths = type.prec.map((v, i) => (v >= 8 ? i : -1)).filter((i) => i >= 0);
    if (rainMonths.length === 0) rainMonths = [6, 7];
  } else if (summer > year * 0.42 && summer > winter * 1.6) {
    rain = '降水集中在夏季';
    rainMonths = [5, 6, 7, 8];
  } else if (winter > summer * 1.35 && winter > year * 0.32) {
    rain = '降水集中在冬季，雨热不同期';
    rainMonths = [11, 0, 1, 2];
  }
  const rainWhy = `${rain}，年降水量约 ${year} 毫米`;
  const conclusion = `${belt}，${rain} → ${type.name}`;
  return { hotI, coldI, hot, cold, belt, beltWhy, rain, rainWhy, rainMonths, year, conclusion };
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
  opts: { compact?: boolean; step?: 'temp' | 'rain' | 'type' | null } = {},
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
  const read = opts.step ? judgeClimate(type) : null;
  const rainOn = (m: number) => !!read && opts.step === 'rain' && read.rainMonths.includes(m);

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
  // 降水柱。判读「降水」这一步时，只把该季节的柱子涂实
  for (let m = 0; m < 12; m++) {
    const bw = Math.max(2, cw / 12 - 2);
    const focus = rainOn(m);
    const fade = opts.step === 'rain' && !focus;
    ctx.globalAlpha = fade ? 0.22 : 1;
    ctx.fillStyle = focus ? 'rgba(47,111,106,.9)' : m === month ? 'rgba(47,111,106,.85)' : 'rgba(111,154,168,.55)';
    ctx.fillRect(X(m) - bw / 2, YP(type.prec[m]), bw, y + padT + ch - YP(type.prec[m]));
  }
  ctx.globalAlpha = 1;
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
    const extreme = !!read && opts.step === 'temp' && (m === read.hotI || m === read.coldI);
    const r = extreme ? 5.2 : m === month ? 4 : 2.2;
    ctx.beginPath();
    ctx.arc(X(m), YT(v), r, 0, Math.PI * 2);
    ctx.fillStyle = extreme || m === month ? C.clay : '#fffdf6';
    ctx.fill();
    ctx.strokeStyle = extreme ? '#8a3d28' : C.clay;
    ctx.lineWidth = extreme ? 2.4 : m === month ? 2 : 1;
    ctx.stroke();
    if (extreme && !opts.compact) {
      setFont(ctx, 8, 700);
      ctx.fillStyle = '#8a3d28';
      ctx.textAlign = 'center';
      ctx.fillText(m === read!.hotI ? `最热 ${v}℃` : `最冷 ${v}℃`, X(m), YT(v) - 8);
    }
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

type Ctx = CanvasRenderingContext2D;

function prand(seed: number) {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k))));
  return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

function mixHex(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const k = Math.max(0, Math.min(1, t));
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
}

/** 一条起伏的山脊轮廓，填到底 */
function ridgeLayer(ctx: Ctx, x: number, w: number, base: number, amp: number, bottom: number, fill: string | CanvasGradient, seed: number, jag = 0) {
  const r = prand(seed);
  const ph = [r() * 6, r() * 6, r() * 6];
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x, bottom);
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const yy =
      base -
      amp * (0.55 * Math.sin(t * 5.1 + ph[0]) * 0.5 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.3 + ph[1])) + 0.18 * Math.sin(t * 13 + ph[2])) -
      (jag ? jag * Math.abs(Math.sin(t * 17 + ph[1])) : 0);
    ctx.lineTo(x + t * w, yy);
  }
  ctx.lineTo(x + w, bottom);
  ctx.closePath();
  ctx.fill();
}

function blob(ctx: Ctx, cx: number, cy: number, r: number, color: string) {
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
  g.addColorStop(0, shade(color, 0.22));
  g.addColorStop(0.7, color);
  g.addColorStop(1, shade(color, -0.22));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

function trunk(ctx: Ctx, x: number, base: number, top: number, wBase: number, color = '#6e5136') {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - wBase / 2, base);
  ctx.lineTo(x - wBase * 0.2, top);
  ctx.lineTo(x + wBase * 0.2, top);
  ctx.lineTo(x + wBase / 2, base);
  ctx.closePath();
  ctx.fill();
}

function groundShadow(ctx: Ctx, x: number, base: number, rw: number) {
  ctx.fillStyle = 'rgba(30,40,20,.18)';
  ctx.beginPath();
  ctx.ellipse(x + rw * 0.25, base, rw, rw * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();
}

function broadTree(ctx: Ctx, x: number, base: number, s: number, leaf: string, seed: number) {
  const r = prand(seed);
  groundShadow(ctx, x, base, s * 0.45);
  trunk(ctx, x, base, base - s * 0.55, s * 0.1);
  const parts: [number, number, number][] = [
    [0, -0.72, 0.36],
    [-0.24, -0.6, 0.26],
    [0.25, -0.58, 0.27],
    [0.05, -0.92, 0.25],
  ];
  for (const [dx, dy, rr] of parts) blob(ctx, x + dx * s + (r() - 0.5) * s * 0.06, base + dy * s, rr * s, leaf);
}

function bareTree(ctx: Ctx, x: number, base: number, s: number, seed: number) {
  const r = prand(seed);
  ctx.strokeStyle = '#6a5340';
  ctx.lineCap = 'round';
  const branch = (x0: number, y0: number, a: number, len: number, wdt: number, d: number) => {
    const x1 = x0 + Math.sin(a) * len;
    const y1 = y0 - Math.cos(a) * len;
    ctx.lineWidth = wdt;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    if (d > 0) {
      branch(x1, y1, a - 0.45 - r() * 0.2, len * 0.68, wdt * 0.62, d - 1);
      branch(x1, y1, a + 0.4 + r() * 0.2, len * 0.66, wdt * 0.62, d - 1);
    }
  };
  branch(x, base, 0, s * 0.42, Math.max(1, s * 0.07), 3);
}

function conifer(ctx: Ctx, x: number, base: number, s: number, leaf: string, snow = 0) {
  groundShadow(ctx, x, base, s * 0.22);
  ctx.fillStyle = '#5a4230';
  ctx.fillRect(x - s * 0.03, base - s * 0.14, s * 0.06, s * 0.14);
  for (let i = 0; i < 4; i++) {
    const bw = s * (0.34 - i * 0.07);
    const by = base - s * (0.1 + i * 0.2);
    const top = by - s * 0.36;
    ctx.fillStyle = shade(leaf, -0.18);
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x + bw, by);
    ctx.lineTo(x, by - s * 0.03);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = shade(leaf, 0.08);
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x, by - s * 0.03);
    ctx.lineTo(x - bw, by);
    ctx.closePath();
    ctx.fill();
    if (snow > 0) {
      ctx.fillStyle = `rgba(250,252,252,${0.9 * snow})`;
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x + bw * 0.5, top + s * 0.18);
      ctx.lineTo(x - bw * 0.5, top + s * 0.18);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function cypress(ctx: Ctx, x: number, base: number, s: number) {
  groundShadow(ctx, x, base, s * 0.15);
  const g = ctx.createLinearGradient(x - s * 0.1, 0, x + s * 0.1, 0);
  g.addColorStop(0, '#4f6a3a');
  g.addColorStop(1, '#2d4428');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, base - s);
  ctx.quadraticCurveTo(x + s * 0.13, base - s * 0.45, x + s * 0.06, base);
  ctx.lineTo(x - s * 0.06, base);
  ctx.quadraticCurveTo(x - s * 0.13, base - s * 0.45, x, base - s);
  ctx.fill();
}

function palm(ctx: Ctx, x: number, base: number, s: number, leaf: string) {
  groundShadow(ctx, x, base, s * 0.3);
  ctx.strokeStyle = '#7a5f42';
  ctx.lineWidth = Math.max(1.5, s * 0.06);
  ctx.beginPath();
  ctx.moveTo(x, base);
  ctx.quadraticCurveTo(x + s * 0.18, base - s * 0.5, x + s * 0.1, base - s);
  ctx.stroke();
  const tx = x + s * 0.1;
  const ty = base - s;
  ctx.strokeStyle = leaf;
  ctx.lineWidth = Math.max(1.2, s * 0.05);
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI + (i / 6) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * s * 0.3, ty - s * 0.12 + Math.sin(a) * s * 0.1, tx + Math.cos(a) * s * 0.46, ty + s * 0.1);
    ctx.stroke();
  }
}

function acacia(ctx: Ctx, x: number, base: number, s: number, leaf: string) {
  groundShadow(ctx, x, base, s * 0.55);
  ctx.strokeStyle = '#6a4d34';
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(1.4, s * 0.06);
  ctx.beginPath();
  ctx.moveTo(x, base);
  ctx.lineTo(x, base - s * 0.35);
  ctx.lineTo(x - s * 0.22, base - s * 0.62);
  ctx.moveTo(x, base - s * 0.35);
  ctx.lineTo(x + s * 0.25, base - s * 0.6);
  ctx.stroke();
  for (const [dx, rw] of [
    [-0.18, 0.3],
    [0.16, 0.34],
    [0, 0.4],
  ]) {
    const g = ctx.createLinearGradient(0, base - s * 0.8, 0, base - s * 0.55);
    g.addColorStop(0, shade(leaf, 0.18));
    g.addColorStop(1, shade(leaf, -0.25));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x + dx * s, base - s * 0.66, rw * s, s * 0.09, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function grassField(ctx: Ctx, x: number, w: number, y0: number, y1: number, color: string, n: number, hgt: number, seed: number) {
  const r = prand(seed);
  ctx.lineWidth = 1;
  for (let i = 0; i < n; i++) {
    const gx = x + r() * w;
    const gy = y0 + Math.pow(r(), 0.8) * (y1 - y0);
    const k = 0.5 + (gy - y0) / Math.max(1, y1 - y0);
    ctx.strokeStyle = r() < 0.5 ? color : shade(color, -0.2);
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + (r() - 0.5) * 3, gy - hgt * k * (0.6 + r() * 0.6));
    ctx.stroke();
  }
}

function softCloud(ctx: Ctx, cx: number, cy: number, s: number, dark: number) {
  const top = mixHex('#ffffff', '#8f999b', dark);
  const bot = mixHex('#e6ecee', '#6f7a7d', dark);
  const g = ctx.createLinearGradient(0, cy - s * 0.6, 0, cy + s * 0.35);
  g.addColorStop(0, top);
  g.addColorStop(1, bot);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx - s * 0.5, cy, s * 0.32, 0, Math.PI * 2);
  ctx.arc(cx - s * 0.1, cy - s * 0.22, s * 0.42, 0, Math.PI * 2);
  ctx.arc(cx + s * 0.38, cy - s * 0.05, s * 0.34, 0, Math.PI * 2);
  ctx.arc(cx + s * 0.7, cy + s * 0.08, s * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(cx - s * 0.5, cy, s * 1.2, s * 0.3);
}

/** 一小块气候景观。月份会改变干湿、雨雪和植被，不是一张固定插画 */
export function drawLandscape(ctx: Ctx, x: number, y: number, w: number, h: number, type: ClimateType, month = 6) {
  const mi = Math.max(0, Math.min(11, month - 1));
  const temp = type.temp[mi];
  const prec = type.prec[mi];
  const snowing = temp <= 0 && prec >= 8;
  const frozen = temp <= -2;
  const raining = temp > 0 && prec >= 60;
  const dry = prec < 25 && temp > 12;
  const wet = Math.max(0, Math.min(1, prec / 150));
  const id = type.id;
  const horizon = y + h * (id === 'high' || id === 'polar' ? 0.62 : 0.56);
  const u = Math.min(w, h * 1.4);
  const seed = id.charCodeAt(0) * 31 + id.length * 7;

  ctx.save();
  ctx.beginPath();
  roundRectPath(ctx, x, y, w, h, 6);
  ctx.clip();

  // 天空
  const overcast = raining ? 0.8 : snowing ? 0.6 : prec > 90 ? 0.35 : 0;
  let skyTop = id === 'trd' ? '#e9c995' : id === 'polar' ? '#bcd3dc' : '#9ccbd6';
  let skyBot = id === 'trd' ? '#f8e7c6' : id === 'polar' ? '#e8f0f0' : '#e6f1ea';
  skyTop = mixHex(skyTop, '#9aa6a8', overcast);
  skyBot = mixHex(skyBot, '#cdd5d2', overcast);
  const sky = ctx.createLinearGradient(0, y, 0, horizon);
  sky.addColorStop(0, skyTop);
  sky.addColorStop(1, skyBot);
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, horizon - y + 2);

  const sunLift = Math.max(0, Math.min(1, (temp + 10) / 40));
  if (overcast < 0.5) {
    const sx = x + w * 0.76;
    const sy = y + h * (0.4 - sunLift * 0.24);
    const sr = Math.max(5, h * 0.06);
    const glow = ctx.createRadialGradient(sx, sy, sr * 0.6, sx, sy, sr * 4);
    glow.addColorStop(0, 'rgba(255,226,150,.55)');
    glow.addColorStop(1, 'rgba(255,226,150,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
    ctx.fillStyle = id === 'trd' ? '#fbe2a0' : '#fae3a4';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  const cloudN = raining ? 4 : snowing ? 3 : id === 'tem' ? 3 : prec > 40 ? 2 : id === 'trd' ? 0 : 1;
  const cr = prand(seed + mi);
  for (let i = 0; i < cloudN; i++) {
    softCloud(ctx, x + w * (0.12 + (i / Math.max(1, cloudN)) * 0.85 + cr() * 0.05), y + h * (0.13 + cr() * 0.12), u * (0.2 + cr() * 0.08), overcast);
  }

  // 远景：带空气透视的山脊
  const hazeCol = mixHex(skyBot, '#7f9a8a', 0.35);
  const farCol =
    id === 'high' || id === 'polar' ? mixHex('#9fb1b8', skyBot, 0.25) : id === 'trd' ? '#d7b98a' : mixHex('#7d9b84', skyBot, 0.45);
  if (id !== 'polar') ridgeLayer(ctx, x, w, horizon - h * 0.02, h * (id === 'high' ? 0.3 : 0.12), horizon + 4, farCol, seed + 1, id === 'high' ? h * 0.05 : 0);

  // 地面颜色随干湿、冷暖变化
  const lush = '#4f8a4e';
  const savanna = mixHex('#cdb064', '#7e9a46', wet);
  let groundA: string;
  if (frozen && id !== 'trd') groundA = '#eef3f2';
  else if (id === 'trf') groundA = '#3f7a46';
  else if (id === 'trs') groundA = savanna;
  else if (id === 'trd') groundA = '#e6c27e';
  else if (id === 'trm' || id === 'stm') groundA = mixHex('#c2b260', '#6e9e4c', wet * 1.2);
  else if (id === 'med') groundA = dry ? '#c9ac62' : '#86a258';
  else if (id === 'tem') groundA = '#6f9e56';
  else if (id === 'tec') groundA = temp < 5 ? '#b9b08a' : mixHex('#c2b468', '#8faa5a', wet * 1.5);
  else if (id === 'tm') groundA = temp < 3 ? '#b7aa82' : temp < 12 && month >= 9 ? '#b49a56' : lush;
  else if (id === 'polar') groundA = '#f3f7f7';
  else groundA = temp < 2 ? '#e8eeec' : '#8aa060';
  if (snowing && id !== 'polar') groundA = '#eef3f2';
  const ground = ctx.createLinearGradient(0, horizon, 0, y + h);
  ground.addColorStop(0, mixHex(groundA, hazeCol, 0.25));
  ground.addColorStop(1, shade(groundA, -0.12));
  ridgeLayer(ctx, x, w, horizon + h * 0.06, h * 0.06, y + h, ground, seed + 2);

  const base = (t: number) => horizon + h * (0.1 + t * 0.32);
  const tr = prand(seed + 5);

  if (id === 'trf') {
    // 雨林：高低多层树冠，几乎看不到地面
    const deep = '#2b5e39';
    for (let row = 0; row < 3; row++) {
      const n = 7 + row * 2;
      for (let i = 0; i < n; i++) {
        const px = x + ((i + tr() * 0.6) / n) * w;
        const s = u * (0.34 - row * 0.05) * (0.8 + tr() * 0.4);
        const b = base(row * 0.35 + tr() * 0.1);
        trunk(ctx, px, b, b - s * 0.7, s * 0.06, '#5a4630');
        blob(ctx, px, b - s * 0.78, s * 0.26, row === 0 ? '#3d7449' : row === 1 ? '#326a40' : deep);
        blob(ctx, px + s * 0.18, b - s * 0.66, s * 0.2, row === 2 ? '#3a7a46' : '#2f6a3c');
      }
    }
    const ex = x + w * 0.62;
    trunk(ctx, ex, base(0.3), base(0.3) - u * 0.46, u * 0.025, '#5a4630');
    for (const [dx, dy, rr] of [
      [0, -0.5, 0.12],
      [-0.1, -0.45, 0.09],
      [0.1, -0.45, 0.09],
    ]) blob(ctx, ex + dx * u, base(0.3) + dy * u, rr * u, '#4a8452');
    grassField(ctx, x, w, base(0.85), y + h, '#3f8a46', 60, h * 0.06, seed + 9);
  } else if (id === 'trs') {
    // 草原：湿季绿、干季枯黄，稀疏的伞形金合欢
    const grass = mixHex('#d6b25e', '#78a044', wet * 1.2);
    grassField(ctx, x, w, horizon + h * 0.05, y + h, grass, 140, h * 0.08, seed + 3);
    const leaf = mixHex('#8a8a48', '#4f7a38', wet * 1.3);
    acacia(ctx, x + w * 0.3, base(0.4), u * 0.5, leaf);
    acacia(ctx, x + w * 0.74, base(0.15), u * 0.32, leaf);
    acacia(ctx, x + w * 0.9, base(0.05), u * 0.2, leaf);
  } else if (id === 'trd') {
    // 沙漠：沙丘的迎光面和背光面，偶见耐旱灌丛
    const r2 = prand(seed + 7);
    for (let i = 0; i < 3; i++) {
      const dx = x + w * (i * 0.42 - 0.1 + r2() * 0.1);
      const dy = horizon + h * (0.1 + i * 0.12);
      const dw = w * 0.7;
      const dh = h * 0.16;
      ctx.fillStyle = shade('#e9c582', i * 0.04);
      ctx.beginPath();
      ctx.moveTo(dx, dy + dh);
      ctx.quadraticCurveTo(dx + dw * 0.45, dy - dh * 0.9, dx + dw * 0.6, dy);
      ctx.quadraticCurveTo(dx + dw * 0.8, dy + dh * 0.5, dx + dw, dy + dh);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(170,110,50,.28)';
      ctx.beginPath();
      ctx.moveTo(dx + dw * 0.6, dy);
      ctx.quadraticCurveTo(dx + dw * 0.8, dy + dh * 0.5, dx + dw, dy + dh);
      ctx.lineTo(dx + dw * 0.55, dy + dh);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(180,130,70,.35)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const ry = base(0.6 + i * 0.07);
      ctx.beginPath();
      ctx.moveTo(x + w * 0.05, ry);
      ctx.quadraticCurveTo(x + w * 0.5, ry - 4, x + w * 0.95, ry + 2);
      ctx.stroke();
    }
    for (let i = 0; i < 3; i++) blob(ctx, x + w * (0.2 + i * 0.3), base(0.75 - i * 0.2), u * 0.035, '#8a8a52');
  } else if (id === 'trm' || id === 'stm') {
    // 季风区：水田随雨季灌满，干季露出土色
    const paddy = wet > 0.5;
    for (let i = 0; i < 5; i++) {
      const py = horizon + h * (0.1 + i * 0.075);
      const pw = w * (0.55 + i * 0.06);
      ctx.fillStyle = paddy ? mixHex('#8fb7b0', '#6e9e4c', 0.35 + (i % 2) * 0.2) : mixHex('#c4ae6a', '#b39a5a', i % 2);
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + pw, py + h * 0.01);
      ctx.lineTo(x + pw, py + h * 0.06);
      ctx.lineTo(x, py + h * 0.065);
      ctx.fill();
      ctx.fillStyle = 'rgba(90,70,40,.35)';
      ctx.fillRect(x, py + h * 0.06, pw, 1.2);
      if (paddy) {
        ctx.fillStyle = 'rgba(255,255,255,.3)';
        ctx.fillRect(x + pw * 0.1, py + h * 0.02, pw * 0.3, 1);
        grassField(ctx, x, pw, py + h * 0.02, py + h * 0.06, '#5f8f3c', 30, h * 0.03, seed + i);
      }
    }
    if (id === 'trm') {
      palm(ctx, x + w * 0.76, base(0.55), u * 0.5, temp > 20 ? '#3f7a3c' : '#6a8a40');
      palm(ctx, x + w * 0.9, base(0.35), u * 0.38, '#4a8040');
    } else {
      const leaf = temp < 10 ? '#5f7a48' : '#3f7444';
      broadTree(ctx, x + w * 0.78, base(0.4), u * 0.46, leaf, seed + 1);
      broadTree(ctx, x + w * 0.92, base(0.25), u * 0.32, leaf, seed + 2);
    }
  } else if (id === 'med') {
    // 地中海：柏树和橄榄，夏季干黄，冬季返青
    for (let i = 0; i < 5; i++) {
      const vy = horizon + h * (0.1 + i * 0.06);
      ctx.strokeStyle = dry ? '#8a7a40' : '#4f7a3c';
      ctx.lineWidth = Math.max(1.5, h * 0.018);
      ctx.setLineDash([3, 2]);
      ctx.beginPath();
      ctx.moveTo(x + w * 0.04, vy);
      ctx.lineTo(x + w * 0.5, vy - h * 0.01);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    cypress(ctx, x + w * 0.62, base(0.4), u * 0.55);
    cypress(ctx, x + w * 0.7, base(0.3), u * 0.42);
    broadTree(ctx, x + w * 0.86, base(0.5), u * 0.3, '#7f8f62', seed + 4);
    broadTree(ctx, x + w * 0.38, base(0.75), u * 0.24, '#86956a', seed + 5);
    grassField(ctx, x, w, base(0.7), y + h, dry ? '#c0a050' : '#6f9a48', 50, h * 0.05, seed + 6);
  } else if (id === 'polar') {
    // 寒带：冰盖、冰崖与海冰
    ctx.fillStyle = '#f7fbfb';
    ctx.beginPath();
    ctx.moveTo(x, horizon + h * 0.04);
    ctx.lineTo(x + w * 0.32, horizon - h * 0.2);
    ctx.lineTo(x + w * 0.62, horizon - h * 0.05);
    ctx.lineTo(x + w, horizon - h * 0.12);
    ctx.lineTo(x + w, horizon + h * 0.18);
    ctx.lineTo(x, horizon + h * 0.18);
    ctx.fill();
    ctx.fillStyle = 'rgba(130,170,190,.35)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.32, horizon - h * 0.2);
    ctx.lineTo(x + w * 0.62, horizon - h * 0.05);
    ctx.lineTo(x + w * 0.5, horizon + h * 0.05);
    ctx.fill();
    const sea = ctx.createLinearGradient(0, horizon + h * 0.18, 0, y + h);
    sea.addColorStop(0, '#6f97a8');
    sea.addColorStop(1, '#4f7a8c');
    ctx.fillStyle = sea;
    ctx.fillRect(x, horizon + h * 0.18, w, h);
    ctx.fillStyle = '#cfe3ea';
    ctx.fillRect(x, horizon + h * 0.16, w, h * 0.03);
    const r3 = prand(seed + 11);
    for (let i = 0; i < 6; i++) {
      const fx = x + r3() * w;
      const fy = horizon + h * (0.26 + r3() * 0.14);
      const fw = w * (0.08 + r3() * 0.1);
      ctx.fillStyle = '#eef6f7';
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + fw, fy - 1);
      ctx.lineTo(fx + fw * 0.9, fy + 3);
      ctx.lineTo(fx + fw * 0.1, fy + 3);
      ctx.fill();
      ctx.fillStyle = 'rgba(80,120,140,.35)';
      ctx.fillRect(fx + fw * 0.1, fy + 3, fw * 0.8, 1.2);
    }
  } else if (id === 'high') {
    // 高山：雪线随月份气温升降，山下有草甸与针叶林
    const snowLine = horizon - h * (0.18 + Math.max(0, Math.min(1, (temp + 5) / 20)) * 0.16);
    const r4 = prand(seed + 3);
    const peaks: [number, number, number][] = [
      [0.25, 0.36, 0.5],
      [0.62, 0.42, 0.56],
      [0.88, 0.3, 0.38],
    ];
    for (const [px, ph, pw] of peaks) {
      const cx = x + w * px;
      const top = horizon - h * ph;
      const half = w * pw * 0.5;
      ctx.fillStyle = '#8a7a6a';
      ctx.beginPath();
      ctx.moveTo(cx - half, horizon + 4);
      ctx.lineTo(cx, top);
      ctx.lineTo(cx + half, horizon + 4);
      ctx.fill();
      ctx.fillStyle = '#6f6254';
      ctx.beginPath();
      ctx.moveTo(cx, top);
      ctx.lineTo(cx + half, horizon + 4);
      ctx.lineTo(cx + half * 0.15, horizon + 4);
      ctx.fill();
      if (snowLine > top) {
        const k = (snowLine - top) / (horizon + 4 - top);
        ctx.fillStyle = '#f5f8f7';
        ctx.beginPath();
        ctx.moveTo(cx, top);
        ctx.lineTo(cx + half * k, snowLine);
        for (let j = 1; j <= 4; j++) ctx.lineTo(cx + half * k * (1 - j / 2.5), snowLine + (j % 2 ? 3 : -1) + r4() * 2);
        ctx.lineTo(cx - half * k, snowLine);
        ctx.closePath();
        ctx.fill();
      }
    }
    for (let i = 0; i < 7; i++) conifer(ctx, x + w * (0.05 + i * 0.14), base(0.3 + (i % 2) * 0.15), u * 0.22, '#3f6a48', snowing ? 1 : 0);
    if (temp > 2) grassField(ctx, x, w, base(0.6), y + h, '#7a9a50', 50, h * 0.04, seed + 2);
  } else {
    // 温带：海洋性四季常绿草场；大陆性草原；季风区落叶林随季节换色
    const maritime = id === 'tem';
    const steppe = id === 'tec';
    const leafy = temp > 6 && !(id === 'tm' && month >= 11);
    const autumn = id === 'tm' && (month === 9 || month === 10);
    const grass = snowing || frozen ? '#e3e9e6' : steppe ? mixHex('#c9b86a', '#86a650', wet * 1.6) : '#6f9e50';
    grassField(ctx, x, w, horizon + h * 0.06, y + h, grass, steppe ? 150 : 90, h * (steppe ? 0.07 : 0.05), seed + 4);
    const spots = steppe ? [0.8] : [0.18, 0.42, 0.68, 0.88];
    spots.forEach((px, i) => {
      const s = u * (steppe ? 0.3 : 0.42 - (i % 2) * 0.1);
      const b = base(0.2 + (i % 2) * 0.25);
      if (maritime) {
        broadTree(ctx, x + w * px, b, s, i % 2 ? '#4f7f46' : '#5a8a4c', seed + i);
      } else if (!leafy || snowing) {
        bareTree(ctx, x + w * px, b, s, seed + i);
      } else {
        broadTree(ctx, x + w * px, b, s, autumn ? (i % 2 ? '#d08a3a' : '#c4642f') : temp < 12 ? '#7f9a4a' : '#4a7f44', seed + i);
      }
    });
    if (maritime || (steppe && !snowing && !frozen)) {
      for (let i = 0; i < 3; i++) {
        const sx = x + w * (0.3 + i * 0.12);
        const sy = base(0.7 + (i % 2) * 0.1);
        ctx.fillStyle = '#efe8da';
        ctx.beginPath();
        ctx.ellipse(sx, sy, u * 0.035, u * 0.022, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4a4236';
        ctx.fillRect(sx + u * 0.028, sy - u * 0.012, u * 0.014, u * 0.014);
      }
    }
  }

  // 降水层
  if (raining || (id === 'tem' && prec > 40 && temp > 0)) {
    const n = Math.min(60, 12 + Math.round(prec / 8));
    const r5 = prand(seed + mi * 3);
    ctx.lineWidth = 1;
    for (let i = 0; i < n; i++) {
      const rx = x + r5() * w;
      const ry = y + r5() * h * 0.9;
      const len = 6 + r5() * 8;
      ctx.strokeStyle = `rgba(235,242,245,${0.35 + r5() * 0.4})`;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - len * 0.25, ry + len);
      ctx.stroke();
    }
  }
  if (snowing || (id === 'polar' && temp < -10)) {
    const r6 = prand(seed + mi * 5);
    for (let i = 0; i < 34; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.6 + r6() * 0.4})`;
      ctx.beginPath();
      ctx.arc(x + r6() * w, y + r6() * h * 0.92, 0.8 + r6() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (dry && (id === 'trd' || id === 'trs')) {
    const haze = ctx.createLinearGradient(0, horizon - h * 0.1, 0, horizon + h * 0.1);
    haze.addColorStop(0, 'rgba(250,230,190,0)');
    haze.addColorStop(0.5, 'rgba(250,230,190,.35)');
    haze.addColorStop(1, 'rgba(250,230,190,0)');
    ctx.fillStyle = haze;
    ctx.fillRect(x, horizon - h * 0.1, w, h * 0.2);
  }

  const vig = ctx.createLinearGradient(0, y, 0, y + h);
  vig.addColorStop(0, 'rgba(255,255,255,0)');
  vig.addColorStop(1, 'rgba(40,30,20,.12)');
  ctx.fillStyle = vig;
  ctx.fillRect(x, y, w, h);

  const label = `${type.name.replace('气候', '')} · ${month}月 ${temp}℃`;
  setFont(ctx, 10, 700);
  const tw = Math.min(w - 16, ctx.measureText(label).width + 12);
  ctx.fillStyle = 'rgba(255,253,246,.9)';
  roundRectPath(ctx, x + 6, y + 6, tw, 18, 4);
  ctx.fill();
  ctx.fillStyle = '#3c342c';
  ctx.fillText(label, x + 12, y + 19);
  ctx.restore();
}
