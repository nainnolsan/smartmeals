'use client'

interface User {
  id: number
  first_name: string
  m_name: string | null
  last_name: string
  user_name: string
}

interface UserDashboardProps {
  user: User
  onLogout: () => void
}

export default function UserDashboard({ user, onLogout }: UserDashboardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          ¡Hola!
        </h1>
        
        <div className="mb-6">
          <p className="text-xl text-gray-600">
            {user.first_name} {user.m_name && user.m_name} {user.last_name}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            @{user.user_name}
          </p>
        </div>

        <button
          onClick={onLogout}
          className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
        >
          Cerrar Sesión
        </button>
      </div>
    </div>
  )
} 