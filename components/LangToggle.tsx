'use client'

import { useLang } from './LangContext'

export function LangToggle() {
  const { t, toggleLang } = useLang()
  return (
    <button
      onClick={toggleLang}
      className="fixed top-4 right-4 z-50 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
      style={{background:'rgba(255,215,0,0.15)',border:'1px solid rgba(255,215,0,0.4)',color:'#FFD700'}}
    >
      {t.lang_switch}
    </button>
  )
}
