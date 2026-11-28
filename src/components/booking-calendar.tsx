import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
  Globe,
  ArrowUpRight,
  ArrowLeft,
  CalendarDays,
  Clock,
} from "lucide-react";
import { fetchFreeSlots, getBrowserTimezone, submitBooking, type FreeSlots } from "@/lib/booking";
import { portfolioConfig } from "@/lib/portfolio-config";

/*
 * Live strategy-call booking widget for /book.
 * Two-pane layout: a dark summary panel (host, call, timezone, chosen time)
 * and a light panel with a month grid + time list, then the details form.
 * Availability comes from the live calendar, one visible month per request.
 */

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function monthStart(ms: number) {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), 1).getTime();
}

function addMonths(ms: number, n: number) {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth() + n, 1).getTime();
}

function dateKey(ms: number) {
  const d = new Date(ms);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

const fmtTime = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const fmtDay = (key: string) =>
  new Date(`${key}T12:00:00`).toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
const fmtLong = (iso: string) =>
  new Date(iso).toLocaleString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export function BookingCalendar() {
  const { person, assets } = portfolioConfig;
  const [month, setMonth] = useState(() => monthStart(Date.now()));
  const [slots, setSlots] = useState<FreeSlots>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState<"pick" | "details">("pick");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [booked, setBooked] = useState<string | null>(null);
  const [tz, setTz] = useState("");

  useEffect(() => setTz(getBrowserTimezone()), []);

  // Fetch the visible month (clamped to today; always ≤ 31 days).
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    const start = Math.max(month, startOfToday());
    const end = addMonths(month, 1) - 1;
    fetchFreeSlots(start, end)
      .then((data) => {
        if (cancelled) return;
        setSlots(data);
        const first = Object.keys(data)
          .sort()
          .find((k) => (data[k]?.slots.length ?? 0) > 0);
        setSelectedDay((cur) => (cur && data[cur]?.slots.length ? cur : (first ?? null)));
      })
      .catch(() => !cancelled && setLoadError(true))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [month]);

  // Month grid cells, Monday-first, with leading blanks.
  const cells = useMemo(() => {
    const first = new Date(month);
    const lead = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const out: (number | null)[] = Array.from({ length: lead }, () => null);
    for (let i = 0; i < daysInMonth; i++) {
      out.push(new Date(first.getFullYear(), first.getMonth(), i + 1).getTime());
    }
    return out;
  }, [month]);

  const daySlots = selectedDay ? (slots[selectedDay]?.slots ?? []) : [];
  const canGoBack = month > monthStart(Date.now());
  const todayKey = dateKey(startOfToday());
  const hasAnyAvailability = Object.values(slots).some((d) => d.slots.length > 0);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      await submitBooking({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        notes: form.notes.trim() || undefined,
        selectedSlot,
      });
      setBooked(selectedSlot);
    } catch {
      setSubmitError("Something went wrong while booking. Please try again or pick another time.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bk-shell">
      {/* ── Summary panel ── */}
      <aside className="bk-summary">
        <div className="flex items-center gap-3">
          <img
            src={assets.avatar}
            alt={assets.portraitAlt}
            width={48}
            height={48}
            loading="lazy"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-[var(--brand-yellow)]"
          />
          <div className="min-w-0">
            <p className="text-[13px] leading-4 opacity-60">Hosted by</p>
            <p className="text-[15px] leading-5 font-medium truncate">{person.name}</p>
          </div>
        </div>

        <h2 className="mt-8 text-[26px] leading-[30px] font-medium tracking-[-0.8px]">
          Discovery Call
        </h2>
        <p className="mt-3 text-[14px] leading-[22px] opacity-70">
          A focused call about your CRM, lead follow-up and automation, and the most practical next
          step for your business.
        </p>

        <ul className="mt-8 flex flex-col gap-3 text-[14px] leading-5">
          <li className="flex items-center gap-3">
            <span className="bk-chip">
              <CalendarDays className="h-4 w-4" />
            </span>
            <span className={selectedDay ? "" : "opacity-50"}>
              {selectedDay ? fmtDay(selectedDay) : "Pick a date"}
            </span>
          </li>
          <li className="flex items-center gap-3">
            <span className="bk-chip">
              <Clock className="h-4 w-4" />
            </span>
            <span className={selectedSlot ? "" : "opacity-50"}>
              {selectedSlot ? fmtTime(selectedSlot) : "Pick a time"}
            </span>
          </li>
          {tz && (
            <li className="flex items-center gap-3">
              <span className="bk-chip">
                <Globe className="h-4 w-4" />
              </span>
              <span>{tz.replace(/_/g, " ")}</span>
            </li>
          )}
        </ul>

        {/* Step indicator */}
        <ol className="mt-auto pt-10 flex items-center gap-2" aria-label="Booking steps">
          {["Date & time", "Your details", "Confirmed"].map((label, i) => {
            const current = booked ? 2 : step === "details" ? 1 : 0;
            return (
              <li key={label} className="flex-1">
                <span className={`bk-step ${i <= current ? "is-on" : ""}`} />
                <span
                  className={`mt-2 block text-[12px] leading-4 ${i === current ? "opacity-100" : "opacity-50"}`}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </aside>

      {/* ── Main panel ── */}
      <div className="bk-main">
        {booked ? (
          <div className="bk-fade flex h-full flex-col items-center justify-center text-center py-12">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-yellow text-text-primary shadow-[0_10px_30px_-10px_var(--brand-yellow)]">
              <Check className="h-7 w-7" />
            </span>
            <h3 className="mt-6 text-[28px] leading-8 font-medium tracking-[-0.9px] text-text-primary">
              You’re booked in
            </h3>
            <p className="mt-3 max-w-[420px] text-[16px] leading-6 text-text-secondary">
              {fmtLong(booked)}. A confirmation with the meeting details is on its way to{" "}
              <span className="text-text-primary">{form.email}</span>.
            </p>
          </div>
        ) : step === "details" && selectedSlot ? (
          <form onSubmit={onSubmit} className="bk-fade">
            <button type="button" className="bk-back" onClick={() => setStep("pick")}>
              <ArrowLeft className="h-4 w-4" /> Change time
            </button>
            <h3 className="mt-5 text-[22px] leading-7 font-medium tracking-[-0.66px] text-text-primary">
              Your details
            </h3>
            <p className="mt-1 text-[14px] leading-5 text-text-secondary">
              {fmtLong(selectedSlot)}
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                className="bk-input"
                required
                maxLength={60}
                placeholder="First name"
                aria-label="First name"
                autoComplete="given-name"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              />
              <input
                className="bk-input"
                required
                maxLength={60}
                placeholder="Last name"
                aria-label="Last name"
                autoComplete="family-name"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              />
              <input
                className="bk-input"
                required
                type="email"
                maxLength={120}
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                className="bk-input"
                required
                type="tel"
                maxLength={30}
                pattern="[+0-9 ()\-]{7,30}"
                placeholder="Phone"
                aria-label="Phone"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <textarea
                className="bk-input sm:col-span-2 min-h-[110px] py-3 resize-y"
                maxLength={1000}
                placeholder="What would you like to cover? (optional)"
                aria-label="What would you like to cover?"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>
            {submitError && <p className="mt-3 text-[13px] text-destructive">{submitError}</p>}
            <button type="submit" disabled={submitting} className="btn-yellow mt-5 w-full">
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? "Booking…" : "Confirm booking"}
              {!submitting && <ArrowUpRight aria-hidden="true" />}
            </button>
          </form>
        ) : (
          <div className="bk-fade bk-pick">
            {/* Month grid */}
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[18px] leading-6 font-medium tracking-[-0.4px] text-text-primary">
                  {new Date(month).toLocaleDateString([], { month: "long", year: "numeric" })}
                </h3>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="bk-nav"
                    onClick={() => setMonth((m) => addMonths(m, -1))}
                    disabled={!canGoBack || loading}
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="bk-nav"
                    onClick={() => setMonth((m) => addMonths(m, 1))}
                    disabled={loading}
                    aria-label="Next month"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-7 gap-1 text-center" aria-hidden="true">
                {WEEKDAYS.map((w) => (
                  <span
                    key={w}
                    className="text-[11px] leading-4 font-medium uppercase tracking-[0.06em] text-text-muted"
                  >
                    {w}
                  </span>
                ))}
              </div>

              <div
                className={`mt-2 grid grid-cols-7 gap-1 transition-opacity ${loading ? "opacity-40" : ""}`}
                role="listbox"
                aria-label="Choose a day"
              >
                {cells.map((ms, i) => {
                  if (ms === null) return <span key={`b${i}`} />;
                  const key = dateKey(ms);
                  const available = (slots[key]?.slots.length ?? 0) > 0;
                  const active = key === selectedDay;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="option"
                      aria-selected={active}
                      aria-label={fmtDay(key)}
                      disabled={!available || loading}
                      onClick={() => {
                        setSelectedDay(key);
                        setSelectedSlot(null);
                      }}
                      className={`bk-day ${available ? "is-open" : ""} ${active ? "is-active" : ""} ${key === todayKey ? "is-today" : ""}`}
                    >
                      {new Date(ms).getDate()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time list */}
            <div className="bk-times">
              <p className="text-[14px] leading-5 font-medium tracking-[-0.28px] text-text-primary">
                {selectedDay ? fmtDay(selectedDay) : "Available times"}
              </p>
              <div className="mt-4">
                {loading ? (
                  <div className="flex items-center gap-2 text-[14px] text-text-secondary">
                    <Loader2 className="h-4 w-4 animate-spin" /> Loading times…
                  </div>
                ) : loadError ? (
                  <p className="text-[14px] text-destructive">
                    Couldn’t load availability. Please refresh the page.
                  </p>
                ) : !hasAnyAvailability || daySlots.length === 0 ? (
                  <p className="text-[14px] leading-5 text-text-secondary">
                    No open times this month. Try the next month.
                  </p>
                ) : (
                  <div className="bk-slot-list">
                    {daySlots.map((s) => {
                      const on = selectedSlot === s;
                      return (
                        <div key={s} className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedSlot(s)}
                            className={`bk-slot ${on ? "is-active" : ""}`}
                            aria-pressed={on}
                          >
                            {fmtTime(s)}
                          </button>
                          {on && (
                            <button
                              type="button"
                              className="btn-yellow bk-next"
                              onClick={() => setStep("details")}
                            >
                              Next <ArrowUpRight aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        /* Outer card: same #F4F4F5 surface + large radius as the site's cards */
        .bk-shell {
          display: grid; grid-template-columns: 1fr; gap: 8px;
          padding: 8px;
          border-radius: clamp(28px, 5vw, 56px);
          background: var(--surface-outer);
        }
        @media (min-width: 900px) { .bk-shell { grid-template-columns: 300px 1fr; } }

        /* Dark panel: matches the sidebar finish (near-black + top light) */
        .bk-summary {
          position: relative; isolation: isolate; overflow: hidden;
          display: flex; flex-direction: column;
          padding: clamp(24px, 3vw, 32px);
          border-radius: clamp(22px, 4.4vw, 48px);
          background-color: var(--sidebar-bg); color: var(--sidebar-text);
          box-shadow: inset 0 3px 1px oklch(1 0 0 / 0.06), 0 20px 40px -24px oklch(0 0 0 / 0.5);
        }
        .bk-summary::before {
          content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
          background: radial-gradient(72% 60% at 22.5% 0%, oklch(1 0 0 / 0.12) 0%, oklch(1 0 0 / 0) 100%);
        }

        /* Icon tiles: same dark tile + top light as process/toolkit icons */
        .bk-chip {
          display: inline-flex; align-items: center; justify-content: center;
          width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0;
          background-color: var(--control-dark); color: var(--sidebar-text);
          background-image: radial-gradient(75% 50% at 27.7% 7.9%, oklch(1 0 0 / 0.2) 0%, oklch(1 0 0 / 0) 100%);
          box-shadow: inset 0 2px 1px oklch(1 0 0 / 0.1);
        }
        .bk-step { display: block; height: 3px; border-radius: 3px; background: oklch(1 0 0 / 0.15); transition: background-color 300ms ease; }
        .bk-step.is-on { background: var(--brand-yellow); }

        /* Light panel: white inner card on the gray surface */
        .bk-main {
          padding: clamp(20px, 3vw, 36px); min-width: 0;
          border-radius: clamp(22px, 4.4vw, 48px);
          background: var(--background);
          box-shadow: 0 1px 2px oklch(0 0 0 / 0.04), 0 12px 32px -20px oklch(0 0 0 / 0.18);
        }
        .bk-pick { display: grid; gap: 28px; grid-template-columns: 1fr; }
        @media (min-width: 1180px) { .bk-pick { grid-template-columns: minmax(0, 1fr) 240px; } }
        .bk-times { border-top: 1px dashed var(--divider); padding-top: 24px; }
        @media (min-width: 1180px) { .bk-times { border-top: 0; padding-top: 0; border-left: 1px dashed var(--divider); padding-left: 24px; } }
        .bk-slot-list { display: grid; gap: 8px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        @media (min-width: 640px) { .bk-slot-list { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        @media (min-width: 1180px) { .bk-slot-list { grid-template-columns: 1fr; max-height: 360px; overflow-y: auto; padding: 2px 4px 2px 2px; scrollbar-width: thin; } }

        /* Month arrows: site dark button finish */
        .bk-nav {
          display: inline-flex; align-items: center; justify-content: center;
          width: 36px; height: 36px; border-radius: 10px;
          background-color: var(--control-dark); color: var(--background);
          background-image: var(--btn-shine);
          box-shadow: inset 0 3px 1px oklch(1 0 0 / 0.1), 0 6px 14px -8px oklch(0 0 0 / 0.45);
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, opacity 200ms ease;
        }
        .bk-nav:not(:disabled):hover { transform: translateY(-1px); box-shadow: inset 0 3px 1px oklch(1 0 0 / 0.1), 0 10px 20px -10px oklch(0 0 0 / 0.55); }
        .bk-nav:not(:disabled):active { transform: translateY(1px) scale(0.96); }
        .bk-nav:disabled { opacity: 0.3; cursor: not-allowed; box-shadow: none; }

        .bk-day {
          position: relative; aspect-ratio: 1 / 1; max-height: 52px; width: 100%;
          display: flex; align-items: center; justify-content: center;
          border-radius: 14px; font-size: 15px; font-weight: 500;
          color: var(--text-muted);
          transition: background-color 220ms ease, color 220ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
        }
        .bk-day:disabled { cursor: default; }
        .bk-day.is-open { color: var(--text-primary); background: var(--surface-outer); }
        .bk-day.is-open:hover { background: var(--divider); transform: translateY(-1px); }
        .bk-day.is-today::after {
          content: ""; position: absolute; bottom: 6px; left: 50%; width: 4px; height: 4px;
          margin-left: -2px; border-radius: 9999px; background: var(--brand-yellow);
        }
        .bk-day.is-active, .bk-day.is-active:hover {
          background-color: var(--control-dark); color: var(--background); transform: none;
          background-image: var(--btn-shine);
          box-shadow: inset 0 3px 1px oklch(1 0 0 / 0.1), 0 8px 18px -10px oklch(0 0 0 / 0.55);
        }

        .bk-slot {
          flex: 1; height: 44px; border-radius: 14px;
          background: var(--surface-inner); color: var(--text-primary);
          box-shadow: inset 0 0 0 1px var(--divider);
          font-size: 14px; font-weight: 500; letter-spacing: -0.28px;
          transition: background-color 220ms ease, color 220ms ease, box-shadow 220ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .bk-slot:hover { background: var(--background); box-shadow: inset 0 0 0 1px var(--text-primary); }
        .bk-slot:active { transform: scale(0.97); }
        .bk-slot.is-active {
          background-color: var(--control-dark); color: var(--background);
          background-image: var(--btn-shine);
          box-shadow: inset 0 3px 1px oklch(1 0 0 / 0.1), 0 6px 14px -8px oklch(0 0 0 / 0.45);
        }
        .bk-next.bk-next { flex: 1; width: auto; padding: 0 12px; animation: bk-in 220ms ease both; }

        .bk-back {
          display: inline-flex; align-items: center; gap: 6px;
          height: 36px; padding: 0 14px; border-radius: 10px;
          font-size: 14px; color: var(--text-primary);
          background: var(--surface-outer);
          transition: background-color 200ms ease;
        }
        .bk-back:hover { background: var(--divider); }
        .bk-day:focus-visible, .bk-slot:focus-visible, .bk-nav:focus-visible, .bk-back:focus-visible {
          outline: 2px solid var(--control-dark); outline-offset: 2px;
        }
        .bk-input {
          width: 100%; min-height: 48px; padding: 0 16px;
          border-radius: 14px; background: var(--surface-outer);
          border: 1px solid transparent; color: var(--text-primary);
          font-size: 14px; letter-spacing: -0.28px; outline: none;
          transition: border-color 200ms ease, background-color 200ms ease, box-shadow 200ms ease;
        }
        .bk-input::placeholder { color: var(--text-muted); }
        .bk-input:hover { background: var(--surface-inner); border-color: var(--divider); }
        .bk-input:focus-visible {
          border-color: var(--control-dark); background: var(--background);
          box-shadow: 0 0 0 4px oklch(0 0 0 / 0.04);
        }
        .bk-fade { animation: bk-in 280ms ease both; }
        @keyframes bk-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .bk-fade, .bk-next { animation: none; } }
      `}</style>
    </div>
  );
}
