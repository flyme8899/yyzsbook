/** 活页总览：按章列出全部活页，含缩略图、图号、页码与完成状态 */
import { el } from '../core/dom';
import type { Chapter, Section } from '../data/types';
import { rightPageTexture, PAGE_W, PAGE_H, FIG } from './pageTexture';
import { figNo } from '../data/figureNo';
import { loadProgress } from './leaf';

export function overviewView(
  chapters: Chapter[],
  sections: Map<string, Section>,
  onOpen: (sid: string) => void,
  onClose: () => void,
): HTMLElement {
  const prog = loadProgress();
  const total = chapters.reduce((n, c) => n + c.sections.length, 0);

  const head = el(
    'div',
    { class: 'ov-head' },
    el('h2', { text: '活页总览' }),
    el(
      'div',
      { class: 'ov-tabs' },
      el('span', { class: 'ov-tab brand', text: '人教版 地理' }),
      el('span', { class: 'ov-tab on', text: '七年级上册' }),
      el('span', { class: 'ov-count', text: `已完成 ${prog.done.length} / ${total}` }),
    ),
    el('button', { class: 'ov-close', type: 'button', text: '合上 ×', onclick: () => onClose() }),
  );

  const body = el('div', { class: 'ov-body' });
  for (const ch of chapters) {
    body.appendChild(el('h3', { class: 'ov-ch', text: `${ch.no}　${ch.title}` }));
    const grid = el('div', { class: 'ov-grid' });
    for (const sid of ch.sections) {
      const sec = sections.get(sid);
      if (!sec) continue;
      const card = el('button', { class: 'ov-card', type: 'button', onclick: () => onOpen(sid) });
      const thumb = el('div', { class: 'ov-thumb' });
      const c = rightPageTexture(sec, ch);
      const small = document.createElement('canvas');
      small.width = 360;
      small.height = Math.round((360 * FIG.h * PAGE_H) / (FIG.w * PAGE_W));
      small
        .getContext('2d')!
        .drawImage(c, FIG.x * PAGE_W, FIG.y * PAGE_H, FIG.w * PAGE_W, FIG.h * PAGE_H, 0, 0, small.width, small.height);
      thumb.appendChild(small);
      const done = prog.done.includes(sid);
      card.append(
        thumb,
        el('span', { class: 'ov-no', text: figNo(sec) }),
        el('b', { text: sec.title }),
        el('span', { class: 'ov-page', text: `第 ${sec.page} 页${done ? ' · 已盖章' : ''}` }),
      );
      if (done) card.classList.add('done');
      grid.appendChild(card);
    }
    body.appendChild(grid);
  }

  return el('div', { class: 'ov' }, head, body);
}
