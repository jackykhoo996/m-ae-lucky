'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { normalizeMSISDN, isValidUAEMSISDN } from '@/lib/msisdn'

interface Props {
  msisdn: string | null
  clickid: string | undefined
}

export function HeroSection({ msisdn, clickid }: Props) {
  const router = useRouter()
  const [rawPhone, setRawPhone] = useState(msisdn ?? '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const isHeaderDetected = !!msisdn

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    const normalized = normalizeMSISDN(rawPhone)
    if (!normalized || !isValidUAEMSISDN(normalized)) {
      setError('Please enter a valid UAE mobile number (e.g. 0501234567)')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/pin/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          msisdn: normalized,
          clickid: clickid ?? null,
          userAgent: navigator.userAgent,
        }),
      })
      const data = await res.json()
      if (data.success) {
        router.push(`/verify?txid=${data.txid}&msisdn=${encodeURIComponent(normalized)}`)
      } else {
        setError(data.message || 'Failed to send PIN. Please try again.')
      }
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative min-h-screen bg-navy flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,215,0,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase" style={{color:'#FFD700'}}>
        <span className="text-2xl">⚽</span>
        <span>FIFA World Cup 2026™</span>
      </div>

      <h1 className="text-5xl md:text-7xl text-white text-center leading-none mb-2 font-bold" style={{fontFamily:'var(--font-bebas),sans-serif',textShadow:'0 0 30px rgba(255,215,0,0.3)'}}>
        WATCH<br />
        <span style={{color:'#FFD700'}}>EVERY MATCH</span><br />
        LIVE
      </h1>

      <p className="text-gray-300 text-center text-sm mt-3 mb-1">
        ShemarooMe Pro · Powered by Etisalat
      </p>
      <p className="font-semibold text-center mb-8" style={{color:'#FFD700'}}>
        AED 3.25/day · 4-digit PIN verification
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <div className="relative mb-3">
          {isHeaderDetected ? (
            <div className="w-full px-4 py-4 rounded-xl text-white text-center text-lg tracking-widest" style={{background:'#172542',border:'1px solid rgba(255,215,0,0.3)'}}>
              {rawPhone.slice(0, 5) + '****' + rawPhone.slice(-2)}
              <span className="block text-xs mt-1" style={{color:'#FFD700'}}>✓ Number detected automatically</span>
            </div>
          ) : (
            <input
              type="tel"
              value={rawPhone}
              onChange={e => setRawPhone(e.target.value)}
              placeholder="Enter your Etisalat number"
              className="w-full px-4 py-4 rounded-xl text-white placeholder-gray-500 text-center text-lg outline-none transition-colors"
              style={{background:'#172542',border:'1px solid #1C2D4F'}}
              required
            />
          )}
        </div>

        {error && (
          <p className="text-sm text-center mb-3" style={{color:'#E8334A'}}>{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-xl font-bold text-lg disabled:opacity-60 disabled:cursor-not-allowed transition-all active:scale-95"
          style={{background:'linear-gradient(to right, #FFD700, #FFE566)',color:'#060B18',boxShadow:'0 0 20px rgba(255,215,0,0.4)'}}
        >
          {loading ? 'Sending PIN…' : 'Subscribe Now — Get PIN'}
        </button>

        <p className="text-gray-500 text-xs text-center mt-3">
          By subscribing you agree to the <span style={{color:'#FFD700'}}>Terms & Conditions</span>
        </p>
      </form>
    </section>
  )
}
