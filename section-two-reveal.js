(() => {
  const section = document.querySelector('.message-section');
  if (!section) return;

  const stages = [...section.querySelectorAll('[data-message-stage]')]
    .map(element => ({
      element,
      kind: element.dataset.messageKind,
      start: Number(element.dataset.start) || 0,
      end: Number(element.dataset.end) || 1,
      line: element.querySelector('.message-line'),
      lift: 0
    }));
  if (!stages.length) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let disposed = false;
  let resizeObserver;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const smoothstep = value => value * value * (3 - 2 * value);

  function measureLifts() {
    stages.forEach(stage => {
      if (!stage.line) return;
      const fontSize = Number.parseFloat(getComputedStyle(stage.line).fontSize) || 16;
      stage.lift = Math.min(14, fontSize * 0.14);
    });
  }

  function clearTimelineStyles() {
    section.classList.remove('message-reveal-ready');
    stages.forEach(({ element, line }) => {
      ['opacity', 'clip-path', 'transform', 'stroke-dashoffset'].forEach(property => {
        element.style.removeProperty(property);
      });
      line?.style.removeProperty('transform');
    });
  }

  function render() {
    frame = 0;
    if (disposed) return;
    if (reducedMotion.matches) {
      clearTimelineStyles();
      return;
    }

    section.classList.add('message-reveal-ready');
    const bounds = section.getBoundingClientRect();
    const progress = clamp((window.innerHeight - bounds.top) / Math.max(1, window.innerHeight), 0, 1);

    stages.forEach(({ element, kind, start, end, line, lift: maxLift }) => {
      const safeEnd = Math.max(start + 0.001, end);
      const amount = smoothstep(clamp((progress - start) / (safeEnd - start), 0, 1));
      const remaining = 1 - amount;
      element.style.opacity = amount.toFixed(3);

      if (kind === 'mask') {
        const breathingRoom = amount * 12;
        const topInset = remaining * 100 - breathingRoom;
        const bottomInset = -breathingRoom;
        element.style.clipPath = `inset(${topInset.toFixed(2)}% 0 ${bottomInset.toFixed(2)}% 0)`;
        if (line) {
          const lift = maxLift * remaining;
          line.style.transform = `translate3d(0,${lift.toFixed(2)}px,0)`;
        }
      } else if (kind === 'fade') {
        const lift = 12 * remaining;
        element.style.transform = `translate3d(0,${lift.toFixed(2)}px,0)`;
      } else if (kind === 'stroke') {
        element.style.strokeDashoffset = remaining.toFixed(3);
      }
    });
  }

  function schedule() {
    if (!disposed && !frame) frame = requestAnimationFrame(render);
  }

  function handleResize() {
    measureLifts();
    schedule();
  }

  function handlePageShow(event) {
    if (event.persisted) schedule();
  }

  function cleanup(event) {
    if (event.persisted) return;
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    resizeObserver?.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('pagehide', cleanup);
    window.removeEventListener('pageshow', handlePageShow);
    reducedMotion.removeEventListener?.('change', schedule);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('pagehide', cleanup);
  window.addEventListener('pageshow', handlePageShow);
  reducedMotion.addEventListener?.('change', schedule);
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(section);
  }
  measureLifts();
  document.fonts?.ready.then(handleResize);
  render();
})();
