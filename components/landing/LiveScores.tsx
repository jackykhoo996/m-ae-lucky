'use client'

import { MATCHES } from '@/lib/fixtures'
import { useLang } from '@/components/LangContext'

export function LiveScores() {
  const { t } = useLang()
  return (
    <section style={{background:'#0C1628'}} className="py-8">
      <div className="px-4 mb-4 flex items-center justify-between">
        <h2 className="text-white font-semibold text-lg flex items-center gap-2">
          {t.live_scores}
          <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{background:'#05D08A'}} />
        </h2>
        <span className="text-gray-500 text-xs">{t.badge}</span>
      </div>

      <div className="flex gap-3 overflow-x-auto px-4 pb-2">
        {MATCHES.map(match => (
          <div
            key={match.id}
            className="flex-shrink-0 w-44 rounded-xl p-3"
            style={{
              background:'#172542',
              border: match.status === 'LIVE' ? '1px solid rgba(255,215,0,0.4)' : '1px solid #1C2D4F',
              boxShadow: match.status === 'LIVE' ? '0 0 12px rgba(255,215,0,0.15)' : 'none',
            }}
          >
            <div className="flex items-center justify-between mb-2" dir="ltr">
              <span className="text-xs font-bold" style={{color: match.status === 'LIVE' ? '#05D08A' : '#6b7280'}}>
                {match.status === 'LIVE' ? `🔴 ${match.minute}'` : match.status === 'FT' ? t.ft : match.time}
              </span>
              <span className="text-gray-600 text-xs">{match.group}</span>
            </div>
            <div className="space-y-1" dir="ltr">
              <div className="flex items-center justify-between">
                <span className="text-white text-sm">{match.homeFlag} {match.homeTeam}</span>
                <span className="text-white font-bold text-sm">{match.homeScore ?? '-'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white text-sm">{match.awayFlag} {match.awayTeam}</span>
                <span className="text-white font-bold text-sm">{match.awayScore ?? '-'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
