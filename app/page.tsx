// app/page.tsx
import { headers } from 'next/headers'
import { extractMSISDNFromHeaders, normalizeMSISDN } from '@/lib/msisdn'
import { HeroSection }   from '@/components/landing/HeroSection'
import { LiveScores }    from '@/components/landing/LiveScores'
import { ContentCards }  from '@/components/landing/ContentCards'
import { MatchStats }    from '@/components/landing/MatchStats'
import { LandingFooter } from '@/components/landing/LandingFooter'

interface Props {
  searchParams: Promise<{ cid?: string }>
}

export default async function LandingPage({ searchParams }: Props) {
  const { cid } = await searchParams
  const headersList = await headers()
  const rawMSISDN = extractMSISDNFromHeaders(headersList)
  const msisdn = rawMSISDN ? normalizeMSISDN(rawMSISDN) : null

  return (
    <main>
      <HeroSection msisdn={msisdn} clickid={cid} />
      <LiveScores />
      <ContentCards />
      <MatchStats />
      <LandingFooter />
    </main>
  )
}
