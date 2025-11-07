import React from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const PrivateRoute = () => {
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated)

  if (typeof isAuthenticated === 'undefined') {
    return null // or a loader, or a default route
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />
}

export default PrivateRoute
