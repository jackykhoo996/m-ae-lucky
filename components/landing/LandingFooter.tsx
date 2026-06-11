export function LandingFooter() {
  return (
    <footer className="py-8 px-4" style={{background:'#04070F',borderTop:'1px solid #1C2D4F'}}>
      <div className="max-w-lg mx-auto text-center space-y-3">
        <p className="text-gray-500 text-xs leading-relaxed">
          ShemarooMe Pro subscription via Etisalat · <strong className="text-gray-400">AED 3.25/day</strong>
          {' '}· Auto-renewed daily · To unsubscribe, SMS <strong className="text-gray-400">STOP</strong> to 1234
          {' '}or call Etisalat customer care.
        </p>
        <p className="text-gray-600 text-xs">
          By subscribing you agree to the{' '}
          <a href="#" style={{color:'rgba(255,215,0,0.7)'}} className="underline">Terms & Conditions</a>.
          {' '}FIFA World Cup 2026™ is a trademark of FIFA.
        </p>
        <p className="text-gray-700 text-xs">© 2026 ShemarooMe. All rights reserved.</p>
      </div>
    </footer>
  )
}
