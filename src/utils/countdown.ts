export interface CountdownBreakdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

export function computeCountdown(
  targetMs: number,
  nowMs: number
): CountdownBreakdown {
  const diffSeconds = Math.floor((targetMs - nowMs) / 1000);
  if (diffSeconds <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  return {
    days: Math.floor(diffSeconds / 86400),
    hours: Math.floor((diffSeconds % 86400) / 3600),
    minutes: Math.floor((diffSeconds % 3600) / 60),
    seconds: diffSeconds % 60,
    isComplete: false,
  };
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function getEventAnchorMs(eventYear: number, eventStartIso: string | null): number {
  if (eventStartIso) {
    const parsed = Date.parse(eventStartIso);
    if (Number.isFinite(parsed)) return parsed;
  }
  return Date.parse(`${eventYear}-01-07T00:00:00+05:30`);
}

export function getReleaseTargetMs(
  eventYear: number,
  eventStartIso: string | null,
  daysBefore: number,
  overrideIso: string | null
): number {
  if (overrideIso) {
    const parsed = Date.parse(overrideIso);
    if (Number.isFinite(parsed)) return parsed;
  }
  const eventMs = getEventAnchorMs(eventYear, eventStartIso);
  return eventMs - daysBefore * 86400 * 1000;
}

export function formatTargetDate(ms: number): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(ms));
}
