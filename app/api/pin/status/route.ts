// app/api/pin/status/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { checkStatus } from '@/lib/vasvas'
import { firePostback } from '@/lib/voluum'

export async function GET(req: NextRequest) {
  const txid = req.nextUrl.searchParams.get('txid')

  if (!txid) {
    return NextResponse.json({ status: 'error', message: 'Missing txid' }, { status: 400 })
  }

  const supabase = createServerSupabaseClient()

  const { data: row } = await supabase
    .from('transactions')
    .select('id, clickid')
    .eq('txid', txid)
    .single()

  if (!row) {
    return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 })
  }

  let cpRes
  try {
    cpRes = await checkStatus(txid)
  } catch (err) {
    console.error('[pin/status] CP API error:', err)
    return NextResponse.json({ status: 'error', message: 'Service unavailable' }, { status: 502 })
  }

  if (cpRes.stateCode === 0) {
    const now = new Date().toISOString()
    await supabase
      .from('transactions')
      .update({
        status: 'subscribed',
        state_code: 0,
        pin_verified_at: now,
        converted: true,
        converted_at: now,
      })
      .eq('txid', txid)

    if (row.clickid) await firePostback(txid, row.clickid)

    return NextResponse.json({ status: 'subscribed' })
  }

  if (cpRes.stateCode === 1) {
    await supabase
      .from('transactions')
      .update({ status: 'failed', state_code: 1 })
      .eq('txid', txid)

    return NextResponse.json({ status: 'failed' })
  }

  return NextResponse.json({ status: 'processing' })
}
