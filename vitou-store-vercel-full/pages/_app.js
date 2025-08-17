import '@/styles/globals.css'
import Link from 'next/link'

export default function MyApp({ Component, pageProps }){
  return (
    <div>
      <nav className="sticky top-0 z-50 backdrop-blur bg-black/40 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-xl font-extrabold">
            <span className="text-neon-green">Vitou</span> <span className="text-white/90">Store</span>
          </Link>
          <div className="space-x-4 text-sm">
            <Link href="/products" className="hover:text-neon-green/90">Products</Link>
            <Link href="/how-it-works" className="hover:text-neon-green/90">How it works</Link>
            <Link href="/contact" className="hover:text-neon-green/90">Contact</Link>
            <Link href="/admin/login" className="px-3 py-1 rounded bg-white/10 hover:bg-white/20">Admin</Link>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Component {...pageProps} />
      </main>
      <footer className="border-t border-white/10 mt-16 py-8 text-center text-sm text-white/70">
        © {new Date().getFullYear()} Vitou Store · Vercel + MongoDB
      </footer>
    </div>
  )
}
