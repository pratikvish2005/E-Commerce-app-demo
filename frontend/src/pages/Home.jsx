import React, { useEffect, useState } from 'react'
import API from '../services/api'
import ProductCard from '../components/ProductCard'

export default function Home(){
  const [products, setProducts] = useState([])
  const [q, setQ] = useState('')
  useEffect(()=>{ fetchProducts() },[])
  const fetchProducts = async ()=>{
    const res = await API.get(`/products?q=${encodeURIComponent(q)}`)
    setProducts(res.data)
  }
  return (
    <div>
      <div className="flex gap-2 mb-4">
        <input className="border p-2 flex-1" placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="bg-blue-600 text-white px-4" onClick={fetchProducts}>Search</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map(p=> <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  )
}
