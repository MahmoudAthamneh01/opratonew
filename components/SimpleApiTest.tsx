import React, { useState } from 'react';

export function SimpleApiTest() {
  const [testResults, setTestResults] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userToken, setUserToken] = useState('');

  const addResult = (test, result) => {
    const timestamp = new Date().toLocaleTimeString();
    const resultText = typeof result === 'object' ? JSON.stringify(result, null, 2) : result;
    setTestResults(prev => `[${timestamp}] ${test}:\n${resultText}\n\n${prev}`);
  };

  const testLogin = async () => {
    try {
      const response = await fetch('http://localhost:8000/auth.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'admin@oprato.com',
          password: 'admin123'
        }),
      });

      const data = await response.json();
      addResult('Login Test', data);

      if (data.success && data.token) {
        setIsLoggedIn(true);
        setUserToken(data.token);
        localStorage.setItem('auth_token', data.token);
      }
    } catch (error) {
      addResult('Login Error', error.message);
    }
  };

  const testAI = async () => {
    if (!userToken) {
      addResult('AI Test Error', 'Not logged in');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/ai.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userToken}`
        },
        body: JSON.stringify({
          action: 'generate_manual',
          prompt: 'Create a manual for opening procedures in a restaurant',
          language: 'en'
        }),
      });

      const data = await response.json();
      addResult('AI Manual Generation', data);
    } catch (error) {
      addResult('AI Error', error.message);
    }
  };

  const testRecipes = async () => {
    if (!userToken) {
      addResult('Recipes Test Error', 'Not logged in');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/recipes.php?limit=3', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${userToken}`
        },
      });

      const data = await response.json();
      addResult('Recipes Test', data);
    } catch (error) {
      addResult('Recipes Error', error.message);
    }
  };

  const testAnalytics = async () => {
    if (!userToken) {
      addResult('Analytics Test Error', 'Not logged in');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/analytics.php', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${userToken}`
        },
      });

      const data = await response.json();
      addResult('Analytics Test', data);
    } catch (error) {
      addResult('Analytics Error', error.message);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">🔧 API Test Dashboard</h2>
        
        <div className="mb-4 p-4 bg-gray-100 rounded">
          <p><strong>Status:</strong> {isLoggedIn ? '✅ Authenticated' : '❌ Not Authenticated'}</p>
          {userToken && <p><strong>Token:</strong> {userToken.substring(0, 20)}...</p>}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <button
            onClick={testLogin}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            🔐 Test Login
          </button>
          
          <button
            onClick={testAI}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
            disabled={!isLoggedIn}
          >
            🤖 Test AI
          </button>
          
          <button
            onClick={testRecipes}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            disabled={!isLoggedIn}
          >
            📚 Test Recipes
          </button>
          
          <button
            onClick={testAnalytics}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded"
            disabled={!isLoggedIn}
          >
            📊 Test Analytics
          </button>
        </div>

        <div className="mt-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold">Test Results</h3>
            <button 
              onClick={() => setTestResults('')} 
              className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm"
            >
              Clear
            </button>
          </div>
          <pre className="bg-gray-900 text-green-400 p-4 rounded text-xs overflow-auto max-h-96 font-mono">
            {testResults || 'No results yet...'}
          </pre>
        </div>
      </div>
    </div>
  );
}
