import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, deconnecter } = useAuth()
  const navigate = useNavigate()
  const [menuOuvert, setMenuOuvert] = useState(false)

  const handleDeconnexion = () => {
    deconnecter()
    navigate('/')
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">AS</span>
          </div>
          <div className="leading-tight">
            <p className="font-bold text-indigo-700 text-sm">M. Aliou SOW</p>
            <p className="text-xs text-gray-400">Cours en ligne</p>
          </div>
        </Link>

        {/* Menu desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-600 hover:text-indigo-600 text-sm font-medium transition">
            Accueil
          </Link>
          {user?.role === 'prof' && (
            <Link to="/prof" className="text-gray-600 hover:text-indigo-600 text-sm font-medium transition">
              Espace Prof
            </Link>
          )}
        </div>

        {/* Auth desktop */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-800">{user.prenom} {user.nom}</p>
                <p className="text-xs text-indigo-500">{user.niveau || user.role}</p>
              </div>
              <button
                onClick={handleDeconnexion}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">
                Connexion
              </Link>
              <Link to="/register" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
                S'inscrire
              </Link>
            </div>
          )}
        </div>

        {/* Burger mobile */}
        <button
          className="md:hidden text-gray-500"
          onClick={() => setMenuOuvert(!menuOuvert)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOuvert
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Menu mobile */}
      {menuOuvert && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-3">
          <Link to="/" onClick={() => setMenuOuvert(false)} className="text-sm text-gray-700 font-medium">
            Accueil
          </Link>
          {!user ? (
            <>
              <Link to="/login" onClick={() => setMenuOuvert(false)} className="text-sm text-indigo-600 font-medium">
                Connexion
              </Link>
              <Link to="/register" onClick={() => setMenuOuvert(false)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm text-center">
                S'inscrire
              </Link>
            </>
          ) : (
            <button onClick={handleDeconnexion} className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm text-left">
              Déconnexion
            </button>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar