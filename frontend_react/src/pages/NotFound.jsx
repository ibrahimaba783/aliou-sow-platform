import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <p className="text-8xl font-bold text-indigo-200">404</p>
      <h1 className="text-2xl font-bold text-gray-800 mt-4">Page introuvable</h1>
      <p className="text-gray-500 mt-2">Cette page n'existe pas.</p>
      <Link to="/" className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
        Retour à l'accueil
      </Link>
    </div>
  )
}

export default NotFound