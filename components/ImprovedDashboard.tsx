import React from 'react';

export function ImprovedDashboard({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Good morning, Sarah! 👋
          </h1>
          <p className="text-gray-600">
            Welcome back to The Golden Spoon Steakhouse. Here's what's happening with your restaurant today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Manuals</p>
                <p className="text-2xl font-bold text-gray-900">248</p>
                <p className="text-sm text-green-600">↑ +12% this month</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📋</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Users</p>
                <p className="text-2xl font-bold text-gray-900">89</p>
                <p className="text-sm text-green-600">↑ +8% this month</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">👥</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Avg. Read Time</p>
                <p className="text-2xl font-bold text-gray-900">8m</p>
                <p className="text-sm text-red-600">↓ -2% this month</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">⏱️</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Completion Rate</p>
                <p className="text-2xl font-bold text-gray-900">94%</p>
                <p className="text-sm text-green-600">↑ +3% this month</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">✅</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={() => onNavigate && onNavigate('create-manual')}
                className="w-full flex items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left"
              >
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white text-lg">📝</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Create Manual</p>
                  <p className="text-sm text-gray-600">Create a new operation manual</p>
                </div>
              </button>

              <button 
                onClick={() => onNavigate && onNavigate('recipes')}
                className="w-full flex items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left"
              >
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white text-lg">🍳</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">View Recipes</p>
                  <p className="text-sm text-gray-600">Manage restaurant recipes</p>
                </div>
              </button>

              <button 
                onClick={() => onNavigate && onNavigate('ai-assistant')}
                className="w-full flex items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-left"
              >
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white text-lg">🤖</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">AI Assistant</p>
                  <p className="text-sm text-gray-600">Generate SOPs with AI</p>
                </div>
              </button>

              <button 
                onClick={() => onNavigate && onNavigate('users')}
                className="w-full flex items-center p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors text-left"
              >
                <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white text-lg">👤</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Manage Teams</p>
                  <p className="text-sm text-gray-600">User roles & permissions</p>
                </div>
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Manuals</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm mr-3">📋</span>
                  <div>
                    <p className="font-medium text-gray-900">Steak Grilling Procedures</p>
                    <p className="text-sm text-gray-600">Updated 2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Published</span>
                  <button className="text-gray-400 hover:text-gray-600">
                    <span className="text-lg">👁️</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <span className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-sm mr-3">📋</span>
                  <div>
                    <p className="font-medium text-gray-900">Food Safety & Hygiene Protocol</p>
                    <p className="text-sm text-gray-600">Updated 24 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Under Review</span>
                  <button className="text-gray-400 hover:text-gray-600">
                    <span className="text-lg">👁️</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm mr-3">📋</span>
                  <div>
                    <p className="font-medium text-gray-900">Customer Service Excellence</p>
                    <p className="text-sm text-gray-600">Updated 2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Published</span>
                  <button className="text-gray-400 hover:text-gray-600">
                    <span className="text-lg">👁️</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center">
                  <span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-sm mr-3">📋</span>
                  <div>
                    <p className="font-medium text-gray-900">Opening & Closing Checklist</p>
                    <p className="text-sm text-gray-600">Updated 4 days ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Draft</span>
                  <button className="text-gray-400 hover:text-gray-600">
                    <span className="text-lg">✏️</span>
                  </button>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => onNavigate && onNavigate('manuals')}
              className="w-full mt-4 py-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              View All →
            </button>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">📈</div>
              <p className="text-sm text-gray-600 mb-1">Manual Usage</p>
              <p className="text-xl font-bold text-blue-600">↑ 94%</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">⭐</div>
              <p className="text-sm text-gray-600 mb-1">User Satisfaction</p>
              <p className="text-xl font-bold text-green-600">4.8/5</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl mb-2">⚡</div>
              <p className="text-sm text-gray-600 mb-1">Training Efficiency</p>
              <p className="text-xl font-bold text-yellow-600">85%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
