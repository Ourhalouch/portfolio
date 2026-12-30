"use strict";

const root = document.documentElement;
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const hero = document.querySelector(".hero");
const themeButton = document.querySelector("#theme");
const menuButton = document.querySelector(".hamburger");
const navigation = document.querySelector("#navigation");

function setTheme(theme) {
  root.dataset.theme = theme;
  const light = theme === "light";
  const label = light ? "Activer le thème sombre" : "Activer le thème clair";
  themeButton.title = label;
  themeButton.setAttribute("aria-label", label);
  themeButton.querySelector("use").setAttribute("href", "assets/icons.svg#" + (light ? "moon" : "sun"));
  document.querySelector('meta[name="theme-color"]').content = light ? "#f7f9fc" : "#070b14";
}

let firstTheme = "dark";
try {
  if (localStorage.getItem("portfolio-theme") === "light") firstTheme = "light";
} catch { /* Le thème fonctionne aussi quand le stockage est bloqué. */ }
setTheme(firstTheme);
themeButton.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  try { localStorage.setItem("portfolio-theme", root.dataset.theme); } catch { /* Session seule. */ }
});

function closeMenu() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Ouvrir le menu");
}
menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
});
document.addEventListener("click", event => {
  if (!event.target.closest(".nav-shell") || event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia("(max-width: 800px)").addEventListener("change", closeMenu);

// Une seule mise à jour par image pour la progression, la navigation et la parallaxe.
const sections = [...document.querySelectorAll("main > section[id]")];
const navLinks = [...document.querySelectorAll("#navigation a, .nav-contact")];
const progress = document.querySelector("#progress");
const orbital = document.querySelector(".orbital");
const floatingTop = document.querySelector(".floating-top");
let scheduled = false;
let activeSection;
function syncScroll() {
  scheduled = false;
  const range = root.scrollHeight - innerHeight;
  const fraction = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
  progress.style.transform = "scaleX(" + fraction + ")";
  floatingTop.classList.toggle("visible", scrollY > innerHeight && range - scrollY > 100);
  const line = document.querySelector(".site-header").offsetHeight + Math.min(innerHeight * .23, 140);
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= line) active = section;
  }
  if (fraction >= .999) active = sections[sections.length - 1];
  if (active.id !== activeSection) {
    activeSection = active.id;
    for (const link of navLinks) {
      if (link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  if (!motion.matches && scrollY <= hero.offsetHeight) {
    orbital.style.setProperty("--parallax", Math.min(scrollY * .045, 14) + "px");
  }
}
function requestScrollUpdate() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(syncScroll);
  }
}
window.addEventListener("scroll", requestScrollUpdate, { passive: true });
new ResizeObserver(requestScrollUpdate).observe(document.body);
const reveals = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("entered");
      reveals.unobserve(entry.target);
    }
  }
});
document.querySelectorAll(".section").forEach(section => reveals.observe(section));

// Le réseau et le texte animé se mettent en veille dès que l’accueil sort de l’écran.
const specialties = ["Data Engineering", "Data Analysis", "Business Intelligence", "Artificial Intelligence", "Software Development"];
const specialty = document.querySelector("#specialty");
const canvas = document.querySelector("#network");
const context = canvas.getContext("2d");
const pointer = { x: -1000, y: -1000 };
let points = [];
let width = 0;
let height = 0;
let onScreen = false;
let frame = 0;
let lastPaint = 0;
let textTimer;
let specialtyIndex = 0;

function sizeNetwork() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const scale = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  const count = Math.min(58, Math.max(16, Math.round(width / 23)));
  points = Array.from({ length: count }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    vx: (Math.random() - .5) * 6, vy: (Math.random() - .5) * 6
  }));
  paint(0);
}
function paint(delta) {
  context.clearRect(0, 0, width, height);
  const color = root.dataset.theme === "light" ? "16,97,128" : "102,188,208";
  for (const point of points) {
    point.x = (point.x + point.vx * delta + width) % width;
    point.y = (point.y + point.vy * delta + height) % height;
  }
  function connect(a, b, reach, opacity) {
    const distance = Math.hypot(a.x - b.x, a.y - b.y);
    if (distance >= reach) return;
    context.strokeStyle = "rgba(" + color + "," + ((1 - distance / reach) * opacity) + ")";
    context.beginPath();
    context.moveTo(a.x, a.y);
    context.lineTo(b.x, b.y);
    context.stroke();
  }
  points.forEach((point, index) => {
    for (let j = index + 1; j < points.length; j++) connect(point, points[j], 142, .28);
    connect(point, pointer, 146, .56);
    context.fillStyle = "rgba(" + color + ",.46)";
    context.beginPath();
    context.arc(point.x, point.y, 1.3, 0, Math.PI * 2);
    context.fill();
  });
}
function animate(time) {
  if (time - lastPaint >= 45) {
    paint(Math.min(.1, (time - lastPaint) / 1000));
    lastPaint = time;
  }
  frame = requestAnimationFrame(animate);
}
function syncMotion() {
  cancelAnimationFrame(frame);
  clearInterval(textTimer);
  if (!onScreen || document.hidden || motion.matches) return;
  if (context) frame = requestAnimationFrame(animate);
  textTimer = setInterval(() => {
    specialtyIndex = (specialtyIndex + 1) % specialties.length;
    specialty.textContent = specialties[specialtyIndex];
    specialty.animate([{ opacity: 0, transform: "translateY(3px)" }, { opacity: 1, transform: "none" }], { duration: 280 });
  }, 3200);
}
if (context) {
  new ResizeObserver(sizeNetwork).observe(canvas);
  hero.addEventListener("pointermove", event => {
    if (motion.matches || event.pointerType !== "mouse") return;
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
  });
  hero.addEventListener("pointerleave", () => { pointer.x = pointer.y = -1000; });
}
new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; syncMotion(); }).observe(hero);
motion.addEventListener("change", syncMotion);
document.addEventListener("visibilitychange", syncMotion);

