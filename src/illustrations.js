import unitDistanceTemplate from './assets/unit-distance.svg?raw';
import singularityTemplate from './assets/singularity.svg?raw';
import { carouselText, carouselOrder, uiText, diagramText } from './texts.js';
import { slides } from './slides.js';
import { getText } from './text-utils.js';

const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const imageUrl = svg => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
const fill = template => template.replace(/\{\{([\w.]+)\}\}/g, (_, key) => escape(getText(diagramText, key)));
export const recursionFrame = {x:535,y:265,scale:.37,width:1000,height:680};
function text(x,y,value,size=16,color='#e8eeed') {
  return `<text x="${x}" y="${y}" fill="${color}" font-family="system-ui,sans-serif" font-size="${size}">${String(value).split('\n').map((line,i)=>`<tspan x="${x}" dy="${i ? size*1.4 : 0}">${escape(line)}</tspan>`).join('')}</text>`;
}
function recursiveSlide(depth) {
  const slide = slides.find(slide => slide.layout === 'carousel');
  const {vibe} = carouselText;
  let svg = `<rect width="1000" height="680" fill="#101b22"/><path d="M0 60H1000" stroke="#29363d"/>
    ${text(45,36,`${uiText.logoAlt} · ${uiText.author} ${uiText.brandSuffix}`,12)}
    ${text(870,36,`${uiText.overview} [G]`,12,'#9fb2b7')}
    ${text(60,110,slide.section.toUpperCase(),12,'#a0f0cf')}
    ${text(60,166,slide.title,42)}
    ${text(85,220,vibe.heading,25)}
    <rect x="75" y="238" width="850" height="300" rx="7" fill="#0b191f" stroke="#426052"/>
    ${text(105,290,vibe.tag,18,'#a0f0cf')}
    <rect x="100" y="330" width="410" height="100" rx="7" fill="#213b35"/>
    ${text(115,365,vibe.prompt,18,'#c9e8dc')}
    ${text(105,470,vibe.hint,14,'#92aba3')}
    ${text(540,535,vibe.caption,12,'#92aba3')}
    ${text(70,603,carouselOrder.map(id=>carouselText[id].nav).join('  ·  '),13,'#a0f0cf')}
    <path d="M0 635Q250 629 500 635T1000 635" fill="none" stroke="#a0f0cf"/>
    ${text(45,664,`02 / ${slides.length}`,12,'#92aba3')}
    ${text(770,664,`${uiText.notes}   ${uiText.fullscreen}   ←   →`,12,'#92aba3')}`;
  if (depth) svg += `<g transform="translate(${recursionFrame.x} ${recursionFrame.y}) scale(${recursionFrame.scale})">${recursiveSlide(depth-1)}</g>`;
  return svg;
}
export const illustrationImages = {
  unitDistance: imageUrl(fill(unitDistanceTemplate)),
  singularity: imageUrl(fill(singularityTemplate)),
  recursion: imageUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 680"><title>${escape(carouselText.vibe.imageAlt)}</title>${recursiveSlide(4)}</svg>`),
};
