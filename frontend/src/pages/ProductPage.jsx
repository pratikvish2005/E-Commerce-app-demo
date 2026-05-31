import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import API from '../services/api'

export default function ProductPage(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const nav = useNavigate()
  useEffect(()=>{ API.get(`/products/${id}`).then(r=>setProduct(r.data)) },[id])
  const add = async ()=>{
    await API.post('/cart/add', { productId: id, quantity: qty })
    nav('/cart')
  }
  if (!product) return <div>Loading...</div>
  return (
    <div className="max-w-3xl mx-auto">
      <img src={product.image||'https://via.placeholder.com/600'} className="w-full h-72 object-cover mb-4" />
      <h2 className="text-2xl font-bold">{product.name}</h2>
      <p className="text-gray-700">${product.price}</p>
      <p className="mt-2">{product.description}</p>
      <div className="mt-4 flex gap-2">
        <input type="number" value={qty} min={1} onChange={e=>setQty(Number(e.target.value))} className="border p-2 w-24" />
        <button className="bg-blue-600 text-white px-4" onClick={add}>Add to cart</button>
      </div>
    </div>
  )
}
