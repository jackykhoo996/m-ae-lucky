// __tests__/lib/voluum.test.ts
import { buildPostbackURL } from '@/lib/voluum'

process.env.VOLUUM_POSTBACK_URL = 'http://citcycle-sative.com/postback?cid=[click_id]&payout=[payout]'
process.env.VOLUUM_PAYOUT = '3.5'

describe('buildPostbackURL', () => {
  it('replaces [click_id] and [payout] tokens', () => {
    const url = buildPostbackURL('cid_abc123')
    expect(url).toBe('http://citcycle-sative.com/postback?cid=cid_abc123&payout=3.5')
  })
  it('URL-encodes special characters in clickid', () => {
    const url = buildPostbackURL('cid abc+def')
    expect(url).toContain('cid=cid%20abc%2Bdef')
  })
})
