/*
 * Site-wide scroll reveal. Tags each top-level block inside <main> (and cards
 * inside it) with data-reveal, then fades/lifts them in once they enter the
 * viewport. Cards in the same parent get a small stagger. Content already on
 * screen is revealed immediately so nothing flashes. The hidden state is only
 * applied when <html> has .reveal-ready (set here), so SSR / no-JS stays visible.
 * Revealed elements end with transform: none, so sticky/fixed children work.
 */
const ITEM_SELECTOR = ".svc-card, .pc-card, .tk-logo-tile, [data-reveal-item], article";

export function installReveal(): () => void {
  if (typeof window === "undefined") return () => {};
  const root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  if (typeof IntersectionObserver === "undefined") return () => {};

  const main = document.querySelector("main");
  if (!main) return () => {};

  const targets: HTMLElement[] = [];
  Array.from(main.children).forEach((el, i) => {
    if (i === 0) return; // top status bar stays put
    if (el instanceof HTMLElement && !el.dataset["reveal"]) {
      el.dataset["reveal"] = "block";
      targets.push(el);
    }
  });
  main.querySelectorAll<HTMLElement>(ITEM_SELECTOR).forEach((el) => {
    if (el.dataset["reveal"] || el.closest("[data-no-reveal]")) return;
    const siblings = el.parentElement
      ? Array.from(el.parentElement.children).filter((c) => c.matches(ITEM_SELECTOR))
      : [];
    const idx = Math.max(0, siblings.indexOf(el));
    el.dataset["reveal"] = "item";
    el.style.setProperty("--reveal-delay", `${Math.min(idx, 6) * 70}ms`);
    targets.push(el);
  });

  const vh = window.innerHeight;
  targets.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add("is-revealed");
  });
  root.classList.add("reveal-ready");

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  targets.forEach((el) => {
    if (!el.classList.contains("is-revealed")) io.observe(el);
  });

  // Safety net: never leave anything hidden.
  const fallback = window.setTimeout(() => {
    targets.forEach((el) => el.classList.add("is-revealed"));
  }, 8000);

  return () => {
    io.disconnect();
    window.clearTimeout(fallback);
  };
}
