import { describe, expect, it } from 'vitest'
import { splitNaira } from './money'

describe('splitNaira', () => {
  it('formats naira and kobo', () => {
    expect(splitNaira(1250000)).toEqual({ main: '₦12,500', fraction: '.00' })
    expect(splitNaira(-5)).toEqual({ main: '-₦0', fraction: '.05' })
  })

  it('rejects fractions of a kobo', () => {
    expect(() => splitNaira(1.5)).toThrow()
  })
})