// La carte contient le texte de sa fiche. Le dialogue reprend ce contenu à l’ouverture.
const projects = [...document.querySelectorAll(".project")];
const filters = [...document.querySelectorAll("[data-filter]")];
const countLabel = document.querySelector("#project-count");
function filterProjects(value) {
  let count = 0;
  for (const card of projects) {
    card.hidden = value !== "Tous" && card.dataset.category !== value;
    if (!card.hidden) count++;
  }
  for (const button of filters) button.setAttribute("aria-pressed", String(button.dataset.filter === value));
  countLabel.textContent = String(count).padStart(2, "0") + (count === 1 ? " projet" : " projets");
}
filters.forEach(button => button.addEventListener("click", () => filterProjects(button.dataset.filter)));
filterProjects("Tous");

const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
for (const card of projects) {
  card.querySelector(".detail").addEventListener("click", () => {
    const body = document.createElement("div");
    body.className = "dialog-body";
    const title = document.createElement("h2");
    title.id = "dialog-title";
    title.textContent = card.querySelector("h3").textContent;
    const fiche = card.querySelector(".project-detail");
    body.append(card.querySelector(".category").cloneNode(true), title, fiche.content.cloneNode(true));

    // L’illustration en tête de fiche et la capture réelle sont deux ressources distinctes.
    if (fiche.dataset.screenshot) {
      const capture = document.createElement("img");
      capture.className = "project-screenshot";
      capture.src = fiche.dataset.screenshot;
      capture.alt = fiche.dataset.screenshotAlt || "Capture d’écran du projet " + title.textContent;
      body.append(capture);
    }
    if (fiche.dataset.github) {
      const depot = document.createElement("a");
      depot.className = "hero-contact";
      depot.href = fiche.dataset.github;
      depot.textContent = "Voir le dépôt GitHub";
      depot.target = "_blank";
      depot.rel = "noopener";
      body.append(depot);
    }
    body.append(card.querySelector(".tags").cloneNode(true));
    dialogContent.replaceChildren(card.querySelector(".illustration img").cloneNode(), body);
    dialog.showModal();
  });
  card.addEventListener("pointermove", event => {
    if (motion.matches || !finePointer.matches) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--tilt-x", (0.5 - (event.clientY - box.top) / box.height) * 3 + "deg");
    card.style.setProperty("--tilt-y", ((event.clientX - box.left) / box.width - 0.5) * 3 + "deg");
  });
  card.addEventListener("pointerleave", () => {
    card.style.removeProperty("--tilt-x");
    card.style.removeProperty("--tilt-y");
  });
}
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});

const emailLink = document.querySelector('a[href^="mailto:"]');
document.querySelector("#copy").addEventListener("click", async () => {
  const feedback = document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(emailLink.textContent.trim());
    feedback.textContent = "Adresse email copiée.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(emailLink);
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = "Adresse sélectionnée. Utilisez la commande Copier de votre appareil.";
  }
});

// Le navigateur ouvre un brouillon WhatsApp. Le visiteur valide l’envoi dans WhatsApp.
const form = document.querySelector("#contact-form");
for (const field of form.querySelectorAll("input, textarea")) {
  field.addEventListener("input", () => field.setCustomValidity(""));
}
form.addEventListener("submit", event => {
  for (const field of form.querySelectorAll("input, textarea")) {
    field.setCustomValidity(field.value.trim() ? "" : "Veuillez remplir ce champ.");
  }
  if (!form.reportValidity()) event.preventDefault();
});
form.addEventListener("formdata", event => {
  const data = event.formData;
  const message = "Bonjour Mustapha,\n\n" + data.get("text").trim() +
    "\n\n" + data.get("name").trim() + "\n" + data.get("email").trim();
  data.delete("name");
  data.delete("email");
  data.set("text", message);
});
