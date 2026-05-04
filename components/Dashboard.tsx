import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  BookOpen, 
  Users, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  MoreHorizontal,
  Eye,
  Edit,
  ChefHat,
  Building2,
  Bot,
  BarChart3
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface DashboardProps {
  onNavigate: (page: PageType) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { isRTL, t } = useLanguage();

  const stats = [
    {
      title: t('dashboard.totalManuals'),
      value: '248',
      change: '+12%',
      icon: BookOpen,
      trend: 'up'
    },
    {
      title: t('dashboard.activeUsers'),
      value: '89',
      change: '+8%',
      icon: Users,
      trend: 'up'
    },
    {
      title: t('dashboard.completedReviews'),
      value: '94%',
      change: '+3%',
      icon: CheckCircle,
      trend: 'up'
    },
    {
      title: t('dashboard.avgReadTime'),
      value: isRTL ? '8 دقائق' : '8m',
      change: isRTL ? '-2 دقائق' : '-2m',
      icon: Clock,
      trend: 'down'
    }
  ];

  const recentManuals = [
    {
      id: '1',
      title: isRTL ? 'إجراءات شوي الستيك' : 'Steak Grilling Procedures',
      department: isRTL ? 'المطبخ' : 'Kitchen',
      lastUpdated: isRTL ? 'منذ ساعتين' : '2 hours ago',
      status: isRTL ? 'منشور' : 'Published',
      views: '347'
    },
    {
      id: '2',
      title: isRTL ? 'بروتوكول سلامة الغذاء والنظافة' : 'Food Safety & Hygiene Protocol',
      department: isRTL ? 'سلامة الغذاء' : 'Food Safety',
      lastUpdated: isRTL ? 'منذ 5 ساعات' : '5 hours ago',
      status: isRTL ? 'قيد المراجعة' : 'Under Review',
      views: '189'
    },
    {
      id: '3',
      title: isRTL ? 'تميز خدمة العملاء' : 'Customer Service Excellence',
      department: isRTL ? 'الاستقبال' : 'Front of House',
      lastUpdated: isRTL ? 'منذ يوم' : '1 day ago',
      status: isRTL ? 'منشور' : 'Published',
      views: '892'
    },
    {
      id: '4',
      title: isRTL ? 'قائمة افتتاح وإغلاق المطعم' : 'Opening & Closing Checklist',
      department: isRTL ? 'العمليات' : 'Operations',
      lastUpdated: isRTL ? 'منذ يومين' : '2 days ago',
      status: isRTL ? 'مسودة' : 'Draft',
      views: '156'
    }
  ];

  const quickActions = [
    {
      title: t('dashboard.createManual'),
      description: t('dashboard.createManualDesc'),
      icon: BookOpen,
      action: 'create-manual' as PageType,
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      title: t('dashboard.viewRecipes'),
      description: t('dashboard.viewRecipesDesc'),
      icon: ChefHat,
      action: 'recipes' as PageType,
      color: 'bg-green-50 text-green-600 border-green-200'
    },
    {
      title: t('dashboard.aiAssistant'),
      description: t('dashboard.aiAssistantDesc'),
      icon: Bot,
      action: 'ai-assistant' as PageType,
      color: 'bg-purple-50 text-purple-600 border-purple-200'
    },
    {
      title: t('dashboard.manageTeams'),
      description: t('dashboard.manageTeamsDesc'),
      icon: Users,
      action: 'users' as PageType,
      color: 'bg-orange-50 text-orange-600 border-orange-200'
    }
  ];

  return (
    <div className={`p-8 space-y-8 ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div>
        <h1>{t('dashboard.title')}</h1>
        <p className="text-muted-foreground mt-2">
          {t('dashboard.subtitle')}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="p-6 shadow-sm">
            <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
              <div>
                <p className="text-muted-foreground caption mb-2">{stat.title}</p>
                <h3>{stat.value}</h3>
                <div className={`flex items-center mt-2 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                  <TrendingUp className={`h-3 w-3 ${isRTL ? 'ml-1' : 'mr-1'} ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`} />
                  <span className={`caption ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <stat.icon className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="mb-6">{t('dashboard.quickActions')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Card 
              key={action.title} 
              className={`p-6 cursor-pointer hover:shadow-md transition-all border-2 ${action.color}`}
              onClick={() => onNavigate(action.action)}
            >
              <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                <div className="p-2 rounded-lg bg-white/50">
                  <action.icon className="h-5 w-5" />
                </div>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h4 className="mb-1">{action.title}</h4>
                  <p className="text-sm opacity-70">{action.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Manuals */}
      <Card className="shadow-sm">
        <div className="p-6 border-b border-border">
          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <h3>{t('dashboard.recentManuals')}</h3>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('manuals')}>
              {t('dashboard.viewAll')}
            </Button>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentManuals.map((manual) => (
              <div 
                key={manual.id} 
                className={`flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer ${
                  isRTL ? 'rtl:flex-row-reverse' : ''
                }`}
                onClick={() => onNavigate('manual-details')}
              >
                <div className="flex-1">
                  <h4 className={`mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>{manual.title}</h4>
                  <div className={`flex items-center text-muted-foreground caption ${
                    isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'
                  }`}>
                    <span>{manual.department}</span>
                    <span>•</span>
                    <span>{manual.lastUpdated}</span>
                    <span>•</span>
                    <div className={`flex items-center ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                      <Eye className={`h-3 w-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                      {manual.views}
                    </div>
                  </div>
                </div>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <Badge 
                    variant={manual.status === (isRTL ? 'منشور' : 'Published') ? 'default' : 
                             manual.status === (isRTL ? 'قيد المراجعة' : 'Under Review') ? 'secondary' : 'outline'}
                    className="text-xs"
                  >
                    {manual.status}
                  </Badge>
                  <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}