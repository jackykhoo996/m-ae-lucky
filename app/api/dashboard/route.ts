// app/api/dashboard/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import type { DashboardStats } from '@/types'

export async function GET(req: NextRequest) {
  const secret = process.env.DASHBOARD_SECRET
  if (secret) {
    const auth = req.headers.get('authorization')
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  const params  = req.nextUrl.searchParams
  const page    = Math.max(1, parseInt(params.get('page')  ?? '1'))
  const limit   = Math.min(100, Math.max(1, parseInt(params.get('limit') ?? '25')))
  const search  = params.get('search') ?? ''
  const to      = params.get('to')   ?? new Date().toISOString()
  const from    = params.get('from') ?? new Date(Date.now() - 7 * 86_400_000).toISOString()

  const supabase = createServerSupabaseClient()

  const [
    { count: totalClicks   },
    { count: pinRequests   },
    { count: pinVerifies   },
    { count: conversions   },
    { data: revenueRows    },
  ] = await Promise.all([
    supabase.from('transactions').select('*', { count: 'exact', head: true })
      .gte('created_at', from).lte('created_at', to).not('pin_requested_at', 'is', null),
    supabase.from('transactions').select('*', { count: 'exact', head: true })
      .gte('created_at', from).lte('created_at', to).neq('status', 'pending'),
    supabase.from('transactions').select('*', { count: 'exact', head: true })
      .gte('created_at', from).lte('created_at', to).not('pin_verified_at', 'is', null),
    supabase.from('transactions').select('*', { count: 'exact', head: true })
      .gte('created_at', from).lte('created_at', to).eq('converted', true),
    supabase.from('transactions').select('payout')
      .gte('created_at', from).lte('created_at', to).eq('converted', true),
  ])

  const revenue = (revenueRows ?? []).reduce((sum, r) => sum + (r.payout ?? 0), 0)

  const stats: DashboardStats = {
    total_clicks: totalClicks ?? 0,
    pin_requests: pinRequests ?? 0,
    pin_verifies: pinVerifies ?? 0,
    conversions:  conversions ?? 0,
    revenue,
  }

  let query = supabase
    .from('transactions')
    .select(
      'id, created_at, msisdn, clickid, txid, status, converted, postback_fired, payout',
      { count: 'exact' }
    )
    .gte('created_at', from)
    .lte('created_at', to)
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  if (search) {
    query = query.or(`msisdn.ilike.%${search}%,clickid.ilike.%${search}%`)
  }

  const { data: rows, count: total } = await query

  // Mask MSISDN: show first 5 and last 2 digits only
  const maskedRows = (rows ?? []).map(r => ({
    ...r,
    msisdn: r.msisdn.length >= 7
      ? r.msisdn.slice(0, 5) + '***' + r.msisdn.slice(-2)
      : r.msisdn,
  }))

  return NextResponse.json({ stats, rows: maskedRows, total: total ?? 0 })
}
