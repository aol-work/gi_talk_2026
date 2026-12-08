import singularityTemplate from '/assets/singularity.svg?raw';
import { diagramText } from './texts.js';
import { getText } from './text-utils.js';

const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const imageUrl = svg => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
const fill = template => template.replace(/\{\{([\w.]+)\}\}/g, (_, key) => escape(getText(diagramText, key)));
export const illustrationImages = {
  singularity: imageUrl(fill(singularityTemplate)),
};
