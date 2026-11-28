const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Régua do topo: mostra quanto da página já foi rolado */
function initRuler() {
  const fill = document.getElementById("ruler-fill");
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    fill.style.width = `${(scrollY / max) * 100}%`;
  };
  addEventListener("scroll", update, { passive: true });
  update();
}

/* Elementos .reveal aparecem quando entram na tela */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* Hero: a planta se desenha e o cursor vira mira de CAD com coordenadas em metros */
function initHeroPlan() {
  requestAnimationFrame(() => document.getElementById("plan").classList.add("is-drawn"));

  const sheet = document.getElementById("sheet");
  const plan = document.getElementById("plan");
  const readout = document.getElementById("readout");
  const lineX = document.getElementById("cx");
  const lineY = document.getElementById("cy");
  const PLAN_ORIGIN = { x: 60, y: 50 };
  const UNITS_PER_METER = 50;
  const format = (n) => n.toFixed(2).replace(".", ",");

  sheet.addEventListener("pointermove", (event) => {
    const box = lineX.parentElement.getBoundingClientRect();
    lineX.style.left = `${event.clientX - box.left}px`;
    lineY.style.top = `${event.clientY - box.top}px`;

    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(plan.getScreenCTM().inverse());
    const x = (point.x - PLAN_ORIGIN.x) / UNITS_PER_METER;
    const y = (point.y - PLAN_ORIGIN.y) / UNITS_PER_METER;
    readout.textContent = `X ${format(x)} · Y ${format(y)}`;
  });
}

/* Corte AA: liga e desliga as camadas e demonstra a compatibilização */
function initLayers() {
  const cad = document.getElementById("cad");
  const buttons = [...cad.querySelectorAll(".layer-btn")];
  const counter = document.getElementById("layer-count");
  const message = document.getElementById("clash-msg");
  const clashButton = document.getElementById("clash-btn");
  let userTookControl = false;

  const layerGroup = (name) => cad.querySelector(`.layer[data-layer="${name}"]`);
  const isOn = (name) => layerGroup(name).classList.contains("on");

  function refreshStatus() {
    const active = buttons.filter((b) => b.getAttribute("aria-pressed") === "true").length;
    counter.textContent = `${active}/${buttons.length}`;

    const clashVisible = isOn("est") && isOn("hid");
    cad.dataset.clashVisible = clashVisible;
    if (!clashVisible) {
      message.textContent = "Ligue Estrutural e Hidrossanitário para cruzar os projetos";
    } else if (cad.dataset.state === "clash") {
      message.textContent = "1 interferência encontrada: tubo de esgoto atravessando a viga V2";
    } else {
      message.textContent = "0 interferências: esgoto desviado para o shaft, viga intacta";
    }
  }

  function setLayer(name, on) {
    layerGroup(name).classList.toggle("on", on);
    cad.querySelector(`.layer-btn[data-layer="${name}"]`).setAttribute("aria-pressed", on);
    refreshStatus();
  }

  buttons.forEach((button) => button.addEventListener("click", () => {
    userTookControl = true;
    setLayer(button.dataset.layer, button.getAttribute("aria-pressed") !== "true");
  }));
  document.getElementById("all-on").addEventListener("click", () => {
    userTookControl = true;
    buttons.forEach((b) => setLayer(b.dataset.layer, true));
  });
  document.getElementById("all-off").addEventListener("click", () => {
    userTookControl = true;
    buttons.forEach((b) => setLayer(b.dataset.layer, b.dataset.layer === "arq"));
  });

  clashButton.addEventListener("click", () => {
    userTookControl = true;
    const resolve = cad.dataset.state === "clash";
    cad.dataset.state = resolve ? "ok" : "clash";
    clashButton.textContent = resolve ? "Ver sem compatibilizar" : "Compatibilizar";
    document.getElementById("clash-label").textContent = resolve
      ? "SHAFT ✓"
      : "ESG Ø100 × V2";
    if (resolve && !(isOn("est") && isOn("hid"))) {
      setLayer("est", true);
      setLayer("hid", true);
    }
    refreshStatus();
  });

  /* Na primeira vez que o corte aparece, liga as camadas uma a uma */
  const autoplay = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    autoplay.disconnect();
    const sequence = buttons.map((b) => b.dataset.layer).filter((name) => name !== "arq");
    sequence.forEach((name, i) => setTimeout(() => {
      if (!userTookControl) setLayer(name, true);
    }, reducedMotion ? 0 : 500 + i * 650));
  }, { threshold: 0.4 });
  autoplay.observe(cad);

  refreshStatus();
}

/* Método: a linha de cota se preenche conforme a rolagem */
function initSteps() {
  const steps = document.getElementById("steps");
  const progress = document.getElementById("steps-progress");
  const update = () => {
    const box = steps.getBoundingClientRect();
    const passed = Math.min(Math.max(innerHeight * 0.6 - box.top, 0), box.height - 16);
    progress.style.height = `${passed}px`;
  };
  addEventListener("scroll", update, { passive: true });
  update();
}

/* Formulário: monta um e-mail com o pedido de proposta */
function initForm() {
  const form = document.getElementById("form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const projects = data.getAll("projeto").join(", ") || "a definir";
    const body = [
      `Nome: ${data.get("nome")}`,
      `Telefone: ${data.get("telefone")}`,
      `Projetos: ${projects}`,
      `Área aproximada: ${data.get("area")} m²`,
      `Local da obra: ${data.get("local")}`,
      "",
      data.get("mensagem"),
    ].join("\n");
    const subject = `Pedido de proposta — ${data.get("nome") || "site"}`;
    location.href = `mailto:atendimento@reiengenhariaearquitetura.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* Contato: chega de uma página de disciplina com ?projeto=Nome e já marca a opção */
function initPrefill() {
  const wanted = new URLSearchParams(location.search).get("projeto");
  if (!wanted) return;
  const box = document.querySelector(`#form input[name="projeto"][value="${CSS.escape(wanted)}"]`);
  if (box) box.checked = true;
}

/* Fotos: se uma imagem não carregar, mostra um quadro no lugar do ícone quebrado */
function initPhotos() {
  document.querySelectorAll(".photo img, .tile img").forEach((img) => {
    const markMissing = () => img.closest(".photo, .tile").classList.add("is-missing");
    if (img.complete && img.naturalWidth === 0) markMissing();
    img.addEventListener("error", markMissing);
  });
}

/* Galeria: clicar na foto abre a imagem ampliada; fecha com o botão, Esc ou clique fora */
function initLightbox() {
  const dialog = document.getElementById("lightbox");
  const big = dialog.querySelector("img");
  document.querySelectorAll(".zoom").forEach((button) => button.addEventListener("click", () => {
    const img = button.querySelector("img");
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    dialog.showModal();
  }));
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
}

/* Cada página inicia só o que existe nela */
const features = {
  "ruler-fill": initRuler,
  "plan": initHeroPlan,
  "cad": initLayers,
  "steps": initSteps,
  "form": () => { initForm(); initPrefill(); },
  "lightbox": initLightbox,
};
Object.entries(features).forEach(([id, init]) => { if (document.getElementById(id)) init(); });
document.getElementById("year").textContent = new Date().getFullYear();
initReveal();
initPhotos();
