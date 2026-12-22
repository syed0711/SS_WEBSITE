const WINDOW = 10 * 60 * 1000
// Generous, because many Indian mobile customers share one IP address.
const MAX = 20
const hits = new Map<string, { count: number; reset: number }>()

/**
 * Slows down a script hitting one server. Memory is not shared between
 * serverless instances, so a Vercel Firewall rule is still the stronger limit.
 */
export function overLimit(key: string, now = Date.now()) {
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k)
  if (hits.size > 5000) hits.clear()
  const entry = hits.get(key)
  if (!entry || entry.reset <= now) {
    hits.set(key, { count: 1, reset: now + WINDOW })
    return false
  }
  return ++entry.count > MAX
}
