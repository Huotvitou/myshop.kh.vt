import axios from 'axios'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Home(){
  const [hot, setHot] = useState([])
  const [latest, setLatest] = useState([])

  useEffect(()=>{
    axios.get('/api/banners/hot').then(r=>setHot(r.data))
    axios.get('/api/products?limit=12').then(r=>setLatest(r.data))
  },[])

  return (
    <div className="space-y-12">
      <section className="rounded-2xl border border-white/10 p-10 bg-gradient-to-br from-neon-green/10 via-purple-500/5 to-blue-500/5">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Welcome to <span className="text-neon-green">Vitou Store</span>
        </h1>
        <p className="mt-3 text-white/80 max-w-2xl">Gen‑Z e-commerce with neon vibes. Buy via Telegram.</p>
        <div className="mt-6">
          <Link href="/products" className="btn btn-primary">Shop Products</Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">🔥 Hot Items</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {hot.map(p => (
            <Link key={p._id} href={`/products/${p._id}`} className="card hover:scale-[1.02] transition">
              <img src={p.image} alt={p.name} className="rounded-md w-full h-32 object-cover" />
              <div className="mt-2">
                <div className="font-semibold">{p.name}</div>
                <div className="text-neon-green font-bold">${p.price}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">🛒 Latest Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {latest.map(p => (
            <Link key={p._id} href={`/products/${p._id}`} className="card hover:scale-[1.02] transition">
              <img src={p.image} alt={p.name} className="rounded-md w-full h-40 object-cover" />
              <div className="mt-2">
                <div className="font-semibold line-clamp-1">{p.name}</div>
                <div className="text-white/70 text-sm">{p.categoryName}</div>
                <div className="text-neon-green font-bold">${p.price}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
