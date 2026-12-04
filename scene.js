(() => {
  const visual = document.querySelector('#hero-visual');
  const canvas = document.querySelector('#hero-canvas');
  const portrait = visual?.querySelector('.hero-portrait');
  const lion = visual?.querySelector('.hero-lion-back');
  const sequence = document.querySelector('.hero-sequence');
  if (!visual || !canvas || !portrait || !lion || !sequence) return;

  const context = canvas.getContext('2d', { alpha: true });
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!context || reducedMotion.matches) return;

  const makeLayer = () => {
    const surface = document.createElement('canvas');
    return { surface, context: surface.getContext('2d', { alpha: true }) };
  };
  const portraitLayer = makeLayer();
  const lionLayer = makeLayer();
  const pointerMask = makeLayer();
  const scrollMask = makeLayer();
  const combinedMask = makeLayer();
  let width = 1;
  let height = 1;
  let dpr = 1;
  let active = true;
  let frame = 0;
  let scrollFrame = 0;
  let trailFramesRemaining = 0;
  let lastPointer = null;
  let lastScrollProgress = -1;

  const clear = layer => layer.context.clearRect(0, 0, width, height);
  const setLayerSize = layer => {
    layer.surface.width = Math.round(width * dpr);
    layer.surface.height = Math.round(height * dpr);
    layer.context.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  function resize() {
    width = Math.max(1, visual.clientWidth);
    height = Math.max(1, visual.clientHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    [portraitLayer, lionLayer, pointerMask, scrollMask, combinedMask].forEach(setLayerSize);
    lastScrollProgress = -1;
    updateScrollMask(readScrollProgress());
    render();
  }

  function drawFitted(target, image, fit, positionY = 1, offsetY = 0) {
    const imageWidth = image.naturalWidth || image.width;
    const imageHeight = image.naturalHeight || image.height;
    if (!imageWidth || !imageHeight) return;
    const scale = fit === 'cover'
      ? Math.max(width / imageWidth, height / imageHeight)
      : Math.min(width / imageWidth, height / imageHeight);
    const drawWidth = imageWidth * scale;
    const drawHeight = imageHeight * scale;
    const x = (width - drawWidth) / 2;
    const y = (height - drawHeight) * positionY + offsetY;
    target.drawImage(image, x, y, drawWidth, drawHeight);
  }

  function stamp(target, x, y, radius, seed = 0, strength = 1) {
    const rx = radius * (0.88 + Math.sin(seed * 2.1) * 0.13);
    const ry = radius * (0.67 + Math.cos(seed * 1.7) * 0.16);
    target.save();
    target.globalAlpha = strength;
    target.translate(x, y);
    target.rotate(Math.sin(seed * 1.3) * 0.24);
    const gradient = target.createRadialGradient(0, 0, radius * 0.03, 0, 0, radius);
    gradient.addColorStop(0, 'rgba(255,255,255,.98)');
    gradient.addColorStop(0.46, 'rgba(255,255,255,.86)');
    gradient.addColorStop(0.73, 'rgba(255,255,255,.42)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    target.fillStyle = gradient;
    target.beginPath();
    target.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    target.fill();
    target.restore();
  }

  function paintStroke(target, from, to, radius, strength = 1) {
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const spacing = Math.max(5, radius * 0.18);
    const steps = Math.max(1, Math.ceil(distance / spacing));
    for (let step = 0; step <= steps; step += 1) {
      const t = step / steps;
      const x = from.x + (to.x - from.x) * t;
      const y = from.y + (to.y - from.y) * t;
      const wave = Math.sin((t * 7 + x * 0.018) * Math.PI) * radius * 0.055;
      stamp(target, x, y + wave, radius * (0.94 + Math.sin(t * 17) * 0.05), t * 13 + x, strength);
      if (step % 2 === 0) {
        stamp(target, x + Math.cos(t * 9) * radius * 0.18, y - radius * 0.19 + wave, radius * 0.55, t * 23 + y, strength * 0.68);
      }
    }
  }

  function readScrollProgress() {
    const bounds = sequence.getBoundingClientRect();
    const travel = Math.max(1, sequence.offsetHeight - window.innerHeight);
    return Math.max(0, Math.min(1, -bounds.top / travel));
  }

  function updateScrollMask(progress) {
    if (Math.abs(progress - lastScrollProgress) < 0.002) return;
    lastScrollProgress = progress;
    clear(scrollMask);
    const reveal = Math.max(0, Math.min(1, (progress - 0.04) / 0.62));
    if (!reveal) return;

    // An image-only liquid mask expands from the portrait's face; no colored lens or overlay is drawn.
    const centerX = width * 0.5;
    const centerY = height * 0.43;
    const farthest = Math.hypot(width * 0.5, Math.max(centerY, height - centerY));
    const radiusX = farthest * 1.13 * reveal;
    const radiusY = farthest * 0.88 * reveal;
    const points = 112;
    const target = scrollMask.context;
    target.save();
    target.filter = `blur(${Math.max(8, Math.min(width, height) * 0.018)}px)`;
    target.fillStyle = 'rgba(255,255,255,.98)';
    target.beginPath();
    for (let index = 0; index <= points; index += 1) {
      const angle = (index / points) * Math.PI * 2;
      const swell = 1
        + Math.sin(angle * 3 + reveal * 2.4) * 0.075
        + Math.sin(angle * 6 - reveal * 3.2) * 0.036
        + Math.cos(angle * 11 + reveal * 4.1) * 0.016;
      const x = centerX + Math.cos(angle) * radiusX * swell;
      const y = centerY + Math.sin(angle) * radiusY * swell;
      if (index === 0) target.moveTo(x, y);
      else target.lineTo(x, y);
    }
    target.closePath();
    target.fill();
    target.restore();
  }

  function render() {
    if (!portrait.complete || !lion.complete || !portrait.naturalWidth || !lion.naturalWidth) return;
    const mobile = matchMedia('(max-width: 620px)').matches;

    clear(portraitLayer);
    drawFitted(portraitLayer.context, portrait, mobile ? 'cover' : 'contain', mobile ? 0.1 : 1);
    clear(lionLayer);
    drawFitted(lionLayer.context, lion, mobile ? 'cover' : 'contain', mobile ? 0.5 : 1, mobile ? 0 : -height * 0.055);

    clear(combinedMask);
    combinedMask.context.drawImage(scrollMask.surface, 0, 0, width, height);
    combinedMask.context.drawImage(pointerMask.surface, 0, 0, width, height);

    lionLayer.context.globalCompositeOperation = 'destination-in';
    lionLayer.context.drawImage(combinedMask.surface, 0, 0, width, height);
    lionLayer.context.globalCompositeOperation = 'source-over';
    portraitLayer.context.globalCompositeOperation = 'destination-out';
    portraitLayer.context.drawImage(combinedMask.surface, 0, 0, width, height);
    portraitLayer.context.globalCompositeOperation = 'source-over';

    context.clearRect(0, 0, width, height);
    context.drawImage(lionLayer.surface, 0, 0, width, height);
    context.drawImage(portraitLayer.surface, 0, 0, width, height);
    visual.classList.add('has-canvas-reveal');
  }

  function fadePointerTrail() {
    const target = pointerMask.context;
    target.globalCompositeOperation = 'destination-out';
    target.fillStyle = 'rgba(0,0,0,.018)';
    target.fillRect(0, 0, width, height);
    target.globalCompositeOperation = 'source-over';
  }

  function animateTrail() {
    frame = 0;
    if (!active || document.hidden || trailFramesRemaining <= 0) return;
    trailFramesRemaining -= 1;
    fadePointerTrail();
    render();
    frame = requestAnimationFrame(animateTrail);
  }

  function scheduleTrail() {
    if (!frame && active && !document.hidden) frame = requestAnimationFrame(animateTrail);
  }

  visual.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const bounds = visual.getBoundingClientRect();
    const next = {
      x: (event.clientX - bounds.left) * width / Math.max(1, bounds.width),
      y: (event.clientY - bounds.top) * height / Math.max(1, bounds.height)
    };
    const radius = Math.max(42, Math.min(104, Math.min(width, height) * 0.105));
    if (lastPointer) paintStroke(pointerMask.context, lastPointer, next, radius, 0.96);
    else stamp(pointerMask.context, next.x, next.y, radius, next.x, 0.96);
    lastPointer = next;
    trailFramesRemaining = 240;
    scheduleTrail();
  }, { passive: true });
  visual.addEventListener('pointerleave', () => { lastPointer = null; }, { passive: true });

  function updateOnScroll() {
    const progress = readScrollProgress();
    if (Math.abs(progress - lastScrollProgress) < 0.002) return;
    updateScrollMask(progress);
    render();
  }
  function queueScrollUpdate() {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      updateOnScroll();
    });
  }
  window.addEventListener('scroll', queueScrollUpdate, { passive: true });
  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(visual);
  } else {
    window.addEventListener('resize', resize, { passive: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else {
      updateOnScroll();
      scheduleTrail();
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      active = entries[0]?.isIntersecting ?? true;
      if (active) {
        updateOnScroll();
        scheduleTrail();
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { threshold: 0.01 });
    observer.observe(sequence);
  }

  const ready = () => {
    if (portrait.complete && lion.complete && portrait.naturalWidth && lion.naturalWidth) {
      resize();
      updateOnScroll();
      render();
    }
  };
  [portrait, lion].forEach(image => {
    if (!image.complete) {
      image.addEventListener('load', ready, { once: true });
      image.addEventListener('error', () => visual.classList.remove('has-canvas-reveal'), { once: true });
    }
  });
  ready();
})();
