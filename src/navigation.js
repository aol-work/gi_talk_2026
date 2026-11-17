import { carouselOrder } from './texts.js';
export const CAROUSEL_STEPS = carouselOrder.length;
export const CAROUSEL_SLIDE = 1;

// Die Karussellstationen auf Folie 2 werden vor dem eigentlichen Folienwechsel durchlaufen.
export function advancePresentation(slide, step, direction, slideCount) {
  if (slide === CAROUSEL_SLIDE && direction > 0 && step < CAROUSEL_STEPS - 1) return { slide, step: step + 1 };
  if (slide === CAROUSEL_SLIDE && direction < 0 && step > 0) return { slide, step: step - 1 };
  const next = Math.max(0, Math.min(slideCount - 1, slide + direction));
  return { slide: next, step: next === CAROUSEL_SLIDE && slide > CAROUSEL_SLIDE ? CAROUSEL_STEPS - 1 : 0 };
}

export const VIBE_ZOOM_LEVELS = 4;
// null means leave the carousel; image zooms are reversible substeps of station 0.
export function advanceCarousel(step, depth, direction) {
  if (step === 0 && direction > 0 && depth < VIBE_ZOOM_LEVELS) return {step, depth:depth+1};
  if (step === 0 && direction < 0 && depth > 0) return {step, depth:depth-1};
  const next = step + direction;
  if (next < 0 || next >= CAROUSEL_STEPS) return null;
  return {step:next, depth:next === 0 && direction < 0 ? VIBE_ZOOM_LEVELS : 0};
}
