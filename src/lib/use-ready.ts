'use client'

import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/**
 * False until the page's code is running. A form sent before that would put the
 * customer's details in the address bar and the message would be lost.
 */
export const useReady = () => useSyncExternalStore(noop, () => true, () => false)
