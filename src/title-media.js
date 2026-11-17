import { illustrationImages, recursionFrame } from './illustrations.js';
import { advanceCarousel, VIBE_ZOOM_LEVELS } from './navigation.js';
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
    vibe: `<div class="title-media-frame vibe-frame">
      <div class="vibe-dialog"><span class="vibe-tag" data-text="vibe.tag"></span><p></p><div class="vibe-prompt" data-text="vibe.prompt"></div><small data-text="vibe.hint"></small></div>
      <figure class="vibe-preview"><div class="vibe-placeholder" aria-hidden="true"></div><figcaption data-text="vibe.caption"></figcaption></figure>
    </div><div class="vibe-zoom-overlay"><div class="vibe-zoom-window"><img data-image="recursion" data-alt="vibe.imageAlt"></div></div>`,
    proof: `<div class="title-media-frame math-result"><img data-image="unitDistance" data-alt="proof.imageAlt"><div class="math-caption"><strong data-text="proof.question"></strong><span data-text="proof.caption"></span></div></div>
      <p class="media-credit"><a data-href="proof.sourceUrl" data-text="proof.sourceLabel" target="_blank" rel="noreferrer"></a><br><span data-text="proof.credit"></span></p>`,
    singularity: `<div class="title-media-frame singularity-frame"><img class="singularity-chart" data-image="singularity" data-alt="singularity.imageAlt">
      <figure class="singularity-person"><img src="https://upload.wikimedia.org/wikipedia/commons/d/d6/JohnvonNeumann-LosAlamos.jpg" data-alt="singularity.portraitAlt"><figcaption><strong data-text="singularity.name"></strong><span data-text="singularity.caption"></span></figcaption></figure></div>
      <p class="media-credit"><span data-text="singularity.caveat"></span><a data-href="singularity.sourceUrl" data-text="singularity.sourceLabel" target="_blank" rel="noreferrer"></a><br><span data-text="singularity.credit"></span><a href="/assets/john-von-neumann-credit.html" data-text="singularity.licenseLabel" target="_blank" rel="noreferrer"></a></p>`,
    utopia: `<div class="title-media-frame"><img class="utopia-image" src="/assets/robot-utopia.png" data-alt="utopia.imageAlt"></div><p class="media-credit" data-text="utopia.credit"></p>`,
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
    card.innerHTML = layouts[id] ?? `<div class="title-media-frame video-frame" data-video="${id}"></div><p class="media-credit"></p>`;
    card.prepend(heading); section.querySelector('.carousel-stage').append(card);
  });
  bindText(section, carouselText);
  section.querySelectorAll('[data-image]').forEach(image => { image.src = illustrationImages[image.dataset.image]; });
  const cards = [...section.querySelectorAll('.carousel-card')];
  const nav = section.querySelector('.carousel-nav');
  let step = initialStep;
  let depth = 0;
  const buttons = labels.map((label, i) => {
    const button = document.createElement('button');
    button.textContent = `${String(i + 1).padStart(2, '0')} / ${label}`;
    button.addEventListener('click', () => setStep(i));
    nav.append(button);
    return button;
  });
  const portrait = section.querySelector('.singularity-person img');
  portrait.addEventListener('error', () => {
    portrait.hidden = true;
    const hint = document.createElement('small'); hint.textContent = carouselText.portraitUnavailable;
    portrait.after(hint);
  }, {once:true});
  const videos = new Map();
  section.querySelectorAll('[data-video]').forEach(frame => {
    const media = titleMedia[frame.dataset.video];
    const link = document.createElement('a');
    link.href = `https://www.youtube.com/watch?v=${media.id}`;
    link.textContent = `${media.credit} ↗`;
    link.target = '_blank'; link.rel = 'noreferrer';
    frame.nextElementSibling.append(link);
    videos.set(frame, mountVideoControls(frame, media, (...args) => {
      if (cards[step].contains(frame) && media.fallScope !== 'none') onVideoTime(...args);
    }));
  });

  const zoomLayer = section.querySelector('.vibe-zoom-overlay');
  const placeholder = section.querySelector('.vibe-placeholder');
  let zoomReady = false;
  function updateZoom() {
    if (!section.isConnected || !cards[0].offsetWidth) return;
    const card = cards[0];
    const rect = card.getBoundingClientRect();
    const slot = placeholder.getBoundingClientRect();
    const cardScale = rect.width / card.offsetWidth;
    const width = Math.min(card.clientWidth, (card.clientHeight - 28) * recursionFrame.width / recursionFrame.height);
    const height = width * recursionFrame.height / recursionFrame.width;
    zoomLayer.style.width = `${width}px`;
    zoomLayer.style.height = `${height}px`;
    // One continuous image: the original tilted thumbnail grows into the full view.
    const x = depth ? (card.clientWidth - width) / 2 : (slot.left - rect.left) / cardScale;
    const y = depth ? 0 : (slot.top - rect.top) / cardScale;
    const scale = depth ? 1 : slot.width / cardScale / width;
    if (!zoomReady) zoomLayer.style.transition = 'none';
    zoomLayer.style.transform = `translate(${x}px, ${y}px) scale(${scale}) rotate(${depth ? 0 : -3}deg)`;
    const level = Math.max(0, depth - 1);
    const factor = recursionFrame.scale ** level;
    const innerX = (recursionFrame.x / recursionFrame.width) * (1 - factor) / (1 - recursionFrame.scale);
    const innerY = (recursionFrame.y / recursionFrame.height) * (1 - factor) / (1 - recursionFrame.scale);
    zoomLayer.querySelector('img').style.transform = `scale(${1 / factor}) translate(${-innerX * 100}%, ${-innerY * 100}%)`;
    if (!zoomReady) {
      zoomLayer.getBoundingClientRect();
      zoomLayer.style.transition = '';
      zoomReady = true;
    }
  }
  const zoomResize = new ResizeObserver(updateZoom);
  zoomResize.observe(cards[0]); zoomResize.observe(placeholder);
  function setStep(index, zoom = 0) {
    depth = index === 0 ? zoom : 0;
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
    updateZoom();
    section.querySelector('.carousel-status').textContent = `${step + 1} / ${cards.length} · ${labels[step]}${step === 0 ? formatText(carouselText.zoomStatus, {depth,total:VIBE_ZOOM_LEVELS}) : ''}`;
    section.classList.toggle('proof-focus', step === 1);
    const activeMedia = cards[step].querySelector('[data-video]')?.dataset.video;
    onChange(step, titleMedia[activeMedia]?.fallScope ?? 'word');
  }
  setStep(initialStep);
  return { element: section, setStep,
    advance(direction) {
      const next = advanceCarousel(step, depth, direction);
      if (!next) return false;
      setStep(next.step, next.depth); return true;
    },
    controlVideo(action) {
      const frame = cards[step].querySelector('[data-video]');
      if (!frame) return false;
      videos.get(frame)[action](); return true;
    },
    destroy() { zoomResize.disconnect(); videos.forEach(video => video.destroy()); },
  };
}
