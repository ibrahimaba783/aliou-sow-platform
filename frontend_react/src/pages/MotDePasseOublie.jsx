import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'

const MotDePasseOublie = () => {
  const { API } = useAuth()
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [erreur, setErreur] = useState('')
  const [chargement, setChargement] = useState(false)
  const [envoye, setEnvoye] = useState(false)

  const handleSubmit = async e => {
    e.preventDefault()
    setErreur('')
    setMessage('')
    setChargement(true)

    try {
      const res = await axios.post(`${API}/users/mot-de-passe-oublie`, { email })
      setMessage(res.data.message)
      setEnvoye(true)
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur serveur')
    } finally {
      setChargement(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Mot de passe oublié</h1>
          <p className="text-gray-500 text-sm mt-1">
            Entre ton email pour recevoir un lien de réinitialisation
          </p>
        </div>

        {/* Message succès */}
        {envoye ? (
          <div className="text-center">
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-green-700 font-semibold text-sm">{message}</p>
              <p className="text-green-600 text-xs mt-2">
                Vérifie ta boîte mail et clique sur le lien reçu.
              </p>
            </div>
            <Link
              to="/login"
              className="text-indigo-600 font-semibold text-sm hover:underline"
            >
              ← Retour à la connexion
            </Link>
          </div>
        ) : (
          <>
            {/* Erreur */}
            {erreur && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 mb-5 text-sm">
                {erreur}
              </div>
            )}

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="exemple@gmail.com"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>

              <button
                type="submit"
                disabled={chargement}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
              >
                {chargement ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Envoi en cours...
                  </span>
                ) : (
                  'Envoyer le lien'
                )}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Tu te souviens ?{' '}
              <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
                Se connecter
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default MotDePasseOublie