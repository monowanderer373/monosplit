/** @vitest-environment jsdom */
import { describe, expect, it, vi } from 'vitest'

describe('ensureThemeFonts', () => {
  it('loads the Ticket Stub fonts once and only for that theme', async () => {
    vi.resetModules()
    document.head.querySelectorAll('link[data-theme-fonts]').forEach((node) => node.remove())

    const { ensureThemeFonts } = await import('./themeFonts')

    ensureThemeFonts('solid-vintage')
    expect(document.head.querySelector('link[data-theme-fonts]')).toBeNull()

    ensureThemeFonts('ticket-stub')
    ensureThemeFonts('ticket-stub')

    const links = document.head.querySelectorAll<HTMLLinkElement>('link[data-theme-fonts]')
    expect(links).toHaveLength(1)
    expect(links[0].href).toContain('Instrument+Sans')
  })
})
