import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const RouteProt = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  return user ? children : <Navigate to="/login" />
}

export default RouteProt