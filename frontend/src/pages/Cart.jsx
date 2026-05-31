import React, { useEffect, useState } from 'react'
import API from '../services/api'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart(){
  const [items, setItems] = useState([])
  const nav = useNavigate()
  useEffect(()=>{ load() },[])
  const load = async ()=>{ const r = await API.get('/cart'); setItems(r.data) }
  const remove = async (id)=>{ await API.delete(`/cart/remove/${id}`); load() }
  const total = items.reduce((s,i)=>s + i.product.price * i.quantity, 0)
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Cart</h2>
      {items.length===0 && <p>Your cart is empty</p>}
      <div className="space-y-4">
        {items.map(i=> (
          <div key={i.product._id} className="flex items-center gap-4 border p-2">
            <img src={i.product.image||'https://via.placeholder.com/80'} className="w-20 h-20 object-cover" />
            <div className="flex-1">
              <h3 className="font-semibold">{i.product.name}</h3>
              <p>${i.product.price} x {i.quantity}</p>
            </div>
            <button className="text-red-600" onClick={()=>remove(i.product._id)}>Remove</button>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between items-center">
        <div>Total: <strong>${total.toFixed(2)}</strong></div>
        <Link to="/checkout" className="bg-green-600 text-white px-4 py-2">Checkout</Link>
      </div>
    </div>
  )
}
