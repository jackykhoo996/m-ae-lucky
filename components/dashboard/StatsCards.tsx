// components/dashboard/StatsCards.tsx
import type { DashboardStats } from '@/types'

interface Props { stats: DashboardStats }

const CARDS = [
  { key: 'total_clicks' as const, label: 'Total Clicks',  fmt: (n: number) => n.toLocaleString() },
  { key: 'pin_requests' as const, label: 'PIN Requests',  fmt: (n: number) => n.toLocaleString() },
  { key: 'pin_verifies' as const, label: 'PIN Verifies',  fmt: (n: number) => n.toLocaleString() },
  { key: 'conversions'  as const, label: 'Conversions',   fmt: (n: number) => n.toLocaleString() },
  { key: 'revenue'      as const, label: 'Revenue (USD)', fmt: (n: number) => `$${n.toFixed(2)}` },
]

export function StatsCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
      {CARDS.map(c => (
        <div key={c.key} className="rounded-xl p-4" style={{background:'#172542',border:'1px solid #1C2D4F'}}>
          <p className="text-gray-400 text-xs mb-1">{c.label}</p>
          <p className="text-white text-2xl font-bold">{c.fmt(stats[c.key])}</p>
        </div>
      ))}
    </div>
  )
}
