import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Download, 
  TrendingUp, 
  TrendingDown,
  Users, 
  BookOpen, 
  Eye, 
  CheckCircle, 
  Clock,
  Calendar,
  Filter
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface ReportsProps {
  onNavigate: (page: PageType) => void;
}

export function Reports({ onNavigate }: ReportsProps) {
  const { isRTL, t, formatNumber, formatDate } = useLanguage();
  const [selectedDateRange, setSelectedDateRange] = useState('last30days');

  const usageData = [
    { 
      month: isRTL ? 'يناير' : 'Jan', 
      manuals: 145, 
      users: 89, 
      views: 2340 
    },
    { 
      month: isRTL ? 'فبراير' : 'Feb', 
      manuals: 167, 
      users: 95, 
      views: 2580 
    },
    { 
      month: isRTL ? 'مارس' : 'Mar', 
      manuals: 189, 
      users: 102, 
      views: 2890 
    },
    { 
      month: isRTL ? 'أبريل' : 'Apr', 
      manuals: 201, 
      users: 108, 
      views: 3120 
    },
    { 
      month: isRTL ? 'مايو' : 'May', 
      manuals: 234, 
      users: 118, 
      views: 3450 
    },
    { 
      month: isRTL ? 'يونيو' : 'Jun', 
      manuals: 248, 
      users: 125, 
      views: 3680 
    }
  ];

  const complianceData = [
    { 
      department: isRTL ? 'المطبخ' : 'Kitchen', 
      compliance: 94, 
      color: '#22c55e' 
    },
    { 
      department: isRTL ? 'الخدمة' : 'Service', 
      compliance: 87, 
      color: '#3b82f6' 
    },
    { 
      department: isRTL ? 'الإدارة' : 'Management', 
      compliance: 96, 
      color: '#8b5cf6' 
    },
    { 
      department: isRTL ? 'البار' : 'Bar', 
      compliance: 82, 
      color: '#f59e0b' 
    },
    { 
      department: isRTL ? 'سلامة الغذاء' : 'Food Safety', 
      compliance: 98, 
      color: '#ef4444' 
    }
  ];

  const topManuals = [
    {
      id: '1',
      title: isRTL ? 'إجراءات شوي الستيك' : 'Steak Grilling Procedures',
      views: 1247,
      completion: 94,
      department: isRTL ? 'المطبخ' : 'Kitchen',
      trend: 'up',
      change: 12
    },
    {
      id: '2',
      title: isRTL ? 'خدمة العملاء المتميزة' : 'Customer Service Excellence',
      views: 1089,
      completion: 89,
      department: isRTL ? 'الخدمة' : 'Service',
      trend: 'up',
      change: 8
    },
    {
      id: '3',
      title: isRTL ? 'بروتوكول سلامة الغذاء' : 'Food Safety Protocol',
      views: 967,
      completion: 96,
      department: isRTL ? 'سلامة الغذاء' : 'Food Safety',
      trend: 'down',
      change: -3
    },
    {
      id: '4',
      title: isRTL ? 'إجراءات الافتتاح والإغلاق' : 'Opening & Closing Procedures',
      views: 854,
      completion: 91,
      department: isRTL ? 'العمليات' : 'Operations',
      trend: 'up',
      change: 15
    },
    {
      id: '5',
      title: isRTL ? 'دليل مزج المشروبات' : 'Beverage Mixing Guide',
      views: 723,
      completion: 85,
      department: isRTL ? 'البار' : 'Bar',
      trend: 'up',
      change: 6
    }
  ];

  const engagementData = [
    { 
      time: isRTL ? '٩ص' : '9 AM', 
      activeUsers: 12 
    },
    { 
      time: isRTL ? '١٢ظ' : '12 PM', 
      activeUsers: 28 
    },
    { 
      time: isRTL ? '٣م' : '3 PM', 
      activeUsers: 45 
    },
    { 
      time: isRTL ? '٦م' : '6 PM', 
      activeUsers: 67 
    },
    { 
      time: isRTL ? '٩م' : '9 PM', 
      activeUsers: 89 
    },
    { 
      time: isRTL ? '١٢ص' : '12 AM', 
      activeUsers: 34 
    }
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={`bg-white p-3 border border-border rounded-lg shadow-lg ${isRTL ? 'text-right' : 'text-left'}`} dir={isRTL ? 'rtl' : 'ltr'}>
          <p className="font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: <span className="ltr-numbers">{formatNumber(entry.value)}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const stats = [
    {
      title: t('reports.manualUsage'),
      value: formatNumber(2456),
      change: '+12%',
      trend: 'up',
      icon: BookOpen,
      description: isRTL ? 'مشاهدات هذا الشهر' : 'views this month'
    },
    {
      title: t('reports.userEngagement'),
      value: formatNumber(89),
      change: '+8%',
      trend: 'up',
      icon: Users,
      description: isRTL ? 'مستخدمين نشطين' : 'active users'
    },
    {
      title: t('reports.complianceRate'),
      value: '94%',
      change: '+3%',
      trend: 'up',
      icon: CheckCircle,
      description: isRTL ? 'معدل الامتثال العام' : 'overall compliance'
    },
    {
      title: t('reports.trainingProgress'),
      value: '87%',
      change: '-2%',
      trend: 'down',
      icon: Clock,
      description: isRTL ? 'معدل الإنجاز' : 'completion rate'
    }
  ];

  return (
    <div className={`p-8 space-y-6 ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
        <div>
          <h1>{t('reports.title')}</h1>
          <p className="text-muted-foreground mt-2">
            {t('reports.subtitle')}
          </p>
        </div>
        <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
          <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder={t('reports.dateRange')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last7days">{t('reports.last7days')}</SelectItem>
              <SelectItem value="last30days">{t('reports.last30days')}</SelectItem>
              <SelectItem value="last3months">{t('reports.last3months')}</SelectItem>
              <SelectItem value="custom">{t('reports.customRange')}</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            {t('reports.export')}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="p-6">
            <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
              <div>
                <p className="text-muted-foreground caption mb-2">{stat.title}</p>
                <h3 className="ltr-numbers">{stat.value}</h3>
                <div className={`flex items-center mt-2 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                  {stat.trend === 'up' ? (
                    <TrendingUp className={`h-3 w-3 text-green-600 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                  ) : (
                    <TrendingDown className={`h-3 w-3 text-red-600 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                  )}
                  <span className={`caption ltr-numbers ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <stat.icon className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 ${isRTL ? 'rtl:grid-flow-col-dense' : ''}`}>
        {/* Usage Trends */}
        <Card className="p-6">
          <div className={`flex items-center justify-between mb-6 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <h3>{isRTL ? 'اتجاهات الاستخدام' : 'Usage Trends'}</h3>
            <Button variant="ghost" size="sm">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
          <div style={{ width: '100%', height: 300, direction: 'ltr' }}>
            <ResponsiveContainer>
              <BarChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="views" fill="#4a90e2" name={isRTL ? 'المشاهدات' : 'Views'} />
                <Bar dataKey="users" fill="#666666" name={isRTL ? 'المستخدمين' : 'Users'} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* User Engagement */}
        <Card className="p-6">
          <div className={`flex items-center justify-between mb-6 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <h3>{isRTL ? 'تفاعل المستخدمين' : 'User Engagement'}</h3>
            <Badge variant="outline">{isRTL ? 'الوقت الفعلي' : 'Real-time'}</Badge>
          </div>
          <div style={{ width: '100%', height: 300, direction: 'ltr' }}>
            <ResponsiveContainer>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="activeUsers" 
                  stroke="#4a90e2" 
                  strokeWidth={3}
                  dot={{ fill: '#4a90e2', strokeWidth: 2, r: 4 }}
                  name={isRTL ? 'المستخدمين النشطين' : 'Active Users'}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Compliance by Department */}
        <Card className="p-6">
          <h3 className="mb-6">{isRTL ? 'الامتثال حسب القسم' : 'Compliance by Department'}</h3>
          <div className="space-y-4">
            {complianceData.map((dept) => (
              <div key={dept.department} className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }}></div>
                  <span className="text-sm">{dept.department}</span>
                </div>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                  <div className="w-24 bg-muted rounded-full h-2">
                    <div 
                      className="h-2 rounded-full" 
                      style={{ 
                        width: `${dept.compliance}%`, 
                        backgroundColor: dept.color 
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium ltr-numbers">{formatNumber(dept.compliance)}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Performing Manuals */}
        <Card className="p-6">
          <div className={`flex items-center justify-between mb-6 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <h3>{t('reports.mostViewed')}</h3>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('manuals')}>
              {t('dashboard.viewAll')}
            </Button>
          </div>
          <div className="space-y-4">
            {topManuals.map((manual, index) => (
              <div key={manual.id} className={`flex items-center justify-between p-3 border border-border rounded-lg ${
                isRTL ? 'rtl:flex-row-reverse' : ''
              }`}>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm ltr-numbers">
                    {index + 1}
                  </div>
                  <div className={isRTL ? 'text-right' : 'text-left'}>
                    <p className="font-medium text-sm">{manual.title}</p>
                    <p className="text-xs text-muted-foreground">{manual.department}</p>
                  </div>
                </div>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'}`}>
                  <div className={`text-right ${isRTL ? 'text-left' : ''}`}>
                    <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                      <Eye className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs ltr-numbers">{formatNumber(manual.views)}</span>
                    </div>
                    <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                      <CheckCircle className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs ltr-numbers">{formatNumber(manual.completion)}%</span>
                    </div>
                  </div>
                  <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                    {manual.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-600" />
                    )}
                    <span className={`text-xs ltr-numbers ${manual.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {manual.change > 0 ? '+' : ''}{formatNumber(manual.change)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}