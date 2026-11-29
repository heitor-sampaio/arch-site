// COTA "prancha" concept. Three small, independent behaviours.
// Scroll work uses IntersectionObserver only; every visual state lives in CSS, so the
// reduced-motion stylesheet can calm it down without touching this file.
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // The step crossing the middle of the screen decides what the pinned stage shows.
  // Classes are cumulative (is-1 … is-n), so scrolling back undoes the drawing in reverse.
  function initStory() {
    const stage = $('#stage');
    const steps = $$('.story-step');
    const captions = $$('.caption-text');
    const hint = $('#caption-hint');
    const last = steps.length;

    function show(step) {
      stage.dataset.step = step;
      for (let k = 1; k <= last; k += 1) stage.classList.toggle(`is-${k}`, k <= step);
      captions.forEach((caption) => caption.classList.toggle('is-current', Number(caption.dataset.step) === step));
      hint.textContent = step === last ? '[Clique num conflito]' : '[Role para continuar]';
      if (step < last) closeConflict();
    }

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) show(Number(entry.target.dataset.step));
      }
    }, { rootMargin: '-50% 0px -50% 0px' });
    steps.forEach((step) => io.observe(step));

    // Leaving the story upwards (e.g. a jump link) puts the stage back to its blank start.
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) show(0);
    }).observe($('.story'));
  }

  // Conflict markers: clicking one shows how it was solved in the caption card.
  const panel = () => $('#caption-conflict');

  function closeConflict() {
    panel().hidden = true;
    $$('.caption-text').forEach((caption) => { caption.hidden = false; });
    $$('.conflict').forEach((button) => button.setAttribute('aria-pressed', 'false'));
  }

  function initConflicts() {
    $$('.conflict').forEach((button) => {
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        $$('.conflict').forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
        $$('.caption-text').forEach((caption) => { caption.hidden = true; });
        $('#conflict-title').textContent = `${button.textContent}. ${button.dataset.title}`;
        $('#conflict-fix').textContent = button.dataset.fix;
        panel().hidden = false;
      });
    });
  }

  // The form has no backend: it opens the visitor's e-mail app with everything filled in.
  function initForm() {
    const form = $('#contact-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const body = [
        `Nome: ${data.get('nome')}`,
        `Telefone: ${data.get('telefone') || '-'}`,
        `Projetos: ${data.getAll('projetos').join(', ') || 'Ainda não sei'}`,
        '',
        data.get('mensagem') || '',
      ].join('\n');
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Novo projeto')}&body=${encodeURIComponent(body)}`;
      $('#form-note').textContent = 'Abrimos o seu e-mail com a mensagem pronta. É só enviar.';
    });
  }

  initStory();
  initConflicts();
  initForm();
})();
