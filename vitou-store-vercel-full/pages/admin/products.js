import axios from 'axios'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function AdminProducts(){
  const [items, setItems] = useState([])
  const [form, setForm] = useState({name:'', price:'', image:'', categoryName:'General', description:''})
  const router = useRouter()
  const token = typeof window !== 'undefined' ? localStorage.getItem('token'): ''

  const load = () => axios.get('/api/products').then(r=>setItems(r.data))
  useEffect(()=>{ if(!token) router.replace('/admin/login'); else load() }, [])

  const save = async (e) => {
    e.preventDefault()
    await axios.post('/api/products', form, { headers: { Authorization: `Bearer ${token}` }})
    setForm({name:'', price:'', image:'', categoryName:'General', description:''})
    load()
  }
  const del = async (id) => {
    await axios.delete('/api/products/'+id, { headers: { Authorization: `Bearer ${token}` }})
    load()
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <h2 className="text-xl font-bold mb-3">Add / Edit Product</h2>
        <form onSubmit={save} className="space-y-2">
          <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Name" />
          <input value={form.price} onChange={e=>setForm({...form, price:e.target.value})} placeholder="Price" />
          <input value={form.image} onChange={e=>setForm({...form, image:e.target.value})} placeholder="Image URL" />
          <input value={form.categoryName} onChange={e=>setForm({...form, categoryName:e.target.value})} placeholder="Category" />
          <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Description" />
          <button className="btn btn-primary">Save</button>
        </form>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-3">Products</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {items.map(p => (
            <div key={p._id} className="card">
              <img src={p.image} className="w-full h-32 object-cover rounded" />
              <div className="mt-2 font-semibold">{p.name}</div>
              <div className="text-neon-green">${p.price}</div>
              <button onClick={()=>del(p._id)} className="mt-2 px-3 py-1 bg-red-500/80 rounded">Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
