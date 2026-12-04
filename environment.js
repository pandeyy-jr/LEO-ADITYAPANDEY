(() => {
  const sequence = document.querySelector('.hero-sequence');
  const frame = document.querySelector('.hero-frame');
  const clusters = [...document.querySelectorAll('.tech-cluster[data-float]')];
  if (!sequence || !frame || clusters.length !== 2) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const compactLayout = matchMedia('(max-width: 620px)');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const smoothstep = value => {
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  };
  const settings = clusters.map(element => ({
    element,
    entry: Math.sign(Number(element.dataset.entry) || 1),
    amplitude: Number(element.dataset.float) || 0,
    period: Number(element.dataset.period) || 7000,
    phase: Number(element.dataset.phase) || 0,
    depth: Number(element.dataset.depth) || 0,
    scrollX: Number(element.dataset.scrollX) || 0,
    scrollY: Number(element.dataset.scrollY) || 0,
    scrollRotate: Number(element.dataset.scrollRotate) || 0,
    opacity: Number(element.dataset.opacity) || 1
  }));

  let active = false;
  let frameId = 0;
  let entranceStart = null;
  let pointerClientX = -1;
  let pointerClientY = -1;

  const getScrollProgress = () => {
    const travel = Math.max(1, sequence.offsetHeight - window.innerHeight);
    return clamp(-sequence.getBoundingClientRect().top / travel, 0, 1);
  };

  const clearMotion = () => {
    settings.forEach(({ element }) => {
      ['--motion-x','--motion-y','--motion-rz','--motion-scale','--motion-opacity'].forEach(name => element.style.removeProperty(name));
    });
  };

  const render = now => {
    frameId = 0;
    if (!active || document.hidden) return;
    if (reducedMotion.matches) {
      clearMotion();
      return;
    }

    const progress = getScrollProgress();
    const rect = frame.getBoundingClientRect();
    const pointerX = pointerClientX < 0 ? 0 : clamp(((pointerClientX - rect.left) / rect.width - .5) * 2, -1, 1);
    const pointerY = pointerClientY < 0 ? 0 : clamp(((pointerClientY - rect.top) / rect.height - .5) * 2, -1, 1);
    const entrance = smoothstep((now - entranceStart) / 1250);
    const movementScale = compactLayout.matches ? .46 : 1;

    settings.forEach(item => {
      const wave = Math.sin((now / item.period) * Math.PI * 2 + item.phase);
      const x = item.entry * (1 - entrance) * 48 + pointerX * item.depth * (compactLayout.matches ? 6 : 14) + item.scrollX * progress * movementScale;
      const y = wave * item.amplitude + pointerY * item.depth * (compactLayout.matches ? 4 : 10) + item.scrollY * progress * movementScale;
      const rotation = wave * .55 + item.scrollRotate * progress * movementScale;
      item.element.style.setProperty('--motion-x', `${x.toFixed(2)}px`);
      item.element.style.setProperty('--motion-y', `${y.toFixed(2)}px`);
      item.element.style.setProperty('--motion-rz', `${rotation.toFixed(2)}deg`);
      item.element.style.setProperty('--motion-scale', (1 - progress * .025).toFixed(3));
      item.element.style.setProperty('--motion-opacity', (item.opacity * (.9 + entrance * .1) * (1 - progress * .035)).toFixed(3));
    });

    frameId = requestAnimationFrame(render);
  };

  const schedule = () => {
    if (active && !document.hidden && !frameId) frameId = requestAnimationFrame(render);
  };

  sequence.addEventListener('pointermove', event => {
    pointerClientX = event.clientX;
    pointerClientY = event.clientY;
    schedule();
  }, { passive: true });
  sequence.addEventListener('pointerleave', () => {
    pointerClientX = pointerClientY = -1;
    schedule();
  }, { passive: true });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    } else schedule();
  });
  reducedMotion.addEventListener?.('change', () => {
    if (reducedMotion.matches) clearMotion();
    else schedule();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) {
        if (entranceStart === null) entranceStart = performance.now();
        schedule();
      } else {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }, { rootMargin: '80px 0px', threshold: 0 });
    observer.observe(sequence);
  } else {
    active = true;
    entranceStart = performance.now();
    schedule();
  }
})();
