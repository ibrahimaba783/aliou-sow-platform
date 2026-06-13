import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()
const API = 'http://localhost:3000/api'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  const connecter = (data) => {
    localStorage.setItem('token', data.token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
    setToken(data.token)
    setUser(data.user)
  }

  const deconnecter = () => {
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
    setToken(null)
    setUser(null)
  }

  useEffect(() => {
    const verifierToken = async () => {
      if (token) {
        try {
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
          const res = await axios.get(`${API}/users/profil`)
          setUser(res.data)
        } catch {
          deconnecter()
        } finally {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }
    verifierToken()
  }, [token])

  return (
    <AuthContext.Provider value={{ user, token, loading, connecter, deconnecter, API }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)