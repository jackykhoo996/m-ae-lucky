'use client'

import { useLang } from '@/components/LangContext'

export function ContentCards() {
  const { t } = useLang()
  const cards = [
    { icon: '📺', title: t.watch_live,   desc: t.watch_desc,      gradient: 'rgba(255,215,0,0.2), rgba(255,215,0,0.05)' },
    { icon: '🎬', title: t.highlights,   desc: t.highlights_desc,  gradient: 'rgba(5,208,138,0.2), rgba(5,208,138,0.05)' },
    { icon: '📊', title: t.statistics,   desc: t.stats_desc,       gradient: 'rgba(232,51,74,0.2), rgba(232,51,74,0.05)' },
  ]

  return (
    <section className="bg-navy py-10 px-4">
      <h2 className="text-white font-semibold text-lg mb-5 text-center">
        <span style={{color:'#FFD700'}}>{t.content_title}</span>
      </h2>
      <div className="grid grid-cols-3 gap-3">
        {cards.map(c => (
          <div
            key={c.title}
            className="rounded-xl p-3 text-center"
            style={{background:`linear-gradient(to bottom, ${c.gradient})`,border:'1px solid rgba(255,255,255,0.05)'}}
          >
            <div className="text-2xl mb-2">{c.icon}</div>
            <div className="text-white text-xs font-semibold mb-1">{c.title}</div>
            <div className="text-gray-400 text-xs leading-tight">{c.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
