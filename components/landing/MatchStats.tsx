import { GROUP_A_STANDINGS, TOP_SCORERS } from '@/lib/fixtures'

export function MatchStats() {
  return (
    <section style={{background:'#0C1628'}} className="py-10 px-4">
      <h2 className="text-white font-semibold text-lg mb-5">Match Statistics</h2>

      <div className="rounded-xl p-4 mb-5" style={{background:'#172542'}}>
        <h3 className="text-sm font-bold mb-3 tracking-wide uppercase" style={{color:'#FFD700'}}>Group A Standings</h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-gray-500">
              <th className="text-left pb-2">Team</th>
              <th className="text-center pb-2">P</th>
              <th className="text-center pb-2">W</th>
              <th className="text-center pb-2">D</th>
              <th className="text-center pb-2">L</th>
              <th className="text-center pb-2" style={{color:'#FFD700'}}>PTS</th>
            </tr>
          </thead>
          <tbody>
            {GROUP_A_STANDINGS.map((s, i) => (
              <tr key={s.team} className={i < 2 ? 'text-white' : 'text-gray-400'}>
                <td className="py-1.5">{s.flag} {s.team}</td>
                <td className="text-center">{s.played}</td>
                <td className="text-center">{s.won}</td>
                <td className="text-center">{s.drawn}</td>
                <td className="text-center">{s.lost}</td>
                <td className="text-center font-bold" style={{color:'#FFD700'}}>{s.pts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl p-4" style={{background:'#172542'}}>
        <h3 className="text-sm font-bold mb-3 tracking-wide uppercase" style={{color:'#FFD700'}}>Top Scorers</h3>
        <div className="space-y-2">
          {TOP_SCORERS.map((s, i) => (
            <div key={s.player} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-xs w-4">{i + 1}</span>
                <span className="text-white text-sm">{s.flag} {s.player}</span>
                <span className="text-gray-500 text-xs">{s.team}</span>
              </div>
              <span className="font-bold" style={{color:'#FFD700'}}>⚽ {s.goals}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
