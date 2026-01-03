
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const isAuth = localStorage.getItem('username')
  return isAuth ? children : <Navigate to="/login" />
}
