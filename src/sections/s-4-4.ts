import { el } from '../core/dom';
import { createCanvas, drawGraticule, drawLand, equirect, roundRectPath } from '../core/canvasKit';
import type { Section } from '../data/types';
import { note, readout, segmented, slider, taskList } from '../ui/kit';
import {
  CLIMATES,
  CLIMATE_ANCHORS,
  drawClimateChart,
  drawLandscape,
  judgeClimate,
  paintClimateCells,
  sampleClimate,
  type ClimateType,
} from './climate';
import { caption, cleanup, setFont, toast } from './helpers';

const SHORT: Record<string, string> = {
  trf: '热带雨林',
  trs: '热带草原',
  trd: '热带沙漠',
  trm: '热带季风',
  stm: '亚热带季风',
  med: '地中海',
  tm: '温带季风',
  tem: '温带海洋性',
  tec: '温带大陆性',
  polar: '寒带',
  high: '高原山地',
};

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
  build(stageHost, deck, side) {
    const done = {
      type: (_: boolean) => {},
      month: (_: boolean) => {},
      quiz: (_: boolean) => {},
    };
    const modeSeen = new Set<string>();
    if (side) {
      taskList(side, '探究任务', [
        { text: '在分布图上点出三种气候，读出它们的特征', done: (f) => (done.type = f) },
        { text: '把月份拖过全年，看气温曲线和降水柱怎样变', done: (f) => (done.month = f) },
        { text: '「看图猜气候」答对三题', done: (f) => (done.quiz = f) },
      ]);
    }
    const c = createCanvas(stageHost);
    const cap = caption(stageHost, '点一种气候：先看最冷月、最热月，再看降水集中在哪一季。');
    let mode: 'map' | 'quiz' = 'map';
    let selected: ClimateType = CLIMATES[0];
    let month = 7;
    let step: 'temp' | 'rain' | 'type' = 'temp';

    let quiz: { answer: ClimateType; options: ClimateType[]; picked: string | null } | null = null;
    let score = { right: 0, total: 0 };

    const deckCovers = () => getComputedStyle(deck).position === 'absolute';

    function layout() {
      const reserve = deckCovers() ? Math.min(c.h * 0.62, Math.max(188, deck.offsetHeight + 14)) : 10;
      const top = 34;
      const avail = Math.max(160, c.h - top - reserve);
      const mapH = Math.max(96, Math.min(avail * 0.5, (c.w - 28) / 2));
      const mapW = Math.min(c.w - 24, mapH * 2);
      const map = { x: (c.w - mapW) / 2, y: top, w: mapW, h: mapW / 2 };
      const panelY = map.y + map.h + 8;
      const panelH = Math.max(78, top + avail - panelY);
      const landW = Math.max(96, Math.min(230, (c.w - 36) * 0.4, panelH * 1.7));
      return {
        map,
        chart: { x: 12, y: panelY, w: c.w - 24 - landW - 8, h: panelH },
        land: { x: c.w - 12 - landW, y: panelY, w: landW, h: panelH },
      };
    }

    function drawMap() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      const L = layout();
      const m = L.map;
      ctx.save();
      ctx.fillStyle = '#c5ddd8';
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.fill();
      ctx.beginPath();
      roundRectPath(ctx, m.x, m.y, m.w, m.h, 8);
      ctx.clip();
      ctx.translate(m.x, m.y);
      drawGraticule(ctx, m.w, m.h, { step: 30, color: 'rgba(255,255,255,.28)' });
      paintClimateCells(ctx, 0, 0, m.w, m.h, selected.id);
      drawLand(ctx, m.w, m.h, { fill: 'rgba(0,0,0,0)', stroke: 'rgba(70,58,40,.55)', line: 1 });

      for (const cl of CLIMATES) {
        const anchor = CLIMATE_ANCHORS[cl.id];
        if (!anchor) continue;
        const p = equirect(anchor[0], anchor[1], m.w, m.h);
        const nudge: Record<string, [number, number]> = {
          high: [-16, -4],
          stm: [20, 12],
          tm: [8, -14],
          trm: [0, 12],
          tec: [0, -10],
          polar: [0, 12],
          trd: [8, -6],
        };
        const n = nudge[cl.id] ?? [0, 0];
        p.x += n[0];
        p.y += n[1];
        const on = cl.id === selected.id;
        const t = SHORT[cl.id] ?? cl.name;
        setFont(ctx, on ? 11 : 9, 700);
        const tw = ctx.measureText(t).width;
        ctx.globalAlpha = on ? 1 : 0.82;
        ctx.fillStyle = on ? '#2f6f6a' : 'rgba(255,253,246,.92)';
        roundRectPath(ctx, p.x - tw / 2 - 4, p.y - 8, tw + 8, 15, 3);
        ctx.fill();
        ctx.fillStyle = on ? '#fffdf6' : '#3c352c';
        ctx.textAlign = 'center';
        ctx.fillText(t, p.x, p.y + 3);
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      ctx.textAlign = 'left';
      setFont(ctx, 11, 700);
      ctx.fillStyle = '#4a4236';
      ctx.fillText('世界气候类型分布示意（边界已简化）', m.x + 2, m.y - 8);

      ctx.fillStyle = 'rgba(255,253,246,.94)';
      roundRectPath(ctx, L.chart.x, L.chart.y, L.chart.w, L.chart.h, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,115,80,.28)';
      ctx.stroke();
      drawClimateChart(ctx, L.chart.x + 4, L.chart.y + 4, L.chart.w - 8, L.chart.h - 8, selected, month - 1, {
        compact: L.chart.h < 130,
        step,
      });
      drawLandscape(ctx, L.land.x, L.land.y, L.land.w, L.land.h, selected, month);

      const read = judgeClimate(selected);
      const line =
        step === 'temp' ? read.beltWhy : step === 'rain' ? read.rainWhy : read.conclusion;
      cap.textContent = `${selected.name} · ${month} 月 ${selected.temp[month - 1]}℃ / ${selected.prec[month - 1]} mm。${line}`;
    }

    function drawQuiz() {
      c.clear('#f6eedd');
      const ctx = c.ctx;
      if (!quiz) newQuiz();
      const q = quiz!;
      const w = Math.max(180, Math.min(c.w - 36, 460));
      const h = Math.min(c.h - 210, 280);
      const x = (c.w - w) / 2;
      const y = 56;
      ctx.fillStyle = 'rgba(255,253,246,.94)';
      roundRectPath(ctx, x - 12, y - 36, w + 24, h + 78, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,115,80,.3)';
      ctx.stroke();
      setFont(ctx, 13, 700);
      ctx.fillStyle = '#4a4236';
      ctx.fillText('看图猜气候：先判温度带，再看降水季节', x, y - 14);
      drawClimateChart(ctx, x, y, w, h, q.answer, -1);
      setFont(ctx, 11, 500);
      ctx.fillStyle = '#8a7c63';
      ctx.fillText('红线是气温，蓝柱是降水。', x, y + h + 16);
      if (q.picked) {
        const right = q.picked === q.answer.id;
        const read = judgeClimate(q.answer);
        setFont(ctx, 13, 700);
        ctx.fillStyle = right ? '#2f6f6a' : '#c2714f';
        ctx.fillText(right ? '答对了。' : `应该是「${q.answer.name}」。`, x, y + h + 36);
        setFont(ctx, 11, 500);
        ctx.fillStyle = '#5b5142';
        ctx.fillText(`${read.beltWhy}。${read.rainWhy}。`, x, y + h + 54);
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
    }
    c.onFrame = draw;

    c.canvas.addEventListener('pointerup', (ev) => {
      if (mode !== 'map') return;
      const m = layout().map;
      const r = c.canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      if (x < m.x || y < m.y || x > m.x + m.w || y > m.y + m.h) return;
      const lon = ((x - m.x) / m.w) * 360 - 180;
      const lat = 90 - ((y - m.y) / m.h) * 180;
      const hit = sampleClimate(lon, lat);
      if (!hit) return;
      selected = hit;
      syncChips();
      syncReadout();
      draw();
      toast(stageHost, hit.name, 1200);
    });

    const modeRow = el('div');
    deck.appendChild(modeRow);
    const body = el('div', { class: 'ctl-group' });
    deck.appendChild(body);

    const info = readout(body, [
      { key: 'belt', label: '温度带', value: '—' },
      { key: 'rain', label: '降水', value: '—' },
      { key: 'type', label: '判读', value: '—' },
    ]);
    const chipRow = el('div', { class: 'chip-row' });
    const chipBtns: HTMLButtonElement[] = [];
    for (const cl of CLIMATES) {
      const b = el('button', {
        class: `chip${cl.id === selected.id ? ' on' : ''}`,
        type: 'button',
        text: SHORT[cl.id] ?? cl.name,
      }) as HTMLButtonElement;
      b.style.borderColor = cl.color;
      b.addEventListener('click', () => {
        selected = cl;
        syncChips();
        syncReadout();
        draw();
      });
      chipBtns.push(b);
      chipRow.appendChild(b);
    }
    body.appendChild(chipRow);

    function syncChips() {
      chipBtns.forEach((b, i) => b.classList.toggle('on', CLIMATES[i].id === selected.id));
    }

    function syncReadout() {
      const read = judgeClimate(selected);
      info.set('belt', read.belt);
      info.set('rain', `${read.rain}（约 ${read.year} mm）`);
      info.set('type', step === 'type' ? selected.name : '先完成前两步');
      if (step === 'type') info.set('type', selected.name);
      descEl.textContent =
        step === 'temp' ? read.beltWhy : step === 'rain' ? `${read.rainWhy}。${selected.desc}` : `${read.conclusion}。${selected.desc}`;
    }

    const descEl = el('p', { class: 'ctl-note', text: '' });

    const stepRow = el('div', { class: 'seg-row' });
    const steps: { v: 'temp' | 'rain' | 'type'; label: string }[] = [
      { v: 'temp', label: '① 定温度带' },
      { v: 'rain', label: '② 看降水' },
      { v: 'type', label: '③ 定类型' },
    ];
    const stepBtns: HTMLButtonElement[] = [];
    for (const s of steps) {
      const b = el('button', { class: `seg-btn${s.v === step ? ' on' : ''}`, type: 'button', text: s.label }) as HTMLButtonElement;
      b.addEventListener('click', () => {
        step = s.v;
        stepBtns.forEach((n) => n.classList.toggle('on', n === b));
        syncReadout();
        draw();
      });
      stepBtns.push(b);
      stepRow.appendChild(b);
    }
    body.appendChild(stepRow);
    body.appendChild(descEl);

    const monthSlider = slider(body, {
      label: '月份（景观与资料图）',
      min: 1,
      max: 12,
      step: 1,
      value: month,
      format: (v) => `${v} 月`,
      onInput: (v) => {
        if (v >= 11) done.month(true);
        month = v;
        draw();
      },
    });
    const foot = note(body, '分布和景观为原创示意；资料图是教材常见口径的约值。拖月份，看干湿和雨雪怎么变。');

    const scoreEl = el('p', { class: 'ctl-note', text: '' });

    function showMapControls(on: boolean) {
      chipRow.style.display = on ? '' : 'none';
      stepRow.style.display = on ? '' : 'none';
      descEl.style.display = on ? '' : 'none';
      info.row.style.display = on ? '' : 'none';
      monthSlider.el.style.display = on ? '' : 'none';
      foot.style.display = on ? '' : 'none';
      scoreEl.style.display = on ? 'none' : '';
    }

    function quizDeck() {
      const old = body.querySelector('.quiz-only');
      old?.remove();
      if (mode !== 'quiz' || !quiz) return;
      const box = el('div', { class: 'quiz-only' });
      const row = el('div', { class: 'chip-row' });
      quiz.options.forEach((o) => {
        const picked = quiz!.picked;
        const mark = picked ? (o.id === quiz!.answer.id ? ' on' : picked === o.id ? ' on' : '') : '';
        const b = el('button', { class: `chip${mark}`, type: 'button', text: o.name });
        if (picked && o.id !== quiz!.answer.id && picked === o.id) b.style.borderColor = '#c2714f';
        b.addEventListener('click', () => {
          if (!quiz || quiz.picked) return;
          quiz.picked = o.id;
          score.total++;
          if (o.id === quiz.answer.id) {
            score.right++;
            if (score.right >= 3) done.quiz(true);
          }
          draw();
          quizDeck();
        });
        row.appendChild(b);
      });
      box.appendChild(row);
      scoreEl.textContent = `已答 ${score.total} 题，答对 ${score.right} 题`;
      box.appendChild(scoreEl);
      const next = el('button', { class: 'btn solid', type: 'button', text: '下一题' });
      next.addEventListener('click', () => {
        newQuiz();
        draw();
        quizDeck();
      });
      box.appendChild(next);
      note(box, '答完会写出温度带和降水季节，方便对照自己的判断顺序。');
      body.appendChild(box);
    }

    segmented(modeRow, {
      options: [
        { v: 'map', label: '气候分布' },
        { v: 'quiz', label: '看图猜气候' },
      ],
      value: 'map',
      onChange: (v) => {
        modeSeen.add(v);
        if (modeSeen.size >= 3) done.type(true);
        mode = v as typeof mode;
        if (mode === 'quiz' && !quiz) newQuiz();
        showMapControls(mode === 'map');
        if (mode === 'quiz') quizDeck();
        else body.querySelector('.quiz-only')?.remove();
        draw();
      },
    });

    syncReadout();
    draw();

    return () => c.destroy();
  },
};
