// app/dashboard/page.tsx
'use client'

import { useState, useEffect, useCallback } from 'react'
import { StatsCards } from '@/components/dashboard/StatsCards'
import { DataTable }  from '@/components/dashboard/DataTable'
import { Pagination } from '@/components/dashboard/Pagination'
import type { DashboardResponse } from '@/types'

const DATE_PRESETS = [
  { label: 'Today',    days: 0 },
  { label: 'Yesterday',days: 1 },
  { label: 'Last 7d',  days: 7 },
  { label: 'Last 30d', days: 30 },
]

function getFromDate(days: number): string {
  const d = new Date()
  if (days === 0) d.setHours(0, 0, 0, 0)
  else d.setDate(d.getDate() - days)
  return d.toISOString()
}

const EMPTY: DashboardResponse = {
  stats: { total_clicks: 0, pin_requests: 0, pin_verifies: 0, conversions: 0, revenue: 0 },
  rows: [],
  total: 0,
}

export default function DashboardPage() {
  const [data, setData]       = useState<DashboardResponse>(EMPTY)
  const [page, setPage]       = useState(1)
  const [search, setSearch]   = useState('')
  const [preset, setPreset]   = useState(0)
  const [loading, setLoading] = useState(false)

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const from   = getFromDate(DATE_PRESETS[preset].days)
      const to     = new Date().toISOString()
      const params = new URLSearchParams({ page: String(page), limit: '25', from, to })
      if (search) params.set('search', search)
      const headers: Record<string, string> = { 'Content-Type': 'application/json' }
      const secret = process.env.NEXT_PUBLIC_DASHBOARD_SECRET
      if (secret) headers['Authorization'] = `Bearer ${secret}`
      const res  = await fetch(`/api/dashboard?${params}`, { headers })
      const json = await res.json()
      setData(json)
    } finally {
      setLoading(false)
    }
  }, [page, search, preset])

  useEffect(() => { fetchData() }, [fetchData])

  return (
    <main className="min-h-screen p-4 md:p-8" style={{background:'#060B18'}}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-white text-2xl font-bold">ShemarooMe UAE</h1>
            <p className="text-gray-400 text-sm">Etisalat · AED 3.25/day · $3.50 payout</p>
          </div>
          <button
            onClick={fetchData}
            className="text-sm px-3 py-1.5 rounded-lg"
            style={{color:'#FFD700',border:'1px solid rgba(255,215,0,0.3)'}}
          >
            ↻ Refresh
          </button>
        </div>

        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {DATE_PRESETS.map((p, i) => (
            <button
              key={p.label}
              onClick={() => { setPreset(i); setPage(1) }}
              className="flex-shrink-0 px-4 py-1.5 rounded-lg text-sm font-medium transition-colors"
              style={preset === i
                ? { background: '#FFD700', color: '#060B18' }
                : { background: '#172542', color: '#d1d5db', border: '1px solid #1C2D4F' }
              }
            >
              {p.label}
            </button>
          ))}
        </div>

        <StatsCards stats={data.stats} />

        <div className="mb-4">
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search by MSISDN or Click ID…"
            className="w-full md:w-80 px-4 py-2 rounded-lg text-white placeholder-gray-500 text-sm outline-none"
            style={{background:'#172542',border:'1px solid #1C2D4F'}}
          />
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-400">Loading…</div>
        ) : (
          <>
            <DataTable rows={data.rows} />
            <Pagination page={page} total={data.total} limit={25} onPage={setPage} />
          </>
        )}
      </div>
    </main>
  )
}
