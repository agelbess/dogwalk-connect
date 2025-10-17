import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function WelcomePage() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome</h1>
          <p className="text-gray-600">Your template application is ready!</p>
        </div>
        
        <div className="space-y-4">
          {isAuthenticated ? (
            <Link
              to="/profile"
              className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
            >
              Go to Profile
            </Link>
          ) : (
            <Link
              to="/login"
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
            >
              Get Started
            </Link>
          )}
          
          <div className="text-sm text-gray-500">
            <p>This is a passwordless authentication template</p>
            <p>using MongoDB, Node.js, React, and Tailwind CSS</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WelcomePage
