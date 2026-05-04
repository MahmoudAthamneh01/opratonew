import React, { useState } from 'react';

export function ExactMatchLayout() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className="h-screen flex bg-gradient-soft">
      {/* Sidebar */}
      <aside className="w-64 sidebar-modern flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-soft">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-blue rounded-xl flex items-center justify-center shadow-soft">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Oprato</span>
          </div>
        </div>

        {/* New Manual Button */}
        <div className="p-6">
          <button className="btn-modern w-full smooth-transition hover-lift">
            <span className="mr-2">✨</span>
            <span>New Manual</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4">
          <div className="space-y-2">
            {[
              { icon: '🏠', label: 'Dashboard', page: 'dashboard', active: true },
              { icon: '📋', label: 'Manuals', page: 'manuals' },
              { icon: '🍳', label: 'Recipes', page: 'recipes' },
              { icon: '📄', label: 'Templates', page: 'templates' },
              { icon: '🤖', label: 'AI Assistant', page: 'ai-assistant' },
              { icon: '👥', label: 'Users & Roles', page: 'users' },
              { icon: '🏢', label: 'Branches', page: 'branches' },
              { icon: '📊', label: 'Reports', page: 'reports' },
              { icon: '⚙️', label: 'Settings', page: 'settings' },
            ].map((item) => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className={`nav-item w-full flex items-center px-4 py-3 text-left text-sm ${
                  item.active || currentPage === item.page ? 'active' : 'text-soft-gray hover:text-gray-900'
                }`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Quick Access */}
        <div className="p-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-3 font-semibold">Quick Access</p>
          <button 
            onClick={() => setCurrentPage('api-test')}
            className="w-full flex items-center px-3 py-2 text-left text-sm text-purple-600 hover:bg-purple-50 rounded transition-colors"
          >
            <span className="mr-2">🔧</span>
            Generate SOP
          </button>
        </div>

        {/* Settings */}
        <div className="p-4 border-t border-gray-200">
          <button className="w-full flex items-center px-3 py-2 text-left text-sm text-gray-600 hover:bg-gray-50 rounded transition-colors">
            <span className="mr-3">⚙️</span>
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Search */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-80 pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              {/* Language */}
              <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900">
                <span>🌐</span>
                <span>EN</span>
              </button>

              {/* Buttons */}
              <button className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition-colors">
                New Manual
              </button>
              
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                Generate SOP
              </button>

              <button 
                onClick={() => setCurrentPage('api-test')}
                className="bg-purple-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-purple-700 transition-colors"
              >
                🔧 API Test
              </button>

              {/* Notifications */}
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <span className="text-lg">🔔</span>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
              </button>

              {/* User */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-sm">👤</span>
                </div>
                <span className="text-sm font-medium">Sarah</span>
                <span className="text-gray-400">▼</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto main-content">
          {currentPage === 'dashboard' && (
            <div className="p-8">
              {/* Welcome Message */}
              <div className="mb-8 fade-in-up">
                <h1 className="text-4xl font-bold text-gray-900 mb-3">
                  Good morning, Sarah! 👋
                </h1>
                <p className="text-soft-gray text-xl">
                  Welcome back to The Golden Spoon Steakhouse. Here's what's happening with your operation manuals.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-4 gap-6 mb-10">
                {[
                  { title: 'Total Manuals', value: '248', change: '+12%', icon: '📋', changeColor: 'text-green-600' },
                  { title: 'Active Users', value: '89', change: '+8%', icon: '👥', changeColor: 'text-green-600' },
                  { title: 'Completed Reviews', value: '94%', change: '+3%', icon: '✅', changeColor: 'text-green-600' },
                  { title: 'Avg. Read Time', value: '8m', change: '-2m', icon: '⏱️', changeColor: 'text-red-600' },
                ].map((stat, index) => (
                  <div key={index} className={`stat-card card-modern fade-in-up stagger-${index + 1}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="icon-container">
                        <span className="text-xl">{stat.icon}</span>
                      </div>
                      <span className={`text-sm font-semibold ${stat.changeColor} flex items-center`}>
                        {stat.change.startsWith('+') ? '↗' : '↘'} {stat.change}
                      </span>
                    </div>
                    <div>
                      <p className="text-3xl font-bold metric-highlight mb-2">{stat.value}</p>
                      <p className="text-sm text-soft-gray font-medium">{stat.title}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
                <div className="grid grid-cols-4 gap-6">
                  {[
                    { icon: '📝', title: 'Create Manual', desc: 'Create a new operation manual', color: 'bg-blue-600', hoverColor: 'hover:bg-blue-700' },
                    { icon: '🍳', title: 'View Recipes', desc: 'Manage restaurant recipes', color: 'bg-green-600', hoverColor: 'hover:bg-green-700' },
                    { icon: '🤖', title: 'AI Assistant', desc: 'Generate SOPs with AI', color: 'bg-purple-600', hoverColor: 'hover:bg-purple-700' },
                    { icon: '👤', title: 'Manage Teams', desc: 'User roles & permissions', color: 'bg-orange-600', hoverColor: 'hover:bg-orange-700' },
                  ].map((action, index) => (
                    <div key={index} className={`${action.color} ${action.hoverColor} text-white p-6 rounded-xl transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md hover:scale-105`}>
                      <div className="text-3xl mb-4">{action.icon}</div>
                      <h4 className="font-semibold text-lg mb-2">{action.title}</h4>
                      <p className="text-sm opacity-90">{action.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Manuals */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Manuals</h3>
                  <button className="text-blue-600 text-sm hover:text-blue-700 font-medium hover:underline transition-colors">
                    View All
                  </button>
                </div>
                <div className="divide-y divide-gray-50">
                  {[
                    { title: 'Steak Grilling Procedures', dept: 'Kitchen', time: '2 hours ago', views: '347', status: 'Published', statusColor: 'bg-green-100 text-green-800' },
                    { title: 'Food Safety & Hygiene Protocol', dept: 'Food Safety', time: '5 hours ago', views: '189', status: 'Under Review', statusColor: 'bg-yellow-100 text-yellow-800' },
                    { title: 'Customer Service Excellence', dept: 'Front of House', time: '1 day ago', views: '892', status: 'Published', statusColor: 'bg-green-100 text-green-800' },
                    { title: 'Opening & Closing Checklist', dept: 'Operations', time: '2 days ago', views: '156', status: 'Draft', statusColor: 'bg-gray-100 text-gray-800' },
                  ].map((manual, index) => (
                    <div key={index} className="flex items-center justify-between p-6 hover:bg-gray-25 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                          <span className="text-lg">📋</span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer transition-colors">{manual.title}</h4>
                          <p className="text-sm text-gray-500">{manual.dept} • {manual.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 text-xs rounded-full font-medium ${manual.statusColor}`}>
                          {manual.status}
                        </span>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <span>👁️</span>
                          <span>{manual.views}</span>
                        </div>
                        <button className="text-gray-400 hover:text-gray-600 transition-colors">
                          <span className="text-lg">⋯</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentPage === 'api-test' && (
            <div className="p-8">
              <div className="max-w-6xl mx-auto">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">🔧 API Test Dashboard</h1>
                    <p className="text-gray-600 text-lg">Test all API endpoints and verify system functionality</p>
                  </div>
                  
                  {/* Status Card */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100 mb-8">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Connection Status</h3>
                        <p className="text-gray-600">Backend: <span className="text-green-600 font-medium">✅ Connected</span></p>
                        <p className="text-gray-600">Database: <span className="text-green-600 font-medium">✅ Connected</span></p>
                      </div>
                      <div className="text-4xl">🚀</div>
                    </div>
                  </div>

                  {/* Test Buttons */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-xl font-semibold transition-all duration-200 hover:scale-105 shadow-sm hover:shadow-md">
                      <div className="text-2xl mb-3">🔐</div>
                      <div>Test Login</div>
                    </button>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white p-6 rounded-xl font-semibold transition-all duration-200 hover:scale-105 shadow-sm hover:shadow-md">
                      <div className="text-2xl mb-3">🤖</div>
                      <div>Test AI</div>
                    </button>
                    <button className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-xl font-semibold transition-all duration-200 hover:scale-105 shadow-sm hover:shadow-md">
                      <div className="text-2xl mb-3">📚</div>
                      <div>Test Recipes</div>
                    </button>
                    <button className="bg-orange-600 hover:bg-orange-700 text-white p-6 rounded-xl font-semibold transition-all duration-200 hover:scale-105 shadow-sm hover:shadow-md">
                      <div className="text-2xl mb-3">📊</div>
                      <div>Test Analytics</div>
                    </button>
                  </div>

                  {/* Results Area */}
                  <div className="bg-gray-900 text-green-400 p-6 rounded-xl font-mono text-sm shadow-inner">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-white font-semibold">Console Output</span>
                      <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-xs transition-colors">
                        Clear
                      </button>
                    </div>
                    <div className="h-64 overflow-y-auto">
                      <div className="text-gray-400">$ Waiting for API tests...</div>
                      <div className="text-green-400 animate-pulse">█</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other pages would go here */}
        </main>
      </div>
    </div>
  );
}
