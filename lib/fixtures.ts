// lib/fixtures.ts
export interface Match {
  id: string
  homeTeam: string
  awayTeam: string
  homeFlag: string
  awayFlag: string
  homeScore: number | null
  awayScore: number | null
  status: 'LIVE' | 'FT' | 'upcoming'
  minute?: number
  time: string
  group: string
}

export const MATCHES: Match[] = [
  { id: '1', homeTeam: 'Brazil',    awayTeam: 'Argentina', homeFlag: '🇧🇷', awayFlag: '🇦🇷', homeScore: 2, awayScore: 1, status: 'LIVE',     minute: 67, time: '19:00', group: 'Group A' },
  { id: '2', homeTeam: 'France',    awayTeam: 'Germany',   homeFlag: '🇫🇷', awayFlag: '🇩🇪', homeScore: 1, awayScore: 1, status: 'LIVE',     minute: 45, time: '19:00', group: 'Group B' },
  { id: '3', homeTeam: 'Spain',     awayTeam: 'England',   homeFlag: '🇪🇸', awayFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', homeScore: 3, awayScore: 0, status: 'FT',       time: '16:00', group: 'Group C' },
  { id: '4', homeTeam: 'Portugal',  awayTeam: 'Morocco',   homeFlag: '🇵🇹', awayFlag: '🇲🇦', homeScore: 2, awayScore: 2, status: 'FT',       time: '13:00', group: 'Group D' },
  { id: '5', homeTeam: 'USA',       awayTeam: 'Mexico',    homeFlag: '🇺🇸', awayFlag: '🇲🇽', homeScore: null, awayScore: null, status: 'upcoming', time: '22:00', group: 'Group E' },
  { id: '6', homeTeam: 'Japan',     awayTeam: 'South Korea', homeFlag: '🇯🇵', awayFlag: '🇰🇷', homeScore: null, awayScore: null, status: 'upcoming', time: '22:00', group: 'Group F' },
]

export interface Standing {
  team: string
  flag: string
  played: number
  won: number
  drawn: number
  lost: number
  pts: number
}

export const GROUP_A_STANDINGS: Standing[] = [
  { team: 'Brazil',    flag: '🇧🇷', played: 2, won: 2, drawn: 0, lost: 0, pts: 6 },
  { team: 'Argentina', flag: '🇦🇷', played: 2, won: 1, drawn: 0, lost: 1, pts: 3 },
  { team: 'Uruguay',   flag: '🇺🇾', played: 2, won: 1, drawn: 0, lost: 1, pts: 3 },
  { team: 'Ecuador',   flag: '🇪🇨', played: 2, won: 0, drawn: 0, lost: 2, pts: 0 },
]

export interface TopScorer {
  player: string
  team: string
  flag: string
  goals: number
}

export const TOP_SCORERS: TopScorer[] = [
  { player: 'K. Mbappé',   team: 'France',    flag: '🇫🇷', goals: 4 },
  { player: 'V. Jr.',      team: 'Brazil',    flag: '🇧🇷', goals: 3 },
  { player: 'H. Kane',     team: 'England',   flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', goals: 3 },
  { player: 'L. Messi',    team: 'Argentina', flag: '🇦🇷', goals: 3 },
  { player: 'C. Ronaldo',  team: 'Portugal',  flag: '🇵🇹', goals: 2 },
]
