export type Device = 'phone' | 'tablet' | 'none'

export const isDevice = (value: unknown): value is Device =>
  value === 'phone' || value === 'tablet' || value === 'none'

const PHONE_PRESETS: readonly [number, number][] = [
  [390, 844],
  [430, 932],
]

const PHONE_WIDTHS: readonly number[] = [360, 375, 390, 393, 402, 412, 414, 428, 430, 440]

const TABLET_PRESETS: readonly [number, number][] = [
  [768, 1024],
  [820, 1180],
  [834, 1194],
  [1024, 1366],
]

const matchesPreset = (
  presets: readonly [number, number][],
  width: number,
  height: number,
): boolean => presets.some(([w, h]) => (width === w && height === h) || (width === h && height === w))

export function deviceOf(flag: unknown, width: number, height: number): Device {
  if (isDevice(flag)) return flag
  if (
    matchesPreset(PHONE_PRESETS, width, height) ||
    (PHONE_WIDTHS.includes(width) && height >= 1.6 * width)
  ) {
    return 'phone'
  }
  if (matchesPreset(TABLET_PRESETS, width, height)) {
    return 'tablet'
  }
  return 'none'
}

export const BEZEL: Record<
  'phone' | 'tablet',
  { side: number; top: number; bottom: number; outer: number; screen: number }
> = {
  phone: { side: 12, top: 28, bottom: 20, outer: 56, screen: 44 },
  tablet: { side: 18, top: 18, bottom: 18, outer: 32, screen: 18 },
}
