import React, { useState, useEffect } from 'react'
import API from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Checkout(){
  const [address, setAddress] = useState('')
  const [items, setItems] = useState([])
  const nav = useNavigate()
  useEffect(()=>{ API.get('/cart').then(r=>setItems(r.data)) },[])
  const total = items.reduce((s,i)=>s + i.product.price * i.quantity, 0)
  const submit = async ()=>{
    await API.post('/orders', { products: items.map(i=>({ product: i.product._id, quantity: i.quantity })), totalPrice: total, shippingAddress: address })
    nav('/');
  }
  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Checkout</h2>
      <textarea className="w-full border p-2 mb-2" placeholder="Shipping address" value={address} onChange={e=>setAddress(e.target.value)} />
      <div className="mb-4">Total: <strong>${total.toFixed(2)}</strong></div>
      <button className="bg-blue-600 text-white px-4 py-2" onClick={submit}>Place Order</button>
    </div>
  )
}
