import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({product}){
  return (
    <div className="border rounded p-4">
      <img src={product.image||'https://via.placeholder.com/300'} alt="" className="w-full h-40 object-cover mb-2" />
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-600">${product.price}</p>
      <div className="mt-2 flex justify-between items-center">
        <Link to={`/product/${product._id}`} className="text-blue-600 text-sm">View</Link>
      </div>
    </div>
  )
}
