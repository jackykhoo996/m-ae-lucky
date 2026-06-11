'use client'

import { useState, useEffect } from 'react'

interface Props {
  seconds: number
  onExpire: () => void
}

export function CountdownTimer({ seconds, onExpire }: Props) {
  const [remaining, setRemaining] = useState(seconds)

  useEffect(() => {
    if (remaining <= 0) { onExpire(); return }
    const t = setTimeout(() => setRemaining(r => r - 1), 1000)
    return () => clearTimeout(t)
  }, [remaining, onExpire])

  const mins = Math.floor(remaining / 60).toString().padStart(2, '0')
  const secs = (remaining % 60).toString().padStart(2, '0')

  return (
    <span style={{color: remaining <= 10 ? '#E8334A' : '#9ca3af'}}>
      {mins}:{secs}
    </span>
  )
}
