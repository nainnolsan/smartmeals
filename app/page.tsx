'use client'

import { useState } from 'react'
import AuthForm from '@/components/AuthForm'
import UserList from '@/components/UserList'
import LoginForm from '@/components/LoginForm'
import UserDashboard from '@/components/UserDashboard'

interface User {
  id: number
  first_name: string
  m_name: string | null
  last_name: string
  user_name: string
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'register' | 'users'>('register')
  const [showLogin, setShowLogin] = useState(false)
  const [loggedInUser, setLoggedInUser] = useState<User | null>(null)

  const handleLoginSuccess = (user: User) => {
    setLoggedInUser(user)
    setShowLogin(false)
  }

  const handleLogout = () => {
    setLoggedInUser(null)
  }

  // Si el usuario está logueado, mostrar el dashboard
  if (loggedInUser) {
    return <UserDashboard user={loggedInUser} onLogout={handleLogout} />
  }

  // Si se está mostrando el login
  if (showLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              SmartMeals
            </h1>
            <p className="text-gray-600">
              Sistema de gestión de usuarios
            </p>
          </div>

          {/* Login Form */}
          <div className="flex justify-center">
            <LoginForm onLoginSuccess={handleLoginSuccess} />
          </div>

          {/* Back to main button */}
          <div className="text-center mt-6">
            <button
              onClick={() => setShowLogin(false)}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Volver al inicio
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Vista principal
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            SmartMeals
          </h1>
          <p className="text-gray-600">
            Sistema de gestión de usuarios
          </p>
        </div>

        {/* Login Button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setShowLogin(true)}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
          >
            Iniciar Sesión
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab('register')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'register'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Registrar Usuario
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'users'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Ver Usuarios
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex justify-center">
          {activeTab === 'register' ? (
            <AuthForm />
          ) : (
            <UserList />
          )}
        </div>

        {/* Status Indicator */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Conectado a Supabase
          </div>
        </div>
      </div>
    </div>
  )
} 