import React, { useEffect, useState } from 'react'
import API from '../services/api'

export default function Admin(){
  const [products,setProducts]=useState([])
  const [orders,setOrders]=useState([])
  const [form,setForm]=useState({name:'',price:0})
  useEffect(()=>{ load() },[])
  const load=async()=>{ setProducts((await API.get('/products')).data); setOrders((await API.get('/orders')).data) }
  const create=async()=>{ await API.post('/products', form); setForm({name:'',price:0}); load() }
  const updateOrder = async (id,status)=>{ await API.put(`/orders/${id}`, { status }); load() }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Admin Dashboard</h2>
      <section className="mb-6">
        <h3 className="font-semibold">Add product</h3>
        <input className="border p-2 mr-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="border p-2 mr-2 w-24" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:parseFloat(e.target.value||0)})} />
        <button className="bg-blue-600 text-white px-3" onClick={create}>Add</button>
      </section>
      <section className="mb-6">
        <h3 className="font-semibold">Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {products.map(p=> <div key={p._id} className="border p-2">{p.name} — ${p.price}</div>)}
        </div>
      </section>
      <section>
        <h3 className="font-semibold">Orders</h3>
        <div className="space-y-2">
          {orders.map(o=> (
            <div key={o._id} className="border p-2">
              <div>User: {o.user?.email}</div>
              <div>Total: ${o.totalPrice}</div>
              <div>Status: {o.status}</div>
              <div className="mt-2">
                <button className="mr-2" onClick={()=>updateOrder(o._id,'Processing')}>Processing</button>
                <button onClick={()=>updateOrder(o._id,'Delivered')}>Delivered</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
