'use client'

import { LangProvider, useLang } from '@/components/LangContext'
import { LangToggle } from '@/components/LangToggle'
import { HeroSection } from './HeroSection'
import { LiveScores } from './LiveScores'
import { ContentCards } from './ContentCards'
import { MatchStats } from './MatchStats'
import { LandingFooter } from './LandingFooter'

interface Props {
  msisdn: string | null
  clickid: string | undefined
}

function Shell({ msisdn, clickid }: Props) {
  const { lang } = useLang()
  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <LangToggle />
      <main>
        <HeroSection msisdn={msisdn} clickid={clickid} />
        <LiveScores />
        <ContentCards />
        <MatchStats />
        <LandingFooter />
      </main>
    </div>
  )
}

export function ClientShell({ msisdn, clickid }: Props) {
  return (
    <LangProvider>
      <Shell msisdn={msisdn} clickid={clickid} />
    </LangProvider>
  )
}
