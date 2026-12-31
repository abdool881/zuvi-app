function split(minor: number, symbol: string) {
  if (!Number.isSafeInteger(minor)) throw new Error('Money must be an integer')
  const absolute = Math.abs(minor)
  const sign = minor < 0 ? '-' : ''
  return {
    main: `${sign}${symbol}${Math.floor(absolute / 100).toLocaleString('en-NG')}`,
    fraction: `.${String(absolute % 100).padStart(2, '0')}`,
  }
}

export const splitNaira = (kobo: number) => split(kobo, '₦')

export const splitDollars = (cents: number) => split(cents, '$')

export const koboToCents = (kobo: number, usdRateKobo: number) =>
  Math.round((kobo * 100) / usdRateKobo)
