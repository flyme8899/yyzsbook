import './styles/base.css';
import './styles/shell.css';
import { el } from './core/dom';
import { CHAPTERS } from './data/book';
import { SECTIONS, SECTION_MAP } from './sections';
import { aboutView } from './ui/about';
import { coverView } from './ui/cover';
import { sectionView } from './ui/sectionView';
import { tocView } from './ui/toc';
import { deskView } from './shell/desk';
import { bookView } from './shell/book';
import { leafView, loadProgress } from './shell/leaf';
import { overviewView } from './shell/overview';

const app = document.getElementById('app')!;

const order: string[] = [];
for (const ch of CHAPTERS) for (const sid of ch.sections) order.push(sid);

const spreads = order
  .map((sid) => {
    const sec = SECTION_MAP.get(sid);
    if (!sec) return null;
    const ch = CHAPTERS.find((c) => c.sections.includes(sid)) ?? CHAPTERS[0];
    return { sec, ch };
  })
  .filter((x): x is NonNullable<typeof x> => !!x);

let disposeCurrent: (() => void) | null = null;
let activeId = '';
let lastBookIndex = 0;

const brand = el(
  'button',
  { class: 'brand', type: 'button', onclick: () => go('#/') },
  el('span', { class: 'brand-mark' }),
  el(
    'span',
    { class: 'brand-text' },
    el('span', { class: 'brand-title', text: '课堂地理小册' }),
    el('span', { class: 'brand-sub', text: '人教版《地理》七上 · 2024 秋 · 教学演示' }),
  ),
);

const counter = el('span', { class: 'counter', text: '' });
const btnPrev = el('button', { class: 'icon-btn', type: 'button', title: '上一节（←）', 'aria-label': '上一节' }, el('span', { class: 'k', text: '←' }), el('span', { class: 'label', text: '上一节' }));
const btnNext = el('button', { class: 'icon-btn', type: 'button', title: '下一节（→）', 'aria-label': '下一节' }, el('span', { class: 'k', text: '→' }), el('span', { class: 'label', text: '下一节' }));
const btnToc = el('button', { class: 'icon-btn', type: 'button', title: '全书目录', 'aria-label': '全书目录' }, el('span', { class: 'k', text: '☰' }), el('span', { class: 'label', text: '目录' }));
const btnAbout = el('button', { class: 'icon-btn', type: 'button', title: '关于与声明' }, el('span', { class: 'k', text: 'ⓘ' }), el('span', { class: 'label', text: '关于' }));

const topbar = el('header', { class: 'topbar' }, brand, el('span', { class: 'top-spacer' }), counter, btnToc, btnPrev, btnNext, btnAbout);

const main = el('main', { style: { flex: '1', minHeight: '0', display: 'flex', flexDirection: 'column' } });

const drawerBody = el('div', { class: 'drawer-body' });
const drawer = el(
  'aside',
  { class: 'toc-drawer', 'aria-label': '全书目录' },
  el(
    'div',
    { class: 'drawer-head' },
    el('span', { class: 't', text: '全书目录' }),
    el('button', { class: 'round-btn', type: 'button', 'aria-label': '关闭目录', text: '✕', onclick: () => closeDrawer() }),
  ),
  drawerBody,
);
const scrim = el('div', { class: 'scrim', onclick: () => closeDrawer() });

app.append(topbar, main, drawer, scrim);

buildDrawer();

function buildDrawer() {
  for (const ch of CHAPTERS) {
    const head = el(
      'div',
      { class: 'drawer-ch' },
      el('span', { class: 'no', text: ch.no }),
      el('span', { class: 't', text: ch.title }),
    );
    head.style.setProperty('--tint', ch.tint);
    drawerBody.appendChild(head);
    ch.sections.forEach((sid) => {
      const sec = SECTION_MAP.get(sid);
      if (!sec) return;
      drawerBody.appendChild(
        el('button', {
          class: 'drawer-link',
          type: 'button',
          'data-sid': sid,
          text: sec.title,
          onclick: () => {
            go(`#/s/${sid}`);
            closeDrawer();
          },
        }),
      );
    });
  }
}

function openDrawer() {
  drawer.classList.add('open');
  scrim.classList.add('on');
}
function closeDrawer() {
  drawer.classList.remove('open');
  scrim.classList.remove('on');
}

btnToc.addEventListener('click', openDrawer);
btnAbout.addEventListener('click', () => go('#/about'));
btnPrev.addEventListener('click', () => step(-1));
btnNext.addEventListener('click', () => step(1));

function step(dir: number) {
  const i = order.indexOf(activeId);
  if (i < 0) return;
  const j = Math.max(0, Math.min(order.length - 1, i + dir));
  if (j !== i) go(`#/s/${order[j]}`);
}

