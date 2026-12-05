import { el } from '../core/dom';
import { HISTORY_UNITS, historyNav } from '../data/textbooks';

export function historyOutlineView(go: (hash: string) => void) {
  const root = el('div', { class: 'hist-view' });
  root.appendChild(
    el(
      'div',
      { class: 'toc-head' },
      el(
        'div',
        {},
        el('p', { class: 'cover-eyebrow', text: '教学演示 · 配套学习' }),
        el('h1', { text: '课堂历史小册' }),
        el('p', {
          text: '义务教育教科书《中国历史》七年级上册（2024 秋修订）。下面按单元列出课文，点一课进入它在目录中的位置。',
        }),
      ),
      el('button', { class: 'icon-btn touch-btn', type: 'button', onclick: () => go('#/'), text: '← 选择教材' }),
    ),
  );

  const grid = el('div', { class: 'toc-grid' });
  for (const unit of HISTORY_UNITS) {
    const block = el('div', { class: 'toc-block' });
    block.style.setProperty('--tint', unit.tint);
    block.appendChild(
      el(
        'div',
        { class: 'toc-ch' },
        el('span', { class: 'no', text: unit.no }),
        el('span', { class: 't', text: unit.title }),
        el('span', { class: 'p', text: `P${unit.page}` }),
      ),
    );
    for (const lesson of unit.lessons) {
      const name = el('span', { class: 'hist-name' }, el('span', { class: 'lt', text: lesson.title }));
      if (lesson.elsewhere) {
        name.appendChild(el('span', { class: 'hist-tag', text: '互动场景已在另一份草稿中做好' }));
      }
      block.appendChild(
        el(
          'button',
          { class: 'hist-lesson', type: 'button', onclick: () => go(`#/hist/l/${lesson.id}`) },
          el('span', { class: 'n', text: lesson.no }),
          name,
          el('span', { class: 'pg', text: `P${lesson.page}` }),
        ),
      );
    }
    grid.appendChild(block);
  }
  root.appendChild(grid);
  root.appendChild(
    el(
      'p',
      { class: 'shelf-note' },
      '第2课《原始农业与史前社会》的互动场景做在另一份尚未发布的草稿里，没有放进本仓库。本页不转载课文。课堂历史小册是教学演示，不是官方教材。页码用来对照纸质课本。',
    ),
  );
  return { el: root, dispose() {} };
}

export function historyLessonView(id: string, go: (hash: string) => void) {
  const nav = historyNav(id);
  if (!nav) return null;
  const { unit, lesson, prev, next } = nav;
  const root = el('div', { class: 'hist-view' });
  const page = el('article', { class: 'hist-lesson-page' });

  page.appendChild(
    el(
      'p',
      { class: 'cover-eyebrow', text: `${lesson.no} · ${unit.no}` },
    ),
  );
  page.appendChild(el('h1', { text: lesson.title }));
  page.appendChild(
    el('p', {
      class: 'hist-place',
      text: `义务教育教科书《中国历史》七年级上册（2024 秋修订） · ${unit.title} · 纸质课本第 ${lesson.page} 页。`,
    }),
  );

  if (lesson.elsewhere) {
    page.appendChild(
      el(
        'div',
        { class: 'hist-callout' },
        el('b', { text: '这一课的互动场景' }),
        el('p', {
          text: '第2课《原始农业与史前社会》的互动场景已经做在另一份尚未发布的草稿中。本页只标出它在目录里的位置，不把那套课件搬进来，也不转载课文。',
        }),
      ),
    );
  } else {
    page.appendChild(
      el(
        'div',
        { class: 'hist-callout quiet' },
        el('b', { text: '目录中的位置' }),
        el('p', {
          text: '这一课的互动场景还没有放进本小册。这里只标出单元和页码，请对照手边的纸质课本。本页不转载课文。',
        }),
      ),
    );
  }

  const navRow = el('div', { class: 'hist-nav' });
  const prevBtn = el('button', {
    class: 'icon-btn touch-btn',
    type: 'button',
    text: prev ? `← ${prev.no}` : '← 上一课',
    disabled: !prev,
    onclick: () => prev && go(`#/hist/l/${prev.id}`),
  });
  const nextBtn = el('button', {
    class: 'icon-btn touch-btn',
    type: 'button',
    text: next ? `${next.no} →` : '下一课 →',
    disabled: !next,
    onclick: () => next && go(`#/hist/l/${next.id}`),
  });
  navRow.append(prevBtn, nextBtn);
  page.appendChild(navRow);

  page.appendChild(
    el(
      'div',
      { class: 'hist-back' },
      el('button', { class: 'big-btn', type: 'button', onclick: () => go('#/hist'), text: '返回本册目录' }),
      el('button', { class: 'big-btn ghost', type: 'button', onclick: () => go('#/'), text: '← 选择教材' }),
    ),
  );

  root.appendChild(page);
  return {
    el: root,
    title: `${lesson.no} ${lesson.title}`,
    dispose() {},
  };
}
