import './styles/base.css';
import { el } from './core/dom';
import { CHAPTERS } from './data/book';
import { SECTIONS, SECTION_MAP } from './sections';
import { aboutView } from './ui/about';
import { coverView } from './ui/cover';
import { historyLessonView, historyOutlineView } from './ui/historyBook';
import { sectionView } from './ui/sectionView';
import { shelfView } from './ui/shelf';
import { tocView } from './ui/toc';

const app = document.getElementById('app')!;

const order: string[] = [];
for (const ch of CHAPTERS) for (const sid of ch.sections) order.push(sid);

let disposeCurrent: (() => void) | null = null;
let activeId = '';
type Layer = 'shelf' | 'geo' | 'hist';
let layer: Layer = 'shelf';

const brandTitle = el('span', { class: 'brand-title', text: '选择教材' });
const brandSub = el('span', { class: 'brand-sub', text: '教学演示 · 配套学习' });
const brand = el(
  'button',
  { class: 'brand', type: 'button' },
  el('span', { class: 'brand-mark' }),
  el('span', { class: 'brand-text' }, brandTitle, brandSub),
);

const counter = el('span', { class: 'counter', text: '' });
const btnPrev = el('button', { class: 'icon-btn', type: 'button', title: '上一节（←）', 'aria-label': '上一节' }, el('span', { class: 'k', text: '←' }), el('span', { class: 'label', text: '上一节' }));
const btnNext = el('button', { class: 'icon-btn', type: 'button', title: '下一节（→）', 'aria-label': '下一节' }, el('span', { class: 'label', text: '下一节' }), el('span', { class: 'k', text: '→' }));
const btnToc = el('button', { class: 'icon-btn', type: 'button', title: '全书目录', 'aria-label': '全书目录' }, el('span', { class: 'k', text: '☰' }), el('span', { class: 'label', text: '目录' }));
const btnAbout = el('button', { class: 'icon-btn', type: 'button', title: '关于与声明' }, el('span', { class: 'k', text: 'ⓘ' }), el('span', { class: 'label', text: '关于' }));
const btnBooks = el(
  'button',
  { class: 'icon-btn nav-books', type: 'button', title: '选择教材', 'aria-label': '选择教材' },
  el('span', { class: 'k', text: '册' }),
  el('span', { class: 'label', text: '教材' }),
);

const topActions = el('div', { class: 'top-actions' }, btnBooks, counter, btnToc, btnPrev, btnNext, btnAbout);
const topbar = el('header', { class: 'topbar' }, brand, topActions);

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
btnBooks.addEventListener('click', () => go('#/'));
btnPrev.addEventListener('click', () => step(-1));
btnNext.addEventListener('click', () => step(1));
brand.addEventListener('click', () => {
  go(layer === 'geo' ? '#/geo' : layer === 'hist' ? '#/hist' : '#/');
});

function step(dir: number) {
  if (layer !== 'geo') return;
  const i = order.indexOf(activeId);
  if (i < 0) return;
  const j = Math.max(0, Math.min(order.length - 1, i + dir));
  if (j !== i) go(`#/s/${order[j]}`);
}

function go(hash: string) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

function show(node: HTMLElement, on: boolean) {
  node.classList.toggle('is-off', !on);
}

function applyLayer(next: Layer) {
  layer = next;
  const shelf = next === 'shelf';
  const geo = next === 'geo';
  brandTitle.textContent = shelf ? '选择教材' : geo ? '课堂地理小册' : '课堂历史小册';
  brandSub.textContent = shelf
    ? '教学演示 · 配套学习'
    : geo
      ? '地理七上 · 2024 秋 · 教学演示'
      : '历史七上 · 2024 秋 · 教学演示';
  brand.setAttribute(
    'aria-label',
    shelf ? '选择教材' : geo ? '回到课堂地理小册封面' : '回到课堂历史小册目录',
  );
  btnBooks.classList.toggle('active', shelf);
  btnBooks.setAttribute('aria-current', shelf ? 'page' : 'false');
  show(counter, geo);
  show(btnToc, geo);
  show(btnPrev, geo);
  show(btnNext, geo);
  show(btnAbout, geo);
  if (!geo) closeDrawer();
}

function mount(view: { el: HTMLElement; dispose?: () => void }) {
  main.appendChild(view.el);
  disposeCurrent = view.dispose ?? null;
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

  if (hash === '/books') {
    go('#/');
    return;
  }

  if (hash === '/' || hash === '') {
    activeId = '';
    applyLayer('shelf');
    mount(shelfView(go));
    document.title = '选择教材 · 教学演示';
    return;
  }

  if (hash === '/geo') {
    activeId = '';
    applyLayer('geo');
    counter.textContent = '';
    btnPrev.disabled = true;
    btnNext.disabled = false;
    mount(coverView(go));
    document.title = '课堂地理小册 · 教学演示';
    return;
  }

  if (hash === '/hist') {
    activeId = '';
    applyLayer('hist');
    mount(historyOutlineView(go));
    document.title = '课堂历史小册 · 教学演示';
    return;
  }

  const histLesson = hash.match(/^\/hist\/l\/([^/]+)$/);
  if (histLesson) {
    activeId = '';
    applyLayer('hist');
    const view = historyLessonView(histLesson[1], go);
    if (!view) {
      go('#/hist');
      return;
    }
    mount(view);
    document.title = `${view.title} · 课堂历史小册`;
    return;
  }

  if (hash === '/toc') {
    activeId = '';
    applyLayer('geo');
    counter.textContent = '目录';
    btnPrev.disabled = true;
    btnNext.disabled = true;
    mount(tocView(SECTIONS, go));
    document.title = '全书目录 · 课堂地理小册';
    return;
  }

  if (hash === '/about') {
    activeId = '';
    applyLayer('geo');
    counter.textContent = '关于';
    btnPrev.disabled = true;
    btnNext.disabled = true;
    mount(aboutView(go));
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
    applyLayer('geo');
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
  const scroll = main.querySelector('.page-left, .toc-view, .about-view, .shelf, .hist-view');
  if (scroll) scroll.scrollTop = 0;
});

window.addEventListener('geo:rerender', () => render());

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});

render();
