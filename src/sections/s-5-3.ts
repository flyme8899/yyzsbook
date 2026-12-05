import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, roundRectPath } from '../core/canvasKit';
import type { Section } from '../data/types';
import { chips, note, segmented, taskList } from '../ui/kit';
import { caption, cleanup, setFont, toast } from './helpers';

const LANGS = [
  {
    name: '汉语',
    speakers: '使用人数最多',
    color: '#c2714f',
    regions: '中国及东南亚的华人社区',
    fact: '汉语是联合国六种工作语言之一，使用人数居世界首位。',
    zones: [[110, 32, 18, 14], [103, 2, 8, 6], [-120, 38, 4, 3]] as [number, number, number, number][],
  },
  {
    name: '英语',
    speakers: '使用范围最广',
    color: '#3f6f8a',
    regions: '英国、美国、加拿大、澳大利亚、新西兰、印度等',
    fact: '英语是联合国工作语言之一，在国际交往中使用范围最广。',
    zones: [[-2, 54, 5, 4], [-98, 40, 16, 9], [135, -25, 10, 7], [78, 22, 9, 7], [-75, 45, 8, 5]] as [number, number, number, number][],
  },
  {
    name: '西班牙语',
    speakers: '拉丁美洲广泛使用',
    color: '#d9a441',
    regions: '西班牙、墨西哥及南美洲多数国家',
    fact: '西班牙语是联合国工作语言之一，在拉丁美洲使用广泛。',
    zones: [[-4, 40, 5, 4], [-100, 22, 10, 7], [-60, -15, 12, 12]] as [number, number, number, number][],
  },
  {
    name: '法语',
    speakers: '非洲多国官方语言',
    color: '#7f9a6a',
    regions: '法国、非洲西部和中部、加拿大魁北克等',
    fact: '法语是联合国工作语言之一，在非洲有大量使用者。',
    zones: [[2, 47, 6, 4], [15, 10, 14, 10], [-73, 47, 5, 4]] as [number, number, number, number][],
  },
  {
    name: '俄语',
    speakers: '东欧和中亚',
    color: '#8a7ba8',
    regions: '俄罗斯及周边国家',
    fact: '俄语是联合国工作语言之一，主要分布在东欧和中亚。',
    zones: [[90, 60, 30, 10], [60, 45, 12, 6]] as [number, number, number, number][],
  },
  {
    name: '阿拉伯语',
    speakers: '西亚和北非',
    color: '#a8823c',
    regions: '西亚、北非的阿拉伯国家',
    fact: '阿拉伯语是联合国工作语言之一，通行于西亚和北非。',
    zones: [[45, 25, 14, 8], [10, 27, 16, 7]] as [number, number, number, number][],
  },
];

const RELIGIONS = [
  { name: '基督教', color: '#8a7ba8', zones: [[10, 50, 20, 10], [-100, 38, 16, 10], [-60, -20, 10, 12], [140, -28, 8, 6]] },
  { name: '伊斯兰教', color: '#4f8f7a', zones: [[45, 25, 15, 9], [10, 25, 16, 8], [70, 35, 9, 6], [110, -5, 10, 5]] },
  { name: '佛教', color: '#d9a441', zones: [[105, 25, 14, 10], [100, 12, 8, 7], [80, 25, 5, 4]] },
  { name: '印度教', color: '#c2714f', zones: [[80, 22, 7, 6]] },
];

