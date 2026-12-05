/** 极小的 DOM 构造工具，避免引入框架 */

type Props = Record<string, unknown> & { class?: string; html?: string; text?: string };
type Child = Node | string | number | null | undefined | false;

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Props = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = String(v);
    else if (k === 'html') node.innerHTML = String(v);
    else if (k === 'text') node.textContent = String(v);
    else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v as EventListener);
    } else if (k === 'style' && typeof v === 'object') {
      Object.assign(node.style, v as Record<string, string>);
    } else if (k in node && typeof v !== 'string') {
      (node as unknown as Record<string, unknown>)[k] = v;
    } else {
      node.setAttribute(k, String(v));
    }
  }
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    node.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  return node;
}

export function clear(node: HTMLElement) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

export function on<K extends keyof HTMLElementEventMap>(
  target: HTMLElement | Window | Document,
  type: K | string,
  handler: (ev: Event) => void,
  opts?: AddEventListenerOptions,
) {
  target.addEventListener(type, handler as EventListener, opts);
  return () => target.removeEventListener(type, handler as EventListener, opts);
}

/** 拆分文本中的「拓展」标记，方便统一排版 */
export function labelTag(text: string, cls: string) {
  return el('span', { class: cls, text });
}
