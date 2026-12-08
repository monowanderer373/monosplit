import {describe, expect, it} from 'vitest'
import {THEMES, getThemeById, resolveThemeId} from './themes'

describe('theme registry', () => {
  it('keeps Denim & Paper as the default and adds Ticket Stub', () => {
    expect(resolveThemeId('solid-vintage')).toBe('solid-vintage')
    expect(resolveThemeId('ticket-stub')).toBe('ticket-stub')
    expect(getThemeById('solid-vintage')?.name).toBe('Denim & Paper')
    expect(getThemeById('ticket-stub')?.name).toBe('Ticket Stub')
    expect(THEMES.map((theme) => theme.id)).toEqual(['solid-vintage', 'ticket-stub'])
  })

  it('falls back to the original theme for unknown persisted ids', () => {
    expect(resolveThemeId('retired-paper')).toBe('solid-vintage')
    expect(resolveThemeId(null)).toBe('solid-vintage')
  })
})
