// app/api/callback/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { firePostback } from '@/lib/voluum'

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams

  // Log ALL params — CP callback field names to confirm with AM
  console.log('[callback] raw params:', Object.fromEntries(params.entries()))

  const txid = params.get('txid')
  if (!txid) return new NextResponse('OK', { status: 200 })

  const supabase = createServerSupabaseClient()

  const { data: row } = await supabase
    .from('transactions')
    .select('id, clickid, postback_fired')
    .eq('txid', txid)
    .single()

  if (!row) return new NextResponse('OK', { status: 200 })

  // Accept common success indicators from different CPs
  const statusParam = params.get('status') ?? params.get('result') ?? params.get('code') ?? ''
  const isSuccess =
    statusParam === '0' ||
    statusParam === 'success' ||
    statusParam === 'active' ||
    statusParam === 'subscribed'

  if (isSuccess && !row.postback_fired) {
    const now = new Date().toISOString()
    await supabase
      .from('transactions')
      .update({ converted: true, converted_at: now, status: 'subscribed' })
      .eq('txid', txid)

    if (row.clickid) await firePostback(txid, row.clickid)
  }

  return new NextResponse('OK', { status: 200 })
}
