import { expect, it } from 'vitest'
import { advance } from './childMode'

it('shares foreground intervals and starts rest at the exact cutoff', () => {
  let s = { used: 0, end: 0 }
  for (let i = 0; i < 1800; i++) {
    s = advance(s, i * 1000, i * 1000 + 1000)
    s = advance(s, i * 1000, i * 1000 + 1000)
    if (i === 599) expect(s.used).toBe(600000)
  }
  expect(s.used).toBe(1800000)
  expect(advance(s, null, 8999000)).toEqual(s)
  expect(advance(s, null, 9000000).used).toBe(0)
  expect(advance({ used: 1799900, end: 100 }, 100, 600).end).toBe(200)
})

it('preserves partial budgets through sleep, lobby and short breaks', () => {
  const s = { used: 600000, end: 600000 }
  expect(advance(s, 600000, 7799000)).toEqual(s)
  expect(advance(s, null, 7799000)).toEqual(s)
  expect(advance(s, 7799000, 7799500).used).toBe(600500)
  expect(advance(s, null, 7800000).used).toBe(0)
})
