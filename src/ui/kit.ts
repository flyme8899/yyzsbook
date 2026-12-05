/** 通用控件：大号触摸友好，统一书册气质 */
import { el, clear } from '../core/dom';

export type Deck = HTMLElement;

/** 右侧书页的「控制台」容器 */
export function createDeck(host: HTMLElement): Deck {
  const deck = el('div', { class: 'deck' });
  host.appendChild(deck);
  return deck;
}

export function group(host: HTMLElement, label?: string): HTMLElement {
  const g = el('div', { class: 'ctl-group' }, label ? el('span', { class: 'ctl-label', text: label }) : null);
  host.appendChild(g);
  return g;
}

export type SliderOpts = {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  format?: (v: number) => string;
  onInput: (v: number) => void;
  compact?: boolean;
  /** 刻度提示：在滑条下方标出几个关键值 */
  ticks?: { v: number; label: string }[];
  /** 提供「自动播放」按钮：按 speed（单位/秒）来回推进 */
  play?: { speed: number; loop?: boolean };
};

export function slider(host: HTMLElement, o: SliderOpts) {
  const out = el('output', { class: 'slider-val', text: o.format ? o.format(o.value) : String(o.value) });
  const input = el('input', {
    class: 'slider',
    type: 'range',
    min: String(o.min),
    max: String(o.max),
    step: String(o.step ?? 1),
    value: String(o.value),
    'aria-label': o.label,
  });
  const head = el('div', { class: 'slider-head' }, el('span', { class: 'slider-name', text: o.label }), out);
  const wrap = el('div', { class: `ctl-slider${o.compact ? ' compact' : ''}` }, head, input);
  if (o.ticks?.length) {
    const strip = el('div', { class: 'slider-ticks' });
    for (const t of o.ticks) {
      const b = el('button', {
        class: 'slider-tick',
        type: 'button',
        text: t.label,
        style: { left: `${((t.v - o.min) / (o.max - o.min)) * 100}%` },
      }) as HTMLButtonElement;
      b.addEventListener('click', () => api.set(t.v));
      strip.appendChild(b);
    }
    wrap.appendChild(strip);
  }
  host.appendChild(wrap);

  const emit = () => {
    const v = Number(input.value);
    out.textContent = o.format ? o.format(v) : String(v);
    o.onInput(v);
  };
  input.addEventListener('input', emit);

  let raf = 0;
  let last = 0;
  let dir = 1;
  let playBtn: HTMLButtonElement | null = null;
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (playBtn) {
      playBtn.classList.remove('on');
      playBtn.textContent = '▶';
    }
  };
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    let v = Number(input.value) + dir * (o.play?.speed ?? 1) * dt;
    if (o.play?.loop !== false) {
      if (v > o.max) {
        v = o.max;
        dir = -1;
      } else if (v < o.min) {
        v = o.min;
        dir = 1;
      }
    } else {
      v = Math.min(o.max, Math.max(o.min, v));
      if (v >= o.max) {
        api.set(v);
        stop();
        return;
      }
    }
    api.set(v);
    raf = requestAnimationFrame(tick);
  };

  if (o.play) {
    const btn = el('button', { class: 'slider-play', type: 'button', title: '自动演示', 'aria-label': '自动演示', text: '▶' }) as HTMLButtonElement;
    playBtn = btn;
    btn.addEventListener('click', () => {
      if (raf) {
        stop();
        return;
      }
      btn.classList.add('on');
      btn.textContent = '❚❚';
      last = performance.now();
      raf = requestAnimationFrame(tick);
    });
    head.insertBefore(btn, out);
  }

  const api = {
    el: wrap,
    input,
    get value() {
      return Number(input.value);
    },
    set(v: number, fire = true) {
      input.value = String(v);
      out.textContent = o.format ? o.format(v) : String(v);
      if (fire) o.onInput(v);
    },
    stop,
    dispose: stop,
  };
  return api;
}

export type SegOption = { v: string; label: string };
export function segmented(
  host: HTMLElement,
  o: { options: SegOption[]; value: string; onChange: (v: string) => void; label?: string },
) {
  const wrap = el('div', { class: 'ctl-seg' });
  if (o.label) wrap.appendChild(el('span', { class: 'ctl-label', text: o.label }));
  const row = el('div', { class: 'seg-row' });
  wrap.appendChild(row);
  const btns: HTMLButtonElement[] = [];
  let cur = o.value;
  const sync = () => btns.forEach((b) => b.classList.toggle('on', b.dataset.v === cur));
  for (const opt of o.options) {
    const b = el('button', { class: 'seg-btn', type: 'button', 'data-v': opt.v, text: opt.label }) as HTMLButtonElement;
    b.addEventListener('click', () => {
      cur = opt.v;
      sync();
      o.onChange(cur);
    });
    btns.push(b);
    row.appendChild(b);
  }
  host.appendChild(wrap);
  sync();
  return {
    el: wrap,
    set(v: string, fire = false) {
      cur = v;
      sync();
      if (fire) o.onChange(v);
    },
  };
}

