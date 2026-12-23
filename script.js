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

// Scroll motion: cards rise into place and the big name drifts behind the photo.
// Without JavaScript, or with reduced motion, everything is simply visible.
const cards = [...document.querySelectorAll(".card")];
if (cards.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 4);
  const spring = (x) => {
    const t = clamp(x) - 1;
    return 1 + 2.35 * t ** 3 + 1.35 * t ** 2;
  };
  const names = [...document.querySelectorAll(".nome")];
  const photo = document.querySelector(".retrato");
  const curve = document.querySelector(".curva path");
  const shown = cards.map(() => 0);
  let tops, order, photoWidth, curveTop, frame;
  let y = scrollY;
  let drawn = 0;

  const measure = () => {
    // offsetTop ignores transforms, so moving cards never disturb the numbers.
    const section = cards[0].offsetParent.offsetTop;
    const own = cards.map((card) => card.offsetTop);
    tops = own.map((top) => top + section);
    order = own.map((top, i) => own.slice(0, i).filter((t) => t === top).length);
    photoWidth = photo.offsetWidth;
    curveTop = curve.getBoundingClientRect().top + scrollY;
  };

  const draw = () => {
    const bottom = y + innerHeight;
    cards.forEach((card, i) => {
      if (shown[i] === 1) return;
      const a = clamp((bottom - tops[i] + (tops[i] === tops[0] ? 46 : -24) - order[i] * 24) / 185);
      if (a < shown[i]) return;
      shown[i] = a;
      const p = easeOut(a);
      const done = a === 1;
      card.style.opacity = done ? "" : clamp(a * 4);
      card.style.transform = done ? "" : `translateY(${(1 - p) * 130}px) rotate(${(1 - p) * (i % 2 ? 4 : -4)}deg) scale(${0.92 + 0.08 * p})`;
      const late = (a - 0.35) / 0.65;
      const icon = card.querySelector("svg");
      const face = card.querySelector("img");
      if (icon) icon.style.transform = done ? "" : `scale(${Math.max(0, spring(late))}) rotate(${(1 - clamp(late)) * -25}deg)`;
      if (face) face.style.transform = done ? "" : `translateY(${(1 - easeOut(late)) * 75}%)`;
    });
    const top = Math.min(innerHeight, Math.max(0, y));
    const drop = photoWidth * 0.055 * (1 - Math.exp(-top / 150));
    names.forEach((name, i) => {
      name.style.transform = `translate(${(i ? 1 : -1) * top * photoWidth * 0.00013}px, ${drop}px)`;
    });
    if (photoWidth && curveTop) {
      curve.style.strokeDasharray = "1 2";
      drawn = Math.max(drawn, clamp((bottom - curveTop - 120) / (innerHeight * 0.5)));
      curve.style.strokeDashoffset = 1 - drawn;
    }
  };

  const step = () => {
    y += (scrollY - y) * 0.16;
    if (Math.abs(scrollY - y) < 0.5) y = scrollY;
    draw();
    frame = y === scrollY ? 0 : requestAnimationFrame(step);
  };
  const wake = () => { frame ||= requestAnimationFrame(step); };

  measure();
  draw();
  addEventListener("scroll", wake, { passive: true });
  const refresh = () => { measure(); wake(); draw(); };
  addEventListener("resize", refresh);
  addEventListener("load", refresh);
  // Keyboard users reach a card before scrolling to it: show it at once.
  cards.forEach((card, i) => card.addEventListener("focusin", () => {
    shown[i] = 1;
    [card, ...card.querySelectorAll("svg, img")].forEach((el) => { el.style.opacity = ""; el.style.transform = ""; });
  }));
}
