import { formatCurrency } from '../formatCurrency.ts'

function format(value: number | string, locale: string, options: Parameters<typeof formatCurrency>[2]) {
  return formatCurrency(value, locale, options).replaceAll(/\s/g, ' ')
}

describe('given the formatCurrency helper', () => {
  describe('when only the currency is given', () => {
    it('then 2 fraction digits are kept', () => {
      expect(format(1000, 'fr', { currency: 'EUR' })).toBe('1 000,00 €')
      expect(format('69', 'en-US', { currency: 'USD' })).toBe('$69.00')
    })
  })

  describe('when only maximumFractionDigits is given', () => {
    it('then the default minimum is lowered to the maximum', () => {
      expect(format(1000, 'fr', { currency: 'EUR', maximumFractionDigits: 0 })).toBe('1 000 €')
      expect(format(1000.4, 'en-US', { currency: 'USD', maximumFractionDigits: 1 })).toBe('$1,000.4')
    })

    it('then a maximum above 2 keeps 2 minimum digits', () => {
      expect(format(1000, 'en-US', { currency: 'USD', maximumFractionDigits: 4 })).toBe('$1,000.00')
    })
  })

  describe('when minimumFractionDigits is given', () => {
    it('then it is kept as is', () => {
      expect(format(1000, 'en-US', { currency: 'USD', minimumFractionDigits: 0 })).toBe('$1,000')
    })

    it('then a minimum above the maximum still throws', () => {
      expect(() => formatCurrency(1000, 'en-US', { currency: 'USD', minimumFractionDigits: 3, maximumFractionDigits: 1 })).toThrow('[maz-ui](FilterCurrency)')
    })
  })

  describe('when round is true', () => {
    it('then the amount is floored without fraction digits', () => {
      expect(format(1000.9, 'en-US', { currency: 'USD', round: true })).toBe('$1,000')
    })

    it('then it works with maximumFractionDigits', () => {
      expect(format(1000.9, 'en-US', { currency: 'USD', round: true, maximumFractionDigits: 0 })).toBe('$1,000')
      expect(format(1000.9, 'en-US', { currency: 'USD', round: true, maximumFractionDigits: 1 })).toBe('$1,000')
    })
  })

  describe('when the arguments are invalid', () => {
    it('then it throws', () => {
      expect(() => formatCurrency(undefined as unknown as number, 'en', { currency: 'USD' })).toThrow('number')
      expect(() => formatCurrency(1, undefined as unknown as string, { currency: 'USD' })).toThrow('locale')
      expect(() => formatCurrency(1, 1 as unknown as string, { currency: 'USD' })).toThrow('string')
      expect(() => formatCurrency(1, 'en', {} as any)).toThrow('currency')
    })
  })
})
