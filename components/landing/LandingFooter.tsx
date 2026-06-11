'use client'

import { useLang } from '@/components/LangContext'

export function LandingFooter() {
  const { t } = useLang()
  return (
    <footer className="py-8 px-4" style={{background:'#04070F',borderTop:'1px solid #1C2D4F'}}>
      <div className="max-w-lg mx-auto text-center space-y-3">
        <p className="text-gray-500 text-xs leading-relaxed">{t.footer_main}</p>
        <p className="text-gray-600 text-xs">
          {t.footer_terms.includes('Terms & Conditions') ? (
            <>
              {t.footer_terms.split('Terms & Conditions')[0]}
              <a href="#" style={{color:'rgba(255,215,0,0.7)'}} className="underline">Terms & Conditions</a>
              {t.footer_terms.split('Terms & Conditions')[1]}
            </>
          ) : (
            <>
              {t.footer_terms.split('الشروط والأحكام')[0]}
              <a href="#" style={{color:'rgba(255,215,0,0.7)'}} className="underline">الشروط والأحكام</a>
              {t.footer_terms.split('الشروط والأحكام')[1]}
            </>
          )}
        </p>
        <p className="text-gray-700 text-xs">{t.footer_copy}</p>
      </div>
    </footer>
  )
}
