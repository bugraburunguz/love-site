import { readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { contrast } from '../themes/contrast'

const css = readFileSync(fileURLToPath(new URL('./ui-tokens.css', import.meta.url)), 'utf8')

/** The custom properties declared inside the first block that starts with `selector {`. */
function block(selector: string): Record<string, string> {
  const start = css.indexOf(selector + ' {')
  if (start < 0) throw new Error(`no block for ${selector}`)
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start))
  const vars: Record<string, string> = {}
  for (const m of body.matchAll(/(--ui-[\w-]+)\s*:\s*([^;]+);/g)) vars[m[1]] = m[2].trim()
  return vars
}

const light = block(':root')
const darkAuto = block(':root:not([data-theme="light"])')
const darkForced = block(':root[data-theme="dark"]')

const COLOURS = ['--ui-bg', '--ui-surface', '--ui-surface-sunk', '--ui-surface-raised', '--ui-ink', '--ui-ink-muted', '--ui-ink-faint',
  '--ui-primary', '--ui-primary-hover', '--ui-primary-active', '--ui-on-primary', '--ui-primary-soft', '--ui-brand', '--ui-secondary',
  '--ui-accent', '--ui-nature', '--ui-gold', '--ui-border', '--ui-border-strong', '--ui-danger', '--ui-success', '--ui-warning',
  '--ui-info', '--ui-shared', '--ui-special', '--ui-paper', '--ui-letter-ink']

/** Every colour of the old burgundy "Romantic Stationery" palette (LS-8). None may stay in a light or a dark token. */
const OLD_BURGUNDY = ['#f7f0e6', '#fffdf9', '#fff1ea', '#4a3426', '#75594a', '#e3d4c1', '#7a2e3a', '#f6dedb', '#d9a5a0', '#c9a36b',
  '#a3261f', '#2f6b3f', '#1f1714', '#2a201c', '#18110f', '#f3e9dc', '#c4b2a2', '#4a3a31', '#eba7b0', '#2a1013', '#4a2a2e', '#b97f7a']

