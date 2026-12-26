const DEFAULT_MINIMUM_FRACTION_DIGITS = 2

export function formatNumber(number: number | string, locale: string, options?: Intl.NumberFormatOptions): string {
  const filterOptions: Intl.NumberFormatOptions = { ...options }

  if (!options || !('minimumFractionDigits' in options)) {
    filterOptions.minimumFractionDigits = Math.min(DEFAULT_MINIMUM_FRACTION_DIGITS, options?.maximumFractionDigits ?? DEFAULT_MINIMUM_FRACTION_DIGITS)
  }

  if (number === undefined) {
    throw new TypeError('[maz-ui](FilterNumber) The `number` attribute is required.')
  }
  if (locale === undefined) {
    throw new TypeError('[maz-ui](FilterNumber) The `locale` attribute is required.')
  }
  if (typeof locale !== 'string') {
    throw new TypeError('[maz-ui](FilterNumber) The `locale` attribute must be a string.')
  }

  try {
    return new Intl.NumberFormat(locale, filterOptions).format(Number(number))
  }
  catch (error) {
    throw new Error(`[maz-ui](FilterNumber) ${error}`, { cause: error })
  }
}
