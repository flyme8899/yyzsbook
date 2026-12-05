import { el } from '../core/dom';
import { SHELF, type ShelfBook } from '../data/textbooks';

export function shelfView(go: (hash: string) => void) {
  const root = el('div', { class: 'shelf' });

  root.appendChild(
    el(
      'header',
      { class: 'shelf-head' },
      el('p', { class: 'cover-eyebrow', text: '教学演示 · 配套学习' }),
      el('h1', { text: '选择教材' }),
      el('p', {
        class: 'shelf-lead',
        text: '先选定一册课本，再进入它的下一层。地理进入课堂地理小册，历史进入课堂历史小册的单元与课文。这里不是官方教材。',
      }),
    ),
  );

  const groups = el('div', { class: 'shelf-subjects' });
  for (const subject of SHELF) {
    const block = el('section', { class: 'shelf-subject', 'aria-label': `科目：${subject.name}` });
    block.appendChild(
      el(
        'div',
        { class: 'shelf-subject-label' },
        el('span', { class: 'k', text: '科目' }),
        el('h2', { text: subject.name }),
      ),
    );
    const grid = el('div', { class: 'shelf-grid' });
    for (const book of subject.books) grid.appendChild(bookCard(book, go));
    block.appendChild(grid);
    groups.appendChild(block);
  }
  root.appendChild(groups);

  root.appendChild(
    el(
      'p',
      { class: 'shelf-note' },
      '卡片上的文字是课本的正式书名、科目、年级和册次，用来选书。卡片是文字排版，不是教材原封面，也不作为本产品的标志。产品名称是「课堂地理小册」和「课堂历史小册」。',
    ),
  );

  return { el: root, dispose() {} };
}

function bookCard(book: ShelfBook, go: (hash: string) => void) {
  const face = el(
    'span',
    { class: 'shelf-face' },
    el('span', { class: 'series', text: book.series }),
    el('span', { class: 'work', text: book.work }),
    el('span', { class: 'volume', text: book.volume }),
    el('span', { class: 'edition', text: book.edition }),
  );
  face.style.setProperty('--tint', book.tint);

  return el(
    'button',
    {
      class: 'shelf-card',
      type: 'button',
      onclick: () => go(book.href),
    },
    face,
    el(
      'span',
      { class: 'shelf-body' },
      el('span', { class: 'subject', text: `科目 · ${book.subject}` }),
      el(
        'span',
        { class: 'full' },
        `${book.series}${book.work}${book.volume}`,
        el('span', { class: 'ed', text: `（${book.edition}）` }),
      ),
      el('span', { class: 'product', text: book.product }),
      el('span', { class: 'kind', text: '教学演示 · 配套学习' }),
      el('span', { class: 'blurb', text: book.note }),
      el('span', { class: 'enter', text: `${book.enter} →` }),
    ),
  );
}