describe('ui tokens (Cozy Vanilla)', () => {
  it('defines every colour in light and dark', () => {
    for (const name of COLOURS) {
      expect(light[name], `light ${name}`).toMatch(/^#[0-9a-f]{6}$/i)
      expect(darkAuto[name], `dark ${name}`).toMatch(/^#[0-9a-f]{6}$/i)
    }
  })

  it('the automatic and the forced dark mode are the same palette', () => {
    expect(darkForced).toEqual(darkAuto)
  })

  it('uses the decided Cozy Vanilla values', () => {
    expect(light).toMatchObject({
      '--ui-bg': '#f5efe6', '--ui-surface': '#fffcf7', '--ui-surface-sunk': '#ede5d9', '--ui-surface-raised': '#ffffff',
      '--ui-ink': '#493c33', '--ui-ink-muted': '#756459', '--ui-ink-faint': '#8c796b', '--ui-brand': '#a47764',
      '--ui-primary-soft': '#f0e3d9', '--ui-on-primary': '#ffffff', '--ui-secondary': '#c9ae91', '--ui-accent': '#b76e79',
      '--ui-nature': '#829478', '--ui-gold': '#c5a572', '--ui-border': '#ded2c3', '--ui-border-strong': '#c9b8a5',
      '--ui-paper': '#fffaf2', '--ui-letter-ink': '#4b3733', '--ui-success': '#487052', '--ui-warning': '#a8752b',
      '--ui-danger': '#a94341', '--ui-info': '#547a9a', '--ui-shared': '#9474b5', '--ui-special': '#b76e79',
    })
    expect(darkAuto).toMatchObject({
      '--ui-primary': '#d6a0a8', '--ui-secondary': '#a69ac4', '--ui-gold': '#c8aa76', '--ui-bg': '#1c1822',
      '--ui-surface': '#2d2633', '--ui-surface-raised': '#39313f', '--ui-surface-sunk': '#241f2a', '--ui-border': '#493d50',
      '--ui-ink': '#f2e7e4', '--ui-ink-muted': '#c9b9c4', '--ui-ink-faint': '#a99ba8',
    })
  })

  it('keeps no colour of the old burgundy palette', () => {
    for (const [mode, t] of [['light', light], ['dark', darkAuto]] as const) {
      for (const [name, value] of Object.entries(t)) {
        expect(OLD_BURGUNDY, `${mode} ${name}`).not.toContain(value.toLowerCase())
      }
    }
  })

  it('uses Cormorant Garamond and Nunito Sans, with no Playfair or Jakarta left in the tokens', () => {
    expect(css).toMatch(/--ui-font-display:\s*'Cormorant Garamond'/)
    expect(css).toMatch(/--ui-font-body:\s*'Nunito Sans'/)
    expect(css).not.toMatch(/Playfair|Jakarta/)
  })

  for (const [mode, t] of [['light', light], ['dark', darkAuto]] as const) {
    it(`${mode}: text is comfortable to read`, () => {
      // body text 7:1 (the design system's own rule), secondary text and controls AA
      for (const ground of ['--ui-bg', '--ui-surface', '--ui-surface-raised']) {
        expect(contrast(t['--ui-ink'], t[ground]), `ink on ${ground}`).toBeGreaterThanOrEqual(7)
        expect(contrast(t['--ui-ink-muted'], t[ground]), `muted on ${ground}`).toBeGreaterThanOrEqual(4.5)
        expect(contrast(t['--ui-primary'], t[ground]), `primary on ${ground}`).toBeGreaterThanOrEqual(4.5)
      }
      expect(contrast(t['--ui-ink-muted'], t['--ui-surface-sunk'])).toBeGreaterThanOrEqual(4.5)
      for (const fill of ['--ui-primary', '--ui-primary-hover', '--ui-primary-active']) {
        expect(contrast(t['--ui-on-primary'], t[fill]), `on-primary on ${fill}`).toBeGreaterThanOrEqual(4.5)
      }
      // the only colours that may carry text besides ink: danger and success
      for (const status of ['--ui-danger', '--ui-success']) {
        for (const ground of ['--ui-surface', '--ui-bg', '--ui-surface-sunk']) {
          expect(contrast(t[status], t[ground]), `${status} on ${ground}`).toBeGreaterThanOrEqual(4.5)
        }
      }
      expect(contrast(t['--ui-primary-hover'], t['--ui-surface-sunk'])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t['--ui-ink'], t['--ui-primary-soft'])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t['--ui-primary-hover'], t['--ui-primary-soft'])).toBeGreaterThanOrEqual(4.5)
    })

    it(`${mode}: faint ink and the indicator colours are for icons, dots and borders (3:1), never for text`, () => {
      for (const name of ['--ui-ink-faint', '--ui-warning', '--ui-info', '--ui-shared', '--ui-special', '--ui-nature']) {
        expect(contrast(t[name], t['--ui-surface']), `${name} on surface`).toBeGreaterThanOrEqual(3)
      }
    })
  }

  it('the brand brown is for decoration only (it fails AA as text on the paper), and the text brown passes', () => {
    expect(contrast(light['--ui-brand'], light['--ui-surface'])).toBeLessThan(4.5)
    expect(contrast(light['--ui-primary'], light['--ui-surface'])).toBeGreaterThanOrEqual(4.5)
  })

  it('loads the design fonts with the Turkish letters', () => {
    const fonts = readFileSync(fileURLToPath(new URL('./fonts.ts', import.meta.url)), 'utf8')
    for (const file of ['cormorant-garamond/latin-ext-600.css', 'cormorant-garamond/latin-ext-500.css', 'nunito-sans/latin-ext-400.css',
      'nunito-sans/latin-ext-600.css', 'nunito-sans/latin-ext-700.css']) {
      expect(fonts).toContain(`@fontsource/${file}`)
    }
    expect(fonts).not.toMatch(/plus-jakarta-sans|playfair-display/)
  })
})

describe('no screen keeps its own palette', () => {
  const srcDir = fileURLToPath(new URL('..', import.meta.url))
  const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
  const cssFiles = walk(srcDir).filter((f) => f.endsWith('.css') && !f.endsWith('ui-tokens.css'))

  it('no stylesheet re-declares the --ui-* colours (the home screen included)', () => {
    for (const file of cssFiles) {
      const text = readFileSync(file, 'utf8')
      expect(text, file).not.toMatch(/--ui-(bg|surface|ink|primary|accent|gold|border|danger|success)[\w-]*\s*:/)
    }
  })

  it('text on the soft fill uses the darker brown (--ui-primary is only 4.2:1 on --ui-primary-soft)', () => {
    for (const file of cssFiles) {
      for (const rule of readFileSync(file, 'utf8').split('}')) {
        if (/background:\s*var\(--ui-primary-soft\)/.test(rule)) {
          expect(rule, file).not.toMatch(/[^-]color:\s*var\(--ui-primary\)/)
          expect(rule, file).not.toMatch(/[^-]color:\s*var\(--ui-ink-muted\)/)
        }
      }
    }
  })

  it('no stylesheet hard-codes an old burgundy colour', () => {
    for (const file of cssFiles) {
      const text = readFileSync(file, 'utf8').toLowerCase()
      for (const old of OLD_BURGUNDY) expect(text, `${file} ${old}`).not.toContain(old)
    }
  })
})
