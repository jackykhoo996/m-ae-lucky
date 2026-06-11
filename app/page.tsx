// app/page.tsx
import { headers } from 'next/headers'
import { extractMSISDNFromHeaders, normalizeMSISDN } from '@/lib/msisdn'
import { ClientShell } from '@/components/landing/ClientShell'

interface Props {
  searchParams: Promise<{ cid?: string }>
}

export default async function LandingPage({ searchParams }: Props) {
  const { cid } = await searchParams
  const headersList = await headers()
  const rawMSISDN = extractMSISDNFromHeaders(headersList)
  const msisdn = rawMSISDN ? normalizeMSISDN(rawMSISDN) : null

  return <ClientShell msisdn={msisdn} clickid={cid} />
}
