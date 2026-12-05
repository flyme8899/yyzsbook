/** 程序化绘制课本页面：左页文字、右页插图（活页热点）
 *  不使用任何教材图片，版式自行绘制。
 */
import type { Chapter, Section } from '../data/types';
import { figNo } from '../data/figureNo';

export const PAGE_W = 900;
export const PAGE_H = 1260;

/** 右页插图框在页面上的归一化位置（点击判定与贴图绘制共用） */
export const FIG = { x: 0.1, y: 0.16, w: 0.8, h: 0.52 };

const FONT = '"PingFang SC","Microsoft YaHei","Hiragino Sans GB",sans-serif';
const INK = '#2b2620';
const SOFT = '#6b6154';
const LINE = '#d8ccb4';

function wrap(g: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const ch of text) {
    if (g.measureText(line + ch).width > maxW && line) {
      out.push(line);
      line = ch;
    } else line += ch;
  }
  if (line) out.push(line);
  return out;
}

function paper(g: CanvasRenderingContext2D, w: number, h: number) {
  const grd = g.createLinearGradient(0, 0, w, 0);
  grd.addColorStop(0, '#f6efdf');
  grd.addColorStop(0.5, '#fbf6ea');
  grd.addColorStop(1, '#f6efdf');
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
  // 纸纹
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(120,100,70,${Math.random() * 0.035})`;
    g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
}

/** 左页：章节眉 + 标题 + 导语 + 要点 */
export function leftPageTexture(sec: Section, ch: Chapter): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = PAGE_W;
  c.height = PAGE_H;
  const g = c.getContext('2d')!;
  paper(g, PAGE_W, PAGE_H);

  // 章节眉
  g.fillStyle = ch.tint;
  g.fillRect(70, 78, 6, 34);
  g.font = `600 26px ${FONT}`;
  g.fillStyle = ch.tint;
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  g.fillText(`${ch.no}  ${ch.title}`, 90, 96);
  g.strokeStyle = LINE;
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(70, 128);
  g.lineTo(PAGE_W - 70, 128);
  g.stroke();

  // 小节眉与标题
  g.font = `500 24px ${FONT}`;
  g.fillStyle = SOFT;
  g.fillText(sec.kicker, 70, 176);
  g.font = `700 56px ${FONT}`;
  g.fillStyle = INK;
  g.fillText(sec.title, 70, 250);

  // 导语
  g.font = `400 28px ${FONT}`;
  g.fillStyle = '#4a4238';
  let y = 330;
  for (const l of wrap(g, sec.intro, PAGE_W - 140)) {
    g.fillText(l, 70, y);
    y += 44;
  }
  y += 18;

  // 要点
  for (const p of sec.points) {
    g.fillStyle = ch.tint;
    g.beginPath();
    g.arc(82, y - 9, 6, 0, Math.PI * 2);
    g.fill();
    g.font = `400 27px ${FONT}`;
    g.fillStyle = INK;
    const text = p.h ? `${p.h}：${p.t}` : p.t;
    const lines = wrap(g, text, PAGE_W - 180);
    lines.forEach((l, i) => {
      g.fillText(l, 104, y);
      y += 42;
    });
    y += 14;
    if (y > PAGE_H - 200) break;
  }

  // 拓展
  if (sec.extend.length && y < PAGE_H - 260) {
    y += 10;
    g.fillStyle = 'rgba(47,111,106,.1)';
    g.fillRect(70, y - 30, PAGE_W - 140, 2);
    y += 16;
    g.font = `600 23px ${FONT}`;
    g.fillStyle = '#2f6f6a';
    g.fillText('拓展 · 课堂之外', 70, y);
    y += 42;
    g.font = `400 24px ${FONT}`;
    g.fillStyle = '#4a4238';
    for (const t of sec.extend.slice(0, 2)) {
      for (const l of wrap(g, t, PAGE_W - 140)) {
        if (y > PAGE_H - 130) break;
        g.fillText(l, 70, y);
        y += 36;
      }
      y += 8;
    }
  }

  // 页码
  g.font = `500 24px ${FONT}`;
  g.fillStyle = SOFT;
  g.textAlign = 'center';
  g.fillText(String(sec.page), PAGE_W / 2, PAGE_H - 64);
  return c;
}

/** 右页：插图框（活页热点）+ 图号图注 + 侧栏 */
export function rightPageTexture(sec: Section, ch: Chapter): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = PAGE_W;
  c.height = PAGE_H;
  const g = c.getContext('2d')!;
  paper(g, PAGE_W, PAGE_H);

  // 页眉
  g.font = `500 24px ${FONT}`;
  g.fillStyle = SOFT;
  g.textBaseline = 'middle';
  g.textAlign = 'right';
  g.fillText(sec.title, PAGE_W - 70, 96);
  g.strokeStyle = LINE;
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(70, 128);
  g.lineTo(PAGE_W - 70, 128);
  g.stroke();

  // 插图框
  const fx = FIG.x * PAGE_W;
  const fy = FIG.y * PAGE_H;
  const fw = FIG.w * PAGE_W;
  const fh = FIG.h * PAGE_H;
  const grd = g.createLinearGradient(fx, fy, fx + fw, fy + fh);
  grd.addColorStop(0, '#e9f0ea');
  grd.addColorStop(1, '#dfe8e2');
  g.fillStyle = grd;
  g.fillRect(fx, fy, fw, fh);
  g.strokeStyle = ch.tint;
  g.lineWidth = 3;
  g.strokeRect(fx, fy, fw, fh);
  drawFigure(g, sec, fx, fy, fw, fh, ch.tint);

  // 活页角标
  g.fillStyle = ch.tint;
  g.beginPath();
  g.moveTo(fx + fw - 148, fy);
  g.lineTo(fx + fw, fy);
  g.lineTo(fx + fw, fy + 46);
  g.lineTo(fx + fw - 148, fy + 46);
  g.closePath();
  g.fill();
  g.font = `600 23px ${FONT}`;
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.fillText('活页 · 点开', fx + fw - 74, fy + 24);

  // 图注
  g.textAlign = 'left';
  g.font = `600 25px ${FONT}`;
  g.fillStyle = INK;
  const cap = sec.figure?.caption ?? `${sec.title}示意图`;
  let y = fy + fh + 44;
  for (const l of wrap(g, `${figNo(sec)}  ${cap}`, PAGE_W - 140)) {
    g.fillText(l, 70, y);
    y += 38;
  }

  // 下方正文续
  y += 16;
  g.font = `400 26px ${FONT}`;
  g.fillStyle = '#4a4238';
  const rest = sec.headings.join(' · ');
  g.fillText(`本节要点：${rest}`, 70, y);
  y += 46;
  for (const l of wrap(g, sec.hint ?? '翻开这张活页：先想一想，再动手看，最后对照课本原文。', PAGE_W - 140)) {
    g.fillText(l, 70, y);
    y += 40;
  }

  g.font = `500 24px ${FONT}`;
  g.fillStyle = SOFT;
  g.textAlign = 'center';
  g.fillText(String(sec.page + 1), PAGE_W / 2, PAGE_H - 64);
  return c;
}

/** 插图示意：按小节主题画一张简图（全部程序化绘制，不使用教材图片） */
function drawFigure(g: CanvasRenderingContext2D, sec: Section, x: number, y: number, w: number, h: number, tint: string) {
  g.save();
  g.beginPath();
  g.rect(x + 3, y + 3, w - 6, h - 6);
  g.clip();
  const cx = x + w / 2;
  const cy = y + h / 2;
  const R = Math.min(w, h) * 0.34;
  const id = sec.id;

  const globe = (r: number, ox = 0, oy = 0) => {
    g.fillStyle = '#9fc3d6';
    g.beginPath();
    g.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,.75)';
    g.lineWidth = 2;
    for (let i = 1; i < 6; i++) {
      g.beginPath();
      g.ellipse(cx + ox, cy + oy, (r * i) / 6, r, 0, 0, Math.PI * 2);
      g.stroke();
    }
    for (let i = 1; i < 5; i++) {
      g.beginPath();
      g.ellipse(cx + ox, cy + oy, r, (r * i) / 5, 0, 0, Math.PI);
      g.stroke();
    }
    g.strokeStyle = tint;
    g.lineWidth = 3;
    g.beginPath();
    g.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
    g.stroke();
  };

  if (id === 'first-class' || id === 'ch1-1') {
    // 太阳系：太阳 + 行星轨道
    g.fillStyle = '#f2b84b';
    g.beginPath();
    g.arc(cx, cy, R * 0.28, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(90,80,70,.45)';
    g.lineWidth = 1.6;
    for (let k = 1; k <= 8; k++) {
      const r = (R * k) / 8 * 1.02;
      g.beginPath();
      g.ellipse(cx, cy, r * 1.25, r, 0, 0, Math.PI * 2);
      g.stroke();
      const a = k * 1.7;
      g.fillStyle = ['#b9a68a', '#d9b46a', '#6f9fd0', '#c2714f', '#d8a878', '#e0c890', '#9fd0d0', '#7f9fd0'][k - 1];
      g.beginPath();
      g.arc(cx + Math.cos(a) * r * 1.25, cy + Math.sin(a) * r, 5 + (k % 3) * 2, 0, Math.PI * 2);
      g.fill();
    }
  } else if (id === 'ch1-2') {
    globe(R);
  } else if (id === 'ch1-3') {
    // 公转：太阳 + 轨道 + 四个地球位置（地轴倾斜）
    g.fillStyle = '#f2b84b';
    g.beginPath();
    g.arc(cx, cy, R * 0.2, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(90,80,70,.5)';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(cx, cy, R * 1.2, R * 0.8, 0, 0, Math.PI * 2);
    g.stroke();
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      const px = cx + Math.cos(a) * R * 1.2;
      const py = cy + Math.sin(a) * R * 0.8;
      g.fillStyle = '#9fc3d6';
      g.beginPath();
      g.arc(px, py, R * 0.16, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = tint;
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(px - R * 0.1, py - R * 0.22);
      g.lineTo(px + R * 0.1, py + R * 0.22);
      g.stroke();
    }
  } else if (id === 'ch2-1') {
    // 地图三要素：方向标 + 比例尺 + 图例
    g.strokeStyle = 'rgba(90,80,70,.6)';
    g.lineWidth = 2;
    g.strokeRect(x + w * 0.1, y + h * 0.14, w * 0.8, h * 0.72);
    g.fillStyle = tint;
    g.beginPath();
    g.moveTo(x + w * 0.82, y + h * 0.2);
    g.lineTo(x + w * 0.86, y + h * 0.36);
    g.lineTo(x + w * 0.78, y + h * 0.36);
    g.closePath();
    g.fill();
    g.font = '600 26px "PingFang SC",sans-serif';
    g.fillText('N', x + w * 0.805, y + h * 0.19);
    g.fillStyle = 'rgba(120,150,110,.55)';
    g.fillRect(x + w * 0.14, y + h * 0.2, w * 0.3, h * 0.22);
    g.fillStyle = 'rgba(150,190,210,.6)';
    g.fillRect(x + w * 0.14, y + h * 0.46, w * 0.5, h * 0.14);
    g.strokeStyle = '#2b2620';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x + w * 0.16, y + h * 0.76);
    g.lineTo(x + w * 0.44, y + h * 0.76);
    g.moveTo(x + w * 0.16, y + h * 0.73);
    g.lineTo(x + w * 0.16, y + h * 0.79);
    g.moveTo(x + w * 0.44, y + h * 0.73);
    g.lineTo(x + w * 0.44, y + h * 0.79);
    g.stroke();
  } else if (id === 'ch2-2' || id === 'campus') {
    // 等高线
    g.strokeStyle = 'rgba(120,96,60,.75)';
    g.lineWidth = 2.4;
    const ox = x + w * 0.46;
    const oy = y + h * 0.52;
    for (let k = 1; k <= 7; k++) {
      g.beginPath();
      for (let a = 0; a <= 48; a++) {
        const ang = (a / 48) * Math.PI * 2;
        const r = k * Math.min(w, h) * 0.062 * (1 + 0.22 * Math.sin(ang * 2 + k) + 0.12 * Math.cos(ang * 3));
        const px = ox + Math.cos(ang) * r * 1.35;
        const py = oy + Math.sin(ang) * r;
        if (a === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.closePath();
      g.stroke();
    }
  } else if (id === 'ch2-3') {
    // 地形剖面
    g.strokeStyle = 'rgba(90,80,70,.7)';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(x + w * 0.08, y + h * 0.7);
    for (let px = 0; px <= w * 0.84; px += 12) {
      const t = px / (w * 0.84);
      g.lineTo(x + w * 0.08 + px, y + h * (0.7 - 0.42 * Math.exp(-Math.pow((t - 0.42) * 4, 2)) - 0.16 * Math.exp(-Math.pow((t - 0.8) * 7, 2))));
    }
    g.stroke();
    g.strokeStyle = tint;
    g.lineWidth = 2;
    for (let k = 0; k < 4; k++) {
      g.beginPath();
      g.moveTo(x + w * 0.08, y + h * (0.76 + k * 0.05));
      g.lineTo(x + w * 0.92, y + h * (0.76 + k * 0.05));
      g.stroke();
    }
  } else if (id === 'ch3-1') {
    globe(R);
    g.fillStyle = 'rgba(110,150,100,.75)';
    for (const [dx, dy, rw, rh] of [[-0.3, -0.18, 0.36, 0.24], [0.28, 0.1, 0.26, 0.3], [-0.1, 0.36, 0.2, 0.14]]) {
      g.beginPath();
      g.ellipse(cx + dx * R, cy + dy * R, rw * R, rh * R, 0.3, 0, Math.PI * 2);
      g.fill();
    }
  } else if (id === 'ch3-2' || id === 'food') {
    // 海底地形剖面
    g.fillStyle = '#c9b98a';
    g.beginPath();
    g.moveTo(x, y + h * 0.42);
    g.lineTo(x + w * 0.24, y + h * 0.46);
    g.lineTo(x + w * 0.38, y + h * 0.8);
    g.lineTo(x + w * 0.62, y + h * 0.84);
    g.lineTo(x + w * 0.78, y + h * 0.62);
    g.lineTo(x + w, y + h * 0.7);
    g.lineTo(x + w, y + h);
    g.lineTo(x, y + h);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(90,150,170,.75)';
    g.fillRect(x, y + h * 0.4, w, h * 0.6);
    g.fillStyle = '#c9b98a';
    g.beginPath();
    g.moveTo(x, y + h * 0.42);
    g.lineTo(x + w * 0.24, y + h * 0.46);
    g.lineTo(x + w * 0.38, y + h * 0.8);
    g.lineTo(x + w * 0.62, y + h * 0.84);
    g.lineTo(x + w * 0.78, y + h * 0.62);
    g.lineTo(x + w, y + h * 0.7);
    g.lineTo(x + w, y + h);
    g.lineTo(x, y + h);
    g.closePath();
    g.fill();
  } else if (id === 'ch3-3') {
    // 板块：两块 + 箭头
    g.fillStyle = '#c9b98a';
    g.fillRect(x + w * 0.08, y + h * 0.4, w * 0.38, h * 0.3);
    g.fillStyle = '#b5a67c';
    g.fillRect(x + w * 0.54, y + h * 0.4, w * 0.38, h * 0.3);
    g.strokeStyle = tint;
    g.lineWidth = 5;
    for (const [x0, dir] of [[x + w * 0.18, -1], [x + w * 0.82, 1]]) {
      g.beginPath();
      g.moveTo(x0, y + h * 0.28);
      g.lineTo(x0 + dir * w * 0.1, y + h * 0.28);
      g.moveTo(x0 + dir * w * 0.1, y + h * 0.28);
      g.lineTo(x0 + dir * w * 0.07, y + h * 0.24);
      g.moveTo(x0 + dir * w * 0.1, y + h * 0.28);
      g.lineTo(x0 + dir * w * 0.07, y + h * 0.32);
      g.stroke();
    }
  } else if (id === 'ch4-1') {
    // 天气符号
    const syms = ['☀', '⛅', '☁', '🌧', '⛈', '❄', '🌫', '💨'];
    g.font = '54px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    syms.forEach((s, i) => {
      const px = x + w * (0.2 + (i % 4) * 0.2);
      const py = y + h * (0.32 + Math.floor(i / 4) * 0.36);
      g.fillText(s, px, py);
    });
  } else if (id === 'ch4-2') {
    // 气温年变化曲线
    const bx = x + w * 0.12;
    const by = y + h * 0.82;
    g.strokeStyle = 'rgba(60,52,44,.6)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(bx, y + h * 0.16);
    g.lineTo(bx, by);
    g.lineTo(x + w * 0.9, by);
    g.stroke();
    g.strokeStyle = '#c2714f';
    g.lineWidth = 4;
    g.beginPath();
    for (let i = 0; i < 12; i++) {
      const px = bx + (i / 11) * (w * 0.76);
      const py = by - 40 - Math.sin(((i - 1.5) / 11) * Math.PI) * (h * 0.46);
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
  } else if (id === 'ch4-3') {
    // 降水量柱状图
    const bx = x + w * 0.12;
    const by = y + h * 0.82;
    const bw = (w * 0.76) / 12;
    g.strokeStyle = 'rgba(60,52,44,.6)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(bx, y + h * 0.16);
    g.lineTo(bx, by);
    g.lineTo(x + w * 0.9, by);
    g.stroke();
    g.fillStyle = 'rgba(90,150,170,.85)';
    [18, 22, 34, 52, 74, 96, 118, 110, 82, 48, 26, 16].forEach((v, i) => g.fillRect(bx + i * bw + 4, by - v * (h / 420), bw - 8, v * (h / 420)));
  } else if (id === 'ch4-4') {
    // 气候类型分布：色块 + 图例
    const cols = ['#c98a5a', '#d9b46a', '#8fb3a6', '#7fa9ab', '#b3c39a'];
    cols.forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect(x + w * (0.1 + i * 0.16), y + h * 0.24, w * 0.14, h * 0.34);
      g.fillRect(x + w * (0.1 + i * 0.16), y + h * 0.68, w * 0.14, h * 0.07);
    });
  } else if (id === 'ch5-1') {
    // 河流：干流 + 支流
    g.strokeStyle = '#5a96aa';
    g.lineWidth = 7;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x + w * 0.1, y + h * 0.3);
    g.bezierCurveTo(x + w * 0.35, y + h * 0.36, x + w * 0.5, y + h * 0.6, x + w * 0.9, y + h * 0.7);
    g.stroke();
    g.lineWidth = 4;
    for (const [sx, sy, ex, ey] of [[0.3, 0.18, 0.42, 0.44], [0.56, 0.3, 0.62, 0.58], [0.24, 0.62, 0.4, 0.52]]) {
      g.beginPath();
      g.moveTo(x + w * sx, y + h * sy);
      g.lineTo(x + w * ex, y + h * ey);
      g.stroke();
    }
  } else if (id === 'ch5-2') {
    // 水土流失：坡面 + 冲沟
    g.fillStyle = '#d9c39a';
    g.beginPath();
    g.moveTo(x, y + h * 0.3);
    g.lineTo(x + w, y + h * 0.62);
    g.lineTo(x + w, y + h);
    g.lineTo(x, y + h);
    g.closePath();
    g.fill();
    g.strokeStyle = '#8a6a4b';
    g.lineWidth = 3;
    for (let k = 0; k < 5; k++) {
      g.beginPath();
      g.moveTo(x + w * (0.14 + k * 0.16), y + h * (0.36 + k * 0.05));
      g.lineTo(x + w * (0.2 + k * 0.16), y + h * (0.72 + k * 0.03));
      g.stroke();
    }
  } else if (id === 'ch5-3') {
    // 台风：螺旋
    g.strokeStyle = '#5a96aa';
    g.lineWidth = 4;
    for (let k = 0; k < 4; k++) {
      g.beginPath();
      for (let a = 0; a < 26; a++) {
        const ang = k * (Math.PI / 2) + a * 0.22;
        const r = (a / 26) * R * 1.1;
        const px = cx + Math.cos(ang) * r;
        const py = cy + Math.sin(ang) * r;
        if (a === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.stroke();
    }
    g.fillStyle = '#f4f6f3';
    g.beginPath();
    g.arc(cx, cy, R * 0.14, 0, Math.PI * 2);
    g.fill();
  } else if (id === 'ch6') {
    // 交通运输：线路 + 节点
    g.strokeStyle = '#6b6154';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(x + w * 0.1, y + h * 0.7);
    g.lineTo(x + w * 0.9, y + h * 0.7);
    g.stroke();
    g.strokeStyle = tint;
    g.lineWidth = 4;
    g.setLineDash([14, 10]);
    g.beginPath();
    g.moveTo(x + w * 0.1, y + h * 0.5);
    g.lineTo(x + w * 0.9, y + h * 0.5);
    g.stroke();
    g.setLineDash([]);
    for (const px of [0.22, 0.5, 0.78]) {
      g.fillStyle = '#2b2620';
      g.beginPath();
      g.arc(x + w * px, y + h * 0.7, 9, 0, Math.PI * 2);
      g.fill();
    }
  } else {
    globe(R * 0.8);
  }
  g.restore();
}
