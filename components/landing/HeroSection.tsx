'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { normalizeMSISDN, isValidUAEMSISDN } from '@/lib/msisdn'
import { useLang } from '@/components/LangContext'

interface Props {
  msisdn: string | null
  clickid: string | undefined
}

export function HeroSection({ msisdn, clickid }: Props) {
  const router = useRouter()
  const { t } = useLang()
  const [rawPhone, setRawPhone] = useState(msisdn ?? '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const isHeaderDetected = !!msisdn

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    const normalized = normalizeMSISDN(rawPhone)
    if (!normalized || !isValidUAEMSISDN(normalized)) {
      setError(t.error_invalid)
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
        setError(data.message || t.error_failed)
      }
    } catch {
      setError(t.error_network)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="relative min-h-screen bg-navy flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,215,0,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase" style={{color:'#FFD700'}}>
        <span className="text-2xl">⚽</span>
        <span>{t.badge}</span>
      </div>

      <h1 className="text-5xl md:text-7xl text-white text-center leading-none mb-2 font-bold" style={{fontFamily:'var(--font-bebas),sans-serif',textShadow:'0 0 30px rgba(255,215,0,0.3)'}}>
        {t.hero1}<br />
        <span style={{color:'#FFD700'}}>{t.hero2}</span><br />
        {t.hero3}
      </h1>

      <p className="text-gray-300 text-center text-sm mt-3 mb-8">
        {t.subtitle}
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <div className="relative mb-3">
          {isHeaderDetected ? (
            <div className="w-full px-4 py-4 rounded-xl text-white text-center text-lg tracking-widest" style={{background:'#172542',border:'1px solid rgba(255,215,0,0.3)'}}>
              {rawPhone.slice(0, 5) + '****' + rawPhone.slice(-2)}
              <span className="block text-xs mt-1" style={{color:'#FFD700'}}>{t.phone_detected}</span>
            </div>
          ) : (
            <div className="flex rounded-xl overflow-hidden" style={{background:'#172542',border:'1px solid #1C2D4F'}}>
              <div
                className="flex items-center gap-1.5 px-3 font-semibold text-white flex-shrink-0"
                style={{background:'#1C2D4F',borderRight:'1px solid rgba(255,255,255,0.1)'}}
                dir="ltr"
              >
                <span className="text-xl">🇦🇪</span>
                <span className="text-sm">+971</span>
              </div>
              <input
                type="tel"
                value={rawPhone}
                onChange={e => setRawPhone(e.target.value)}
                placeholder={t.phone_placeholder}
                dir="ltr"
                className="flex-1 px-3 py-4 text-white placeholder-gray-500 text-lg outline-none bg-transparent"
                required
              />
            </div>
          )}
        </div>

        {error && (
          <p className="text-sm text-center mb-3" style={{color:'#E8334A'}}>{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-xl font-bold text-xl disabled:opacity-60 disabled:cursor-not-allowed transition-all active:scale-95"
          style={{background:'linear-gradient(to right, #FFD700, #FFE566)',color:'#060B18',boxShadow:'0 0 20px rgba(255,215,0,0.4)'}}
        >
          {loading ? t.cta_loading : t.cta}
        </button>

        <p className="text-gray-500 text-xs text-center mt-3">
          {t.terms}
        </p>
      </form>
    </section>
  )
}
