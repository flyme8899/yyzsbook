/** 大洲的粗略范围（经纬度多边形）与教学要点；仅用于互动示意，不作边界判定 */
export type LL = [number, number];

export type Continent = {
  id: string;
  name: string;
  area: number; // 万平方千米，约数
  rank: number;
  fact: string;
  color: number;
  mask: LL[];
};

export const CONTINENTS: Continent[] = [
  {
    id: 'asia',
    name: '亚洲',
    area: 4400,
    rank: 1,
    fact: '面积最大的大洲，跨寒、温、热三带，地形中间高、四周低。',
    color: 0xd9b98a,
    mask: [
      [26, 80],
      [180, 80],
      [180, 8],
      [150, 8],
      [128, -10],
      [100, -10],
      [96, 22],
      [60, 25],
      [44, 40],
      [26, 40],
    ],
  },
  {
    id: 'africa',
    name: '非洲',
    area: 3000,
    rank: 2,
    fact: '第二大洲，赤道穿过中部，有世界最大的沙漠——撒哈拉沙漠。',
    color: 0xd8b58c,
    mask: [
      [-20, 37],
      [52, 37],
      [52, 10],
      [40, -5],
      [40, -36],
      [-20, -36],
    ],
  },
  {
    id: 'namerica',
    name: '北美洲',
    area: 2400,
    rank: 3,
    fact: '西部有高大的落基山脉，中部是平原，东部是低缓的山地和高原。',
    color: 0xd3c39a,
    mask: [
      [-170, 75],
      [-50, 75],
      [-50, 8],
      [-82, 8],
      [-100, 15],
      [-118, 30],
      [-130, 55],
      [-170, 60],
    ],
  },
  {
    id: 'samerica',
    name: '南美洲',
    area: 1800,
    rank: 4,
    fact: '西部有纵贯南北的安第斯山脉，东部平原和高原相间分布。',
    color: 0xcdb98d,
    mask: [
      [-82, 13],
      [-35, 13],
      [-35, -56],
      [-70, -56],
      [-82, -10],
    ],
  },
  {
    id: 'antarctica',
    name: '南极洲',
    area: 1400,
    rank: 5,
    fact: '纬度最高、平均海拔最高的大洲，终年严寒，被冰雪覆盖。',
    color: 0xe6e9e4,
    mask: [
      [-180, -60],
      [180, -60],
      [180, -90],
      [-180, -90],
    ],
  },
  {
    id: 'europe',
    name: '欧洲',
    area: 1000,
    rank: 6,
    fact: '海岸线曲折，平原面积广，温带海洋性气候分布典型。',
    color: 0xd7c6a0,
    mask: [
      [-12, 72],
      [45, 72],
      [45, 40],
      [28, 40],
      [26, 36],
      [-12, 36],
    ],
  },
  {
    id: 'oceania',
    name: '大洋洲',
    area: 900,
    rank: 7,
    fact: '面积最小的大洲，由澳大利亚大陆和众多岛屿组成。',
    color: 0xcfc09a,
    mask: [
      [110, -8],
      [180, -8],
      [180, -48],
      [110, -48],
    ],
  },
];

export const OCEANS = [
  { name: '太平洋', fact: '面积最大、最深的大洋，周围火山地震带密集。', rank: 1 },
  { name: '大西洋', fact: '第二大洋，呈「S」形，两岸轮廓大致可以拼合。', rank: 2 },
  { name: '印度洋', fact: '第三大洋，大部分位于热带。', rank: 3 },
  { name: '北冰洋', fact: '面积最小、最浅、最冷的大洋，大部分被海冰覆盖。', rank: 4 },
];

const OCEAN_BOXES: { name: string; box: [number, number, number, number] }[] = [
  { name: '北冰洋', box: [-180, 66, 180, 90] },
  { name: '太平洋', box: [-180, -60, -70, 66] },
  { name: '太平洋', box: [120, -60, 180, 66] },
  { name: '大西洋', box: [-70, -60, 20, 66] },
  { name: '印度洋', box: [20, -60, 120, 30] },
];

export function inPolygon(poly: LL[], lon: number, lat: number) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi) inside = !inside;
  }
  return inside;
}

export function continentAt(lon: number, lat: number) {
  return CONTINENTS.find((c) => inPolygon(c.mask, lon, lat)) ?? null;
}

export function oceanAt(lon: number, lat: number) {
  return OCEAN_BOXES.find((o) => lon >= o.box[0] && lon <= o.box[2] && lat >= o.box[1] && lat <= o.box[3])?.name ?? null;
}
