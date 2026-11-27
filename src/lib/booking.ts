// Strategy-call booking helpers — live calendar availability + booking submit.

const BOOKING_API_URL = "https://backend.leadconnectorhq.com";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";

export const BOOKING_LOCATION_ID = "pjQcS9dSZvAUBXTsu9lk";
export const BOOKING_CALENDAR_ID = "2amDPYwCvswy8COLOpeA"; // "Discovery Call"

const DAY_MS = 24 * 60 * 60 * 1000;

export type FreeSlots = Record<string, { slots: string[] }>;

export type BookingPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  selectedSlot: string;
  notes?: string | undefined;
  companyName?: string | undefined;
  website?: string | undefined;
};

export const getBrowserTimezone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

function clampRange(startMs: number, endMs: number) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = Math.max(startMs, today.getTime());
  const endDate = Math.min(Math.max(endMs, startDate), startDate + 31 * DAY_MS);
  return { startDate, endDate };
}

export async function fetchFreeSlots(startMs: number, endMs: number): Promise<FreeSlots> {
  const { startDate, endDate } = clampRange(startMs, endMs);
  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    timezone: getBrowserTimezone(),
  });
  const res = await fetch(
    `${BOOKING_API_URL}/calendars/${BOOKING_CALENDAR_ID}/free-slots?${params}`,
  );
  if (!res.ok) throw new Error("Failed to fetch calendar availability");
  const data = (await res.json()) as Record<string, unknown>;
  // Keep only date keys with a slots array
  const out: FreeSlots = {};
  for (const [key, value] of Object.entries(data)) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(key) && value && Array.isArray((value as any).slots)) {
      out[key] = { slots: (value as any).slots as string[] };
    }
  }
  return out;
}

export async function submitBooking(payload: BookingPayload) {
  const res = await fetch(`${VIBE_API_URL}/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      locationId: BOOKING_LOCATION_ID,
      calendarId: BOOKING_CALENDAR_ID,
      selectedTimezone: getBrowserTimezone(),
      sessionId: crypto.randomUUID(),
      customFields: [],
    }),
  });
  if (!res.ok) throw new Error("Booking submission failed");
  return res.json();
}

export const BOOKING_DAY_MS = DAY_MS;
