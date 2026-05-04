import React from 'react';

export function SimpleSidebar({ currentPage, onNavigate }) {
  const navigationItems = [
    { icon: '🏠', label: 'Dashboard', page: 'dashboard' },
    { icon: '📋', label: 'Manuals', page: 'manuals' },
    { icon: '🍳', label: 'Recipes', page: 'recipes' },
    { icon: '📄', label: 'Templates', page: 'templates' },
    { icon: '🤖', label: 'AI Assistant', page: 'ai-assistant' },
    { icon: '👥', label: 'Users & Roles', page: 'users' },
    { icon: '🏢', label: 'Branches', page: 'branches' },
    { icon: '📊', label: 'Reports', page: 'analytics' },
    { icon: '⚙️', label: 'Settings', page: 'settings' },
  ];

  return (
    <aside className="w-64 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <button 
          className="w-full bg-black text-white px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
          onClick={() => onNavigate('create-manual')}
        >
          <span>➕</span>
          <span className="font-medium">New Manual</span>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {navigationItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`w-full flex items-center px-3 py-3 text-left rounded-lg transition-colors ${
                currentPage === item.page
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="text-lg mr-3">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Quick Access */}
      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">Quick Access</p>
        <div className="space-y-2">
          <button 
            onClick={() => onNavigate('api-test')}
            className="w-full flex items-center px-3 py-2 text-left text-sm text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
          >
            <span className="mr-2">🔧</span>
            API Test
          </button>
          <button 
            onClick={() => onNavigate('new-layout')}
            className="w-full flex items-center px-3 py-2 text-left text-sm text-green-600 hover:bg-green-50 rounded-lg transition-colors"
          >
            <span className="mr-2">✨</span>
            New Layout
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-sm">👤</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">Sarah</p>
            <p className="text-xs text-gray-500 truncate">Manager</p>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <span className="text-lg">⚙️</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
