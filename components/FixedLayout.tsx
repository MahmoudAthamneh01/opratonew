import React, { useState } from 'react';
import { SimpleSidebar } from './SimpleSidebar';
import { SimpleHeaderFixed } from './SimpleHeaderFixed';
import { ImprovedDashboard } from './ImprovedDashboard';
import { SimpleApiTest } from './SimpleApiTest';

export function FixedLayout() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <ImprovedDashboard onNavigate={setCurrentPage} />;
      case 'api-test':
        return (
          <div className="bg-gray-50 min-h-full">
            <SimpleApiTest />
          </div>
        );
      case 'manuals':
        return (
          <div className="bg-gray-50 min-h-full p-6">
            <div className="max-w-7xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border">
                <div className="flex items-center justify-between mb-6">
                  <h1 className="text-3xl font-bold text-gray-900">📋 Operation Manuals</h1>
                  <button 
                    onClick={() => setCurrentPage('create-manual')}
                    className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    ➕ New Manual
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl">🥩</span>
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">Published</span>
                    </div>
                    <h3 className="font-semibold mb-2">Steak Grilling Procedures</h3>
                    <p className="text-sm text-gray-600 mb-4">Complete guide for perfect steaks every time</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Kitchen • 2 hours ago</span>
                      <span>👁️ 347</span>
                    </div>
                  </div>
                  
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl">🧼</span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Under Review</span>
                    </div>
                    <h3 className="font-semibold mb-2">Food Safety & Hygiene Protocol</h3>
                    <p className="text-sm text-gray-600 mb-4">Essential health and safety guidelines</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Food Safety • 5 hours ago</span>
                      <span>👁️ 189</span>
                    </div>
                  </div>
                  
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl">🎯</span>
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">Published</span>
                    </div>
                    <h3 className="font-semibold mb-2">Customer Service Excellence</h3>
                    <p className="text-sm text-gray-600 mb-4">Delivering exceptional customer experience</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Front of House • 1 day ago</span>
                      <span>👁️ 892</span>
                    </div>
                  </div>
                  
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl">📝</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Draft</span>
                    </div>
                    <h3 className="font-semibold mb-2">Opening & Closing Checklist</h3>
                    <p className="text-sm text-gray-600 mb-4">Daily operational procedures</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Operations • 2 days ago</span>
                      <span>👁️ 156</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'recipes':
        return (
          <div className="bg-gray-50 min-h-full p-6">
            <div className="max-w-7xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border">
                <div className="flex items-center justify-between mb-6">
                  <h1 className="text-3xl font-bold text-gray-900">🍳 Recipe Management</h1>
                  <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
                    ➕ Add Recipe
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-4">🥗</div>
                    <h3 className="font-semibold mb-2">Caesar Salad</h3>
                    <p className="text-sm text-gray-600 mb-4">Fresh romaine with classic dressing</p>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Appetizer</span>
                  </div>
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-4">🥩</div>
                    <h3 className="font-semibold mb-2">Ribeye Steak</h3>
                    <p className="text-sm text-gray-600 mb-4">Premium cut with herb butter</p>
                    <span className="px-3 py-1 bg-red-100 text-red-800 text-xs rounded-full">Main Course</span>
                  </div>
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-4">🍰</div>
                    <h3 className="font-semibold mb-2">Chocolate Cake</h3>
                    <p className="text-sm text-gray-600 mb-4">Rich chocolate layer cake</p>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Dessert</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'ai-assistant':
        return (
          <div className="bg-gray-50 min-h-full p-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">🤖 AI Assistant</h1>
                <p className="text-gray-600 mb-8">Generate manuals and recipes using artificial intelligence</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="p-6 border-2 border-dashed border-purple-200 rounded-lg hover:border-purple-400 transition-colors">
                    <div className="text-4xl mb-4">📝</div>
                    <h3 className="text-lg font-semibold mb-2">Generate Manual</h3>
                    <p className="text-gray-600 mb-4">Create operation manuals with AI assistance</p>
                    <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                      Start Creating
                    </button>
                  </div>
                  
                  <div className="p-6 border-2 border-dashed border-green-200 rounded-lg hover:border-green-400 transition-colors">
                    <div className="text-4xl mb-4">🍳</div>
                    <h3 className="text-lg font-semibold mb-2">Generate Recipe</h3>
                    <p className="text-gray-600 mb-4">Create new recipes with AI assistance</p>
                    <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      Start Creating
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'new-layout':
        return (
          <div className="bg-gray-50 min-h-full p-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">✨ Alternative Layout</h1>
                <p className="text-gray-600 mb-6">This would be a completely different layout design</p>
                <button 
                  onClick={() => setCurrentPage('dashboard')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return <ImprovedDashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <SimpleHeaderFixed onNavigate={setCurrentPage} />
      <div className="flex flex-1 overflow-hidden">
        <SimpleSidebar currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
