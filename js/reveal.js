const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let io = null;

function getObserver() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
  }
  return io;
}

export function initReveal(root = document) {
  const els = root.querySelectorAll("[data-reveal]:not(.is-visible)");
  if (reduced) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = getObserver();
  els.forEach((el) => observer.observe(el));
}
