// app/success/page.tsx
export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-navy flex flex-col items-center justify-center px-4 py-16 text-center">
      <div className="text-6xl mb-6">🏆</div>
      <h1 className="text-white text-3xl font-bold mb-3">You&apos;re Subscribed!</h1>
      <p className="text-gray-300 mb-2">Welcome to ShemarooMe Pro</p>
      <p className="font-semibold mb-8" style={{color:'#FFD700'}}>Watch all 64 FIFA World Cup 2026™ matches live</p>

      <div className="space-y-3 w-full max-w-xs">
        <a
          href="https://play.google.com/store/apps/details?id=com.shemaroome.android"
          className="block w-full py-4 rounded-xl font-bold text-center"
          style={{background:'linear-gradient(to right, #FFD700, #FFE566)',color:'#060B18'}}
        >
          Download on Android
        </a>
        <a
          href="https://apps.apple.com/app/shemaroome/id1067581449"
          className="block w-full py-4 rounded-xl font-bold text-center"
          style={{background:'linear-gradient(to right, #FFD700, #FFE566)',color:'#060B18'}}
        >
          Download on iOS
        </a>
      </div>

      <p className="text-gray-500 text-xs mt-8">
        AED 3.25/day · To unsubscribe SMS STOP to 1234
      </p>
    </main>
  )
}
