import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function AdminHome(){
  const router = useRouter()
  useEffect(()=>{
    const t = localStorage.getItem('token')
    if(!t) router.replace('/admin/login')
  },[])

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <Link href="/admin/products" className="card">Manage Products</Link>
        <Link href="/admin/categories" className="card">Manage Categories</Link>
        <Link href="/admin/banners" className="card">Manage Banners / Hot Items</Link>
      </div>
    </div>
  )
}
