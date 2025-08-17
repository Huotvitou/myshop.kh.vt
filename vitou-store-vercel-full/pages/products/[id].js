import axios from 'axios'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

export default function ProductDetail(){
  const router = useRouter()
  const { id } = router.query
  const [p, setP] = useState(null)
  const tg = process.env.NEXT_PUBLIC_TELEGRAM || 'https://t.me/Vitouhuot'

  useEffect(()=>{
    if (!id) return
    axios.get('/api/products/'+id).then(r=>setP(r.data))
  },[id])

  if (!p) return <div>Loading...</div>

  const handleBuy = () => {
    const text = encodeURIComponent(`Order: ${p.name} ($${p.price}) - ID: ${p._id}`)
    window.location.href = `${tg}?start=${text}`
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <img src={p.image} alt={p.name} className="rounded-xl w-full h-80 object-cover" />
      <div>
        <h1 className="text-3xl font-bold">{p.name}</h1>
        <div className="text-white/70">{p.categoryName}</div>
        <div className="text-3xl font-extrabold text-neon-green mt-2">${p.price}</div>
        <p className="mt-4 text-white/80">{p.description}</p>
        <div className="mt-6 flex gap-3">
          <button className="btn btn-primary" onClick={handleBuy}>Buy Now (Telegram)</button>
        </div>
      </div>
    </div>
  )
}
