import axios from 'axios'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Products(){
  const [items, setItems] = useState([])
  useEffect(()=>{ axios.get('/api/products').then(r=>setItems(r.data)) },[])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">All Products</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map(p => (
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
    </div>
  )
}
