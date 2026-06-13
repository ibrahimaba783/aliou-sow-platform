import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Layout from './layouts/Layout'
import RouteProt from './composants/RouteProt'

import Accueil from './pages/Accueil'
import Login from './pages/Login'
import Register from './pages/Register'
import MotDePasseOublie from './pages/MotDePasseOublie'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Accueil /> },
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
      { path: '/mot-de-passe-oublie', element: <MotDePasseOublie /> },
      { path: '/dashboard', element: <RouteProt><Dashboard /></RouteProt> },
      { path: '*', element: <NotFound /> },
    ]
  }
])

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App