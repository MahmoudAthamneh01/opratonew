import React from 'react';

export function SimpleHeaderFixed({ onNavigate }) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Search and actions */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>

        {/* Right side - Actions and user */}
        <div className="flex items-center space-x-4">
          {/* Language Toggle */}
          <button className="text-sm text-gray-600 hover:text-gray-900 flex items-center space-x-1">
            <span>🌐</span>
            <span>EN</span>
          </button>

          {/* Action Buttons */}
          <button 
            onClick={() => onNavigate('create-manual')}
            className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            New Manual
          </button>

          <button 
            onClick={() => onNavigate('ai-assistant')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Generate SOP
          </button>

          <button 
            onClick={() => onNavigate('api-test')}
            className="bg-purple-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            🔧 API Test
          </button>

          {/* Notifications */}
          <button className="relative p-2 text-gray-600 hover:text-gray-900">
            <span className="text-lg">🔔</span>
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
          </button>

          {/* User Menu */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-sm">👤</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-gray-900">Sarah</p>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <span>▼</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