function go(hash: string) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

function setShellMode(on: boolean) {
  document.body.classList.toggle('shell-mode', on);
  topbar.style.display = on ? 'none' : '';
}

function render() {
  if (disposeCurrent) {
    try {
      disposeCurrent();
    } catch {
      /* ignore */
    }
    disposeCurrent = null;
  }
  main.innerHTML = '';
  const hash = location.hash.replace(/^#/, '') || '/';

  /* ───────── 活页版外壳 ───────── */
  if (hash === '/' || hash === '') {
    setShellMode(true);
    activeId = '';
    const v = deskView(go, () => go('#/overview'));
    main.appendChild(v.el);
    disposeCurrent = v.dispose;
    document.title = '活页课本 · 地理七年级上册';
    return;
  }

  if (hash === '/book' || hash.startsWith('/book?')) {
    setShellMode(true);
    const q = hash.split('?')[1] ?? '';
    const i = Number(new URLSearchParams(q).get('i') ?? lastBookIndex) || 0;
    const v = bookView(
      spreads,
      i,
      (sid) => {
        lastBookIndex = spreads.findIndex((s) => s.sec.id === sid);
        go(`#/leaf/${sid}`);
      },
      () => go('#/'),
    );
    main.appendChild(v.el);
    disposeCurrent = v.dispose;
    document.title = '翻开的课本 · 活页课本';
    return;
  }

  const leaf = hash.match(/^\/leaf\/(.+)$/);
  if (leaf) {
    setShellMode(true);
    const sec = SECTION_MAP.get(leaf[1]);
    if (!sec) {
      go('#/book');
      return;
    }
    const ch = CHAPTERS.find((c) => c.sections.includes(sec.id)) ?? CHAPTERS[0];
    lastBookIndex = Math.max(0, spreads.findIndex((s) => s.sec.id === sec.id));
    const v = leafView(sec, ch, () => go(`#/book?i=${lastBookIndex}`));
    main.appendChild(v.el);
    disposeCurrent = v.dispose;
    document.title = `${sec.title} · 活页`;
    return;
  }

  if (hash === '/overview') {
    setShellMode(true);
    const v = overviewView(
      CHAPTERS,
      SECTION_MAP,
      (sid) => go(`#/leaf/${sid}`),
      () => go('#/'),
    );
    main.appendChild(v);
    disposeCurrent = null;
    document.title = '活页总览 · 活页课本';
    return;
  }

  /* ───────── 旧版双页视图 ───────── */
  setShellMode(false);

  if (hash === '/toc') {
    activeId = '';
    counter.textContent = '目录';
    btnPrev.disabled = true;
    btnNext.disabled = true;
    const v = tocView(SECTIONS, go);
    main.appendChild(v.el);
    disposeCurrent = v.dispose;
    document.title = '全书目录 · 课堂地理小册';
    return;
  }

  if (hash === '/about') {
    activeId = '';
    counter.textContent = '关于';
    btnPrev.disabled = true;
    btnNext.disabled = true;
    const v = aboutView(go);
    main.appendChild(v.el);
    disposeCurrent = v.dispose;
    document.title = '关于与声明 · 课堂地理小册';
    return;
  }

  const m = hash.match(/^\/s\/(.+)$/);
  if (m) {
    const sec = SECTION_MAP.get(m[1]);
    if (!sec) {
      go('#/toc');
      return;
    }
    const idx = order.indexOf(sec.id);
    activeId = sec.id;
    counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${order.length}`;
    btnPrev.disabled = idx <= 0;
    btnNext.disabled = idx >= order.length - 1;
    const chapter = CHAPTERS.find((c) => c.sections.includes(sec.id)) ?? CHAPTERS[0];
    const v = sectionView(sec, chapter);
    main.appendChild(v.el);
    disposeCurrent = () => v.dispose();
    document.title = `${sec.title} · 课堂地理小册`;
    highlightDrawer(sec.id);
    return;
  }

  go('#/');
}

function highlightDrawer(sid: string) {
  drawerBody.querySelectorAll<HTMLElement>('.drawer-link').forEach((n) => {
    n.classList.toggle('active', n.dataset.sid === sid);
  });
}

window.addEventListener('hashchange', () => {
  render();
  const scroll = main.querySelector('.page-left, .toc-view, .about-view');
  if (scroll) scroll.scrollTop = 0;
});

window.addEventListener('geo:rerender', () => render());

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
  if (e.target instanceof HTMLInputElement) return;
  if (location.hash.startsWith('#/s/')) {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  }
});

void loadProgress();
void coverView;
render();
