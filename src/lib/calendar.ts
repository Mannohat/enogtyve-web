/**
 * "Add to calendar" helpers for conferences: an .ics file (Apple Calendar,
 * Outlook and most other calendar apps) and a Google Calendar link.
 * Conferences only have dates, so they become all-day events.
 */
import type { Conference } from "../data/events";

type Lang = "da" | "en";

/** Where the .ics files are served (see src/pages/da/kalender and src/pages/en/calendar) */
export function icsHref(conf: Conference, lang: Lang): string {
  return lang === "da" ? `/da/kalender/${conf.id}.ics` : `/en/calendar/${conf.id}.ics`;
}

/** YYYY-MM-DD -> YYYYMMDD */
const compactDate = (iso: string) => iso.replaceAll("-", "");

/** The day after an ISO date: all-day events end on the (exclusive) next day */
function dayAfter(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
}

function eventDetails(conf: Conference, lang: Lang): string {
  const parts = [conf.description[lang]];
  if (conf.discount) parts.push(`🎟️ ${conf.discount[lang]}`);
  parts.push(conf.url);
  return parts.join("\n\n");
}

export function googleCalendarHref(conf: Conference, lang: Lang): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: conf.name,
    dates: `${compactDate(conf.startISO)}/${compactDate(dayAfter(conf.endISO))}`,
    details: eventDetails(conf, lang),
    location: conf.location[lang],
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** RFC 5545 text escaping */
function escapeText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** RFC 5545 line folding: at most 75 octets per line, never splitting a UTF-8 character */
function fold(line: string): string {
  const encoder = new TextEncoder();
  let out = "";
  let current = "";
  let octets = 0;
  let limit = 75;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (octets + size > limit) {
      out += current + "\r\n ";
      current = "";
      octets = 0;
      limit = 74; // continuation lines start with a space
    }
    current += char;
    octets += size;
  }
  return out + current;
}

const REMINDER = {
  da: (name: string) => `${name} er om en uge`,
  en: (name: string) => `${name} is one week away`,
};

export function buildIcs(conf: Conference, lang: Lang, now: Date = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//ENOGTYVE//Konferencer//${lang.toUpperCase()}`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${conf.id}@enogtyve.org`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compactDate(conf.startISO)}`,
    `DTEND;VALUE=DATE:${compactDate(dayAfter(conf.endISO))}`,
    `SUMMARY:${escapeText(conf.name)}`,
    `LOCATION:${escapeText(conf.location[lang])}`,
    `DESCRIPTION:${escapeText(eventDetails(conf, lang))}`,
    `URL:${conf.url}`,
    "TRANSP:TRANSPARENT",
    // Reminder at 09:00 one week before the first day
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeText(REMINDER[lang](conf.name))}`,
    "TRIGGER:-P6DT15H",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}
