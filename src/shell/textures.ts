/** 书桌场景用到的程序化贴图：木纹、窗格光斑、课本封面、地球 */
import * as THREE from 'three';

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { c, g: c.getContext('2d')! };
}

function tex(c: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const rnd = (s: number) => {
  const x = Math.sin(s * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

/** 桌面：暖棕木纹 */
export function woodTexture() {
  const { c, g } = canvas(1024, 1024);
  g.fillStyle = '#6b4a30';
  g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 240; i++) {
    const y = rnd(i) * 1024;
    const h = 1 + rnd(i + 3) * 5;
    g.fillStyle = `rgba(${40 + rnd(i + 5) * 50}, ${24 + rnd(i + 7) * 28}, ${12 + rnd(i + 9) * 16}, ${0.1 + rnd(i + 11) * 0.22})`;
    g.fillRect(0, y, 1024, h);
  }
  // 木板拼缝
  g.fillStyle = 'rgba(30,18,10,.55)';
  for (const y of [256, 512, 768]) g.fillRect(0, y, 1024, 2);
  // 细碎噪声
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = `rgba(0,0,0,${rnd(i + 40) * 0.06})`;
    g.fillRect(rnd(i + 50) * 1024, rnd(i + 60) * 1024, 2, 2);
  }
  const t = tex(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  return t;
}

/** 窗格光斑：暖黄圆角光 + 十字窗棂阴影 + 边缘衰减，叠在桌面上 */
export function lightPoolTexture() {
  const { c, g } = canvas(1024, 1024);
  g.clearRect(0, 0, 1024, 1024);
  // 主光斑
  const grd = g.createRadialGradient(512, 512, 60, 512, 512, 500);
  grd.addColorStop(0, 'rgba(255,214,150,.92)');
  grd.addColorStop(0.55, 'rgba(255,190,120,.62)');
  grd.addColorStop(0.82, 'rgba(240,160,90,.26)');
  grd.addColorStop(1, 'rgba(240,160,90,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.ellipse(512, 512, 470, 400, 0, 0, Math.PI * 2);
  g.fill();
  // 窗棂：两道暗条
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = 'rgba(0,0,0,.5)';
  g.fillRect(498, 0, 28, 1024);
  g.fillRect(0, 494, 1024, 26);
  g.globalCompositeOperation = 'source-over';
  return tex(c);
}

/** 课本封面：色底 + 学科大字 + 装饰图形 + 版本信息 */
export function coverTexture(opts: { title: string; sub: string; base: string; accent: string; art: 'globe' | 'wave' | 'plain' }) {
  const { c, g } = canvas(720, 1000);
  const grd = g.createLinearGradient(0, 0, 720, 1000);
  grd.addColorStop(0, opts.base);
  grd.addColorStop(1, opts.accent);
  g.fillStyle = grd;
  g.fillRect(0, 0, 720, 1000);

  if (opts.art === 'globe') {
    // 经纬网地球
    g.strokeStyle = 'rgba(255,255,255,.42)';
    g.lineWidth = 3;
    const cx = 360;
    const cy = 620;
    const r = 210;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();
    for (let i = 1; i < 6; i++) {
      g.beginPath();
      g.ellipse(cx, cy, (r * i) / 6, r, 0, 0, Math.PI * 2);
      g.stroke();
    }
    for (let i = 1; i < 5; i++) {
      g.beginPath();
      g.ellipse(cx, cy, r, (r * i) / 5, 0, 0, Math.PI);
      g.stroke();
    }
  } else if (opts.art === 'wave') {
    g.fillStyle = 'rgba(255,255,255,.2)';
    for (let k = 0; k < 4; k++) {
      g.beginPath();
      g.moveTo(0, 560 + k * 70);
      for (let x = 0; x <= 720; x += 40) g.lineTo(x, 560 + k * 70 + Math.sin(x / 70 + k) * 22);
      g.lineTo(720, 1000);
      g.lineTo(0, 1000);
      g.closePath();
      g.fill();
    }
  }

  // 顶部色带与学科名
  g.fillStyle = 'rgba(255,255,255,.94)';
  g.fillRect(60, 70, 600, 8);
  g.font = '700 150px "PingFang SC","Microsoft YaHei",sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(opts.title, 360, 250);
  g.font = '500 40px "PingFang SC","Microsoft YaHei",sans-serif';
  g.fillStyle = 'rgba(255,255,255,.86)';
  g.fillText(opts.sub, 360, 370);
  g.font = '400 30px "PingFang SC","Microsoft YaHei",sans-serif';
  g.fillStyle = 'rgba(255,255,255,.7)';
  g.fillText('人民教育出版社', 360, 940);
  return tex(c);
}

/** 地球仪贴图：海洋 + 大陆斑块 + 经纬网 */
export function globeTexture() {
  const { c, g } = canvas(1024, 512);
  const sea = g.createLinearGradient(0, 0, 0, 512);
  sea.addColorStop(0, '#cfe4ef');
  sea.addColorStop(0.5, '#8fb7cf');
  sea.addColorStop(1, '#cfe4ef');
  g.fillStyle = sea;
  g.fillRect(0, 0, 1024, 512);
  // 大陆：若干不规则斑块
  for (let i = 0; i < 22; i++) {
    const cx = rnd(i + 1) * 1024;
    const cy = 80 + rnd(i + 2) * 350;
    const rw = 40 + rnd(i + 3) * 90;
    const rh = 24 + rnd(i + 4) * 52;
    g.fillStyle = i % 5 === 0 ? '#b9a878' : i % 3 === 0 ? '#8fa77a' : '#7d9a6c';
    g.beginPath();
    for (let a = 0; a < 12; a++) {
      const ang = (a / 12) * Math.PI * 2;
      const k = 0.72 + rnd(i * 13 + a) * 0.5;
      const x = cx + Math.cos(ang) * rw * k;
      const y = cy + Math.sin(ang) * rh * k;
      if (a === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.closePath();
    g.fill();
  }
  // 极冠
  g.fillStyle = '#f2f4f2';
  g.fillRect(0, 0, 1024, 26);
  g.fillRect(0, 486, 1024, 26);
  // 经纬网
  g.strokeStyle = 'rgba(255,255,255,.35)';
  g.lineWidth = 2;
  for (let i = 1; i < 12; i++) {
    g.beginPath();
    g.moveTo((i * 1024) / 12, 0);
    g.lineTo((i * 1024) / 12, 512);
    g.stroke();
  }
  for (let i = 1; i < 6; i++) {
    g.beginPath();
    g.moveTo(0, (i * 512) / 6);
    g.lineTo(1024, (i * 512) / 6);
    g.stroke();
  }
  return tex(c);
}
