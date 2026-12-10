const TICKET_STUB_FONTS =
  'https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Cinzel:wght@400..900&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap'

let injected = false

/**
 * Ticket Stub uses Google-hosted fonts. Load them only when that theme is
 * active so the default Denim & Paper startup keeps its existing requests.
 */
export function ensureThemeFonts(themeId: string) {
  if (themeId !== 'ticket-stub' || injected || typeof document === 'undefined') return
  injected = true

  const preconnect = document.createElement('link')
  preconnect.rel = 'preconnect'
  preconnect.href = 'https://fonts.gstatic.com'
  preconnect.crossOrigin = 'anonymous'
  document.head.append(preconnect)

  const stylesheet = document.createElement('link')
  stylesheet.rel = 'stylesheet'
  stylesheet.href = TICKET_STUB_FONTS
  stylesheet.dataset.themeFonts = 'ticket-stub'
  document.head.append(stylesheet)
}
