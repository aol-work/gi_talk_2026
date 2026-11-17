// Text values are assigned through textContent, never parsed as HTML.
export function formatText(template, values = {}) {
  return template.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
}
export function getText(copy, path) {
  const value = path.split('.').reduce((node, key) => node?.[key], copy);
  if (typeof value !== 'string') throw new Error(`Missing text: ${path}`);
  return value;
}
export function bindText(root, copy) {
  for (const [attribute, target] of [['data-text', null], ['data-alt', 'alt'], ['data-label', 'aria-label'], ['data-href', 'href']]) {
    root.querySelectorAll(`[${attribute}]`).forEach(node => {
      const value = getText(copy, node.getAttribute(attribute));
      if (target) node.setAttribute(target, value); else node.textContent = value;
    });
  }
}
