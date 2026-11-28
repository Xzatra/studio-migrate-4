/*
 * Subtle "haptic" feedback: a soft two-layer click on press (short tonal tick
 * + tiny noise transient), a lighter tick on release, and a 10ms vibration on
 * devices that support it (Android). Main CTA buttons only.
 * Skipped when the user prefers reduced motion.
 * Call installHaptics() once from a useEffect.
 */
let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

function getCtx() {
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx ??= new AC();
  if (ctx.state === "suspended") void ctx.resume();
  if (!noise) {
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.02), ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  }
  return ctx;
}

function tone(from: number, to: number, vol: number, dur: number, type: OscillatorType) {
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + dur * 0.6);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.01);
}

function click(vol: number) {
  const c = getCtx();
  if (!c || !noise) return;
  const src = c.createBufferSource();
  src.buffer = noise;
  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 3200;
  filter.Q.value = 0.8;
  const gain = c.createGain();
  gain.gain.value = vol;
  src.connect(filter).connect(gain).connect(c.destination);
  src.start();
}

type Level = "strong" | "normal" | "soft";

function press(level: Level) {
  try {
    if (level === "soft") {
      click(0.12);
      tone(1200, 700, 0.025, 0.04, "sine");
      return;
    }
    const strong = level === "strong";
    click(strong ? 0.35 : 0.22);
    tone(strong ? 520 : 900, strong ? 260 : 480, strong ? 0.07 : 0.045, 0.06, "sine");
  } catch {
    /* audio unavailable — ignore */
  }
}

function release() {
  try {
    tone(1500, 1100, 0.025, 0.035, "triangle");
  } catch {
    /* ignore */
  }
}

/* Sound on the main call-to-action buttons and the site navigation (sidebar +
   mobile menu) — not on cards, icons or other clickable elements.
   Booking (yellow) gets the stronger tone; nav links get a lighter tick. */
const STRONG = ".btn-yellow, .hero-cta-shine, [data-haptic='strong']";
const NAV =
  "nav[aria-label='Main Navigation'] a, nav[aria-label='Mobile navigation'] a, [data-haptic='soft']";
const SELECTOR = `.btn-dark, .cf-submit, .ba-cta, .rlb-btn, .bp-roll-btn, .academy-cta-primary, .academy-cta-secondary, .svc-detail-cta, .work-detail-cta, [data-haptic], ${STRONG}, ${NAV}`;

export function installHaptics() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pressed: Element | null = null;

  const onDown = (e: PointerEvent) => {
    if (reduce.matches || e.button !== 0) return;
    const el = (e.target as Element | null)?.closest(SELECTOR);
    if (!el || el.closest("[data-no-haptic]") || el.hasAttribute("disabled")) return;
    pressed = el;
    const level: Level = el.closest(STRONG) ? "strong" : el.matches(NAV) ? "soft" : "normal";
    press(level);
    if ("vibrate" in navigator) navigator.vibrate?.(level === "soft" ? 6 : 10);
  };
  const onUp = () => {
    if (pressed) release();
    pressed = null;
  };

  document.addEventListener("pointerdown", onDown, { passive: true });
  document.addEventListener("pointerup", onUp, { passive: true });
  document.addEventListener("pointercancel", onUp, { passive: true });
  return () => {
    document.removeEventListener("pointerdown", onDown);
    document.removeEventListener("pointerup", onUp);
    document.removeEventListener("pointercancel", onUp);
  };
}
