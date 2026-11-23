// Dekorative SVG-Figuren: schematische Animation, keine Robotersimulation.
const NS = 'http://www.w3.org/2000/svg';
const mix = (a, b, u) => a + (b - a) * u;
const smooth = u => u * u * (3 - 2 * u);

export function mountTitleRobots(container, heading) {
  function svg(tag, attrs = {}, parent) {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    parent?.append(node);
    return node;
  }
  const layer = svg('svg', { class: 'title-robots', 'aria-hidden': 'true', focusable: 'false' }, container);
  const ground = document.querySelector('.divider-base');
  const dog = svg('g', {}, layer);
  const shadow = svg('ellipse', { cx: 0, cy: 1, rx: 34, ry: 3, fill: '#000', opacity: '.25' }, dog);
  const farLegs = [0, 1].map(() => svg('path', { class: 'robot-limb robot-limb-far' }, dog));
  svg('rect', { x: -25, y: -37, width: 47, height: 17, rx: 6, fill: '#a0f0cf' }, dog);
  svg('rect', { x: -18, y: -34, width: 25, height: 5, rx: 2, fill: '#446b63' }, dog);
  svg('path', { d: 'M -24 -29 Q -38 -31 -37 -42', class: 'robot-limb' }, dog);
  svg('path', { d: 'M 18 -31 L 26 -41', class: 'robot-limb' }, dog);
  const dogHead = svg('g', {}, dog);
  svg('rect', { x: 20, y: -48, width: 24, height: 17, rx: 5, fill: '#ffb18b' }, dogHead);
  svg('rect', { x: 34, y: -43, width: 12, height: 7, rx: 3, fill: '#243e42' }, dogHead);
  svg('circle', { cx: 39, cy: -40, r: 1.8, fill: '#d6fff2' }, dogHead);
  svg('path', { d: 'M 23 -47 L 24 -54 L 30 -47', fill: '#ffb18b' }, dogHead);
  const nearLegs = [0, 1].map(() => svg('path', { class: 'robot-limb' }, dog));
  [-18, 16].forEach(x => svg('circle', { cx: x, cy: -25, r: 4, fill: '#34554f', stroke: '#c6f5e3', 'stroke-width': 1.5 }, dog));

  const drone = svg('g', {}, layer);
  const rotors = [];
  for (const [x, y] of [[-25, -10], [25, -10], [-25, 10], [25, 10]]) {
    svg('path', { d: `M 0 0 L ${x} ${y}`, stroke: '#a0f0cf', 'stroke-width': 3, 'stroke-linecap': 'round' }, drone);
    svg('ellipse', { cx: x, cy: y, rx: 16, ry: 5, fill: '#a0f0cf', opacity: '.13', stroke: '#a0f0cf', 'stroke-width': 1 }, drone);
    const rotor = svg('g', { transform: `translate(${x} ${y})` }, drone);
    const blade = svg('path', { d: 'M -14 0 L 14 0', stroke: '#d8f8ec', 'stroke-width': 2, 'stroke-linecap': 'round' }, rotor);
    svg('circle', { cx: x, cy: y, r: 3, fill: '#ffb18b' }, drone);
    rotors.push(blade);
  }
  svg('rect', { x: -11, y: -7, width: 22, height: 15, rx: 6, fill: '#d8f8ec' }, drone);
  svg('path', { d: 'M -7 8 L -10 15 M 7 8 L 10 15', stroke: '#6a9f8e', 'stroke-width': 2, 'stroke-linecap': 'round' }, drone);
  svg('circle', { cx: 0, cy: 9, r: 4, fill: '#31564e' }, drone);
  svg('circle', { cx: 0, cy: 9, r: 1.8, fill: '#ffb18b' }, drone);

  const climber = svg('g', {}, layer);
  const backArm = svg('path', { class: 'robot-limb robot-limb-far' }, climber);
  const backLeg = svg('path', { class: 'robot-limb robot-limb-far' }, climber);
  const torso = svg('g', {}, climber);
  svg('rect', { x: -7, y: -26, width: 14, height: 21, rx: 5, fill: '#a0f0cf' }, torso);
  svg('rect', { x: -4, y: -21, width: 8, height: 6, rx: 2, fill: '#31564e' }, torso);
  svg('circle', { cx: 0, cy: -18, r: 1.5, fill: '#ffb18b' }, torso);
  svg('rect', { x: -8, y: -43, width: 17, height: 14, rx: 5, fill: '#e0f4eb' }, torso);
  svg('rect', { x: -4, y: -39, width: 12, height: 5, rx: 2, fill: '#28453f' }, torso);
  svg('circle', { cx: 4, cy: -36.5, r: 1.4, fill: '#ffb18b' }, torso);
  svg('path', { d: 'M 0 -43 L 0 -48', stroke: '#a0f0cf', 'stroke-width': 2 }, torso);
  svg('circle', { cx: 0, cy: -49, r: 2, fill: '#ffb18b' }, torso);
  const frontLeg = svg('path', { class: 'robot-limb' }, climber);
  const frontArm = svg('path', { class: 'robot-limb' }, climber);
  const hands = [0, 1].map(() => svg('circle', { r: 2.6, fill: '#ffb18b' }, climber));

  let width = 1, height = 1, anchors = [], scale = 1;
  let alive = true, raf = 0, elapsed = 0, previous;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function measure() {
    const bounds = container.getBoundingClientRect();
    width = bounds.width; height = bounds.height;
    layer.setAttribute('viewBox', `0 0 ${width} ${height}`);
    scale = width < 600 ? 0.72 : 1;
    anchors = [];
    const style = getComputedStyle(heading);
    const fontSize = parseFloat(style.fontSize);
    // The zero-size inline box exposes the real DOM text baseline.
    const probe = document.createElement('span');
    probe.style.cssText = 'display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline';
    heading.prepend(probe);
    const baseline = probe.getBoundingClientRect().top - bounds.top;
    probe.remove();
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const letters = [];
    let text, firstLineTop, firstLeft, line = '';
    while ((text = walker.nextNode())) {
      for (let i = 0; i < text.length; i++) {
        range.setStart(text, i); range.setEnd(text, i + 1);
        const rect = range.getBoundingClientRect();
        firstLineTop ??= rect.top; firstLeft ??= rect.left - bounds.left;
        if (rect.top - firstLineTop > fontSize * .5) continue;
        line += text.data[i];
        if (/[a-zA-Z]/.test(text.data[i])) letters.push({left: rect.left - bounds.left, width: rect.width});
      }
    }
    const canvas = document.createElement('canvas');
    const resolution = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.ceil(width * resolution); canvas.height = Math.ceil(height * resolution);
    const ctx = canvas.getContext('2d', {willReadFrequently: true});
    ctx.scale(resolution, resolution);
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.letterSpacing = style.letterSpacing;
    ctx.textBaseline = 'alphabetic'; ctx.fillText(line, firstLeft, baseline);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const topAt = x => {
      const column = Math.max(0, Math.min(canvas.width - 1, Math.round(x * resolution)));
      for (let y = Math.max(0, Math.floor((baseline - fontSize) * resolution)); y < Math.min(canvas.height, baseline * resolution); y++) {
        if (pixels[(y * canvas.width + column) * 4 + 3] > 100) return y / resolution;
      }
    };
    for (const letter of letters) {
      const center = letter.left + letter.width / 2;
      const points = [];
      for (let x = letter.left + 1; x < letter.left + letter.width - 1; x += 1 / resolution) {
        const y = topAt(x); if (y !== undefined) points.push({x, y});
      }
      let best, score = Infinity;
      for (const left of points) for (const right of points) {
        const gap = right.x - left.x;
        if (gap < 2 * scale || gap > 12 * scale) continue;
        const candidate = Math.abs(gap - 8 * scale) + Math.abs((left.x + right.x) / 2 - center) * .4 + Math.abs(left.y - right.y) * 3;
        if (candidate < score) { score = candidate; best = [left, right]; }
      }
      if (!best && points.length) best = [points[0], points[0]];
      if (best) anchors.push({x: (best[0].x + best[1].x) / 2, y: (best[0].y + best[1].y) / 2, feet: best});
    }
    draw();
  }
  function limb(path, start, end, bend, thickness = 3.5) {
    const dx = end.x - start.x, dy = end.y - start.y;
    const length = Math.max(1, Math.hypot(dx, dy));
    const knee = { x: (start.x + end.x) / 2 - dy / length * bend,
      y: (start.y + end.y) / 2 + dx / length * bend };
    path.setAttribute('d', `M ${start.x} ${start.y} L ${knee.x} ${knee.y} L ${end.x} ${end.y}`);
    path.setAttribute('stroke-width', thickness);
  }
  // Sample the displayed SVG path, including its CSS animation and responsive scale.
  function groundY(x) {
    const matrix = ground?.getScreenCTM();
    const inverse = layer.getScreenCTM()?.inverse();
    if (!matrix || !inverse) return height;
    const transform = inverse.multiply(matrix);
    const pointAt = length => {
      const point = ground.getPointAtLength(length);
      return new DOMPoint(point.x, point.y).matrixTransform(transform);
    };
    let low = 0, high = ground.getTotalLength();
    for (let i = 0; i < 14; i++) {
      const middle = (low + high) / 2;
      if (pointAt(middle).x < x) low = middle; else high = middle;
    }
    return pointAt((low + high) / 2).y;
  }
  function draw() {
    const t = reduced.matches ? 0 : elapsed;
    // Slow patrol along the bottom with a diagonal quadruped gait.
    const travel = (Math.sin(t * 0.16 - 1.1) + 1) / 2;
    const facing = Math.cos(t * 0.16 - 1.1) >= 0 ? 1 : -1;
    const stride = t * 5;
    const dogX = mix(55, Math.max(55, width - 55), travel);
    const dogY = groundY(dogX);
    dog.setAttribute('transform', `translate(${dogX} ${dogY}) scale(${scale * facing} ${scale})`);
    dogHead.setAttribute('transform', `rotate(${Math.sin(stride * .5) * 3} 23 -36)`);
    shadow.setAttribute('rx', String(33 + Math.sin(stride) * 2));
    [...farLegs, ...nearLegs].forEach((leg, i) => {
      const front = i % 2;
      const phase = stride + (front ^ (i > 1) ? Math.PI : 0);
      const hip = { x: front ? 16 : -18, y: -25 };
      // Während der Standphase (sin ≤ 0) bewegt sich der Fuß relativ zum Körper nach hinten.
      const footX = hip.x - Math.cos(phase) * 10;
      const foot = { x: footX, y: (groundY(dogX + footX * scale * facing) - dogY) / scale - 1.75 - Math.max(0, Math.sin(phase)) * 8 };
      limb(leg, hip, foot, front ? -7 : 7);
    });
    // A small quadcopter floats above the title, with four animated rotors.
    const ceiling = anchors.length ? Math.min(...anchors.map(p => p.y)) - 95 * scale : height * .13;
    const droneY = Math.max(30, Math.min(height * .17, ceiling)) + Math.sin(t * 1.5) * 5;
    const droneX = width * (.66 + .18 * Math.sin(t * .22));
    drone.setAttribute('transform', `translate(${droneX} ${droneY}) rotate(${Math.cos(t * .22) * 5}) scale(${scale})`);
    rotors.forEach((blade, i) => blade.setAttribute('transform', `scale(${reduced.matches ? 1 : .25 + .75 * Math.abs(Math.cos(t * 32 + i))} 1)`));

    if (anchors.length < 2) return;
    // Crouch → jump → land. All limbs stay in body-local coordinates so
    // even wide spaces between letters never stretch the robot's arms or legs.
    const count = anchors.length - 1;
    const phase = t / 1.35;
    const hop = Math.floor(phase) % (count * 2);
    const reverse = hop >= count;
    const index = reverse ? count * 2 - hop : hop;
    const a = anchors[index], b = anchors[index + (reverse ? -1 : 1)];
    const u = phase % 1;
    const flight = Math.max(0, Math.min(1, (u - .2) / .58));
    const inAir = u > .2 && u < .78;
    const arc = inAir ? Math.sin(flight * Math.PI) : 0;
    const crouch = u <= .2 ? Math.sin(u / .2 * Math.PI) : u >= .78 ? Math.sin((u - .78) / .22 * Math.PI) : 0;
    const jumpHeight = Math.min(55, 28 + Math.abs(b.x - a.x) * .3) * scale;
    const x = mix(a.x, b.x, smooth(flight));
    const y = mix(a.y, b.y, smooth(flight)) - 17 * scale - arc * jumpHeight + crouch * 5 * scale;
    climber.setAttribute('transform', `translate(${x} ${y}) scale(${reverse ? -scale : scale} ${scale})`);
    const feetY = 17 - arc * 11 - crouch * 5;
    const landing = flight < .5 ? a : b;
    const support = (side, tuckedX) => {
      const point = landing.feet[reverse ? 1 - side : side];
      return {
        x: mix((point.x - landing.x) / (reverse ? -scale : scale), tuckedX, arc),
        y: feetY + (1 - arc) * ((point.y - landing.y) / scale - 1.75),
      };
    };
    limb(backLeg, { x: -3, y: -5 }, support(0, -8), -5);
    limb(frontLeg, { x: 3, y: -5 }, support(1, 8), 5);
    const frontHand = { x: 12, y: -13 - arc * 20 };
    const backHand = { x: -12, y: -13 - arc * 16 };
    limb(frontArm, { x: 6, y: -23 }, frontHand, -4, 3);
    limb(backArm, { x: -6, y: -23 }, backHand, 4, 3);
    [frontHand, backHand].forEach((p, i) => { hands[i].setAttribute('cx', p.x); hands[i].setAttribute('cy', p.y); });
    torso.setAttribute('transform', `rotate(${arc * 7 + crouch * 8} 0 -5)`);
  }
  function frame(now) {
    if (!alive) return;
    if (previous !== undefined) elapsed += Math.min((now - previous) / 1000, .05);
    previous = now;
    draw();
    raf = requestAnimationFrame(frame);
  }
  function restart() {
    cancelAnimationFrame(raf); previous = undefined;
    draw();
    if (!document.hidden && !reduced.matches) raf = requestAnimationFrame(frame);
  }
  const observer = new ResizeObserver(measure);
  observer.observe(container); observer.observe(heading);
  document.addEventListener('visibilitychange', restart);
  reduced.addEventListener('change', restart);
  document.fonts.ready.then(() => { if (alive) measure(); });
  measure(); restart();
  return () => {
    alive = false; cancelAnimationFrame(raf); observer.disconnect();
    document.removeEventListener('visibilitychange', restart);
    reduced.removeEventListener('change', restart);
    layer.remove();
  };
}
