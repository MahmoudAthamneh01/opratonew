import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { 
  Bell, 
  Search, 
  Filter, 
  Check, 
  X, 
  Trash2, 
  MoreHorizontal,
  ArrowLeft,
  User,
  FileText,
  Users,
  AlertCircle,
  CheckCircle,
  Info,
  Settings,
  Clock,
  Calendar,
  Mail,
  Smartphone,
  Eye,
  EyeOff,
  Archive,
  RefreshCw
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface Notification {
  id: string;
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'system';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  categoryAr: string;
  isRead: boolean;
  isArchived: boolean;
  createdAt: string;
  createdBy?: string;
  actionUrl?: string;
  actionText?: string;
  actionTextAr?: string;
  relatedEntity?: {
    type: 'manual' | 'recipe' | 'user' | 'system';
    id: string;
    name: string;
  };
}

interface NotificationsProps {
  onNavigate: (page: PageType) => void;
}

export function Notifications({ onNavigate }: NotificationsProps) {
  const { isRTL, t } = useLanguage();

  // Sample notifications data
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'New Manual Published',
      titleAr: 'تم نشر دليل جديد',
      message: 'Kitchen Safety Manual has been published and is now available for all staff.',
      messageAr: 'تم نشر دليل سلامة المطبخ وأصبح متاحاً لجميع الموظفين.',
      type: 'info',
      priority: 'medium',
      category: 'Manuals',
      categoryAr: 'الأدلة',
      isRead: false,
      isArchived: false,
      createdAt: '2024-01-20T10:30:00Z',
      createdBy: 'Ahmad Hassan',
      actionUrl: '/manuals/kitchen-safety',
      actionText: 'View Manual',
      actionTextAr: 'عرض الدليل',
      relatedEntity: {
        type: 'manual',
        id: 'manual-1',
        name: 'Kitchen Safety Manual'
      }
    },
    {
      id: '2',
      title: 'Recipe Updated',
      titleAr: 'تم تحديث الوصفة',
      message: 'Chicken Shawarma recipe has been updated with new ingredients and instructions.',
      messageAr: 'تم تحديث وصفة شاورما الدجاج بمكونات وتعليمات جديدة.',
      type: 'success',
      priority: 'low',
      category: 'Recipes',
      categoryAr: 'الوصفات',
      isRead: true,
      isArchived: false,
      createdAt: '2024-01-19T15:45:00Z',
      createdBy: 'Chef Mario',
      actionUrl: '/recipes/chicken-shawarma',
      actionText: 'View Recipe',
      actionTextAr: 'عرض الوصفة'
    },
    {
      id: '3',
      title: 'User Permission Changed',
      titleAr: 'تم تغيير صلاحيات المستخدم',
      message: 'Your permissions have been updated. You now have access to user management.',
      messageAr: 'تم تحديث صلاحياتك. أصبح لديك الآن وصول لإدارة المستخدمين.',
      type: 'warning',
      priority: 'high',
      category: 'System',
      categoryAr: 'النظام',
      isRead: false,
      isArchived: false,
      createdAt: '2024-01-19T09:15:00Z',
      createdBy: 'System Admin',
      actionUrl: '/profile',
      actionText: 'View Profile',
      actionTextAr: 'عرض الملف الشخصي'
    },
    {
      id: '4',
      title: 'System Maintenance',
      titleAr: 'صيانة النظام',
      message: 'Scheduled maintenance will occur tonight from 2:00 AM to 4:00 AM.',
      messageAr: 'ستتم الصيانة المجدولة الليلة من الساعة 2:00 صباحاً حتى 4:00 صباحاً.',
      type: 'error',
      priority: 'urgent',
      category: 'System',
      categoryAr: 'النظام',
      isRead: false,
      isArchived: false,
      createdAt: '2024-01-18T16:00:00Z',
      createdBy: 'System Admin'
    },
    {
      id: '5',
      title: 'New Team Member',
      titleAr: 'عضو فريق جديد',
      message: 'Sara Ahmed has joined the Operations team.',
      messageAr: 'سارة أحمد انضمت إلى فريق العمليات.',
      type: 'info',
      priority: 'low',
      category: 'Users',
      categoryAr: 'المستخدمين',
      isRead: true,
      isArchived: false,
      createdAt: '2024-01-17T11:20:00Z',
      createdBy: 'HR Department'
    }
  ]);

  // Notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: true,
    inAppNotifications: true,
    digestFrequency: 'daily',
    categories: {
      manuals: true,
      recipes: true,
      users: true,
      system: true,
      reports: false
    },
    priorities: {
      low: false,
      medium: true,
      high: true,
      urgent: true
    }
  });

  // Filter and search states
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  // Filter notifications
  const filteredNotifications = notifications
    .filter(notification => {
      if (activeTab === 'unread' && notification.isRead) return false;
      if (activeTab === 'archived' && !notification.isArchived) return false;
      if (activeTab === 'all' && notification.isArchived) return false;
      
      const matchesSearch = searchTerm === '' || 
        notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notification.titleAr.includes(searchTerm) ||
        notification.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notification.messageAr.includes(searchTerm);
      
      const matchesType = filterType === 'all' || notification.type === filterType;
      const matchesPriority = filterPriority === 'all' || notification.priority === filterPriority;
      const matchesCategory = filterCategory === 'all' || notification.category === filterCategory;
      const matchesUnread = !showUnreadOnly || !notification.isRead;
      
      return matchesSearch && matchesType && matchesPriority && matchesCategory && matchesUnread;
    })
    .sort((a, b) => {
      // Sort by read status first (unread first), then by date
      if (a.isRead !== b.isRead) {
        return a.isRead ? 1 : -1;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  // Notification management functions
  const handleMarkAsRead = (notificationId: string) => {
    setNotifications(notifications.map(n => 
      n.id === notificationId ? { ...n, isRead: true } : n
    ));
  };

  const handleMarkAsUnread = (notificationId: string) => {
    setNotifications(notifications.map(n => 
      n.id === notificationId ? { ...n, isRead: false } : n
    ));
  };

  const handleArchive = (notificationId: string) => {
    setNotifications(notifications.map(n => 
      n.id === notificationId ? { ...n, isArchived: true } : n
    ));
  };

  const handleDelete = (notificationId: string) => {
    if (confirm(isRTL ? 'هل أنت متأكد من حذف هذا الإشعار؟' : 'Are you sure you want to delete this notification?')) {
      setNotifications(notifications.filter(n => n.id !== notificationId));
    }
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const handleDeleteAll = () => {
    if (confirm(isRTL ? 'هل أنت متأكد من حذف جميع الإشعارات؟' : 'Are you sure you want to delete all notifications?')) {
      setNotifications([]);
    }
  };

  const handleNotificationAction = (notification: Notification) => {
    if (notification.relatedEntity) {
      switch (notification.relatedEntity.type) {
        case 'manual':
          onNavigate('manuals');
          break;
        case 'recipe':
          onNavigate('recipes');
          break;
        case 'user':
          onNavigate('users');
          break;
        default:
          onNavigate('dashboard');
      }
    }
    handleMarkAsRead(notification.id);
  };

  // Utility functions
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'warning': return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case 'error': return <AlertCircle className="h-5 w-5 text-red-600" />;
      case 'info': return <Info className="h-5 w-5 text-blue-600" />;
      default: return <Bell className="h-5 w-5 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityLabel = (priority: string) => {
    const labels = {
      urgent: { en: 'Urgent', ar: 'عاجل' },
      high: { en: 'High', ar: 'مرتفع' },
      medium: { en: 'Medium', ar: 'متوسط' },
      low: { en: 'Low', ar: 'منخفض' }
    };
    return labels[priority as keyof typeof labels]?.[isRTL ? 'ar' : 'en'] || priority;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.abs(now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const minutes = Math.floor(diffInHours * 60);
      return isRTL ? `منذ ${minutes} دقيقة` : `${minutes}m ago`;
    } else if (diffInHours < 24) {
      const hours = Math.floor(diffInHours);
      return isRTL ? `منذ ${hours} ساعة` : `${hours}h ago`;
    } else {
      const days = Math.floor(diffInHours / 24);
      return isRTL ? `منذ ${days} يوم` : `${days}d ago`;
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead && !n.isArchived).length;
  const archivedCount = notifications.filter(n => n.isArchived).length;

  return (
    <div className={`container mx-auto p-6 max-w-6xl ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div className={`flex items-center justify-between mb-8 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
        <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'}`}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('dashboard')}
            className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}
          >
            <ArrowLeft className={`h-4 w-4 ${isRTL ? 'rtl-flip-icon' : ''}`} />
            <span>{isRTL ? 'العودة' : 'Back'}</span>
          </Button>
          <Bell className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">
              {isRTL ? 'الإشعارات' : 'Notifications'}
              {unreadCount > 0 && (
                <Badge variant="destructive" className={`${isRTL ? 'mr-3' : 'ml-3'} text-xs`}>
                  {unreadCount}
                </Badge>
              )}
            </h1>
            <p className="text-muted-foreground">
              {isRTL ? 'إدارة إشعاراتك وتفضيلاتك' : 'Manage your notifications and preferences'}
            </p>
          </div>
        </div>
        <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
          <Button variant="outline" onClick={handleMarkAllAsRead} disabled={unreadCount === 0}>
            <Check className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            {isRTL ? 'قراءة الكل' : 'Mark All Read'}
          </Button>
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCw className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            {isRTL ? 'تحديث' : 'Refresh'}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full" dir={isRTL ? 'rtl' : 'ltr'}>
        <TabsList className={`grid w-full grid-cols-3 ${isRTL ? 'rtl:text-right' : ''}`}>
          <TabsTrigger value="all" className={isRTL ? 'rtl:text-right' : ''}>
            {isRTL ? 'جميع الإشعارات' : 'All Notifications'}
          </TabsTrigger>
          <TabsTrigger value="unread" className={isRTL ? 'rtl:text-right' : ''}>
            {isRTL ? 'غير المقروءة' : 'Unread'} ({unreadCount})
          </TabsTrigger>
          <TabsTrigger value="archived" className={isRTL ? 'rtl:text-right' : ''}>
            {isRTL ? 'الأرشيف' : 'Archived'} ({archivedCount})
          </TabsTrigger>
        </TabsList>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className={`grid grid-cols-1 md:grid-cols-5 gap-4 ${isRTL ? 'rtl:text-right' : ''}`}>
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground ${
                    isRTL ? 'right-3' : 'left-3'
                  }`} />
                  <Input
                    placeholder={isRTL ? 'البحث في الإشعارات...' : 'Search notifications...'}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>
              </div>
              
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue placeholder={isRTL ? 'جميع الأنواع' : 'All Types'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{isRTL ? 'جميع الأنواع' : 'All Types'}</SelectItem>
                  <SelectItem value="info">{isRTL ? 'معلومات' : 'Info'}</SelectItem>
                  <SelectItem value="success">{isRTL ? 'نجاح' : 'Success'}</SelectItem>
                  <SelectItem value="warning">{isRTL ? 'تحذير' : 'Warning'}</SelectItem>
                  <SelectItem value="error">{isRTL ? 'خطأ' : 'Error'}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger>
                  <SelectValue placeholder={isRTL ? 'جميع الأولويات' : 'All Priorities'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{isRTL ? 'جميع الأولويات' : 'All Priorities'}</SelectItem>
                  <SelectItem value="urgent">{isRTL ? 'عاجل' : 'Urgent'}</SelectItem>
                  <SelectItem value="high">{isRTL ? 'مرتفع' : 'High'}</SelectItem>
                  <SelectItem value="medium">{isRTL ? 'متوسط' : 'Medium'}</SelectItem>
                  <SelectItem value="low">{isRTL ? 'منخفض' : 'Low'}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger>
                  <SelectValue placeholder={isRTL ? 'جميع الفئات' : 'All Categories'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{isRTL ? 'جميع الفئات' : 'All Categories'}</SelectItem>
                  <SelectItem value="Manuals">{isRTL ? 'الأدلة' : 'Manuals'}</SelectItem>
                  <SelectItem value="Recipes">{isRTL ? 'الوصفات' : 'Recipes'}</SelectItem>
                  <SelectItem value="Users">{isRTL ? 'المستخدمين' : 'Users'}</SelectItem>
                  <SelectItem value="System">{isRTL ? 'النظام' : 'System'}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Notifications List */}
        <TabsContent value="all" className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <Card className="p-8 text-center">
              <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {isRTL ? 'لا توجد إشعارات' : 'No notifications'}
              </h3>
              <p className="text-muted-foreground">
                {isRTL ? 'ستظهر إشعاراتك هنا عندما تصل' : 'Your notifications will appear here when they arrive'}
              </p>
            </Card>
          ) : (
            filteredNotifications.map((notification) => (
              <Card key={notification.id} className={`transition-all hover:shadow-md ${
                !notification.isRead ? 'border-l-4 border-l-primary' : ''
              }`}>
                <CardContent className="p-6">
                  <div className={`flex items-start justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <div className={`flex items-start ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'} flex-1`}>
                      <div className="flex-shrink-0">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1">
                        <div className={`flex items-center justify-between mb-2 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                          <h3 className={`font-semibold ${!notification.isRead ? 'text-primary' : ''} ${isRTL ? 'rtl:text-right' : ''}`}>
                            {isRTL ? notification.titleAr : notification.title}
                          </h3>
                          <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                            <Badge className={getPriorityColor(notification.priority)}>
                              {getPriorityLabel(notification.priority)}
                            </Badge>
                            {!notification.isRead && (
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                            )}
                          </div>
                        </div>
                        <p className={`text-muted-foreground mb-3 ${isRTL ? 'rtl:text-right' : ''}`}>
                          {isRTL ? notification.messageAr : notification.message}
                        </p>
                        <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                          <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'} text-sm text-muted-foreground`}>
                            <span>{formatDate(notification.createdAt)}</span>
                            <Badge variant="outline">
                              {isRTL ? notification.categoryAr : notification.category}
                            </Badge>
                            {notification.createdBy && (
                              <span>{isRTL ? 'بواسطة' : 'by'} {notification.createdBy}</span>
                            )}
                          </div>
                          <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                            {notification.actionText && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleNotificationAction(notification)}
                              >
                                {isRTL ? notification.actionTextAr : notification.actionText}
                              </Button>
                            )}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align={isRTL ? 'start' : 'end'}>
                                {notification.isRead ? (
                                  <DropdownMenuItem onClick={() => handleMarkAsUnread(notification.id)}>
                                    <EyeOff className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                                    {isRTL ? 'تحديد كغير مقروء' : 'Mark as Unread'}
                                  </DropdownMenuItem>
                                ) : (
                                  <DropdownMenuItem onClick={() => handleMarkAsRead(notification.id)}>
                                    <Eye className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                                    {isRTL ? 'تحديد كمقروء' : 'Mark as Read'}
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem onClick={() => handleArchive(notification.id)}>
                                  <Archive className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                                  {isRTL ? 'أرشفة' : 'Archive'}
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  onClick={() => handleDelete(notification.id)}
                                  className="text-red-600 focus:text-red-600"
                                >
                                  <Trash2 className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                                  {isRTL ? 'حذف' : 'Delete'}
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="unread" className="space-y-4">
          {filteredNotifications.filter(n => !n.isRead).length === 0 ? (
            <Card className="p-8 text-center">
              <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {isRTL ? 'جميع الإشعارات مقروءة!' : 'All caught up!'}
              </h3>
              <p className="text-muted-foreground">
                {isRTL ? 'لا توجد إشعارات غير مقروءة' : 'You have no unread notifications'}
              </p>
            </Card>
          ) : (
            filteredNotifications
              .filter(n => !n.isRead)
              .map((notification) => (
                <Card key={notification.id} className="border-l-4 border-l-primary transition-all hover:shadow-md">
                  <CardContent className="p-6">
                    <div className={`flex items-start justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                      <div className={`flex items-start ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'} flex-1`}>
                        <div className="flex-shrink-0">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1">
                          <div className={`flex items-center justify-between mb-2 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                            <h3 className={`font-semibold text-primary ${isRTL ? 'rtl:text-right' : ''}`}>
                              {isRTL ? notification.titleAr : notification.title}
                            </h3>
                            <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                              <Badge className={getPriorityColor(notification.priority)}>
                                {getPriorityLabel(notification.priority)}
                              </Badge>
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                            </div>
                          </div>
                          <p className={`text-muted-foreground mb-3 ${isRTL ? 'rtl:text-right' : ''}`}>
                            {isRTL ? notification.messageAr : notification.message}
                          </p>
                          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                            <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'} text-sm text-muted-foreground`}>
                              <span>{formatDate(notification.createdAt)}</span>
                              <Badge variant="outline">
                                {isRTL ? notification.categoryAr : notification.category}
                              </Badge>
                              {notification.createdBy && (
                                <span>{isRTL ? 'بواسطة' : 'by'} {notification.createdBy}</span>
                              )}
                            </div>
                            <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                              {notification.actionText && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleNotificationAction(notification)}
                                >
                                  {isRTL ? notification.actionTextAr : notification.actionText}
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleMarkAsRead(notification.id)}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
          )}
        </TabsContent>

        <TabsContent value="archived" className="space-y-4">
          {filteredNotifications.filter(n => n.isArchived).length === 0 ? (
            <Card className="p-8 text-center">
              <Archive className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {isRTL ? 'لا توجد إشعارات مؤرشفة' : 'No archived notifications'}
              </h3>
              <p className="text-muted-foreground">
                {isRTL ? 'الإشعارات المؤرشفة ستظهر هنا' : 'Archived notifications will appear here'}
              </p>
            </Card>
          ) : (
            filteredNotifications
              .filter(n => n.isArchived)
              .map((notification) => (
                <Card key={notification.id} className="opacity-75 transition-all hover:shadow-md">
                  <CardContent className="p-6">
                    <div className={`flex items-start justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                      <div className={`flex items-start ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'} flex-1`}>
                        <div className="flex-shrink-0">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1">
                          <div className={`flex items-center justify-between mb-2 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                            <h3 className={`font-semibold ${isRTL ? 'rtl:text-right' : ''}`}>
                              {isRTL ? notification.titleAr : notification.title}
                            </h3>
                            <Badge className={getPriorityColor(notification.priority)}>
                              {getPriorityLabel(notification.priority)}
                            </Badge>
                          </div>
                          <p className={`text-muted-foreground mb-3 ${isRTL ? 'rtl:text-right' : ''}`}>
                            {isRTL ? notification.messageAr : notification.message}
                          </p>
                          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                            <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'} text-sm text-muted-foreground`}>
                              <span>{formatDate(notification.createdAt)}</span>
                              <Badge variant="outline">
                                {isRTL ? notification.categoryAr : notification.category}
                              </Badge>
                              <Badge variant="secondary">
                                {isRTL ? 'مؤرشف' : 'Archived'}
                              </Badge>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(notification.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}