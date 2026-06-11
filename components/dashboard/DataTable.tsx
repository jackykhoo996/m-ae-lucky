// components/dashboard/DataTable.tsx
import type { DashboardRow } from '@/types'

const STATUS_STYLES: Record<string, { bg: string; color: string }> = {
  pending:       { bg: '#374151', color: '#d1d5db' },
  pin_requested: { bg: '#1e3a5f', color: '#93c5fd' },
  subscribed:    { bg: '#14532d', color: '#86efac' },
  failed:        { bg: '#7f1d1d', color: '#fca5a5' },
  processing:    { bg: '#78350f', color: '#fde68a' },
}

interface Props { rows: DashboardRow[] }

export function DataTable({ rows }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl" style={{border:'1px solid #1C2D4F'}}>
      <table className="w-full text-sm">
        <thead style={{background:'#0C1628'}}>
          <tr className="text-left text-gray-400">
            {['Time','MSISDN','Click ID','TXID','Status','Postback','Payout'].map(h => (
              <th key={h} className="px-4 py-3">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={7} className="text-center text-gray-500 py-8">No records found</td>
            </tr>
          )}
          {rows.map(row => {
            const s = STATUS_STYLES[row.status] ?? STATUS_STYLES.pending
            return (
              <tr key={row.id} style={{background:'#172542',borderBottom:'1px solid #1C2D4F'}}>
                <td className="px-4 py-3 text-gray-300 whitespace-nowrap">
                  {new Date(row.created_at).toLocaleString('en-AE', { timeZone: 'Asia/Dubai' })}
                </td>
                <td className="px-4 py-3 text-white font-mono">{row.msisdn}</td>
                <td className="px-4 py-3 text-gray-400 font-mono text-xs">{row.clickid ?? '—'}</td>
                <td className="px-4 py-3 text-gray-400 font-mono text-xs" style={{maxWidth:'6rem',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{row.txid ?? '—'}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded text-xs font-semibold" style={{background:s.bg,color:s.color}}>
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span style={{color: row.postback_fired ? '#05D08A' : '#4b5563'}}>
                    {row.postback_fired ? '✓ Fired' : '—'}
                  </span>
                </td>
                <td className="px-4 py-3 font-semibold" style={{color:'#FFD700'}}>
                  {row.converted ? `$${Number(row.payout).toFixed(2)}` : '—'}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
