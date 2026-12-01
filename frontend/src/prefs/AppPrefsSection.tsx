import { useId, useSyncExternalStore, type ReactNode } from 'react'
import { Card } from '../components/ui'
import { isNativeApp } from '../native/platform'
import {
  applyMotionAttr,
  applyReadableFont,
  readHaptics,
  readMotionPref,
  readReadableFont,
  subscribePrefs,
  writeHaptics,
  writeMotionPref,
  writeReadableFont,
  type MotionPref,
} from './appPrefs'
import './prefs.css'

const MOTION_OPTIONS: { value: MotionPref; label: string }[] = [
  { value: 'system', label: 'Sistemi izle' },
  { value: 'reduce', label: 'Açık' },
  { value: 'full', label: 'Kapalı' },
]

function Switch({ label, hint, checked, onChange }: { label: string; hint: string; checked: boolean; onChange: (next: boolean) => void }) {
  const id = useId()
  return (
    <div className="prefs-switch">
      <div className="prefs-switch__text">
        <span id={`${id}-l`} className="prefs-switch__label">{label}</span>
        <span id={`${id}-d`} className="ui-muted">{hint}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-l`}
        aria-describedby={`${id}-d`}
        className="prefs-switch__btn"
        onClick={() => onChange(!checked)}
      >
        <span className="prefs-switch__knob" aria-hidden="true" />
      </button>
    </div>
  )
}

interface ViewProps {
  motion: MotionPref
  readable: boolean
  haptics: boolean
  /** vibration only exists in the store app */
  showHaptics: boolean
  onMotion: (next: MotionPref) => void
  onReadable: (next: boolean) => void
  onHaptics: (next: boolean) => void
}

export function AppPrefsView({ motion, readable, haptics, showHaptics, onMotion, onReadable, onHaptics }: ViewProps): ReactNode {
  const groupId = useId()
  return (
    <>
      <Card>
        <h2 id={`${groupId}-h`}>Hareketi azalt</h2>
        <p className="ui-muted">Sayfa çevirme, süzülen parçacıklar ve hareketli fotoğraflar sakinleşir. Bu cihaz için geçerlidir.</p>
        <div className="prefs-radios" role="radiogroup" aria-labelledby={`${groupId}-h`}>
          {MOTION_OPTIONS.map((o, i) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={motion === o.value}
              tabIndex={motion === o.value ? 0 : -1}
              className="prefs-radio"
              onClick={() => onMotion(o.value)}
              onKeyDown={(e) => {
                const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
                if (!step) return
                e.preventDefault()
                const next = MOTION_OPTIONS[(i + step + MOTION_OPTIONS.length) % MOTION_OPTIONS.length]
                onMotion(next.value)
                const buttons = e.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="radio"]')
                buttons?.[MOTION_OPTIONS.indexOf(next)]?.focus()
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <h2>Okunabilirlik</h2>
        <Switch
          label="Okunabilir yazı tipi"
          hint="Altyazılarda ve notlarda el yazısı yerine düz, rahat okunan bir yazı tipi kullanılır. Defter temaları değişmez."
          checked={readable}
          onChange={onReadable}
        />
      </Card>

      {showHaptics && (
        <Card>
          <h2>Dokunuş</h2>
          <Switch
            label="Titreşim"
            hint="Sayfa çevirirken ve bir şey silinirken telefon hafifçe titrer."
            checked={haptics}
            onChange={onHaptics}
          />
        </Card>
      )}
    </>
  )
}

/** The device-local preferences of /profil: reduce motion, readable font and (in the app) vibration. */
export default function AppPrefsSection() {
  const motion = useSyncExternalStore(subscribePrefs, readMotionPref, () => 'system' as const)
  const readable = useSyncExternalStore(subscribePrefs, readReadableFont, () => false)
  const haptics = useSyncExternalStore(subscribePrefs, readHaptics, () => true)

  return (
    <AppPrefsView
      motion={motion}
      readable={readable}
      haptics={haptics}
      showHaptics={isNativeApp}
      onMotion={(next) => {
        writeMotionPref(next)
        applyMotionAttr(next)
      }}
      onReadable={(next) => {
        writeReadableFont(next)
        applyReadableFont(next)
      }}
      onHaptics={writeHaptics}
    />
  )
}
