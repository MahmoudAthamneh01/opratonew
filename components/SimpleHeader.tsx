import React from 'react';

export function SimpleHeader({ onNavigate, currentPage }) {
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Oprato</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate('dashboard')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'dashboard' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🏠 Dashboard
            </button>
            <button 
              onClick={() => onNavigate('manuals')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'manuals' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📋 Manuals
            </button>
            <button 
              onClick={() => onNavigate('recipes')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'recipes' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🍳 Recipes
            </button>
            <button 
              onClick={() => onNavigate('ai-assistant')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'ai-assistant' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🤖 AI Assistant
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onNavigate('api-test')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              🔧 API Test
            </button>
            
            <button 
              onClick={() => onNavigate('improved-dashboard')}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              ✨ New UI
            </button>

            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900">
              <span className="text-lg">🔔</span>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
            </button>

            {/* User Menu */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-sm">👤</span>
              </div>
              <span className="text-sm font-medium text-gray-900">Sarah</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
