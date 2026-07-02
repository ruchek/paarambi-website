/**
 * Lightweight client-side abuse guards for the contact form (honeypot +
 * time-trap + rate limit). Soft deterrents; real protection belongs server-side.
 */

export const MIN_FILL_MS = 2500;

/** True if this key has hit its submission cap within the rolling window. */
export function isRateLimited(key: string, max = 3, windowMs = 10 * 60 * 1000): boolean {
  try {
    const now = Date.now();
    const raw = localStorage.getItem(key);
    const recent: number[] = (raw ? JSON.parse(raw) : []).filter(
      (t: number) => typeof t === 'number' && now - t < windowMs,
    );
    if (recent.length >= max) {
      localStorage.setItem(key, JSON.stringify(recent));
      return true;
    }
    recent.push(now);
    localStorage.setItem(key, JSON.stringify(recent));
    return false;
  } catch {
    return false;
  }
}
