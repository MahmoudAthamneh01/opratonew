import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useAuthSimple } from '../hooks/useAuthSimple';
import { AIAPI, RecipesAPI, AnalyticsAPI } from '../config/api';
import { useLanguage } from './LanguageContext';

export function ApiTest() {
  const { user, isLoading, isAuthenticated, login } = useAuthSimple();
  const { language } = useLanguage();
  const [email, setEmail] = useState('admin@oprato.com');
  const [password, setPassword] = useState('admin123');
  const [testResults, setTestResults] = useState('');
  const [aiPrompt, setAiPrompt] = useState('Create a manual for opening procedures in a restaurant');

  const addResult = (test: string, result: any) => {
    const timestamp = new Date().toLocaleTimeString();
    const resultText = typeof result === 'object' ? JSON.stringify(result, null, 2) : result;
    setTestResults(prev => `[${timestamp}] ${test}:\n${resultText}\n\n${prev}`);
  };

  const handleLogin = async () => {
    try {
      const result = await login(email, password);
      addResult('Login Test', result);
    } catch (error) {
      addResult('Login Error', error);
    }
  };

  const testAI = async () => {
    try {
      const result = await AIAPI.generateManual(aiPrompt, language);
      addResult('AI Manual Generation', result);
    } catch (error) {
      addResult('AI Error', error);
    }
  };

  const testRecipes = async () => {
    try {
      const result = await RecipesAPI.getRecipes({ limit: 5 });
      addResult('Recipes Test', result);
    } catch (error) {
      addResult('Recipes Error', error);
    }
  };

  const testAnalytics = async () => {
    try {
      const result = await AnalyticsAPI.getDashboardAnalytics();
      addResult('Analytics Test', result);
    } catch (error) {
      addResult('Analytics Error', error);
    }
  };

  const testAIRecipe = async () => {
    try {
      const result = await AIAPI.generateRecipe(['chicken', 'rice', 'vegetables'], 'Mediterranean', language);
      addResult('AI Recipe Generation', result);
    } catch (error) {
      addResult('AI Recipe Error', error);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Card className="p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">
          {language === 'ar' ? 'اختبار واجهة البرمجة' : 'API Test Dashboard'}
        </h2>
        
        {/* User Status */}
        <div className="mb-4 p-4 bg-gray-100 rounded">
          <p><strong>Status:</strong> {isAuthenticated ? 'Authenticated ✅' : 'Not Authenticated ❌'}</p>
          {user && (
            <p><strong>User:</strong> {user.first_name} {user.last_name} ({user.email})</p>
          )}
          {isLoading && <p>Loading...</p>}
        </div>

        {/* Login Section */}
        {!isAuthenticated && (
          <div className="mb-6 p-4 border rounded">
            <h3 className="text-lg font-semibold mb-3">
              {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button onClick={handleLogin} disabled={isLoading}>
              {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
            </Button>
          </div>
        )}

        {/* Test Buttons */}
        {isAuthenticated && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">
              {language === 'ar' ? 'اختبارات API' : 'API Tests'}
            </h3>
            
            {/* AI Tests */}
            <div className="mb-4">
              <Input
                placeholder="AI Prompt for Manual Generation"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                className="mb-2"
              />
              <div className="flex flex-wrap gap-2">
                <Button onClick={testAI} className="bg-purple-600 hover:bg-purple-700">
                  🤖 Test AI Manual
                </Button>
                <Button onClick={testAIRecipe} className="bg-purple-600 hover:bg-purple-700">
                  🍳 Test AI Recipe
                </Button>
              </div>
            </div>

            {/* Other Tests */}
            <div className="flex flex-wrap gap-2">
              <Button onClick={testRecipes} className="bg-blue-600 hover:bg-blue-700">
                📚 Test Recipes
              </Button>
              <Button onClick={testAnalytics} className="bg-green-600 hover:bg-green-700">
                📊 Test Analytics
              </Button>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="mt-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold">
              {language === 'ar' ? 'نتائج الاختبار' : 'Test Results'}
            </h3>
            <Button 
              onClick={() => setTestResults('')} 
              variant="outline" 
              size="sm"
            >
              {language === 'ar' ? 'مسح' : 'Clear'}
            </Button>
          </div>
          <pre className="bg-gray-900 text-green-400 p-4 rounded text-xs overflow-auto max-h-96 font-mono">
            {testResults || (language === 'ar' ? 'لا توجد نتائج بعد...' : 'No results yet...')}
          </pre>
        </div>
      </Card>
    </div>
  );
}
