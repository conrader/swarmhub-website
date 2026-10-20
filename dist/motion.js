(() => {
  const root = document.body;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gather = document.querySelector('.gather-section');
  const scene = document.querySelector('.assembly-scene');
  const nodes = [...document.querySelectorAll('.assembly-agent')];
  if (!window.ScrollCraft) return;
  // Pages without the assembly scene still use the engine's entry reveals.
  if (!gather || !scene) { window.ScrollCraft.mount(root); return; }

  // Reduced motion and compact screens get a shorter, complete scene.
  if (reduced) gather.dataset.scAct = 'flow';
  else if (innerWidth <= 480) gather.dataset.scSpan = '2.1';
  window.ScrollCraft.mount(root);
  nodes.forEach(node => { node.style.left = '0'; node.style.top = '0'; });

  let frame = 0;
  let width = scene.clientWidth;
  let height = scene.clientHeight;
  const clamp = x => Math.max(0, Math.min(1, x));
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };

  function render() {
    frame = 0;
    if (document.hidden) return;
    const p = reduced ? 1 : clamp(parseFloat(getComputedStyle(gather).getPropertyValue('--sc-p')) || 0);
    const dock = ease((p - .13) / .63);
    scene.style.setProperty('--dock-opacity', String(.13 + .87 * dock));
    scene.style.setProperty('--dock-scale', String(.94 + .06 * dock));
    const mobile = innerWidth <= 480;
    const spread = mobile ? Math.min(width * .205, 76) : Math.min(width * .14, 100);
    const start = mobile ? [[.17, .20], [.81, .23], [.82, .85], [.18, .80]] : [[.14, .32], [.77, .17], [.88, .77], [.30, .89]];
    const painted = [];
    nodes.forEach((node, index) => {
      const q = reduced ? 1 : ease((p - .04 - index * .025) / .78);
      const size = mobile ? 72 : 100;
      const x0 = width * start[index][0];
      const y0 = height * start[index][1];
      const x1 = width / 2 + (index - 1.5) * spread;
      const y1 = height * .52 - (mobile ? 20 : 30);
      const x = x0 + (x1 - x0) * q - size / 2;
      const y = y0 + (y1 - y0) * q - size / 2;
      const scale = 1 - q * .34;
      const rotate = reduced ? 0 : (1 - q) * [-12, 10, -8, 13][index];
      node.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`;
      painted.push(`${Math.round(x)},${Math.round(y)},${scale.toFixed(2)}`);
    });
    scene.dataset.scVerifyState = `${painted.join(';')};dock=${dock.toFixed(2)}`;
    scene.dataset.scVerifyHold = String(reduced || p >= .93);
  }
  function schedule() {
    if (frame || document.hidden) return;
    // Read after the engine has updated its shared progress for this scroll.
    frame = requestAnimationFrame(() => { frame = requestAnimationFrame(render); });
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', () => { width = scene.clientWidth; height = scene.clientHeight; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(schedule).observe(gather);
  schedule();
})();
