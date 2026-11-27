let dict = {};
let lang = "pt";

export const currentLang = () => lang;

export const t = (key) => dict[lang]?.[key] ?? dict.en?.[key] ?? key;

export async function initI18n() {
  try {
    const res = await fetch("data/i18n.json");
    dict = await res.json();
  } catch {
    dict = {};
  }
  lang = localStorage.getItem("edzin-lang") || "pt";
  applyLang(lang);

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      localStorage.setItem("edzin-lang", lang);
      applyLang(lang);
      document.dispatchEvent(new CustomEvent("langchange"));
    });
  });
}

function applyLang(l) {
  document.documentElement.lang = l === "pt" ? "pt-BR" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = t(el.dataset.i18n);
    if (value) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(",").forEach((pair) => {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      const value = t(key);
      if (attr && value) el.setAttribute(attr, value);
    });
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === l);
  });

  const title = t("meta.title");
  if (title && title !== "meta.title") document.title = title;
}
