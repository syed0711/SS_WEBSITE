'use client'

import { useSyncExternalStore } from 'react'

/** An empty quantity means the customer did not give one. */
export type QuoteLine = { slug: string; option: string; quantity: string; unit: string }

const KEY = 'ss-quote-list'
const EMPTY: QuoteLine[] = []
const listeners = new Set<() => void>()
let cache: { raw: string | null; lines: QuoteLine[] } = { raw: null, lines: EMPTY }
// Holds the list for this visit only when the browser refuses to store it.
let blocked = false
let memory: string | null = null

function readRaw() {
  if (blocked) return memory
  try {
    return localStorage.getItem(KEY)
  } catch {
    blocked = true
    return memory
  }
}

const isLine = (l: unknown): l is QuoteLine =>
  !!l && typeof l === 'object' && ['slug', 'option', 'quantity', 'unit'].every((k) => typeof (l as Record<string, unknown>)[k] === 'string')

function read(): QuoteLine[] {
  const raw = readRaw()
  if (raw !== cache.raw) {
    let lines = EMPTY
    try {
      const parsed = raw ? JSON.parse(raw) : EMPTY
      if (Array.isArray(parsed)) lines = parsed.filter(isLine)
    } catch {
      // Unreadable data is treated as an empty list.
    }
    cache = { raw, lines }
  }
  return cache.lines
}

function write(lines: QuoteLine[]) {
  const raw = lines.length ? JSON.stringify(lines) : null
  memory = raw
  if (!blocked)
    try {
      if (raw) localStorage.setItem(KEY, raw)
      else localStorage.removeItem(KEY)
    } catch {
      blocked = true
    }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

const same = (a: QuoteLine, b: QuoteLine) => a.slug === b.slug && a.option === b.option

/** Adds a line, or updates it if that product and type is already listed. */
function add(line: QuoteLine) {
  const now = read()
  write(now.some((l) => same(l, line)) ? now.map((l) => (same(l, line) ? line : l)) : [...now, line])
}
const update = (index: number, change: Partial<QuoteLine>) =>
  write(read().map((l, i) => (i === index ? { ...l, ...change } : l)))
const remove = (index: number) => write(read().filter((_, i) => i !== index))
/** Takes out the lines that were sent and keeps anything added since. */
const removeSent = (sent: QuoteLine[]) => write(read().filter((l) => !sent.some((s) => same(l, s))))
const replace = (lines: QuoteLine[]) => write(lines)

export function useQuoteList() {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY)
  return { lines, add, update, remove, removeSent, replace }
}
