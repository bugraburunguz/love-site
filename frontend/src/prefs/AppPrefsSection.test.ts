import { createElement, type ComponentProps } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AppPrefsView } from './AppPrefsSection'

const noop = () => {}
const base: ComponentProps<typeof AppPrefsView> = { motion: 'system', readable: false, haptics: true, showHaptics: false, onMotion: noop, onReadable: noop, onHaptics: noop }
const html = (over: Partial<ComponentProps<typeof AppPrefsView>> = {}) => renderToStaticMarkup(createElement(AppPrefsView, { ...base, ...over }))

describe('AppPrefsView', () => {
  it('offers the three motion states as a radio group, system checked by default', () => {
    const out = html()
    expect(out).toContain('role="radiogroup"')
    expect(out.match(/role="radio"/g)).toHaveLength(3)
    expect(out).toMatch(/role="radio"[^>]*aria-checked="true"[^>]*>[^<]*Sistemi izle/)
    expect(out).toContain('Açık')
    expect(out).toContain('Kapalı')
  })

  it('marks the chosen motion state', () => {
    expect(html({ motion: 'reduce' })).toMatch(/aria-checked="true"[^>]*>[^<]*Açık/)
  })

  it('renders the readable font as a real switch', () => {
    const off = html()
    expect(off).toMatch(/<button[^>]*role="switch"[^>]*aria-checked="false"/)
    expect(html({ readable: true })).toMatch(/role="switch"[^>]*aria-checked="true"/)
  })

  it('shows the vibration switch only where it can work', () => {
    expect(html()).not.toContain('Titreşim')
    expect(html({ showHaptics: true })).toContain('Titreşim')
    expect(html({ showHaptics: true }).match(/role="switch"/g)).toHaveLength(2)
  })

  it('labels every switch (accessible name)', () => {
    for (const m of html({ showHaptics: true }).matchAll(/<button[^>]*role="switch"[^>]*>/g)) {
      expect(m[0]).toMatch(/aria-labelledby="[^"]+"/)
    }
  })
})
