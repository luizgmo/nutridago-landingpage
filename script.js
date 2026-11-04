// The main contact link works without JavaScript. Only the mobile shortcut needs it.
const heroCta = document.querySelector("#hero-cta");
const mobileContact = document.querySelector(".mobile-contact");
if (heroCta && mobileContact && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    // Show only after scrolling past the first CTA, never before reaching it.
    mobileContact.hidden =
      entry.isIntersecting || entry.boundingClientRect.bottom > 0;
  });
  observer.observe(heroCta);
}

// Optional analytics hook: no tracking service or cookies are loaded by this page.
// Listen for "whatsapp_click" or connect an existing dataLayer to measure intent.
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.addEventListener("click", () => {
    const detail = { placement: link.dataset.whatsapp };
    window.dispatchEvent(new CustomEvent("whatsapp_click", { detail }));
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: "whatsapp_click", ...detail });
    }
  });
});