export function button(
  host: HTMLElement,
  o: { label: string; onClick: () => void; tone?: 'solid' | 'ghost' | 'clay'; icon?: string },
) {
  const b = el(
    'button',
    { class: `btn ${o.tone ?? 'ghost'}`, type: 'button' },
    o.icon ? el('span', { class: 'btn-ico', text: o.icon }) : null,
    el('span', { text: o.label }),
  ) as HTMLButtonElement;
  b.addEventListener('click', o.onClick);
  host.appendChild(b);
  return b;
}

export function chips(host: HTMLElement, items: { label: string; onClick: () => void; on?: boolean }[]) {
  const row = el('div', { class: 'chip-row' });
  const out = items.map((it) => {
    const c = el('button', { class: `chip${it.on ? ' on' : ''}`, type: 'button', text: it.label }) as HTMLButtonElement;
    c.addEventListener('click', it.onClick);
    row.appendChild(c);
    return c;
  });
  host.appendChild(row);
  return { el: row, set: (i: number, on: boolean) => out[i]?.classList.toggle('on', on) };
}

export function readout(host: HTMLElement, items: { key: string; label: string; value: string }[]) {
  const row = el('div', { class: 'readout-row' });
  const map = new Map<string, HTMLElement>();
  for (const it of items) {
    const v = el('span', { class: 'readout-val', text: it.value });
    row.appendChild(
      el('div', { class: 'readout', 'data-key': it.key }, el('span', { class: 'readout-label', text: it.label }), v),
    );
    map.set(it.key, v);
  }
  host.appendChild(row);
  return {
    row,
    set(key: string, text: string) {
      const n = map.get(key);
      if (!n || n.textContent === text) return;
      n.textContent = text;
      // 数值变了就闪一下，学生能看出「读数跟着操作走」
      n.classList.remove('bump');
      void n.offsetWidth;
      n.classList.add('bump');
    },
    setTone(key: string, cls: string) {
      const n = map.get(key);
      if (n) n.className = `readout-val ${cls}`;
    },
  };
}

/** 探究任务清单：把一节拆成几个可勾的小目标，做完有反馈 */
export type Task = { text: string; done: (flag: (ok: boolean) => void) => void };

export function taskList(host: HTMLElement, title: string, tasks: Task[]) {
  const box = el('div', { class: 'task-list' });
  const count = el('span', { class: 'task-count', text: `0 / ${tasks.length}` });
  box.appendChild(el('div', { class: 'task-head' }, el('span', { class: 'task-title', text: title }), count));
  const state: boolean[] = tasks.map(() => false);
  const sync = () => {
    const n = state.filter(Boolean).length;
    count.textContent = `${n} / ${tasks.length}`;
    box.classList.toggle('all-done', n === tasks.length);
  };
  tasks.forEach((t, i) => {
    const mark = el('span', { class: 'task-mark', text: '' });
    const item = el('button', { class: 'task-item', type: 'button' }, mark, el('span', { text: t.text })) as HTMLButtonElement;
    const flag = (v: boolean) => {
      state[i] = v;
      item.classList.toggle('done', v);
      mark.textContent = v ? '✓' : '';
      sync();
    };
    item.addEventListener('click', () => flag(!state[i]));
    t.done(flag);
    box.appendChild(item);
  });
  host.appendChild(box);
  return { el: box, sync };
}

export function legend(host: HTMLElement, items: { color: string; label: string; line?: boolean }[]) {
  const row = el('div', { class: 'legend' });
  for (const it of items) {
    row.appendChild(
      el(
        'span',
        { class: 'legend-item' },
        el('i', { class: `legend-swatch${it.line ? ' line' : ''}`, style: { background: it.color } }),
        el('span', { text: it.label }),
      ),
    );
  }
  host.appendChild(row);
  return row;
}

export function note(host: HTMLElement, text: string, cls = '') {
  const n = el('p', { class: `ctl-note ${cls}`, text });
  host.appendChild(n);
  return n;
}

/** 画布上方的浮动说明条 */
export function stageCaption(host: HTMLElement, text: string) {
  const c = el('div', { class: 'stage-caption', text });
  host.appendChild(c);
  return {
    el: c,
    set(t: string) {
      c.textContent = t;
    },
  };
}

export function reset(host: HTMLElement) {
  clear(host);
}
