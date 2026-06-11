export function ContentCards() {
  const cards = [
    { icon: '📺', title: 'Watch Live',  desc: '64 matches in 4K HD streaming',   gradient: 'rgba(255,215,0,0.2), rgba(255,215,0,0.05)' },
    { icon: '🎬', title: 'Highlights',  desc: 'Instant replays & best goals',     gradient: 'rgba(5,208,138,0.2), rgba(5,208,138,0.05)' },
    { icon: '📊', title: 'Statistics',  desc: 'Live stats & in-depth analysis',    gradient: 'rgba(232,51,74,0.2), rgba(232,51,74,0.05)' },
  ]

  return (
    <section className="bg-navy py-10 px-4">
      <h2 className="text-white font-semibold text-lg mb-5 text-center">
        Everything in <span style={{color:'#FFD700'}}>ShemarooMe Pro</span>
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
