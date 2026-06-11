// __tests__/lib/vasvas.test.ts
import { requestPIN, verifyPIN, checkStatus } from '@/lib/vasvas'

const mockFetch = jest.fn()
global.fetch = mockFetch

beforeEach(() => mockFetch.mockClear())

process.env.CP_API_BASE   = 'https://cp.example.com'
process.env.CP_OFFER_ID   = 'TEST_OFFER_ID'
process.env.CP_AFF_ID     = 'TEST_AFF_ID'
process.env.CP_TOKEN      = 'test-token'

describe('requestPIN', () => {
  it('calls correct URL with msisdn and token', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true, json: async () => ({ stateCode: 0, txid: 'abc123', msg: null }) })
    const result = await requestPIN('971501234567', 'cid_xyz')
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('cp.example.com/c/pin/TEST_OFFER_ID/TEST_AFF_ID'),
      expect.any(Object)
    )
    expect(mockFetch.mock.calls[0][0]).toContain('msisdn=971501234567')
    expect(mockFetch.mock.calls[0][0]).toContain('token=test-token')
    expect(mockFetch.mock.calls[0][0]).toContain('cid=cid_xyz')
    expect(result.txid).toBe('abc123')
  })
})

describe('verifyPIN', () => {
  it('calls correct URL with txid and pin', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true, json: async () => ({ stateCode: 0, msg: null }) })
    await verifyPIN('txid_123', '1234')
    expect(mockFetch.mock.calls[0][0]).toContain('pin/verify')
    expect(mockFetch.mock.calls[0][0]).toContain('txid=txid_123')
    expect(mockFetch.mock.calls[0][0]).toContain('pin=1234')
  })
})

describe('checkStatus', () => {
  it('calls correct URL with txid', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true, json: async () => ({ stateCode: 2, msg: null }) })
    const result = await checkStatus('txid_123')
    expect(mockFetch.mock.calls[0][0]).toContain('pin/check')
    expect(mockFetch.mock.calls[0][0]).toContain('txid=txid_123')
    expect(result.stateCode).toBe(2)
  })
})
