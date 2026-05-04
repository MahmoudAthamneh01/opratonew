import { 
  BookOpen, 
  FileText, 
  Users, 
  Settings, 
  BarChart3, 
  Plus,
  Home,
  ChefHat,
  Bot,
  Building2,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { Button } from './ui/button';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface SidebarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { isRTL, t } = useLanguage();

  const navigationItems = [
    { icon: Home, label: t('nav.dashboard'), page: 'dashboard' as PageType },
    { icon: BookOpen, label: t('nav.manuals'), page: 'manuals' as PageType },
    { icon: ChefHat, label: t('nav.recipes'), page: 'recipes' as PageType },
    { icon: FileText, label: t('nav.templates'), page: 'templates' as PageType },
    { icon: Bot, label: t('nav.ai-assistant'), page: 'ai-assistant' as PageType },
    { icon: Users, label: t('nav.users'), page: 'users' as PageType },
    { icon: Building2, label: t('nav.branches'), page: 'branches' as PageType },
    { icon: BarChart3, label: t('nav.analytics'), page: 'analytics' as PageType },
    { icon: Settings, label: t('nav.settings'), page: 'settings' as PageType },
  ];

  return (
    <aside className={`w-64 h-full bg-sidebar border-sidebar-border ${
      isRTL ? 'border-l' : 'border-r'
    }`}>
      <div className="p-6">
        {/* Quick Action */}
        <Button 
          className="w-full mb-8 bg-primary text-primary-foreground hover:bg-primary/90"
          onClick={() => onNavigate('create-manual')}
        >
          <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
          {t('nav.newManual')}
        </Button>

        {/* Navigation */}
        <nav className="space-y-2">
          {navigationItems.map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.page)}
              className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${
                isRTL ? 'text-right' : 'text-left'
              } ${
                currentPage === item.page
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              }`}
            >
              <item.icon className={`h-4 w-4 ${isRTL ? 'ml-3' : 'mr-3'} ${
                isRTL && ['ArrowLeft', 'ArrowRight', 'ChevronLeft', 'ChevronRight'].includes(item.icon.name) 
                  ? 'rtl-flip-icon' 
                  : ''
              }`} />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Quick Links */}
        <div className="mt-8 pt-6 border-t border-sidebar-border">
          <h4 className={`text-xs text-muted-foreground mb-4 uppercase tracking-wide ${
            isRTL ? 'text-right' : 'text-left'
          }`}>
            {t('nav.quickAccess')}
          </h4>
          <div className="space-y-2">
            <button
              onClick={() => onNavigate('ai-assistant')}
              className={`w-full flex items-center px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors ${
                isRTL ? 'text-right' : 'text-left'
              }`}
            >
              <Sparkles className={`h-4 w-4 ${isRTL ? 'ml-3' : 'mr-3'}`} />
              <span className="text-sm">{t('nav.generateSOP')}</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}