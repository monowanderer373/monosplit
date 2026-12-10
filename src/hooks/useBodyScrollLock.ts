import { useEffect } from 'react'

/**
 * Locks page scrolling while an overlay is open and compensates for the
 * scrollbar so the underlying layout does not jump when it disappears.
 */
export function useBodyScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const body = document.body
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const gutter = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (gutter > 0 && gutter <= 64) body.style.paddingRight = `${gutter}px`
    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
    }
  }, [active])
}
