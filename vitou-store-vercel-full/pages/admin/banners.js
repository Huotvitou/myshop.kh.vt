import axios from 'axios'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function AdminBanners(){
  const [hotIds, setHotIds] = useState([])
  const [products, setProducts] = useState([])
  const router = useRouter()
  const token = typeof window !== 'undefined' ? localStorage.getItem('token'): ''

  const load = async () => {
    const [p, h] = await Promise.all([
      axios.get('/api/products'),
      axios.get('/api/banners/hot')
    ])
    setProducts(p.data)
    setHotIds(h.data.map(x=>x._id))
  }

  useEffect(()=>{ if(!token) router.replace('/admin/login'); else load() }, [])

  const toggleHot = async (id) => {
    const has = hotIds.includes(id)
    await axios.post('/api/banners/hot', { id, active: !has }, { headers: { Authorization: `Bearer ${token}` }})
    load()
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Manage Hot Items</h1>
      <div className="grid md:grid-cols-4 gap-3">
        {products.map(p => {
          const active = hotIds.includes(p._id)
          return (
            <div key={p._id} className={"card " + (active ? "ring-2 ring-neon-green" : "")}>
              <img src={p.image} className="w-full h-32 object-cover rounded" />
              <div className="mt-2 font-semibold">{p.name}</div>
              <button onClick={()=>toggleHot(p._id)} className="mt-2 btn w-full">{active ? 'Remove from Hot' : 'Add to Hot'}</button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
