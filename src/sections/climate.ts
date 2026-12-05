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

/** 一小块气候景观。月份会改变干湿、雨雪和植被，不是一张固定插画 */
export function drawLandscape(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  type: ClimateType,
  month = 6,
) {
  const mi = Math.max(0, Math.min(11, month - 1));
  const temp = type.temp[mi];
  const prec = type.prec[mi];
  const snowing = temp <= 0 && prec >= 8;
  const raining = temp > 0 && prec >= 60;
  const dry = prec < 25 && temp > 12;
  const horizon = y + h * 0.58;

  ctx.save();
  ctx.beginPath();
  roundRectPath(ctx, x, y, w, h, 6);
  ctx.clip();

  const skyTop = type.id === 'trd' ? '#f3d7b0' : type.id === 'polar' ? '#d5e6ea' : raining ? '#b7c9c8' : '#d5ebe6';
  const skyBot = type.id === 'trd' ? '#f8e6c4' : snowing ? '#e7eef0' : '#e7f1ea';
  const sky = ctx.createLinearGradient(0, y, 0, horizon);
  sky.addColorStop(0, skyTop);
  sky.addColorStop(1, skyBot);
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, horizon - y);

  // 太阳高低随当月气温变化；阴雨时被云挡住
  const sunLift = Math.max(0, Math.min(1, (temp + 10) / 40));
  if (!raining && !snowing && type.id !== 'polar') {
    ctx.fillStyle = 'rgba(240,193,106,.95)';
    ctx.beginPath();
    ctx.arc(x + w * 0.78, y + h * (0.42 - sunLift * 0.26), Math.max(5, h * 0.07), 0, Math.PI * 2);
    ctx.fill();
  }
  if (raining || type.id === 'tem' || prec > 40) {
    ctx.fillStyle = raining ? 'rgba(120,136,138,.9)' : 'rgba(255,253,246,.85)';
    for (let i = 0; i < 3; i++) {
      const cx = x + w * (0.22 + i * 0.22);
      const cy = y + h * 0.22;
      ctx.beginPath();
      ctx.arc(cx, cy, h * 0.07, 0, Math.PI * 2);
      ctx.arc(cx + w * 0.06, cy + 2, h * 0.085, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const ground = dry
    ? type.id === 'trd'
      ? '#e0b56a'
      : '#c6b06a'
    : snowing
      ? '#eef3f1'
      : type.id === 'trf' || type.id === 'trm'
        ? '#3f7a4e'
        : type.id === 'trs'
          ? prec > 80
            ? '#8a9a48'
            : '#c2ae62'
          : '#7f9a62';
  ctx.fillStyle = ground;
  ctx.fillRect(x, horizon, w, y + h - horizon);

  const tri = (px: number, py: number, bw: number, bh: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(px, py - bh);
    ctx.lineTo(px + bw / 2, py);
    ctx.lineTo(px - bw / 2, py);
    ctx.closePath();
    ctx.fill();
  };

  if (type.id === 'trf') {
    for (let i = 0; i < 5; i++) {
      const tx = x + w * (0.12 + i * 0.18);
      tri(tx, horizon + h * 0.28, w * 0.22, h * 0.42, i % 2 ? '#1f5a38' : '#2f6b45');
      tri(tx + 6, horizon + h * 0.22, w * 0.14, h * 0.28, '#3d7a52');
    }
  } else if (type.id === 'trs') {
    ctx.fillStyle = prec > 80 ? '#6f8a3c' : '#d2b15a';
    ctx.fillRect(x, horizon, w, h * 0.08);
    const tx = x + w * 0.38;
    ctx.fillStyle = '#7a5a3c';
    ctx.fillRect(tx, horizon - h * 0.16, 3, h * 0.2);
    ctx.fillStyle = prec > 80 ? '#4f7a38' : '#9a8a3c';
    ctx.beginPath();
    ctx.ellipse(tx + 8, horizon - h * 0.2, w * 0.16, h * 0.06, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (type.id === 'trd') {
    ctx.fillStyle = '#efcf8a';
    ctx.beginPath();
    ctx.moveTo(x, horizon + 8);
    ctx.quadraticCurveTo(x + w * 0.3, horizon - h * 0.12, x + w * 0.55, horizon + 6);
    ctx.quadraticCurveTo(x + w * 0.8, horizon + h * 0.16, x + w, horizon);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.fill();
    ctx.fillStyle = '#6f8a48';
    const tx = x + w * 0.62;
    ctx.fillRect(tx, horizon - h * 0.16, 4, h * 0.2);
    ctx.fillRect(tx - 8, horizon - h * 0.1, 4, h * 0.1);
    ctx.fillRect(tx + 6, horizon - h * 0.12, 4, h * 0.12);
  } else if (type.id === 'trm' || type.id === 'stm') {
    ctx.fillStyle = raining ? '#6a8a48' : '#c2b45a';
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(x + 8, horizon + 6 + i * (h * 0.07), w * 0.42, h * 0.035);
    }
    tri(x + w * 0.72, horizon + h * 0.22, w * 0.16, h * 0.28, '#2f6b45');
  } else if (type.id === 'med') {
    ctx.fillStyle = dry ? '#c2a15a' : '#7f9a58';
    ctx.fillRect(x, horizon, w, h * 0.2);
    for (let i = 0; i < 3; i++) {
      const tx = x + w * (0.22 + i * 0.22);
      ctx.fillStyle = '#6a7a42';
      ctx.beginPath();
      ctx.ellipse(tx, horizon + 4, w * 0.08, h * 0.045, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7a5a3c';
      ctx.fillRect(tx - 1, horizon + 2, 2, h * 0.08);
    }
  } else if (type.id === 'polar') {
    ctx.fillStyle = '#f7fbfb';
    ctx.beginPath();
    ctx.moveTo(x, horizon + 10);
    ctx.lineTo(x + w * 0.35, y + h * 0.28);
    ctx.lineTo(x + w * 0.7, horizon + 6);
    ctx.lineTo(x + w, horizon + 16);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.fill();
    ctx.fillStyle = '#d5e4e8';
    ctx.fillRect(x, horizon + h * 0.2, w, 4);
  } else if (type.id === 'high') {
    ctx.fillStyle = '#8d7b68';
    ctx.beginPath();
    ctx.moveTo(x, horizon + 8);
    ctx.lineTo(x + w * 0.28, y + h * 0.22);
    ctx.lineTo(x + w * 0.46, horizon);
    ctx.lineTo(x + w * 0.68, y + h * 0.16);
    ctx.lineTo(x + w, horizon + 12);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.fill();
    ctx.fillStyle = '#f4f7f4';
    tri(x + w * 0.28, y + h * 0.34, w * 0.12, h * 0.14, '#f4f7f4');
    tri(x + w * 0.68, y + h * 0.3, w * 0.14, h * 0.16, '#f7faf8');
    ctx.fillStyle = '#7f8a58';
    for (let i = 0; i < 3; i++) ctx.fillRect(x + w * 0.08, horizon + 8 + i * 7, w * 0.22, 3);
  } else {
    const leaf = snowing ? '#d5ddd6' : dry ? '#a89860' : '#3f6a40';
    for (let i = 0; i < 4; i++) {
      const tx = x + w * (0.16 + i * 0.2);
      ctx.fillStyle = '#7a5a3c';
      ctx.fillRect(tx, horizon - 2, 3, h * 0.12);
      if (snowing || (type.id === 'tec' && temp < 5)) {
        ctx.strokeStyle = '#6a5340';
        ctx.beginPath();
        ctx.moveTo(tx + 1, horizon);
        ctx.lineTo(tx - 8, horizon - h * 0.12);
        ctx.moveTo(tx + 1, horizon);
        ctx.lineTo(tx + 10, horizon - h * 0.14);
        ctx.stroke();
      } else {
        tri(tx + 1, horizon + 2, w * 0.12, h * 0.22, leaf);
      }
    }
  }

  if (raining) {
    ctx.strokeStyle = 'rgba(255,255,255,.72)';
    ctx.lineWidth = 1;
    const n = Math.min(28, 8 + Math.round(prec / 25));
    for (let i = 0; i < n; i++) {
      const rx = x + ((i * 47) % Math.max(8, Math.floor(w)));
      const ry = y + ((i * 29) % Math.max(8, Math.floor(h * 0.7)));
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 2, ry + 8);
      ctx.stroke();
    }
  }
  if (snowing || type.id === 'polar') {
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.arc(x + ((i * 41) % Math.max(8, Math.floor(w))), y + ((i * 23) % Math.max(8, Math.floor(h * 0.85))), 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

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
