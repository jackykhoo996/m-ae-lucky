// app/api/pin/request/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { requestPIN } from '@/lib/vasvas'
import { normalizeMSISDN, isValidUAEMSISDN, extractMSISDNFromHeaders } from '@/lib/msisdn'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const { clickid, userAgent } = body
  let { msisdn } = body

  if (clickid !== undefined && (typeof clickid !== 'string' || clickid.length > 256)) {
    return NextResponse.json({ success: false, message: 'Invalid clickid' }, { status: 400 })
  }

  if (!msisdn) {
    msisdn = extractMSISDNFromHeaders(req.headers) ?? ''
  }

  const normalized = normalizeMSISDN(msisdn ?? '')
  if (!normalized || !isValidUAEMSISDN(normalized)) {
    return NextResponse.json(
      { success: false, message: 'Please enter a valid UAE mobile number.' },
      { status: 400 }
    )
  }

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    null

  const supabase = createServerSupabaseClient()

  const { data: row, error } = await supabase
    .from('transactions')
    .insert({
      msisdn: normalized,
      clickid: clickid ?? null,
      ip,
      user_agent: userAgent ?? null,
    })
    .select('id')
    .single()

  if (error || !row) {
    console.error('[pin/request] DB insert error:', error)
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 })
  }

  let cpRes
  try {
    cpRes = await requestPIN(normalized, clickid)
  } catch (err) {
    console.error('[pin/request] CP API error:', err)
    await supabase.from('transactions').update({ status: 'failed' }).eq('id', row.id)
    return NextResponse.json({ success: false, message: 'Service unavailable' }, { status: 502 })
  }

  if (cpRes.stateCode === 0 && cpRes.txid) {
    await supabase
      .from('transactions')
      .update({
        txid: cpRes.txid,
        status: 'pin_requested',
        pin_requested_at: new Date().toISOString(),
      })
      .eq('id', row.id)

    return NextResponse.json({ success: true, txid: cpRes.txid })
  }

  await supabase
    .from('transactions')
    .update({ status: 'failed', state_code: cpRes.stateCode })
    .eq('id', row.id)

  return NextResponse.json({
    success: false,
    message: cpRes.msg || 'Could not send PIN. Please try again.',
  })
}
