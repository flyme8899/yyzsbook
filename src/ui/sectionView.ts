import { el } from '../core/dom';
import type { Chapter, Section } from '../data/types';
import { figureEl } from './figure';

export function sectionView(sec: Section, chapter: Chapter) {
  const root = el('div', { class: 'book' });
  root.style.setProperty('--tint', chapter.tint);

  const left = el('div', { class: 'page page-left' });
  const right = el('div', { class: 'page page-right' });

  left.append(
    el(
      'div',
      { class: 'kicker' },
      el('span', { class: 'dot' }),
      el('span', { text: `${chapter.no} · ${chapter.title}` }),
      el('span', { style: { opacity: '0.5' }, text: `第 ${sec.page} 页` }),
    ),
    el('h1', { class: 'sec-title', text: sec.title }),
    el('div', { class: 'sec-headings' }, ...sec.headings.map((h) => el('span', { class: 'h-chip', text: h }))),
    el('p', { class: 'sec-intro', text: sec.intro }),
  );

  const ol = el('ul', { class: 'points' });
  for (const p of sec.points) {
    const li = el('li');
    if (p.h) li.append(el('b', { text: `${p.h}：` }));
    li.append(document.createTextNode(p.t));
    ol.appendChild(li);
  }
  left.appendChild(ol);

  /** 探究任务插槽：放在左页讲解之后，不占用右侧 3D 舞台 */
  const side = el('div', { class: 'side-slot' });
  left.appendChild(side);

  if (sec.figure) left.appendChild(figureEl(sec.figure));

  if (sec.extend.length) {
    const box = el(
      'div',
      { class: 'extend' },
      el('div', { class: 'extend-head' }, el('span', { class: 'tag', text: '拓展' }), el('span', { text: '课堂之外' })),
    );
    for (const t of sec.extend) box.appendChild(el('p', { text: t }));
    left.appendChild(box);
  }

  if (sec.hint) left.appendChild(el('div', { class: 'hint', text: sec.hint }));

  const stage = el('div', { class: 'stage-mount' });
  const tools = el(
    'div',
    { class: 'stage-tools' },
    el('button', { class: 'round-btn', title: '全屏查看', 'aria-label': '全屏查看', text: '⛶', onclick: () => toggleFull(right) }),
    el('button', {
      class: 'round-btn',
      title: '重置这一节',
      'aria-label': '重置',
      text: '↺',
      onclick: () => window.dispatchEvent(new Event('geo:rerender')),
    }),
  );
  right.append(stage, tools);

  const deck = el('div', { class: 'deck' });
  right.appendChild(deck);

  root.append(left, right);
  let cleanup: void | (() => void);
  try {
    cleanup = sec.build(stage, deck, side);
  } catch (err) {
    console.warn('本节交互初始化失败', err);
    deck.innerHTML = '';
    deck.appendChild(
      el('p', {
        class: 'ctl-note warn',
        text: '这一节的 3D 场景需要浏览器支持 WebGL。请换用较新的 Chrome / Edge / Safari，或关闭浏览器的省电模式后重试；左侧讲解仍可正常阅读。',
      }),
    );
    cleanup = undefined;
  }

  return {
    el: root,
    dispose() {
      if (typeof cleanup === 'function') cleanup();
      stage.innerHTML = '';
    },
  };
}

function toggleFull(target: HTMLElement) {
  const anyTarget = target as HTMLElement & { webkitRequestFullscreen?: () => void };
  if (document.fullscreenElement) {
    void document.exitFullscreen();
    return;
  }
  if (target.requestFullscreen) {
    void target.requestFullscreen().catch(() => target.classList.toggle('stage-full'));
  } else if (anyTarget.webkitRequestFullscreen) {
    anyTarget.webkitRequestFullscreen();
  } else {
    target.classList.toggle('stage-full');
    document.body.classList.toggle('has-stage-full');
  }
}
