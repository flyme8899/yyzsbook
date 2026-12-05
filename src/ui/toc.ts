import { el } from '../core/dom';
import { CHAPTERS } from '../data/book';
import type { Section } from '../data/types';

export function tocView(sections: Section[], go: (hash: string) => void) {
  const root = el('div', { class: 'toc-view' });
  root.append(
    el(
      'div',
      { class: 'toc-head' },
      el('div', {}, el('h1', { text: '全书目录' }), el('p', { text: '2024 年秋季人教版《地理》七年级上册课目结构 · 二十一 个条目，点任意一行进入' })),
      el('button', { class: 'icon-btn touch-btn', type: 'button', onclick: () => go('#/geo'), text: '← 返回封面' }),
    ),
  );

  const grid = el('div', { class: 'toc-grid' });
  for (const ch of CHAPTERS) {
    const block = el('div', { class: 'toc-block' });
    block.style.setProperty('--tint', ch.tint);
    block.appendChild(
      el(
        'div',
        { class: 'toc-ch' },
        el('span', { class: 'no', text: ch.no }),
        el('span', { class: 't', text: ch.title }),
        el('span', { class: 'p', text: `P${ch.page}` }),
      ),
    );
    ch.sections.forEach((sid, i) => {
      const sec = sections.find((s) => s.id === sid);
      if (!sec) return;
      block.appendChild(
        el(
          'button',
          { class: 'toc-link', type: 'button', onclick: () => go(`#/s/${sec.id}`) },
          el('span', { class: 'n', text: ch.theme ? '◆' : String(i + 1).padStart(2, '0') }),
          el('span', { text: sec.title }),
          el('span', { class: 'pg', text: `P${sec.page}` }),
        ),
      );
    });
    grid.appendChild(block);
  }
  root.appendChild(grid);
  root.appendChild(
    el('p', {
      class: 'cover-note',
      style: { marginTop: '26px' },
      text: '目录页码对应纸质教材页码，仅用于对照，本产品不是教材翻页扫描件。教学演示，不是官方教材本身。',
    }),
  );
  return { el: root, dispose() {} };
}
