import { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ManualsList } from './components/ManualsList';
import { ManualDetails } from './components/ManualDetails';
import { CreateEditManual } from './components/CreateEditManual';
import { Recipes } from './components/Recipes';
import { AIAssistant } from './components/AIAssistant';
import { UsersRoles } from './components/UsersRoles';
import { Branches } from './components/Branches';
import { Reports } from './components/Reports';
import { Profile } from './components/Profile';
import { Notifications } from './components/Notifications';
import { Settings } from './components/Settings';
import { ApiTest } from './components/ApiTest';
import { SimpleApiTest } from './components/SimpleApiTest';
import { ImprovedDashboard } from './components/ImprovedDashboard';
import { NewLayout } from './components/NewLayout';
import { FixedLayout } from './components/FixedLayout';
import { ExactMatchLayout } from './components/ExactMatchLayout';

export type PageType = 
  | 'dashboard' 
  | 'manuals' 
  | 'manual-details'
  | 'create-manual'
  | 'edit-manual'
  | 'templates' 
  | 'recipes'
  | 'ai-assistant'
  | 'users' 
  | 'branches'
  | 'analytics' 
  | 'profile'
  | 'notifications'
  | 'settings'
  | 'api-test'
  | 'improved-dashboard'
  | 'new-layout'
  | 'fixed-layout'
  | 'exact-match';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedManualId, setSelectedManualId] = useState(null);
  const { language, isRTL } = useLanguage();

  useEffect(() => {
    // Update document direction and lang attribute
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
  }, [language, isRTL]);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'manuals':
        return <ManualsList onNavigate={setCurrentPage} onSelectManual={setSelectedManualId} />;
      case 'manual-details':
        return <ManualDetails manualId={selectedManualId} onNavigate={setCurrentPage} />;
      case 'create-manual':
        return <CreateEditManual mode="create" onNavigate={setCurrentPage} />;
      case 'edit-manual':
        return <CreateEditManual mode="edit" manualId={selectedManualId} onNavigate={setCurrentPage} />;
      case 'recipes':
        return <Recipes onNavigate={setCurrentPage} />;
      case 'ai-assistant':
        return <AIAssistant onNavigate={setCurrentPage} />;
      case 'users':
        return <UsersRoles onNavigate={setCurrentPage} />;
      case 'branches':
        return <Branches onNavigate={setCurrentPage} />;
      case 'analytics':
        return <Reports onNavigate={setCurrentPage} />;
      case 'profile':
        return <Profile onNavigate={setCurrentPage} />;
      case 'notifications':
        return <Notifications onNavigate={setCurrentPage} />;
      case 'settings':
        return <Settings onNavigate={setCurrentPage} />;
      case 'api-test':
        return <SimpleApiTest />;
      case 'improved-dashboard':
        return <ImprovedDashboard onNavigate={setCurrentPage} />;
      case 'new-layout':
        return <NewLayout />;
      case 'fixed-layout':
        return <FixedLayout />;
      case 'exact-match':
        return <ExactMatchLayout />;
      default:
        return <ExactMatchLayout />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <Header onNavigate={setCurrentPage} />
      <div className={`flex flex-1 overflow-hidden ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
        {isRTL ? (
          <>
            <main className="flex-1 overflow-y-auto">
              {renderPage()}
            </main>
            <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
          </>
        ) : (
          <>
            <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
            <main className="flex-1 overflow-y-auto">
              {renderPage()}
            </main>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}