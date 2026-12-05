import { el } from '../core/dom';
import { SHELF, type ShelfBook } from '../data/textbooks';

/**
 * 顶层入口：一张书桌上放着现在做好的两册。
 * 书是有厚度的物体（封面、书脊、页边），点一下拿起来进入该书已有的下一层。
 * 封面图只铺在书面上，用来辨认是哪一册。
 */
export function shelfView(go: (hash: string) => void) {
  const root = el('div', { class: 'shelf desk-page' });

  root.appendChild(
    el(
      'header',
      { class: 'desk-intro' },
      el('p', { class: 'cover-eyebrow', text: '教学演示 · 配套学习' }),
      el('h1', { text: '选择教材' }),
      el('p', {
        class: 'shelf-lead',
        text: '桌上是现在做好的两册。拿起地理，进入课堂地理小册；拿起历史，进入课堂历史小册的单元和课文。',
      }),
    ),
  );

  const row = el('div', { class: 'desk-row' });
  for (const subject of SHELF) {
    for (const book of subject.books) row.appendChild(deskBook(book, go));
  }

  root.appendChild(el('div', { class: 'desk' }, row));

  root.appendChild(
    el(
      'p',
      { class: 'shelf-note' },
      '封面图片是这两册课本的正式封面，只用于在书桌上选择课本，不是本产品的标志。书名、科目、年级和册次写在书前的纸条上。产品名称是「课堂地理小册」和「课堂历史小册」。教学演示 · 配套学习。',
    ),
  );

  return { el: root, dispose() {} };
}

function deskBook(book: ShelfBook, go: (hash: string) => void) {
  const base = import.meta.env.BASE_URL || './';
  const label = `${book.subject}，${book.series}${book.work}${book.volume}（${book.edition}），${book.product}。${book.enter}`;

  return el(
    'button',
    {
      class: `desk-book is-${book.id}`,
      type: 'button',
      'aria-label': label,
      onclick: () => go(book.href),
    },
    el(
      'span',
      { class: 'tome-slot' },
      el('span', { class: 'desk-shadow', 'aria-hidden': 'true' }),
      tome(book, `${base}assets/textbook/covers/${book.cover}`),
    ),
    el(
      'span',
      { class: 'desk-slip' },
      el('span', { class: 'subject', text: book.subject }),
      el('span', { class: 'full', text: `${book.series}${book.work}` }),
      el('span', { class: 'vol', text: `${book.volume} · ${book.edition}` }),
      el('span', { class: 'product', text: book.product }),
      el('span', { class: 'kind', text: '教学演示 · 配套学习' }),
      el('span', { class: 'enter', text: book.enter }),
    ),
  );
}

function tome(book: ShelfBook, src: string) {
  return el(
    'span',
    { class: 'tome', 'aria-hidden': 'true' },
    el('span', { class: 'tome-face tome-under' }),
    el('span', { class: 'tome-face tome-left' }, el('span', { class: 'spine-word', text: book.subject })),
    el('span', { class: 'tome-face tome-right' }),
    el('span', { class: 'tome-face tome-front' }),
    el(
      'span',
      { class: 'tome-face tome-cover' },
      el('img', {
        alt: '',
        src,
        draggable: 'false',
      }),
    ),
  );
}
