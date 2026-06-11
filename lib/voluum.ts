// lib/voluum.ts
import { createServerSupabaseClient } from './supabase'

export function buildPostbackURL(clickid: string): string {
  const template = process.env.VOLUUM_POSTBACK_URL!
  const payout   = process.env.VOLUUM_PAYOUT || '3.5'
  return template
    .replace('[click_id]', encodeURIComponent(clickid))
    .replace('[payout]', payout)
}

export async function firePostback(txid: string, clickid: string): Promise<void> {
  const supabase = createServerSupabaseClient()

  const { data } = await supabase
    .from('transactions')
    .select('postback_fired')
    .eq('txid', txid)
    .single()

  if (!data || data.postback_fired) return

  const url = buildPostbackURL(clickid)

  try {
    await fetch(url, { cache: 'no-store' })
    await supabase
      .from('transactions')
      .update({
        postback_fired: true,
        postback_fired_at: new Date().toISOString(),
      })
      .eq('txid', txid)
    console.log(`[voluum] postback fired for txid=${txid}`)
  } catch (err) {
    console.error('[voluum] postback failed:', err)
  }
}
