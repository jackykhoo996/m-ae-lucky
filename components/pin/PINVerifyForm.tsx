'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CountdownTimer } from './CountdownTimer'

interface Props {
  txid: string
  msisdn: string | null
}

export function PINVerifyForm({ txid, msisdn }: Props) {
  const router = useRouter()
  const [currentTxid, setCurrentTxid] = useState(txid)
  const [digits, setDigits] = useState(['', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [processing, setProcessing] = useState(false)
  const [expired, setExpired] = useState(false)
  const ref0 = useRef<HTMLInputElement>(null)
  const ref1 = useRef<HTMLInputElement>(null)
  const ref2 = useRef<HTMLInputElement>(null)
  const ref3 = useRef<HTMLInputElement>(null)
  const inputRefs = [ref0, ref1, ref2, ref3]

  async function handleResend() {
    if (!msisdn) return
    setExpired(false)
    setDigits(['', '', '', ''])
    try {
      const res = await fetch('/api/pin/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ msisdn }),
      })
      const data = await res.json()
      if (data.success) {
        setCurrentTxid(data.txid)
      } else {
        setError(data.message || 'Could not resend PIN.')
      }
    } catch {
      setError('Network error. Could not resend PIN.')
    }
  }

  function handleDigit(index: number, value: string) {
    if (!/^\d?$/.test(value)) return
    const next = [...digits]
    next[index] = value
    setDigits(next)
    if (value && index < 3) inputRefs[index + 1].current?.focus()
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs[index - 1].current?.focus()
    }
  }

  const submitPIN = useCallback(async (pin: string) => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/pin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ txid: currentTxid, pin }),
      })
      const data = await res.json()
      if (data.success && !data.processing) {
        router.push('/success')
      } else if (data.processing) {
        setProcessing(true)
      } else {
        setError(data.message || 'Invalid PIN. Please try again.')
        setDigits(['', '', '', ''])
        ref0.current?.focus()
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [currentTxid, router])

  useEffect(() => {
    if (digits.every(d => d !== '')) {
      submitPIN(digits.join(''))
    }
  }, [digits, submitPIN])

  useEffect(() => {
    if (!processing) return
    let attempts = 0
    const interval = setInterval(async () => {
      attempts++
      try {
        const res = await fetch(`/api/pin/status?txid=${currentTxid}`)
        const data = await res.json()
        if (data.status === 'subscribed') {
          clearInterval(interval)
          router.push('/success')
        } else if (data.status === 'failed' || attempts >= 10) {
          clearInterval(interval)
          setProcessing(false)
          setError('Subscription could not be confirmed. Please try again.')
        }
      } catch { /* continue polling */ }
    }, 3000)
    return () => clearInterval(interval)
  }, [processing, currentTxid, router])

  if (processing) {
    return (
      <div className="text-center py-16">
        <div className="w-12 h-12 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{borderColor:'#FFD700',borderTopColor:'transparent'}} />
        <p className="text-white font-semibold">Confirming subscription…</p>
        <p className="text-gray-400 text-sm mt-2">This may take a few seconds</p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex gap-3 justify-center mb-6">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={inputRefs[i]}
            type="tel"
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={e => handleDigit(i, e.target.value)}
            onKeyDown={e => handleKeyDown(i, e)}
            className="w-14 h-16 text-center text-2xl font-bold rounded-xl text-white outline-none transition-colors"
            style={{background:'#172542',border:`2px solid ${d ? '#FFD700' : '#1C2D4F'}`}}
          />
        ))}
      </div>

      {error && <p className="text-sm text-center mb-4" style={{color:'#E8334A'}}>{error}</p>}

      <button
        onClick={() => submitPIN(digits.join(''))}
        disabled={loading || digits.some(d => !d)}
        className="w-full py-4 rounded-xl font-bold text-lg disabled:opacity-60 disabled:cursor-not-allowed transition-all"
        style={{background:'linear-gradient(to right, #FFD700, #FFE566)',color:'#060B18'}}
      >
        {loading ? 'Verifying…' : 'Verify PIN'}
      </button>

      <div className="text-center mt-5 text-sm">
        {!expired ? (
          <p className="text-gray-400">
            Resend PIN in <CountdownTimer seconds={60} onExpire={() => setExpired(true)} />
          </p>
        ) : (
          <button
            onClick={handleResend}
            className="underline"
            style={{color:'#FFD700'}}
            disabled={!msisdn}
          >
            Resend PIN
          </button>
        )}
      </div>
    </div>
  )
}
