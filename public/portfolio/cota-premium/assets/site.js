// COTA premium concept. Every effect is a small, independent function.
// Scroll work uses IntersectionObserver (never scroll listeners); pointer work uses a
// critically damped spring (bounce 0) and only runs while it is still moving.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // The nav turns into a translucent material once the hero headline leaves the screen.
  function initNav() {
    const nav = $('#nav');
    const hero = $('.hero h1');
    new IntersectionObserver(([entry]) => {
      nav.dataset.state = entry.isIntersecting ? 'top' : 'scrolled';
    }).observe(hero);
  }

  // Elements fade up once, the first time they come into view.
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -12% 0px' });
    $$('[data-reveal]').forEach((el) => io.observe(el));
  }

  // The chapter in the middle of the screen decides how many layers the house shows.
  function initChapters() {
    const stage = $('#stage');
    const layers = $$('.layer', stage);
    const chapters = $$('.chapter');
    const hudN = $('#hud-n');
    const hudName = $('#hud-name');

    function show(step) {
      stage.dataset.step = step;
      layers.forEach((layer) => {
        const n = Number(layer.dataset.layer);
        layer.classList.toggle('is-on', n <= step);
        layer.classList.toggle('is-current', n === step);
      });
      chapters.forEach((chapter) => chapter.classList.toggle('is-active', Number(chapter.dataset.step) === step));
      hudN.textContent = String(step).padStart(2, '0');
      hudName.textContent = step ? $('h3', chapters[step - 1]).textContent : 'Terreno';
    }

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) show(Number(entry.target.dataset.step));
      }
    }, { rootMargin: '-48% 0px -48% 0px' });
    chapters.forEach((chapter) => io.observe(chapter));

    // Once the reader passes the last chapter, every layer returns to full strength.
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) stage.dataset.complete = '';
      else delete stage.dataset.complete;
    }).observe($('.chapters-end'));
  }

  // Exploded view: the hero house opens its layers while the pointer is over it.
  function initExplode() {
    if (reduced) return;
    const model = $('#hero-model');
    const svg = $('svg', model);
    const spring = { value: 0, velocity: 0, target: 0, stiffness: 170, damping: 26 }; // damping = 2√k → no bounce
    let frame = 0;
    let last = 0;

    function tick(now) {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const force = -spring.stiffness * (spring.value - spring.target) - spring.damping * spring.velocity;
      spring.velocity += force * dt;
      spring.value += spring.velocity * dt;
      svg.style.setProperty('--spread', spring.value.toFixed(4));
      const settled = Math.abs(spring.value - spring.target) < 0.001 && Math.abs(spring.velocity) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    function aim(target) {
      spring.target = target;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    if (finePointer) {
      svg.addEventListener('pointerenter', () => aim(1));
      svg.addEventListener('pointerleave', () => aim(0));
    } else {
      svg.addEventListener('click', () => aim(spring.target ? 0 : 1));
    }
  }

  // Section slider: the range input drives one CSS variable; a one-time nudge shows it can be dragged.
  function initViewer() {
    const viewer = $('#viewer');
    const range = $('.viewer-range', viewer);
    const stopNudge = () => viewer.classList.remove('nudge');
    range.addEventListener('input', () => {
      stopNudge();
      viewer.style.setProperty('--cut', `${range.value}%`);
    });
    viewer.addEventListener('animationend', stopNudge);
    if (reduced) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      viewer.classList.add('nudge');
      io.disconnect();
    }, { threshold: 0.6 });
    io.observe(viewer);
  }

  // The form has no backend: it opens the visitor's e-mail app with everything filled in.
  function initForm() {
    const form = $('#contact-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const projects = data.getAll('projetos').join(', ') || 'Ainda não sei';
      const body = [
        `Nome: ${data.get('nome')}`,
        `Telefone: ${data.get('telefone') || '-'}`,
        `Projetos: ${projects}`,
        '',
        data.get('mensagem') || '',
      ].join('\n');
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Novo projeto')}&body=${encodeURIComponent(body)}`;
      $('#form-note').textContent = 'Abrimos o seu e-mail com a mensagem pronta. É só enviar.';
    });
  }

  initNav();
  initReveal();
  initChapters();
  initExplode();
  initViewer();
  initForm();
})();
