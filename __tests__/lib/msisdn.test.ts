// __tests__/lib/msisdn.test.ts
import { normalizeMSISDN, isValidUAEMSISDN, extractMSISDNFromHeaders } from '@/lib/msisdn'

describe('normalizeMSISDN', () => {
  it('converts local 05xxxxxxxx to 971xxxxxxxxx', () => {
    expect(normalizeMSISDN('0501234567')).toBe('971501234567')
  })
  it('passes through 971xxxxxxxxx unchanged', () => {
    expect(normalizeMSISDN('971501234567')).toBe('971501234567')
  })
  it('strips leading + from +971xxxxxxxxx', () => {
    expect(normalizeMSISDN('+971501234567')).toBe('971501234567')
  })
  it('converts bare 5xxxxxxxxx (9 digits) to 971xxxxxxxxx', () => {
    expect(normalizeMSISDN('501234567')).toBe('971501234567')
  })
  it('strips spaces and dashes', () => {
    expect(normalizeMSISDN('050 123 4567')).toBe('971501234567')
  })
  it('returns null for invalid input', () => {
    expect(normalizeMSISDN('123')).toBeNull()
    expect(normalizeMSISDN('abcdefghij')).toBeNull()
  })
})

describe('isValidUAEMSISDN', () => {
  it('accepts valid Etisalat number', () => {
    expect(isValidUAEMSISDN('971501234567')).toBe(true)
    expect(isValidUAEMSISDN('971561234567')).toBe(true)
  })
  it('rejects non-UAE numbers', () => {
    expect(isValidUAEMSISDN('447911123456')).toBe(false)
    expect(isValidUAEMSISDN('9715123')).toBe(false)
  })
})

describe('extractMSISDNFromHeaders', () => {
  it('reads x-msisdn header', () => {
    const h = new Headers({ 'x-msisdn': '971501234567' })
    expect(extractMSISDNFromHeaders(h)).toBe('971501234567')
  })
  it('reads x-up-calling-line-id header', () => {
    const h = new Headers({ 'x-up-calling-line-id': '971501234567' })
    expect(extractMSISDNFromHeaders(h)).toBe('971501234567')
  })
  it('returns null when no header present', () => {
    expect(extractMSISDNFromHeaders(new Headers())).toBeNull()
  })
})
