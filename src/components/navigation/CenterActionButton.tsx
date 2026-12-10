import { useEffect, useLayoutEffect, useRef } from 'react'

const PULL_MS = 150

export default function CenterActionButton({
  label,
  onClick,
  disabled = false,
  open = false,
  resetKey = '',
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  open?: boolean
  resetKey?: string
}) {
  const ticket = useRef<HTMLSpanElement>(null)
  const pending = useRef<Animation | null>(null)
  const disposed = useRef(false)
  const latest = useRef({ onClick, disabled, open })

  useLayoutEffect(() => {
    latest.current = { onClick, disabled, open }
  }, [onClick, disabled, open])

  const cancel = () => {
    pending.current?.cancel()
    pending.current = null
  }

  useEffect(() => {
    cancel()
  }, [resetKey])

  useEffect(() => () => {
    disposed.current = true
    cancel()
  }, [])

  const pull = () => {
    const state = latest.current
    if (state.disabled || state.open) return
    const face = ticket.current
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
    if (reduceMotion || !face || typeof face.animate !== 'function') {
      state.onClick()
      return
    }
    if (pending.current) return

    const animation = face.animate([
      { transform: 'translateY(0)', offset: 0 },
      { transform: 'translateY(1px)', offset: 0.18, easing: 'cubic-bezier(.16,1,.3,1)' },
      { transform: 'translateY(-18px)', offset: 1 },
    ], { duration: PULL_MS, easing: 'linear', fill: 'forwards' })

    pending.current = animation
    animation.finished.then(() => {
      if (pending.current !== animation || disposed.current) return
      pending.current = null
      animation.cancel()
      const current = latest.current
      if (!current.disabled && !current.open) current.onClick()
    }).catch(() => {
      // A route change, unmount or a newer press cancels the pull.
    })
  }

  return (
    <button
      type="button"
      className="tt-add"
      aria-label={label}
      aria-haspopup="dialog"
      aria-pressed={open}
      disabled={disabled}
      onClick={pull}
    >
      <span ref={ticket} className="tt-ticket" aria-hidden="true">
        <span className="tt-plus" />
      </span>
    </button>
  )
}
