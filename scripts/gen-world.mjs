// 生成简化的世界海岸线与国家轮廓（来源：Natural Earth 110m，经 world-atlas TopoJSON 转换）
// 输出 src/data/world.ts，仅保留粗轮廓，用于教学示意底图。
import fs from 'node:fs';
import * as topojson from 'topojson-client';

const landTopo = JSON.parse(fs.readFileSync('/tmp/land110.json', 'utf8'));
const cTopo = JSON.parse(fs.readFileSync('/tmp/countries110.json', 'utf8'));

function ringArea(r) {
  let a = 0;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    a += r[j][0] * r[i][1] - r[i][0] * r[j][1];
  }
  return Math.abs(a / 2);
}

// Ramer–Douglas–Peucker
function rdp(pts, eps) {
  if (pts.length < 3) return pts;
  let maxD = 0, idx = 0;
  const [x1, y1] = pts[0], [x2, y2] = pts[pts.length - 1];
  const dx = x2 - x1, dy = y2 - y1;
  const den = Math.hypot(dx, dy) || 1e-9;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / den;
    if (d > maxD) { maxD = d; idx = i; }
  }
  if (maxD > eps) {
    const l = rdp(pts.slice(0, idx + 1), eps);
    const r = rdp(pts.slice(idx), eps);
    return l.slice(0, -1).concat(r);
  }
  return [pts[0], pts[pts.length - 1]];
}

function simplifyRings(geom, eps, minArea) {
  const out = [];
  if (geom.type === 'GeometryCollection') {
    for (const g of geom.geometries) out.push(...simplifyRings(g, eps, minArea));
    return out;
  }
  if (geom.type === 'FeatureCollection') {
    for (const g of geom.features) out.push(...simplifyRings(g.geometry, eps, minArea));
    return out;
  }
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  for (const poly of polys) {
    let ring = poly[0];
    const closed = ring.length > 3 &&
      Math.abs(ring[0][0] - ring[ring.length - 1][0]) < 1e-9 &&
      Math.abs(ring[0][1] - ring[ring.length - 1][1]) < 1e-9;
    if (closed) ring = ring.slice(0, -1);
    if (ringArea(ring) < minArea) continue;
    let s = rdp(ring, eps);
    if (s.length < 3) continue;
    s = s.map(([x, y]) => [Math.round(x * 100) / 100, Math.round(y * 100) / 100]);
    const cleaned = [];
    for (const p of s) {
      const q = cleaned[cleaned.length - 1];
      if (!q || q[0] !== p[0] || q[1] !== p[1]) cleaned.push(p);
    }
    if (cleaned.length >= 3) out.push(cleaned);
  }
  return out;
}

const land = topojson.feature(landTopo, landTopo.objects.land);
const landRings = simplifyRings(land.geometry ? land.geometry : land, 0.55, 1.2).sort((a, b) => ringArea(b) - ringArea(a));

