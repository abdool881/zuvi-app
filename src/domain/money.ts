export function splitNaira(kobo: number) {
  if (!Number.isSafeInteger(kobo)) throw new Error('Kobo must be an integer')
  const absolute = Math.abs(kobo)
  const sign = kobo < 0 ? '-' : ''
  return {
    main: `${sign}₦${Math.floor(absolute / 100).toLocaleString('en-NG')}`,
    fraction: `.${String(absolute % 100).padStart(2, '0')}`,
  }
}
