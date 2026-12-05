/** 活页视图：模型从书页立起，地理三步「想一想 → 动手看 → 对照课本原文」
 *  复用各小节已有的 3D 舞台与控制台。
 */
import { el } from '../core/dom';
import type { Chapter, Section } from '../data/types';
import { thinkOf } from '../data/think';
import { figNo } from '../data/figureNo';
import { taskList } from '../ui/kit';
import type { View } from './desk';

const KEY = 'geo-leaf-progress-v1';

export type Progress = { done: string[]; guess: Record<string, number> };

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Progress;
  } catch {
    /* ignore */
  }
  return { done: [], guess: {} };
}
export function saveProgress(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

export function leafView(sec: Section, ch: Chapter, onBack: () => void): View {
  const root = el('div', { class: 'leaf' });
  root.style.setProperty('--tint', ch.tint);

  const think = thinkOf(sec);
  const prog = loadProgress();
  let step = prog.done.includes(sec.id) ? 3 : 1;

  /* 顶栏 */
  const steps = el('ol', { class: 'leaf-steps' });
  const stepEls: HTMLElement[] = [];
  (['想一想', '动手看', '对照课本'] as const).forEach((name, i) => {
    const li = el('li', { text: `${i + 1} ${name}` });
    li.addEventListener('click', () => setStep(i + 1));
    steps.appendChild(li);
    stepEls.push(li);
  });

  const top = el(
    'header',
    { class: 'leaf-top' },
    el('button', { class: 'lf-back', type: 'button', text: '‹ 放回书里', onclick: () => onBack() }),
    el(
      'div',
      { class: 'lf-head' },
      el('span', { class: 'lf-fig', text: `${figNo(sec)} · 课本第 ${sec.page} 页` }),
      el('h1', { text: sec.title }),
    ),
    steps,
  );

  /* 左栏：三步内容 */
  const pane1 = el('div', { class: 'lf-pane lf-think' });
  pane1.append(
    el('div', { class: 'lf-tag', text: '想一想 · 一个生活里的问题' }),
    el('p', { class: 'lf-q', text: think.q }),
  );
  const opts = el('div', { class: 'lf-opts' });
  const reveal = el('p', { class: 'lf-reveal' });
  const markGuess = (i: number) => {
    prog.guess[sec.id] = i;
    saveProgress(prog);
    [...opts.children].forEach((c, k) => c.classList.toggle('on', k === i));
    flags.guess?.(true);
    syncDone();
    if (think.reveal) {
      reveal.textContent = `先记下你的猜测：${think.options[i]}。动手看完再回来对一对。`;
    }
  };
  think.options.forEach((o, i) => {
    const b = el('button', { type: 'button', text: o });
    b.addEventListener('click', () => markGuess(i));
    opts.appendChild(b);
  });
  if (prog.guess[sec.id] !== undefined) {
    [...opts.children].forEach((c, k) => c.classList.toggle('on', k === prog.guess[sec.id]));
  }
  pane1.append(opts, reveal, el('p', { class: 'lf-tip', text: '先猜一猜再做，印象更深；不想猜也可以直接动手。' }));
  const go2 = el('button', { class: 'lf-go', type: 'button', text: '动手看一看 →', onclick: () => setStep(2) });
  pane1.append(go2);

  const pane2 = el('div', { class: 'lf-pane lf-do' });
  pane2.append(el('div', { class: 'lf-tag', text: '动手看 · 自己操作、自己读数' }));
  const side = el('div', { class: 'lf-side' });
  const secSide = el('div', { class: 'lf-sec-side' });
  pane2.append(side, secSide, el('p', { class: 'lf-tip', text: '右侧可以拖动旋转、滚轮缩放；用下面的控制台改变条件，看现象怎么变。' }));
  const go3 = el('button', { class: 'lf-go', type: 'button', text: '对照课本原文 →', onclick: () => setStep(3) });
  pane2.append(go3);

  const pane3 = el('div', { class: 'lf-pane lf-text' });
  pane3.append(el('div', { class: 'lf-tag', text: '对照课本 · 原文怎么说' }));
  const ul = el('ul', { class: 'lf-points' });
  for (const p of sec.points) {
    const li = el('li');
    if (p.h) li.append(el('b', { text: `${p.h}：` }));
    li.append(document.createTextNode(p.t));
    ul.appendChild(li);
  }
  pane3.append(el('p', { class: 'lf-lead', text: sec.intro }), ul);
  if (think.reveal) pane3.append(el('div', { class: 'lf-answer' }, el('b', { text: '这节课的结论：' }), document.createTextNode(think.reveal)));
  if (sec.extend.length) {
    const box = el('div', { class: 'lf-extend' }, el('b', { text: '拓展 · 课堂之外' }));
    for (const t of sec.extend) box.append(el('p', { text: t }));
    pane3.append(box);
  }
  const stamp = el('div', { class: 'lf-stamp', text: '已盖章' });
  pane3.append(stamp);

  const left = el('aside', { class: 'leaf-left' }, pane1, pane2, pane3);

  /* 右：3D 舞台 + 控制台 */
  const stage = el('div', { class: 'leaf-stage' });
  const deck = el('div', { class: 'leaf-deck' });
  const right = el('section', { class: 'leaf-right' }, stage, deck);

  root.append(top, left, right);

  /* 任务清单：挂到左栏第二步。flags 必须先于 taskList 声明（它会同步回调 done） */
  const flags: Record<string, (ok: boolean) => void> = {};
  taskList(side, '探究任务', [
    {
      text: '先在「想一想」里猜一次',
      done: (flag) => {
        flags.guess = flag;
        if (prog.guess[sec.id] !== undefined) flag(true);
      },
    },
    {
      text: '动手操作，看现象怎么变',
      done: (flag) => {
        flags.touch = flag;
      },
    },
    {
      text: '回到「对照课本」，核对结论',
      done: (flag) => {
        flags.check = flag;
      },
    },
  ]);
  // 任务项被点按时同步到 flags（taskList 自己只切 class）
  side.addEventListener('click', (e) => {
    const li = (e.target as HTMLElement).closest('.task-item') as HTMLElement | null;
    if (!li) return;
    const all = [...side.querySelectorAll('.task-item')];
    const key = ['guess', 'touch', 'check'][all.indexOf(li)];
    flags[key]?.(li.classList.contains('done'));
    syncDone();
  });

  /* 启动 3D */
  let cleanup: void | (() => void);
  try {
    cleanup = sec.build(stage, deck, secSide);
  } catch (err) {
    console.error(err);
  }

  function syncDone() {
    const ok = !!flags.guess && !!flags.touch && !!flags.check;
    stamp.classList.toggle('on', ok);
    if (ok && !prog.done.includes(sec.id)) {
      prog.done.push(sec.id);
      saveProgress(prog);
    }
  }

  function setStep(n: number) {
    step = n;
    stepEls.forEach((li, i) => {
      li.classList.toggle('on', i === n - 1);
      li.classList.toggle('past', i < n - 1);
    });
    pane1.hidden = n !== 1;
    pane2.hidden = n !== 2;
    pane3.hidden = n !== 3;
    root.dataset.step = String(n);
    if (n === 2) {
      flags.touch?.(true);
      // 记录一次「动手」，鼓励继续操作
      window.setTimeout(() => {
        flags.touch?.(true);
        syncDone();
      }, 600);
    }
    if (n === 3) {
      flags.check?.(true);
      syncDone();
    }
    left.scrollTop = 0;
  }
  setStep(step);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onBack();
  };
  window.addEventListener('keydown', onKey);

  return {
    el: root,
    dispose: () => {
      window.removeEventListener('keydown', onKey);
      if (typeof cleanup === 'function') cleanup();
    },
  };
}
