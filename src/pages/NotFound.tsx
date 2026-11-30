import React from 'react'
import { Link } from 'react-router'

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-8">
      <div className="max-w-lg mx-auto text-center">
        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-lg">
          <div className="text-6xl font-bold text-red-500 mb-4">404</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h1>
          <p className="text-gray-600 text-lg mb-6">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div>
            <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound