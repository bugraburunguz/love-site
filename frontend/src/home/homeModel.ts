import type { Album } from '../api/albums'

/** The hour (0-23) in Istanbul, so the greeting does not depend on the device's time zone. */
export function hourInIstanbul(now: Date): number {
  const hour = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Istanbul' }).format(now)
  return Number(hour)
}

export function greetingFor(hour: number): string {
  if (hour >= 5 && hour < 12) return 'Günaydın'
  if (hour >= 12 && hour < 18) return 'İyi günler'
  if (hour >= 18 && hour < 22) return 'İyi akşamlar'
  return 'İyi geceler'
}

export function firstName(displayName: string | undefined | null): string {
  return displayName?.trim().split(/\s+/)[0] ?? ''
}

/**
 * "Günaydın, Ayşe & Can" once the partner is in the space, "Günaydın, Ayşe" for one person. A space without a
 * partner is a normal state (a personal notebook), so nothing here asks for one.
 */
export function welcomeTitle(hour: number, me: string | undefined | null, members: readonly string[]): string {
  const mine = firstName(me)
  const partner = members.map(firstName).find((name) => name && name !== mine)
  const names = [mine, partner].filter(Boolean).join(' & ')
  const greeting = greetingFor(hour)
  return names ? `${greeting}, ${names}` : greeting
}

/** The albums changed last come first (rename, theme, music; uploads and page edits do not touch the album itself). */
export function recentAlbums(albums: readonly Album[], limit: number): Album[] {
  return [...albums].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)).slice(0, limit)
}

/** "2 defter · 1.203 anı"; empty for an empty shelf, and no memory count while every album is still empty. */
export function summaryLine(albums: readonly Album[]): string {
  if (albums.length === 0) return ''
  const memories = albums.reduce((sum, a) => sum + a.mediaCount, 0)
  const parts = [`${albums.length.toLocaleString('tr-TR')} defter`]
  if (memories > 0) parts.push(`${memories.toLocaleString('tr-TR')} anı`)
  return parts.join(' · ')
}
