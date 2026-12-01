import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
/** Allows a few messages, as people on mobile networks can share an address. */
const MAX_PER_VISITOR = 5;
/** Limits the total too, in case someone fakes their address. */
const MAX_TOTAL = 50;

interface Attempt {
  readonly visitor: string;
  readonly time: number;
}

// Each server instance keeps its own count, which resets when it restarts. If
// the site runs on several instances, also use the host's rate limiting.
let recentAttempts: readonly Attempt[] = [];

/** Records an attempt and returns false if there have been too many. */
export function allowAttempt(visitor: string): boolean {
  const time = Date.now();
  const recent = recentAttempts.filter(
    (attempt) => time - attempt.time < WINDOW_MS,
  );
  const visitorTotal = recent.filter(
    (attempt) => attempt.visitor === visitor,
  ).length;
  const isAllowed = recent.length < MAX_TOTAL && visitorTotal < MAX_PER_VISITOR;

  recentAttempts = isAllowed ? [...recent, { visitor, time }] : recent;
  return isAllowed;
}