const countriesFC = topojson.feature(cTopo, cTopo.objects.countries);
const zh = {
  China: '中国', Russia: '俄罗斯', India: '印度', 'United States of America': '美国', Canada: '加拿大',
  Brazil: '巴西', Australia: '澳大利亚', Japan: '日本', 'South Korea': '韩国', 'North Korea': '朝鲜',
  Mongolia: '蒙古', Kazakhstan: '哈萨克斯坦', Pakistan: '巴基斯坦', Afghanistan: '阿富汗', Iran: '伊朗',
  Iraq: '伊拉克', 'Saudi Arabia': '沙特阿拉伯', Turkey: '土耳其', Egypt: '埃及', Nigeria: '尼日利亚',
  'South Africa': '南非', Kenya: '肯尼亚', Ethiopia: '埃塞俄比亚', France: '法国', Germany: '德国',
  'United Kingdom': '英国', Italy: '意大利', Spain: '西班牙', Portugal: '葡萄牙', Netherlands: '荷兰',
  Belgium: '比利时', Poland: '波兰', Ukraine: '乌克兰', Sweden: '瑞典', Norway: '挪威', Finland: '芬兰',
  Greece: '希腊', Switzerland: '瑞士', Austria: '奥地利', Romania: '罗马尼亚', Belarus: '白俄罗斯',
  Mexico: '墨西哥', Argentina: '阿根廷', Chile: '智利', Peru: '秘鲁', Colombia: '哥伦比亚',
  Venezuela: '委内瑞拉', Bolivia: '玻利维亚', Paraguay: '巴拉圭', Uruguay: '乌拉圭', Cuba: '古巴',
  'New Zealand': '新西兰', Indonesia: '印度尼西亚', Malaysia: '马来西亚', Thailand: '泰国',
  Vietnam: '越南', Philippines: '菲律宾', Myanmar: '缅甸', Bangladesh: '孟加拉国', Nepal: '尼泊尔',
  'Sri Lanka': '斯里兰卡', Cambodia: '柬埔寨', Laos: '老挝', Singapore: '新加坡',
  'Papua New Guinea': '巴布亚新几内亚', 'Saudi Arabia': '沙特阿拉伯', Yemen: '也门', Oman: '阿曼',
  'United Arab Emirates': '阿联酋', Israel: '以色列', Syria: '叙利亚', Jordan: '约旦',
  Morocco: '摩洛哥', Algeria: '阿尔及利亚', Tunisia: '突尼斯', Libya: '利比亚', Sudan: '苏丹',
  'South Sudan': '南苏丹', Chad: '乍得', Niger: '尼日尔', Mali: '马里', Mauritania: '毛里塔尼亚',
  Senegal: '塞内加尔', Ghana: '加纳', 'Ivory Coast': '科特迪瓦', Cameroon: '喀麦隆',
  'Democratic Republic of the Congo': '刚果（金）', 'Republic of the Congo': '刚果（布）',
  Angola: '安哥拉', Zambia: '赞比亚', Zimbabwe: '津巴布韦', Mozambique: '莫桑比克',
  Tanzania: '坦桑尼亚', Uganda: '乌干达', Somalia: '索马里', Madagascar: '马达加斯加',
  'Czechia': '捷克', Hungary: '匈牙利', Bulgaria: '保加利亚', Serbia: '塞尔维亚', Croatia: '克罗地亚',
  Ireland: '爱尔兰', Iceland: '冰岛', Denmark: '丹麦', 'Antarctica': '南极洲',
  Greenland: '格陵兰（丹）', 'Falkland Islands': '福克兰群岛（争议）', 'W. Sahara': '西撒哈拉（争议）',
  'Bosnia and Herz.': '波黑', 'North Macedonia': '北马其顿', Albania: '阿尔巴尼亚', Slovenia: '斯洛文尼亚', Slovakia: '斯洛伐克', Lithuania: '立陶宛', Latvia: '拉脱维亚', Estonia: '爱沙尼亚', Georgia: '格鲁吉亚', Armenia: '亚美尼亚', Azerbaijan: '阿塞拜疆', Uzbekistan: '乌兹别克斯坦', Turkmenistan: '土库曼斯坦', Kyrgyzstan: '吉尔吉斯斯坦', Tajikistan: '塔吉克斯坦', 'Timor-Leste': '东帝汶', Brunei: '文莱', Bhutan: '不丹', 'Solomon Is.': '所罗门群岛', Fiji: '斐济', Vanuatu: '瓦努阿图', 'New Caledonia': '新喀里多尼亚（法）', Taiwan: '中国台湾', 'Hong Kong': '中国香港', Macao: '中国澳门'
};

const countries = [];
for (const f of countriesFC.features) {
  const name = f.properties.name;
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  // 取面积最大的多边形做代表轮廓
  let best = null, bestArea = 0;
  for (const p of polys) {
    const a = ringArea(p[0]);
    if (a > bestArea) { bestArea = a; best = p[0]; }
  }
  if (!best || bestArea < 2) continue;
  // 质心用面积加权近似（取环的平均点再校验）
  let sx = 0, sy = 0, wsum = 0;
  for (let i = 0; i < best.length - 1; i++) {
    const [x1, y1] = best[i], [x2, y2] = best[i + 1];
    const cr = x1 * y2 - x2 * y1;
    sx += (x1 + x2) * cr; sy += (y1 + y2) * cr; wsum += cr * 3;
  }
  let cx = Math.abs(wsum) > 1e-6 ? sx / wsum : best[0][0];
  let cy = Math.abs(wsum) > 1e-6 ? sy / wsum : best[0][1];
  if (!isFinite(cx) || !isFinite(cy)) { cx = best[0][0]; cy = best[0][1]; }
  countries.push({
    n: name,
    zh: zh[name] || '',
    c: [Math.round(cx * 10) / 10, Math.round(cy * 10) / 10],
    r: simplifyRings(f.geometry, 1.1, 4).slice(0, 1),
  });
}
countries.sort((a, b) => (b.r[0] ? ringArea(b.r[0]) : 0) - (a.r[0] ? ringArea(a.r[0]) : 0));

const header = `// 由 scripts/gen-world.mjs 生成，请勿手改。
// 底图数据来源：Natural Earth 1:110m（公有领域），经 world-atlas 打包为 TopoJSON 后简化。
// 仅用于教学示意的粗轮廓，不用于边界判定。
`;
const body = `${header}
export type Ring = [number, number][];

export const LAND: Ring[] = ${JSON.stringify(landRings)};

export type CountryShape = { n: string; zh: string; c: [number, number]; r: Ring[] };
export const COUNTRIES: CountryShape[] = ${JSON.stringify(countries)};
`;
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/world.ts', body);
console.log('land rings', landRings.length, 'points', landRings.reduce((a, r) => a + r.length, 0));
console.log('countries', countries.length, 'file KB', Math.round(body.length / 1024));
