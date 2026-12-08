import { assetUrl } from './asset-url.js';
import { illustrationImages } from './illustrations.js';
import { advanceCarousel } from './navigation.js';
import { mountVideoControls } from './video-controls.js';
import { carouselText, carouselOrder, videoMedia } from './texts.js';
import { bindText, formatText } from './text-utils.js';
export const titleMedia = videoMedia;
const labels = carouselOrder.map(id => carouselText[id].nav);

export function createTitleMedia({ initialStep = 0, onChange = () => {}, onVideoTime = () => {} } = {}) {
  const section = document.createElement('section');
  section.className = 'title-carousel';
  section.setAttribute('aria-label', carouselText.label);
  section.setAttribute('aria-roledescription', carouselText.role);
  // Markup describes layout only. All editable copy is in texts.js.
  const layouts = {
    vibe: `<div class="title-media-frame coding-collage" data-label="vibe.imageAlt"></div>`,
    proof: `<div class="title-media-frame research-collage science-collage" data-label="proof.imageAlt"></div>`,
    singularity: `<div class="title-media-frame research-collage takeoff-collage" data-label="singularity.imageAlt"><figure class="takeoff-graph"><img data-image="singularity" data-alt="singularity.graphAlt"></figure></div>`,
    work: `<div class="title-media-frame research-collage work-collage" data-label="work.imageAlt"></div>`,
    utopia: `<div class="title-media-frame"><img class="utopia-image" src="${assetUrl('/assets/robot-utopia.png')}" data-alt="utopia.imageAlt"></div><p class="media-credit" data-text="utopia.credit"></p>`,
  };
  section.innerHTML = `<div class="proof-atmosphere" aria-hidden="true"></div><div class="carousel-stage"></div><nav class="carousel-nav" data-label="picker"></nav><p class="carousel-status" aria-live="polite" aria-atomic="true"></p>`;
  carouselText.formulas.forEach(formula => {
    const node = document.createElement('span'); node.textContent = formula;
    section.querySelector('.proof-atmosphere').append(node);
  });
  carouselOrder.forEach((id, i) => {
    const card = document.createElement('article');
    card.className = `carousel-card ${videoMedia[id] ? 'reality' : id === 'utopia' ? 'utopia' : `${id}-card`}`;
    card.setAttribute('aria-label', formatText(carouselText.cardLabel, {number:i+1,total:carouselOrder.length,title:carouselText[id].label}));
    const heading = document.createElement('h2'); heading.textContent = carouselText[id].heading;
    card.innerHTML = layouts[id] ?? `<div class="title-media-frame video-frame" data-video="${id}"></div>`;
    card.prepend(heading); section.querySelector('.carousel-stage').append(card);
  });
  carouselText.vibe.tools.forEach(tool => {
    const tile = document.createElement('figure'); tile.className = `coding-tool coding-tool-${tool.id}`;
    const icon = document.createElement('img'); icon.src = assetUrl(`/assets/coding-${tool.id}.svg`); icon.alt = '';
    const name = document.createElement('figcaption'); name.textContent = tool.name;
    tile.append(icon, name); section.querySelector('.coding-collage').append(tile);
  });
  ['proof', 'singularity', 'work'].forEach(id => {
    const copy = carouselText[id];
    copy.articles.forEach(article => {
    const clipping = document.createElement('article'); clipping.className = 'research-clipping';
    const add = (tag, text, className) => {
      const node = document.createElement(tag); node.textContent = text; node.className = className;
      clipping.append(node); return node;
    };
    add('div', `${article.outlet} · ${article.date}`, 'clipping-masthead');
    add('div', article.field, 'clipping-field');
    add('h3', article.headline, 'clipping-headline');
    add('p', article.detail, 'clipping-detail');
    const sources = add('div', '', 'clipping-sources');
    [[copy.articleLabel, article.url], [copy.researchLabel, article.research]].filter(([, url]) => url).forEach(([label, url]) => {
      const link = document.createElement('a'); link.textContent = label; link.href = url;
      link.target = '_blank'; link.rel = 'noreferrer'; sources.append(link);
    });
    section.querySelector(`.${id}-card .research-collage`).append(clipping);
    });
  });
  bindText(section, carouselText);
  section.querySelectorAll('[data-image]').forEach(image => { image.src = illustrationImages[image.dataset.image]; });
  const cards = [...section.querySelectorAll('.carousel-card')];
  const nav = section.querySelector('.carousel-nav');
  let step = initialStep;
  let optimusPhase=0;

  const buttons = labels.map((label, i) => {
    const button = document.createElement('button');
    button.className = 'carousel-progress-step';
    button.setAttribute('aria-label', `${i + 1} · ${label}`);
    button.addEventListener('click', () => setStep(i));
    nav.append(button);
    return button;
  });
  const videos = new Map();
  section.querySelectorAll('[data-video]').forEach(frame => {
    const media = titleMedia[frame.dataset.video];
    videos.set(frame, mountVideoControls(frame, media, (...args) => {
      if (cards[step].contains(frame) && media.fallScope !== 'none') onVideoTime(...args);
    }));
  });

  function setOptimusPhase(phase){
    optimusPhase=phase;
    section.classList.toggle('optimus-expanded',phase===1||phase===2);
  }
  function setStep(index) {
    setOptimusPhase(0);
    step = Math.max(0, Math.min(cards.length - 1, index));
    cards.forEach((card, i) => {
      const active = i === step;
      // Stop playback when its station loses focus; no hidden audio.
      if (!active) card.querySelectorAll('[data-video]').forEach(frame => videos.get(frame).stop());
      card.classList.toggle('is-active', active);
      card.style.setProperty('--offset', i - step);
      card.style.zIndex = String(active ? cards.length + 1 : cards.length - Math.abs(i - step));
      card.inert = !active;
      card.setAttribute('aria-hidden', String(!active));
      buttons[i].setAttribute('aria-current', String(active));
    });
    section.querySelector('.carousel-status').textContent = `${step + 1} / ${cards.length} · ${labels[step]}`;
    section.classList.toggle('proof-focus', step === 1);
    const activeMedia = cards[step].querySelector('[data-video]')?.dataset.video;
    onChange(step, titleMedia[activeMedia]?.fallScope ?? 'word');
  }
  setStep(initialStep);
  return { element: section, setStep,
    advance(direction) {
      if(carouselOrder[step]==='optimus'){
        const frame=cards[step].querySelector('[data-video]');
        if(direction>0&&optimusPhase===0){setOptimusPhase(1);return true;}
        if(direction>0&&optimusPhase===1){setOptimusPhase(2);videos.get(frame).togglePlayback();return true;}
        if(direction>0&&optimusPhase===2){videos.get(frame).pause();setOptimusPhase(3);return true;}
        if(direction<0&&optimusPhase>0){videos.get(frame).stop();setOptimusPhase(optimusPhase-1);return true;}
      }
      const next = advanceCarousel(step, direction);
      if (!next) return false;
      setStep(next.step); return true;
    },
    controlVideo(action) {
      const frame = cards[step].querySelector('[data-video]');
      if (!frame) return false;
      videos.get(frame)[action](); return true;
    },
    destroy() { videos.forEach(video => video.destroy()); },
  };
}