export const ch5_3: Section = {
  id: 'ch5-3',
  chapterId: 'ch5',
  kicker: '第五章 · 第三节',
  title: '多样的文化',
  page: 103,
  headings: ['不同的语言和宗教', '文化景观'],
  intro: '语言、宗教、习俗、建筑和艺术，构成了世界各地不同的文化景观。了解差异，是为了更好地尊重。',
  points: [
    { h: '文化的多样性', t: '世界文化是多样的，语言、宗教、习俗、建筑和艺术都是常见的表现。' },
    { h: '六种工作语言', t: '汉语、英语、法语、俄语、西班牙语、阿拉伯语是联合国的工作语言；汉语使用人数最多，英语使用范围最广。' },
    { h: '主要宗教', t: '基督教、伊斯兰教、佛教、印度教等是世界主要宗教，分布不同，都应受到尊重。' },
    { h: '传播与交融', t: '文化会随人口迁移和交往而传播、交融；要用尊重的态度认识不同的文化。' },
  ],
  figure: { slot: 'ch5-3/languages', page: 104, caption: '世界主要语言和宗教分布' },
  extend: [
    '语言会消失：据联合国教科文组织统计，世界上约有 40% 的语言面临消失风险，保护语言多样性也是保护文化。',
  ],
  hint: '先问学生「你会说几种语言／方言」，再引出语言分布；讲宗教时只作客观介绍，不比较高低。',
  build(stageHost, deck, side) {
    const done = {
      lang: (_: boolean) => {},
      religion: (_: boolean) => {},
    };
    if (side) {
      taskList(side, '探究任务', [
        { text: '六种工作语言都点一遍，说出哪种使用人数最多', done: (f) => (done.lang = f) },
        { text: '把宗教图层逐个打开，看清各自的分布', done: (f) => (done.religion = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '点一种语言，看它主要分布在哪里。');
    let mode: 'lang' | 'religion' = 'lang';
    let langIndex = 0;
    const langSeen = new Set<number>();
    const relSeen = new Set<number>();
    const religionOn = [true, true, false, false];

    const mapBox = () => {
      const w = Math.max(160, Math.min(c.w - 24, Math.max(200, c.h - 200) * 2));
      const h = w / 2;
      return { x: (c.w - w) / 2, y: 50 + Math.max(0, (c.h - 200 - h) / 2), w, h };
    };

    function draw() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const m = mapBox();
      ctx.save();
      ctx.fillStyle = '#cfe0dc';
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.clip();
      ctx.translate(m.x, m.y);
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.2)' });
      drawLand(ctx, m.w, m.h, { fill: '#eee3c9', stroke: 'rgba(105,90,62,.4)' });

      if (mode === 'lang') {
        const lang = LANGS[langIndex];
        for (const z of lang.zones) {
          const p = equirect(z[0], z[1], m.w, m.h);
          ctx.fillStyle = lang.color;
          ctx.globalAlpha = 0.55;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, (z[2] / 360) * m.w, (z[3] / 180) * m.h, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else {
        RELIGIONS.forEach((r, i) => {
          if (!religionOn[i]) return;
          for (const z of r.zones) {
            const p = equirect(z[0], z[1], m.w, m.h);
            ctx.fillStyle = r.color;
            ctx.globalAlpha = 0.5;
            ctx.beginPath();
            ctx.ellipse(p.x, p.y, (z[2] / 360) * m.w, (z[3] / 180) * m.h, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText(mode === 'lang' ? '世界主要语言分布（示意）' : '世界主要宗教分布（示意）', m.x + 2, m.y - 8);
      if (mode === 'lang') {
        cap.textContent = `${LANGS[langIndex].name}：${LANGS[langIndex].regions}。${LANGS[langIndex].fact}`;
      } else {
        cap.textContent = '不同宗教的分布相互交错；介绍只作客观说明，尊重每一种信仰。';
      }
    }
    c.onFrame = draw;

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    function renderDeck() {
      body.innerHTML = '';
      if (mode === 'lang') {
        chips(
          body,
          LANGS.map((l, i) => ({
            label: l.name,
            on: i === langIndex,
            onClick: () => {
              langIndex = i;
              langSeen.add(i);
              if (langSeen.size >= 6) done.lang(true);
              renderDeck();
              draw();
              toast(stageHost, `${l.name}：${l.speakers}`, 1800);
            },
          })),
        );
        body.appendChild(
          el(
            'div',
            { class: 'lang-fact' },
            el('p', { class: 'ctl-note', text: `${LANGS[langIndex].name} · ${LANGS[langIndex].speakers}` }),
            el('p', { class: 'ctl-note', text: LANGS[langIndex].regions }),
            el('p', { class: 'ctl-note', text: LANGS[langIndex].fact }),
          ),
        );
        note(body, '语言分布为示意；汉语使用人数最多，英语使用范围最广，这是课本的结论。');
      } else {
        chips(
          body,
          RELIGIONS.map((r, i) => ({
            label: r.name,
            on: religionOn[i],
            onClick: () => {
              religionOn[i] = !religionOn[i];
              relSeen.add(i);
              if (relSeen.size >= 3) done.religion(true);
              renderDeck();
              draw();
            },
          })),
        );
        for (const r of RELIGIONS) body.appendChild(el('p', { class: 'ctl-note', text: `${r.name}：分布示意见地图图层。` }));
        note(body, '宗教介绍保持中性、尊重，不评判、不戏说；图层可分开显示，避免叠在一起。');
      }
    }

    segmented(modeRow, {
      options: [
        { v: 'lang', label: '语言' },
        { v: 'religion', label: '宗教' },
      ],
      value: 'lang',
      onChange: (v) => {
        mode = v as typeof mode;
        renderDeck();
        draw();
      },
    });

    renderDeck();
    draw();

    return () => c.destroy();
  },
};
