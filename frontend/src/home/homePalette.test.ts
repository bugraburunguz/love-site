import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { contrast } from '../themes/contrast'

const css = readFileSync(fileURLToPath(new URL('./memoryHome.css', import.meta.url)), 'utf8')

/** The --ui-* colours declared in the block that starts with `selector {` (the first match). */
function block(selector: string): Record<string, string> {
  const start = css.indexOf(selector + ' {')
  if (start < 0) throw new Error(`no block for ${selector}`)
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start))
  const vars: Record<string, string> = {}
  for (const m of body.matchAll(/(--ui-[\w-]+)\s*:\s*(#[0-9a-f]{6})\s*;/gi)) vars[m[1]] = m[2]
  return vars
}

const light = block('.memhome')
const darkAuto = block(':root:not([data-theme="light"]) .memhome')
const darkForced = block(':root[data-theme="dark"] .memhome')

describe('Memory Home palette (Cozy Vanilla / Midnight Letters)', () => {
  it('uses the decided Cozy Vanilla colours', () => {
    expect(light['--ui-bg'].toLowerCase()).toBe('#f5efe6')
    expect(light['--ui-surface'].toLowerCase()).toBe('#fffcf7')
    expect(light['--ui-border'].toLowerCase()).toBe('#ded2c3')
    expect(light['--ui-ink'].toLowerCase()).toBe('#493c33')
    expect(light['--ui-primary-soft'].toLowerCase()).toBe('#f0e3d9')
  })

  it('has the Midnight Letters colours in the automatic and the forced dark mode alike', () => {
    expect(darkAuto['--ui-bg'].toLowerCase()).toBe('#1c1822')
    expect(darkAuto['--ui-surface'].toLowerCase()).toBe('#2d2633')
    expect(darkForced).toEqual(darkAuto)
  })

  for (const [mode, t] of [['light', light], ['dark', darkAuto]] as const) {
    it(`${mode}: text and controls reach WCAG AA`, () => {
      expect(contrast(t['--ui-ink'], t['--ui-bg'])).toBeGreaterThanOrEqual(7)
      expect(contrast(t['--ui-ink'], t['--ui-surface'])).toBeGreaterThanOrEqual(7)
      expect(contrast(t['--ui-ink-muted'], t['--ui-surface'])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t['--ui-ink-muted'], t['--ui-bg'])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t['--ui-on-primary'], t['--ui-primary'])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t['--ui-primary'], t['--ui-surface'])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t['--ui-primary'], t['--ui-bg'])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t['--ui-ink'], t['--ui-primary-soft'])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t['--ui-ink-muted'], t['--ui-primary-soft'])).toBeGreaterThanOrEqual(4.5)
    })
  }
})
