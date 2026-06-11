'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { type Lang, translations, type Translations } from '@/lib/i18n'

interface LangContextValue {
  lang: Lang
  t: Translations
  toggleLang: () => void
}

const LangContext = createContext<LangContextValue>({
  lang: 'ar',
  t: translations.ar,
  toggleLang: () => {},
})

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('ar')

  useEffect(() => {
    const saved = localStorage.getItem('lang') as Lang | null
    if (saved === 'en' || saved === 'ar') setLang(saved)
  }, [])

  function toggleLang() {
    setLang(prev => {
      const next = prev === 'ar' ? 'en' : 'ar'
      localStorage.setItem('lang', next)
      return next
    })
  }

  return (
    <LangContext.Provider value={{ lang, t: translations[lang], toggleLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
