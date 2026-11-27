import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight, Check, Loader2, Globe } from "lucide-react";
import {
  BOOKING_DAY_MS,
  fetchFreeSlots,
  getBrowserTimezone,
  submitBooking,
  type FreeSlots,
} from "@/lib/booking";

/*
 * Live strategy-call booking widget for /book.
 * Step 1: pick a day (14-day window, paged). Step 2: pick a time.
 * Step 3: enter details and confirm. Availability comes from the live calendar.
 */

const WINDOW_DAYS = 14;

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function dateKey(ms: number) {
  const d = new Date(ms);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

const fmtTime = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const fmtLong = (iso: string) =>
  new Date(iso).toLocaleString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export function BookingCalendar() {
  const [windowStart, setWindowStart] = useState(startOfToday);
  const [slots, setSlots] = useState<FreeSlots>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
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

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    fetchFreeSlots(windowStart, windowStart + WINDOW_DAYS * BOOKING_DAY_MS)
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
  }, [windowStart]);

  const days = useMemo(
    () => Array.from({ length: WINDOW_DAYS }, (_, i) => windowStart + i * BOOKING_DAY_MS),
    [windowStart],
  );
  const daySlots = selectedDay ? (slots[selectedDay]?.slots ?? []) : [];
  const canGoBack = windowStart > startOfToday();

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

  if (booked) {
    return (
      <div className="bk-panel flex flex-col items-center text-center py-16 px-6">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow text-text-primary">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-6 heading-small">Your call is booked</h3>
        <p className="mt-3 max-w-[420px] text-[16px] leading-6 text-text-secondary">
          {fmtLong(booked)}. A confirmation with the meeting details is on its way to {form.email}.
        </p>
      </div>
    );
  }

  return (
    <div className="bk-panel">
      {/* Step 1 — day */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-[14px] font-medium tracking-[-0.28px] text-text-primary">
          {new Date(windowStart).toLocaleDateString([], { month: "long", year: "numeric" })}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="bk-nav"
            onClick={() =>
              setWindowStart((s) => Math.max(startOfToday(), s - WINDOW_DAYS * BOOKING_DAY_MS))
            }
            disabled={!canGoBack || loading}
            aria-label="Previous dates"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="bk-nav"
            onClick={() => setWindowStart((s) => s + WINDOW_DAYS * BOOKING_DAY_MS)}
            disabled={loading}
            aria-label="Next dates"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        className="mt-4 grid grid-cols-4 sm:grid-cols-7 gap-2"
        role="listbox"
        aria-label="Choose a day"
      >
        {days.map((ms) => {
          const key = dateKey(ms);
          const available = (slots[key]?.slots.length ?? 0) > 0;
          const active = key === selectedDay;
          const d = new Date(ms);
          return (
            <button
              key={key}
              type="button"
              role="option"
              aria-selected={active}
              disabled={!available || loading}
              onClick={() => {
                setSelectedDay(key);
                setSelectedSlot(null);
              }}
              className={`bk-day ${active ? "is-active" : ""}`}
            >
              <span className="text-[12px] leading-4 opacity-70">
                {d.toLocaleDateString([], { weekday: "short" })}
              </span>
              <span className="text-[18px] leading-6 font-medium">{d.getDate()}</span>
            </button>
          );
        })}
      </div>

      {/* Step 2 — time */}
      <div className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[14px] font-medium tracking-[-0.28px] text-text-primary">
            {selectedDay
              ? new Date(`${selectedDay}T12:00:00`).toLocaleDateString([], {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })
              : "Available times"}
          </p>
          {tz && (
            <span className="inline-flex items-center gap-1.5 text-[12px] text-text-secondary">
              <Globe className="h-3.5 w-3.5" /> {tz.replace(/_/g, " ")}
            </span>
          )}
        </div>

        <div className="mt-4 min-h-[56px]">
          {loading ? (
            <div className="flex items-center gap-2 text-[14px] text-text-secondary">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading available times…
            </div>
          ) : loadError ? (
            <p className="text-[14px] text-destructive">
              Couldn’t load availability. Please refresh the page.
            </p>
          ) : daySlots.length === 0 ? (
            <p className="text-[14px] text-text-secondary">
              No open times in these dates. Use the arrows to see later dates.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              {daySlots.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSlot(s)}
                  className={`bk-slot ${selectedSlot === s ? "is-active" : ""}`}
                  aria-pressed={selectedSlot === s}
                >
                  {fmtTime(s)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Step 3 — details */}
      {selectedSlot && (
        <form onSubmit={onSubmit} className="mt-8 border-t border-dashed border-divider pt-8">
          <p className="text-[14px] text-text-secondary">
            Booking: <span className="font-medium text-text-primary">{fmtLong(selectedSlot)}</span>
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              className="bk-input"
              required
              maxLength={60}
              placeholder="First name"
              autoComplete="given-name"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            />
            <input
              className="bk-input"
              required
              maxLength={60}
              placeholder="Last name"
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
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <textarea
              className="bk-input sm:col-span-2 min-h-[96px] py-3 resize-y"
              maxLength={1000}
              placeholder="What would you like to cover? (optional)"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
          {submitError && <p className="mt-3 text-[13px] text-destructive">{submitError}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-brand-yellow px-6 text-[14px] font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? "Booking…" : "Confirm booking"}
          </button>
        </form>
      )}

      <style>{`
        .bk-panel {
          background: var(--surface-inner);
          border-radius: clamp(28px, 4vw, 48px);
          padding: clamp(20px, 3vw, 32px);
        }
        .bk-nav {
          display: inline-flex; align-items: center; justify-content: center;
          width: 36px; height: 36px; border-radius: 9999px;
          background: var(--control-dark); color: var(--background);
          background-image: var(--icon-shine);
          transition: opacity 200ms ease;
        }
        .bk-nav:disabled { opacity: 0.3; cursor: not-allowed; }
        .bk-day {
          display: flex; flex-direction: column; align-items: center; gap: 2px;
          padding: 10px 4px; border-radius: 16px;
          background: var(--background); color: var(--text-primary);
          border: 1px solid var(--divider);
          transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease;
        }
        .bk-day:not(:disabled):hover { border-color: var(--text-primary); }
        .bk-day:disabled { opacity: 0.35; cursor: not-allowed; background: transparent; }
        .bk-day.is-active {
          background: var(--text-primary); color: var(--background); border-color: var(--text-primary);
          box-shadow: inset 0 -3px 0 var(--brand-yellow);
        }
        .bk-slot {
          height: 44px; border-radius: 12px;
          background: var(--background); color: var(--text-primary);
          border: 1px solid var(--divider);
          font-size: 14px; font-weight: 500; letter-spacing: -0.28px;
          transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease;
        }
        .bk-slot:hover { border-color: var(--text-primary); }
        .bk-slot.is-active { background: var(--text-primary); color: var(--background); border-color: var(--text-primary); }
        .bk-day:focus-visible, .bk-slot:focus-visible, .bk-nav:focus-visible {
          outline: 2px solid var(--control-dark); outline-offset: 2px;
        }
        .bk-input {
          width: 100%; min-height: 48px; padding: 0 16px;
          border-radius: 10px; background: var(--background);
          border: 1px solid var(--divider); color: var(--text-primary);
          font-size: 14px; letter-spacing: -0.28px; outline: none;
        }
        .bk-input::placeholder { color: var(--text-muted); }
        .bk-input:focus-visible { border-color: var(--control-dark); }
      `}</style>
    </div>
  );
}
