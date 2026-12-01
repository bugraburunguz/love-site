import { describe, expect, it } from 'vitest'
import type { Album } from '../api/albums'
import { firstName, greetingFor, hourInIstanbul, recentAlbums, summaryLine, welcomeTitle } from './homeModel'

const album = (id: string, over: Partial<Album> = {}): Album => ({
  id,
  title: id,
  themeId: 'cafe',
  musicUrl: null,
  musicName: null,
  createdAt: '2026-01-01T10:00:00Z',
  updatedAt: '2026-01-01T10:00:00Z',
  mediaCount: 0,
  firstShownAt: null,
  lastShownAt: null,
  coverUrl: null,
  ...over,
})

describe('greetingFor', () => {
  it('follows the hour of the day', () => {
    expect(greetingFor(5)).toBe('Günaydın')
    expect(greetingFor(11)).toBe('Günaydın')
    expect(greetingFor(12)).toBe('İyi günler')
    expect(greetingFor(17)).toBe('İyi günler')
    expect(greetingFor(18)).toBe('İyi akşamlar')
    expect(greetingFor(21)).toBe('İyi akşamlar')
    expect(greetingFor(22)).toBe('İyi geceler')
    expect(greetingFor(3)).toBe('İyi geceler')
  })
})

describe('hourInIstanbul', () => {
  it('reads the hour in Istanbul whatever the device time zone is', () => {
    expect(hourInIstanbul(new Date('2026-12-01T05:30:00Z'))).toBe(8)
    expect(hourInIstanbul(new Date('2026-12-01T21:10:00Z'))).toBe(0)
  })
})

describe('firstName', () => {
  it('takes the first word and tolerates an empty name', () => {
    expect(firstName('Ayşe Yılmaz')).toBe('Ayşe')
    expect(firstName('  Can ')).toBe('Can')
    expect(firstName('')).toBe('')
    expect(firstName(undefined)).toBe('')
  })
})

describe('welcomeTitle', () => {
  it('greets one person when the space has no partner (no pressure to add one)', () => {
    expect(welcomeTitle(8, 'Ayşe Yılmaz', ['Ayşe Yılmaz'])).toBe('Günaydın, Ayşe')
    expect(welcomeTitle(8, 'Ayşe', [])).toBe('Günaydın, Ayşe')
  })

  it('names both people when the partner has joined', () => {
    expect(welcomeTitle(20, 'Ayşe Yılmaz', ['Ayşe Yılmaz', 'Can Demir'])).toBe('İyi akşamlar, Ayşe & Can')
  })

  it('greets without a name when none is known', () => {
    expect(welcomeTitle(13, '', [])).toBe('İyi günler')
  })
})

describe('recentAlbums', () => {
  it('lists the most recently changed albums first and caps the list', () => {
    const list = [
      album('a', { updatedAt: '2026-02-01T00:00:00Z' }),
      album('b', { updatedAt: '2026-04-01T00:00:00Z' }),
      album('c', { updatedAt: '2026-03-01T00:00:00Z' }),
    ]
    expect(recentAlbums(list, 2).map((a) => a.id)).toEqual(['b', 'c'])
  })

  it('does not change the list it is given', () => {
    const list = [album('a', { updatedAt: '2026-02-01T00:00:00Z' }), album('b', { updatedAt: '2026-04-01T00:00:00Z' })]
    recentAlbums(list, 5)
    expect(list.map((a) => a.id)).toEqual(['a', 'b'])
  })
})

describe('summaryLine', () => {
  it('counts albums and memories', () => {
    expect(summaryLine([album('a', { mediaCount: 3 }), album('b', { mediaCount: 1200 })])).toBe('2 defter · 1.203 anı')
  })

  it('says nothing for an empty shelf', () => {
    expect(summaryLine([])).toBe('')
  })

  it('leaves out the memories while every album is still empty', () => {
    expect(summaryLine([album('a')])).toBe('1 defter')
  })
})
