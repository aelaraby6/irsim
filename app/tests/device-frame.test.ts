import { describe, expect, it } from 'vitest'
import { BEZEL, deviceOf, isDevice } from '../src/lib/device-frame'

describe('isDevice', () => {
  it('accepts phone, tablet and none only', () => {
    expect(isDevice('phone')).toBe(true)
    expect(isDevice('tablet')).toBe(true)
    expect(isDevice('none')).toBe(true)
    expect(isDevice('desktop')).toBe(false)
    expect(isDevice(null)).toBe(false)
    expect(isDevice(undefined)).toBe(false)
  })
})

describe('deviceOf', () => {
  it('lets a valid flag win over the size', () => {
    expect(deviceOf('phone', 1280, 800)).toBe('phone')
    expect(deviceOf('tablet', 390, 844)).toBe('tablet')
    expect(deviceOf('none', 390, 844)).toBe('none')
    expect(deviceOf('invalid', 390, 844)).toBe('phone')
  })

  it('matches phone presets in both orientations', () => {
    expect(deviceOf(undefined, 390, 844)).toBe('phone')
    expect(deviceOf(undefined, 844, 390)).toBe('phone')
    expect(deviceOf(undefined, 430, 932)).toBe('phone')
    expect(deviceOf(undefined, 932, 430)).toBe('phone')
  })

  it('guesses phone for narrow tall boards', () => {
    expect(deviceOf(undefined, 375, 812)).toBe('phone')
    expect(deviceOf(undefined, 390, 2600)).toBe('phone')
    expect(deviceOf(undefined, 320, 820)).toBe('none')
    expect(deviceOf(undefined, 454, 960)).toBe('none')
    expect(deviceOf(undefined, 360, 240)).toBe('none')
  })

  it('matches tablet presets in both orientations', () => {
    expect(deviceOf(undefined, 768, 1024)).toBe('tablet')
    expect(deviceOf(undefined, 1024, 768)).toBe('tablet')
    expect(deviceOf(undefined, 820, 1180)).toBe('tablet')
    expect(deviceOf(undefined, 1180, 820)).toBe('tablet')
    expect(deviceOf(undefined, 834, 1194)).toBe('tablet')
    expect(deviceOf(undefined, 1194, 834)).toBe('tablet')
    expect(deviceOf(undefined, 1024, 1366)).toBe('tablet')
    expect(deviceOf(undefined, 1366, 1024)).toBe('tablet')
  })

  it('returns none for desktop and card sizes', () => {
    expect(deviceOf(undefined, 1280, 800)).toBe('none')
    expect(deviceOf(undefined, 1440, 900)).toBe('none')
    expect(deviceOf(undefined, 360, 240)).toBe('none')
  })
})

describe('BEZEL', () => {
  it('defines phone and tablet dimensions', () => {
    expect(BEZEL.phone).toEqual({ side: 12, top: 28, bottom: 20, outer: 56, screen: 44 })
    expect(BEZEL.tablet).toEqual({ side: 18, top: 18, bottom: 18, outer: 32, screen: 18 })
  })
})
