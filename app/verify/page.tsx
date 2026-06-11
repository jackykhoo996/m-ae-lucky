// app/verify/page.tsx
import { redirect } from 'next/navigation'
import { PINVerifyForm } from '@/components/pin/PINVerifyForm'

interface Props {
  searchParams: Promise<{ txid?: string; msisdn?: string }>
}

export default async function VerifyPage({ searchParams }: Props) {
  const { txid, msisdn } = await searchParams
  if (!txid) redirect('/')

  return (
    <main className="min-h-screen bg-navy flex flex-col items-center justify-center px-4 py-16">
      <div className="mb-8 text-center">
        <p className="font-semibold text-sm tracking-wide uppercase mb-2" style={{color:'#FFD700'}}>⚽ FIFA World Cup 2026™</p>
        <h1 className="text-white text-2xl font-bold mb-2">Enter Your PIN</h1>
        <p className="text-gray-400 text-sm">We sent a 4-digit PIN to your Etisalat number via SMS</p>
      </div>
      <PINVerifyForm txid={txid} msisdn={msisdn ?? null} />
    </main>
  )
}
