import { describe, expect, it } from 'vitest'
import { koboToCents, splitDollars, splitNaira } from './money'

describe('money', () => {
  it('formats naira and dollars', () => {
    expect(splitNaira(1250000)).toEqual({ main: '₦12,500', fraction: '.00' })
    expect(splitNaira(-5)).toEqual({ main: '-₦0', fraction: '.05' })
    expect(splitDollars(833)).toEqual({ main: '$8', fraction: '.33' })
  })

  it('converts kobo to cents', () => {
    expect(koboToCents(1250000, 150000)).toBe(833)
  })

  it('rejects fractions of a kobo', () => {
    expect(() => splitNaira(1.5)).toThrow()
  })
})
