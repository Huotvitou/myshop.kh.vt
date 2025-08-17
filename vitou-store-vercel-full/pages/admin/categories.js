import axios from 'axios'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function AdminCategories(){
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const router = useRouter()
  const token = typeof window !== 'undefined' ? localStorage.getItem('token'): ''

  const load = () => axios.get('/api/categories').then(r=>setItems(r.data))
  useEffect(()=>{ if(!token) router.replace('/admin/login'); else load() }, [])

  const add = async (e) => {
    e.preventDefault()
    await axios.post('/api/categories', { name }, { headers: { Authorization: `Bearer ${token}` }})
    setName(''); load()
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <h2 className="text-xl font-bold mb-3">Add Category</h2>
        <form onSubmit={add} className="flex gap-2">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Category name" />
          <button className="btn btn-primary">Add</button>
        </form>
      </div>
      <div>
        <h2 className="text-xl font-bold mb-3">Categories</h2>
        <ul className="space-y-2">
          {items.map(c => (
            <li key={c._id} className="card flex items-center justify-between">
              <div>{c.name}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
