// The page works without JavaScript. This file only adds small extras.

// Old section links now live on their own page.
const moved = { "#consulta": "/como-funciona/#etapas", "#duvidas": "/como-funciona/#duvidas" };
if (location.pathname === "/" && moved[location.hash]) location.replace(moved[location.hash]);

// Banners below the screen slide the last few pixels into place as they appear.
// They stay fully opaque, so a banner is never hidden.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove("abaixo");
      observer.unobserve(entry.target);
    });
  });
  document.querySelectorAll(".banner").forEach((banner) => {
    if (banner.getBoundingClientRect().top < innerHeight) return;
    banner.classList.add("abaixo");
    observer.observe(banner);
  });
}

// Optional analytics hook: no tracking service or cookies are loaded by this page.
// Listen for "whatsapp_click" or connect an existing dataLayer to measure intent.
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.addEventListener("click", () => {
    const { whatsapp: placement, modalidade: modality, intencao: intent } = link.dataset;
    const detail = { placement, modality, intent };
    window.dispatchEvent(new CustomEvent("whatsapp_click", { detail }));
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: "whatsapp_click", ...detail });
    }
  });
});
