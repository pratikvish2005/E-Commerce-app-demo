import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const navigate = useNavigate()
  const logout = ()=>{ localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login') }
  const user = JSON.parse(localStorage.getItem('user')||'null')
  return (
    <header className="bg-white shadow">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="text-xl font-bold">Shop</Link>
        <div className="flex items-center gap-4">
          <Link to="/cart" className="text-sm">Cart</Link>
          {user ? (
            <>
              {user.role==='admin' && <Link to="/admin" className="text-sm">Admin</Link>}
              <button onClick={logout} className="text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
