import { formatNumber } from '../formatNumber.ts'

function format(value: number | string, locale: string, options?: Intl.NumberFormatOptions) {
  return formatNumber(value, locale, options).replaceAll(/\s/g, ' ')
}

describe('given the formatNumber helper', () => {
  describe('when no options are given', () => {
    it('then 2 fraction digits are kept', () => {
      expect(format(1000, 'en-US')).toBe('1,000.00')
      expect(format('1234.5', 'en-US')).toBe('1,234.50')
    })
  })

  describe('when only maximumFractionDigits is given', () => {
    it('then the default minimum is lowered to the maximum', () => {
      expect(format(1000, 'fr', { maximumFractionDigits: 0 })).toBe('1 000')
      expect(format(1000.4, 'en-US', { maximumFractionDigits: 1 })).toBe('1,000.4')
      expect(format(1000, 'en-US', { maximumFractionDigits: 1 })).toBe('1,000.0')
    })

    it('then a maximum above 2 keeps 2 minimum digits', () => {
      expect(format(1000, 'en-US', { maximumFractionDigits: 4 })).toBe('1,000.00')
    })
  })

  describe('when minimumFractionDigits is given', () => {
    it('then it is kept as is', () => {
      expect(format(1000, 'en-US', { minimumFractionDigits: 0 })).toBe('1,000')
      expect(format(1000, 'en-US', { minimumFractionDigits: 1, maximumFractionDigits: 3 })).toBe('1,000.0')
    })

    it('then a minimum above the maximum still throws', () => {
      expect(() => formatNumber(1000, 'en-US', { minimumFractionDigits: 3, maximumFractionDigits: 1 })).toThrow('[maz-ui](FilterNumber)')
    })
  })

  describe('when the arguments are invalid', () => {
    it('then it throws', () => {
      expect(() => formatNumber(undefined as unknown as number, 'en')).toThrow('number')
      expect(() => formatNumber(1, undefined as unknown as string)).toThrow('locale')
      expect(() => formatNumber(1, 1 as unknown as string)).toThrow('string')
    })
  })
})
