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
  const wrap = el(
    'div',
    { class: `ctl-slider${o.compact ? ' compact' : ''}` },
    el('div', { class: 'slider-head' }, el('span', { class: 'slider-name', text: o.label }), out),
    input,
  );
  host.appendChild(wrap);
  const emit = () => {
    const v = Number(input.value);
    out.textContent = o.format ? o.format(v) : String(v);
    o.onInput(v);
  };
  input.addEventListener('input', emit);
  return {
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
  };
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
      if (n) n.textContent = text;
    },
    setTone(key: string, cls: string) {
      const n = map.get(key);
      if (n) n.className = `readout-val ${cls}`;
    },
  };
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
