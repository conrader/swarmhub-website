(() => {
  const hero = document.querySelector('.hero');
  const agents = [...document.querySelectorAll('.hero-gaze')];
  if (!hero || !agents.length) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const travel = { white: 9, blue: 7, orange: 6, green: 4 };
  let visible = true;
  let pointer = null;
  let frame = 0;

  function update() {
    frame = 0;
    if (reduce.matches || !fine.matches || !visible || document.hidden || !pointer) {
      agents.forEach(eyes => { eyes.style.transform = 'translate(0px, 0px)'; });
      return;
    }
    agents.forEach(eyes => {
      const face = eyes.closest('[class^="illustration-"]').getBoundingClientRect();
      const dx = pointer.x - (face.left + face.width / 2);
      const dy = pointer.y - (face.top + face.height / 2);
      const distance = Math.hypot(dx, dy);
      const strength = Math.min(1, distance / 240);
      const amount = travel[eyes.dataset.gaze] * strength;
      const x = distance ? dx / distance * amount : 0;
      const y = distance ? dy / distance * amount * .65 : 0;
      eyes.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
    });
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function syncActivity() {
    hero.classList.toggle('hero-awake', visible && !document.hidden && !reduce.matches);
    schedule();
  }
  addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || !fine.matches || reduce.matches || !visible || document.hidden) return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  }, { passive: true });
  addEventListener('blur', () => { pointer = null; schedule(); });
  document.documentElement.addEventListener('pointerleave', () => { pointer = null; schedule(); });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  document.addEventListener('visibilitychange', syncActivity);
  reduce.addEventListener('change', syncActivity);
  fine.addEventListener('change', schedule);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    syncActivity();
  }).observe(hero);
  syncActivity();
})();
