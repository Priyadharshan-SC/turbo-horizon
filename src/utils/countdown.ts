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
  return Date.parse(`${eventYear}-02-06T00:00:00+05:30`);
}
