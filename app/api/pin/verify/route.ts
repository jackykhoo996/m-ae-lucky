// app/api/pin/verify/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { verifyPIN } from '@/lib/vasvas'
import { firePostback } from '@/lib/voluum'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const { txid, pin } = body

  if (!txid || typeof txid !== 'string') {
    return NextResponse.json({ success: false, message: 'Missing txid' }, { status: 400 })
  }
  if (!pin || !/^\d{4}$/.test(pin)) {
    return NextResponse.json({ success: false, message: 'PIN must be 4 digits' }, { status: 400 })
  }

  const supabase = createServerSupabaseClient()

  const { data: row } = await supabase
    .from('transactions')
    .select('id, clickid, status')
    .eq('txid', txid)
    .single()

  if (!row) {
    return NextResponse.json({ success: false, message: 'Transaction not found' }, { status: 404 })
  }

  if (row.status === 'subscribed') {
    return NextResponse.json({ success: true })
  }

  let cpRes
  try {
    cpRes = await verifyPIN(txid, pin)
  } catch (err) {
    console.error('[pin/verify] CP API error:', err)
    return NextResponse.json({ success: false, message: 'Service unavailable' }, { status: 502 })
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

    return NextResponse.json({ success: true })
  }

  if (cpRes.stateCode === 2) {
    await supabase
      .from('transactions')
      .update({ status: 'processing', state_code: 2 })
      .eq('txid', txid)

    return NextResponse.json({ success: true, processing: true })
  }

  await supabase
    .from('transactions')
    .update({ status: 'failed', state_code: 1 })
    .eq('txid', txid)

  return NextResponse.json({ success: false, message: 'Invalid PIN. Please try again.' })
}
