import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children, adminRequired=false }){
  const user = JSON.parse(localStorage.getItem('user')||'null')
  if (!user) return <Navigate to="/login" replace />
  if (adminRequired && user.role !== 'admin') return <Navigate to="/" replace />
  return children
}
