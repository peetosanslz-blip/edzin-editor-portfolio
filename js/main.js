import { TextScramble } from "./scramble.js";
import { initReveal } from "./reveal.js";
import { initI18n } from "./i18n.js";
import { initPortfolio, openVideo } from "./portfolio.js";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const animOK = !reduced && typeof window.gsap !== "undefined";

if (animOK) document.documentElement.classList.add("js-anim");

/* ---- lenis (scroll suave) ---- */
let lenis = null;
if (!reduced && typeof window.Lenis !== "undefined") {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}
const getLenis = () => lenis;

/* ---- âncoras ---- */
function closeMobileNav() {
  document.body.classList.remove("nav-open");
  document.querySelector(".nav-toggle")?.setAttribute("aria-expanded", "false");
}

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    closeMobileNav();
    if (lenis) lenis.scrollTo(target, { offset: -60, duration: 1.2 });
    else target.scrollIntoView();
  });
});

document.getElementById("to-top")?.addEventListener("click", () => {
  if (lenis) lenis.scrollTo(0, { duration: 1.2 });
  else window.scrollTo(0, 0);
});

/* ---- menu mobile ---- */
const navToggle = document.querySelector(".nav-toggle");
navToggle?.addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

/* ---- header + parallax do hero ---- */
const header = document.querySelector(".site-header");
const heroInner = document.querySelector(".hero__inner");

function onScroll(scroll) {
  header.classList.toggle("is-scrolled", scroll > 24);
  if (!reduced && heroInner) {
    const progress = Math.min(scroll / window.innerHeight, 1);
    heroInner.style.transform = `translateY(${scroll * 0.12}px)`;
    heroInner.style.opacity = String(1 - progress * 0.65);
  }
}

if (lenis) lenis.on("scroll", ({ scroll }) => onScroll(scroll));
else window.addEventListener("scroll", () => onScroll(window.scrollY), { passive: true });

/* ---- scramble da marca ---- */
const brandEl = document.querySelector("[data-scramble]");
if (brandEl) {
  const fx = new TextScramble(brandEl);
  const original = brandEl.textContent;
  const run = () => { if (!reduced) fx.setText(original); };
  setTimeout(run, 700);
  brandEl.closest("a").addEventListener("mouseenter", run);
}

/* ---- intro do hero (gsap) — dispara quando o loader sai ---- */
let startHeroIntro = () => {};
if (animOK) {
  gsap.set(".hero-kicker, .hero-tagline, .hero-cta, .hero__meta, .hero__scroll, .hero-reel, .hero-mascot", {
    autoAlpha: 0,
    y: 26,
  });
  startHeroIntro = () => {
    gsap
      .timeline({ defaults: { ease: "expo.out" } })
      .to(".hero .line", { yPercent: 0, y: 0, duration: 1.25, stagger: 0.14 }, 0.15)
      .to(".hero-kicker", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.55)
      .to(".hero-tagline", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.7)
      .to(".hero-cta", { autoAlpha: 1, y: 0, duration: 0.7 }, 0.85)
      .to(".hero__meta, .hero__scroll", { autoAlpha: 1, y: 0, duration: 0.7 }, 1)
      .to(".hero-reel", { autoAlpha: 1, y: 0, duration: 0.9 }, 1.15)
      .to(".hero-mascot", { autoAlpha: 1, duration: 0.9, ease: "power2.out" }, 1.25);
  };
}

/* ---- tela de carregamento ---- */
const loader = document.getElementById("loader");
const loaderText = document.getElementById("loader-text");

if (loader && loaderText) {
  const langNow = localStorage.getItem("edzin-lang") || "pt";
  const phrases = {
    pt: ["Abrindo a porta...", "Descendo o porão...", "Ligando a luz..."],
    en: ["Opening the door...", "Heading down to the basement...", "Turning on the light..."],
  };
  const list = phrases[langNow] || phrases.pt;
  let pi = 0;
  loaderText.textContent = list[0];
  const cycle = setInterval(() => {
    pi = (pi + 1) % list.length;
    loaderText.style.opacity = "0";
    setTimeout(() => {
      loaderText.textContent = list[pi];
      loaderText.style.opacity = "1";
    }, 220);
  }, 950);

  const minTime = new Promise((r) => setTimeout(r, reduced ? 700 : 2600));
  const loaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((r) => window.addEventListener("load", r, { once: true }));

  Promise.all([minTime, loaded]).then(() => {
    clearInterval(cycle);
    loader.classList.add("is-done");
    startHeroIntro();
    setTimeout(() => loader.remove(), 650);
  });
} else {
  startHeroIntro();
}

/* ---- reel do hero ---- */
const heroReel = document.getElementById("hero-reel");
heroReel?.addEventListener("click", () => openVideo(heroReel.dataset.yt));

/* ---- discord: copiar usuário ---- */
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const handle = btn.querySelector(".social__handle");
    if (!handle) return;
    const original = handle.dataset.original || handle.textContent;
    handle.dataset.original = original;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = btn.dataset.copy;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      tmp.remove();
    }
    const { t } = await import("./i18n.js");
    handle.textContent = t("social.copied");
    btn.classList.add("is-copied");
    setTimeout(() => {
      handle.textContent = original;
      btn.classList.remove("is-copied");
    }, 1600);
  });
});

/* ---- init ---- */
document.getElementById("year").textContent = new Date().getFullYear();

initI18n().then(() => initPortfolio(getLenis));
initReveal(document);
