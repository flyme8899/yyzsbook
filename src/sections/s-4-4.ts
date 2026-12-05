import { el } from '../core/dom';
import { C } from '../core/palette';
import { createCanvas, drawGraticule, drawLand, equirect, roundRectPath } from '../core/canvasKit';
import type { Section } from '../data/types';
import { note, readout, segmented, slider } from '../ui/kit';
import { CLIMATES, climateById, drawClimateChart, drawLandscape, type ClimateType } from './climate';
import { caption, cleanup, setFont, toast } from './helpers';

export const ch4_4: Section = {
  id: 'ch4-4',
  chapterId: 'ch4',
  kicker: '第四章 · 第四节',
  title: '世界的气候',
  page: 84,
  headings: ['气候的地区差异', '世界气候类型的分布', '气候与人类活动'],
  intro: '一个地方多年的天气平均状况，就是这个地区的气候。气温和降水，是认识气候差异的两把钥匙。',
  points: [
    { h: '气候', t: '气候是一个地区多年的天气平均状况，有相对稳定的特征。气温和降水是认识气候差异的两大要素。' },
    { h: '影响因素', t: '纬度位置、海陆位置、地形等都会影响气候。' },
    { h: '主要类型', t: '热带雨林、热带草原、热带沙漠、热带季风、亚热带季风、地中海、温带季风、温带海洋性、温带大陆性、寒带、高原山地等。' },
    { h: '读气候图', t: '看气温曲线的最高、最低月和降水柱的高低，判断气温与降水的季节配合，就能判断气候类型。' },
  ],
  figure: { slot: 'ch4-4/climate-map', page: 85, caption: '世界气候类型分布图' },
  extend: [
    '柯本气候分类是更细的气候分类方法，中学教材使用的是简化后的类型；不同资料对同一边界的划分可能略有差异。',
  ],
  hint: '判读气候图有顺序：先看最热月、最冷月定温度带，再看降水季节分配定类型。',
  build(stageHost, deck) {
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '点一个气候区：看看它的气候资料图和景观。');
    let mode: 'map' | 'quiz' = 'map';
    let selected: ClimateType | null = null;
    let month = 7;

    let quiz: { answer: ClimateType; options: ClimateType[]; picked: string | null } | null = null;
    let score = { right: 0, total: 0 };

    const mapBox = () => {
      const w = Math.max(160, Math.min(c.w - 24, Math.max(200, c.h - 190) * 2));
      const h = w / 2;
      return { x: (c.w - w) / 2, y: 50 + Math.max(0, (c.h - 200 - h) / 2), w, h };
    };

    function drawMap() {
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
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.22)' });
      drawLand(ctx, m.w, m.h, { fill: '#e9dfc6', stroke: 'rgba(105,90,62,.4)' });

      // 气候区（椭圆，裁剪到陆地）
      ctx.save();
      ctx.beginPath();
      for (const cl of CLIMATES) {
        for (const z of cl.zones) {
          const p = equirect(z[0], z[1], m.w, m.h);
          ctx.moveTo(p.x + (z[2] / 360) * m.w, p.y);
          ctx.ellipse(p.x, p.y, (z[2] / 360) * m.w, (z[3] / 180) * m.h, 0, 0, Math.PI * 2);
        }
      }
      ctx.clip();
      for (const cl of CLIMATES) {
        for (const z of cl.zones) {
          const p = equirect(z[0], z[1], m.w, m.h);
          ctx.fillStyle = cl.color;
          ctx.globalAlpha = selected ? (selected.id === cl.id ? 0.95 : 0.4) : 0.62;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, (z[2] / 360) * m.w, (z[3] / 180) * m.h, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // 标签
      for (const cl of CLIMATES) {
        const z = cl.zones[0];
        const p = equirect(z[0], z[1], m.w, m.h);
        ctx.fillStyle = 'rgba(255,253,246,.8)';
        const t = cl.name.replace('气候', '');
        setFont(ctx, 8, 600);
        const tw = ctx.measureText(t).width;
        roundRectPath(ctx, p.x - tw / 2 - 3, p.y - 6, tw + 6, 11, 3);
        ctx.fill();
        ctx.fillStyle = '#3c352c';
        ctx.textAlign = 'center';
        ctx.fillText(t, p.x, p.y + 2.5);
      }
      ctx.textAlign = 'left';
      ctx.restore();
      setFont(ctx, 10, 600);
      ctx.fillStyle = '#5b5040';
      ctx.fillText('世界气候类型分布示意', m.x + 2, m.y - 8);
      cap.textContent = '点一个气候区，右侧会显示它的气候资料图和景观。';
    }

    function drawQuiz() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      if (!quiz) newQuiz();
      const q = quiz!;
      const w = Math.max(160, Math.min(c.w - 30, 380));
      const h = Math.min(c.h - 220, 240);
      const x = (c.w - w) / 2;
      const y = 58;
      ctx.fillStyle = 'rgba(255,253,246,.9)';
      roundRectPath(ctx, x - 10, y - 34, w + 20, h + 60, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,115,80,.3)';
      ctx.stroke();
      setFont(ctx, 11, 700);
      ctx.fillStyle = '#4a4236';
      ctx.fillText('看图猜气候：这幅图最可能是哪一种？', x, y - 14);
      drawClimateChart(ctx, x, y, w, h, q.answer, -1);
      setFont(ctx, 9, 500);
      ctx.fillStyle = '#8a7c63';
      ctx.fillText('气温曲线（红）与降水柱（蓝）', x, y + h + 14);
      if (q.picked) {
        const right = q.picked === q.answer.id;
        setFont(ctx, 11, 700);
        ctx.fillStyle = right ? '#2f6f6a' : '#c2714f';
        ctx.fillText(right ? '答对了！' : `不对，应该是「${q.answer.name}」`, x, y + h + 34);
      }
      cap.textContent = '先看最热月、最冷月，再看降水集中在哪个季节。';
    }

    function newQuiz() {
      const pool = [...CLIMATES].sort(() => Math.random() - 0.5);
      const answer = pool[0];
      const options = [answer, ...pool.slice(1, 4)].sort(() => Math.random() - 0.5);
      quiz = { answer, options, picked: null };
    }

    function draw() {
      if (mode === 'map') drawMap();
      else drawQuiz();
      if (mode === 'map' && selected) drawInline(selected, month);
    }
    c.onFrame = draw;

    c.canvas.addEventListener('pointerup', (ev) => {
      if (mode !== 'map') return;
      const m = mapBox();
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      const lon = ((x - m.x) / m.w) * 360 - 180;
      const lat = 90 - ((y - m.y) / m.h) * 180;
      let best: ClimateType | null = null;
      let bestD = 1e9;
      for (const cl of CLIMATES) {
        for (const z of cl.zones) {
          const dx = (lon - z[0]) / z[2];
          const dy = (lat - z[1]) / z[3];
          const d = dx * dx + dy * dy;
          if (d < 1 && d < bestD) {
            bestD = d;
            best = cl;
          }
        }
      }
      if (best) {
        selected = best;
        drawMap();
        drawInline(best, month);
        descEl.textContent = `${best.name}：${best.desc}`;
        toast(stageHost, best.name, 1400);
      }
    });

    // 控制台
    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    const inline = el('canvas', { class: 'inline-chart' });
    const descEl = el('p', { class: 'ctl-note', text: '点地图上的气候区，这里会出现气候资料图和景观。' });

    function drawInline(type: ClimateType, mth: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = inline.clientWidth || 260;
      const h = inline.clientHeight || 120;
      inline.width = w * dpr;
      inline.height = h * dpr;
      const ctx = inline.getContext('2d')!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const chartW = Math.round(w * 0.56);
      drawClimateChart(ctx, 0, 0, chartW, h - 2, type, mth - 1, { compact: true });
      drawLandscape(ctx, chartW + 8, 0, w - chartW - 8, h - 2, type, mth);
    }

    function renderDeck() {
      body.innerHTML = '';
      if (mode === 'map') {
        body.appendChild(inline);
        body.appendChild(descEl);
        slider(body, {
          label: '月份（景观与指针）',
          min: 1,
          max: 12,
          step: 1,
          value: month,
          format: (v) => `${v} 月`,
          onInput: (v) => {
            month = v;
            if (selected) drawInline(selected, v);
          },
        });
        note(body, '气候图与景观为原创示意；资料图数据为教材常见口径的约值。');
      } else {
        const row = el('div', { class: 'chip-row' });
        quiz?.options.forEach((o, i) => {
          const b = el('button', { class: 'chip', type: 'button', text: o.name });
          b.addEventListener('click', () => {
            if (!quiz || quiz.picked) return;
            quiz.picked = o.id;
            score.total++;
            if (o.id === quiz.answer.id) score.right++;
            scoreEl.textContent = `已答 ${score.total} 题，答对 ${score.right} 题`;
            drawQuiz();
            quizDeck();
          });
          row.appendChild(b);
        });
        body.appendChild(row);
        scoreEl.textContent = `已答 ${score.total} 题，答对 ${score.right} 题`;
        body.appendChild(scoreEl);
        const next = el('button', { class: 'btn solid', type: 'button', text: '下一题' });
        next.addEventListener('click', () => {
          newQuiz();
          drawQuiz();
          quizDeck();
        });
        body.appendChild(next);
        note(body, '判断顺序：最热月 / 最冷月 → 温度带；降水季节 → 类型。');
      }
    }

    const scoreEl = el('p', { class: 'ctl-note', text: '' });

    function quizDeck() {
      if (!quiz) return;
      const row = body.querySelector('.chip-row');
      if (!row) return;
      body.innerHTML = '';
      const newRow = el('div', { class: 'chip-row' });
      quiz.options.forEach((o) => {
        const b = el('button', {
          class: `chip${quiz!.picked === o.id ? (o.id === quiz!.answer.id ? ' on' : '') : ''}`,
          type: 'button',
          text: o.name,
        });
        b.addEventListener('click', () => {
          if (quiz!.picked) return;
          quiz!.picked = o.id;
          score.total++;
          if (o.id === quiz!.answer.id) score.right++;
          drawQuiz();
          quizDeck();
        });
        newRow.appendChild(b);
      });
      body.appendChild(newRow);
      scoreEl.textContent = `已答 ${score.total} 题，答对 ${score.right} 题`;
      body.appendChild(scoreEl);
      const next = el('button', { class: 'btn solid', type: 'button', text: '下一题' });
      next.addEventListener('click', () => {
        newQuiz();
        drawQuiz();
        quizDeck();
      });
      body.appendChild(next);
      note(body, '判断顺序：最热月 / 最冷月 → 温度带；降水季节 → 类型。');
    }

    segmented(modeRow, {
      options: [
        { v: 'map', label: '气候分布' },
        { v: 'quiz', label: '看图猜气候' },
      ],
      value: 'map',
      onChange: (v) => {
        mode = v as typeof mode;
        if (mode === 'quiz' && !quiz) newQuiz();
        renderDeck();
        draw();
        if (mode === 'quiz') quizDeck();
      },
    });

    renderDeck();
    draw();

    return () => c.destroy();
  },
};
