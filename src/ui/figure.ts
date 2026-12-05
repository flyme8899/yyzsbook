import { el } from '../core/dom';
import type { FigureRef } from '../data/types';

/**
 * 课文插图位。
 * 若 public/assets/textbook/<slot>.jpg 存在则显示官方图件（由教材图件包提供），
 * 否则显示统一设计的「对照课本」占位卡，避免出现破图。
 */
export function figureEl(fig: FigureRef, opts: { compact?: boolean } = {}) {
  const base = import.meta.env.BASE_URL || './';
  const figEl = el('figure', { class: 'figure' });
  const img = el('img', {
    class: 'figure-img',
    alt: fig.caption,
    loading: 'lazy',
  }) as HTMLImageElement;
  img.src = `${base}assets/textbook/${fig.slot}.jpg`;
  img.addEventListener('error', () => {
    img.remove();
    figEl.prepend(placeholder(fig));
  });

  const cap = el('figcaption');
  cap.append(el('b', { text: '课文图件 · ' }), document.createTextNode(fig.caption));
  if (fig.page) cap.append(document.createTextNode(`（教材第 ${fig.page} 页）`));
  figEl.append(img, cap);
  if (opts.compact) figEl.classList.add('compact');
  return figEl;
}

function placeholder(fig: FigureRef) {
  return el(
    'div',
    { class: 'figure-ph' },
    el('div', { class: 'ph-glyph', text: '图' }),
    el(
      'div',
      { class: 'ph-body' },
      el('div', { class: 'ph-title', text: `对照课本第 ${fig.page ?? '—'} 页插图` }),
      el('div', {
        class: 'ph-desc',
        text: '官方图件位：放入教材图件包中对应图片（assets/textbook）后自动显示，用于课堂对照阅读。',
      }),
    ),
  );
}
