'use client'

import { useSyncExternalStore } from 'react'

export type QuoteLine = { slug: string; option: string; quantity: string; unit: string }

const KEY = 'ss-quote-list'
const EMPTY: QuoteLine[] = []
const listeners = new Set<() => void>()
let cache: { raw: string | null; lines: QuoteLine[] } = { raw: null, lines: EMPTY }
// Used when the browser blocks storage, so the list still works for this visit.
let memory: string | null = null

function readRaw() {
  try {
    return localStorage.getItem(KEY) ?? memory
  } catch {
    return memory
  }
}

function read(): QuoteLine[] {
  const raw = readRaw()
  if (raw !== cache.raw) {
    let lines = EMPTY
    try {
      const parsed = raw ? JSON.parse(raw) : EMPTY
      if (Array.isArray(parsed)) lines = parsed.filter((l) => l && typeof l.slug === 'string')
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
  try {
    if (raw) localStorage.setItem(KEY, raw)
    else localStorage.removeItem(KEY)
  } catch {
    // Storage is blocked or full; `memory` keeps the list.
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

const same = (a: QuoteLine, slug: string, option: string) => a.slug === slug && a.option === option

export function useQuoteList() {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY)
  return {
    lines,
    /** Adds a line, or updates the quantity if that product and option is already listed. */
    add(line: QuoteLine) {
      const now = read()
      write(
        now.some((l) => same(l, line.slug, line.option))
          ? now.map((l) => (same(l, line.slug, line.option) ? line : l))
          : [...now, line]
      )
    },
    update: (index: number, change: Partial<QuoteLine>) =>
      write(read().map((l, i) => (i === index ? { ...l, ...change } : l))),
    remove: (index: number) => write(read().filter((_, i) => i !== index)),
    clear: () => write([]),
  }
}
