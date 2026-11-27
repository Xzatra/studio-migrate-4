/*
 * Subtle "haptic" feedback for buttons: a very short, quiet tick via Web Audio
 * plus a 10ms vibration on devices that support it (Android). Skipped when the
 * user prefers reduced motion. Call installHaptics() once from a useEffect.
 */
let ctx: AudioContext | null = null;

function tick() {
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx ??= new AC();
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1400, t);
    osc.frequency.exponentialRampToValueAtTime(600, t + 0.03);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.06, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    /* audio unavailable — ignore */
  }
}

const SELECTOR =
  "button, [role='button'], .btn-yellow, .btn-dark, .rlb-btn, .bp-roll-btn, .cf-submit, .ba-cta, .academy-cta-primary, .svc-detail-cta, .work-detail-cta, .hero-cta-shine, [data-haptic]";

export function installHaptics() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onDown = (e: PointerEvent) => {
    if (reduce.matches || e.button !== 0) return;
    const el = (e.target as Element | null)?.closest(SELECTOR);
    if (!el || el.closest("[data-no-haptic]") || el.hasAttribute("disabled")) return;
    tick();
    if ("vibrate" in navigator) navigator.vibrate?.(10);
  };
  document.addEventListener("pointerdown", onDown, { passive: true });
  return () => document.removeEventListener("pointerdown", onDown);
}
