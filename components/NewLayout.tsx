import React, { useState } from 'react';
import { SimpleHeader } from './SimpleHeader';
import { ImprovedDashboard } from './ImprovedDashboard';
import { SimpleApiTest } from './SimpleApiTest';

export function NewLayout() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
      case 'improved-dashboard':
        return <ImprovedDashboard onNavigate={setCurrentPage} />;
      case 'api-test':
        return <SimpleApiTest />;
      case 'manuals':
        return (
          <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">📋 Manuals</h1>
                <p className="text-gray-600 mb-6">Manage your restaurant operation manuals</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-4">🥩</div>
                    <h3 className="font-semibold mb-2">Steak Grilling Procedures</h3>
                    <p className="text-sm text-gray-600 mb-4">Complete guide for perfect steaks</p>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">Published</span>
                  </div>
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-4">🧼</div>
                    <h3 className="font-semibold mb-2">Food Safety Protocol</h3>
                    <p className="text-sm text-gray-600 mb-4">Health and safety guidelines</p>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Under Review</span>
                  </div>
                  <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="text-3xl mb-4">🎯</div>
                    <h3 className="font-semibold mb-2">Customer Service</h3>
                    <p className="text-sm text-gray-600 mb-4">Excellence in customer experience</p>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">Published</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'recipes':
        return (
          <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">🍳 Recipes</h1>
                <p className="text-gray-600 mb-6">Manage your restaurant recipes and ingredients</p>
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
          <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">🤖 AI Assistant</h1>
                <p className="text-gray-600 mb-8">Generate manuals and recipes using AI</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="p-6 border-2 border-dashed border-purple-200 rounded-lg hover:border-purple-400 transition-colors">
                    <div className="text-4xl mb-4">📝</div>
                    <h3 className="text-lg font-semibold mb-2">Generate Manual</h3>
                    <p className="text-gray-600 mb-4">Create operation manuals with AI</p>
                    <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                      Start Creating
                    </button>
                  </div>
                  
                  <div className="p-6 border-2 border-dashed border-green-200 rounded-lg hover:border-green-400 transition-colors">
                    <div className="text-4xl mb-4">🍳</div>
                    <h3 className="text-lg font-semibold mb-2">Generate Recipe</h3>
                    <p className="text-gray-600 mb-4">Create new recipes with AI</p>
                    <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      Start Creating
                    </button>
                  </div>
                </div>
                
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h4 className="font-semibold mb-4">💡 AI Tips</h4>
                  <ul className="text-left text-sm text-gray-600 space-y-2">
                    <li>• Be specific in your prompts for better results</li>
                    <li>• Include context about your restaurant type</li>
                    <li>• Review and customize generated content</li>
                    <li>• Use consistent terminology across manuals</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <ImprovedDashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SimpleHeader onNavigate={setCurrentPage} currentPage={currentPage} />
      {renderPage()}
    </div>
  );
}
