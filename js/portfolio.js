import { initReveal } from "./reveal.js";
import { currentLang, t } from "./i18n.js";

let projects = [];
let grid = null;
let lightbox = null;
let frame = null;
let getLenis = () => null;

export async function initPortfolio(lenisGetter) {
  getLenis = lenisGetter || getLenis;
  grid = document.getElementById("portfolio-grid");
  lightbox = document.getElementById("lightbox");
  frame = lightbox.querySelector(".lightbox__frame");

  try {
    const res = await fetch("data/projects.json");
    projects = await res.json();
  } catch {
    projects = [];
  }

  render("all");

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      render(btn.dataset.filter);
    });
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  document.addEventListener("langchange", () => {
    const active = document.querySelector("[data-filter].is-active");
    render(active ? active.dataset.filter : "all");
  });
}

function cardHTML(p, index) {
  const lang = currentLang();
  const desc = p.descricao?.[lang] ?? p.descricao?.en ?? "";
  const num = String(index + 1).padStart(2, "0");
  const progress = [38, 62, 45, 71, 54, 30][index % 6];
  return `
    <article class="card" data-reveal style="transition-delay:${(index % 3) * 90}ms"
             data-yt="${p.youtubeId}" data-testid="card-${p.id}" tabindex="0" role="button"
             aria-label="${p.titulo} — ${t("card.play.aria")}">
      <div class="card__thumb">
        <img src="https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg" alt="${p.titulo}" loading="lazy" decoding="async">
        <span class="card__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </span>
      </div>
      <div class="card__chrome" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        <span class="chrome-track"><i style="width:${progress}%"></i></span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><line x1="12" y1="7.5" x2="12" y2="7.51"/></svg>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
      </div>
      <div class="card__meta">
        <span class="card__index">${num}</span>
        <h3 class="card__title">${p.titulo}</h3>
        <span class="card__cat">${p.categoria}</span>
      </div>
      <p class="card__desc">${desc}</p>
    </article>`;
}

function render(filter) {
  const list = projects.filter((p) => filter === "all" || p.categoria === filter);
  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<p class="grid__empty">${t("works.empty")}</p>`;

  grid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => openVideo(card.dataset.yt));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openVideo(card.dataset.yt);
      }
    });
  });

  initReveal(grid);
}

export function openVideo(youtubeId) {
  frame.innerHTML = `<iframe
    src="https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0"
    title="YouTube video player"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen></iframe>`;
  lightbox.hidden = false;
  requestAnimationFrame(() => lightbox.classList.add("is-open"));
  document.documentElement.style.overflow = "hidden";
  getLenis()?.stop();
}

function close() {
  if (lightbox.hidden) return;
  lightbox.classList.remove("is-open");
  document.documentElement.style.overflow = "";
  getLenis()?.start();
  setTimeout(() => {
    lightbox.hidden = true;
    frame.innerHTML = "";
  }, 300);
}
