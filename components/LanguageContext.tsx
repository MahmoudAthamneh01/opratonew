import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
  t: (key: string) => string;
  formatDate: (date: Date | string) => string;
  formatTime: (date: Date | string) => string;
  formatDateTime: (date: Date | string) => string;
  formatNumber: (num: number) => string;
  formatCurrency: (amount: number, currency?: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.manuals': 'Manuals',
    'nav.recipes': 'Recipes',
    'nav.templates': 'Templates',
    'nav.ai-assistant': 'AI Assistant',
    'nav.users': 'Users & Roles',
    'nav.branches': 'Branches',
    'nav.analytics': 'Reports',
    'nav.settings': 'Settings',
    'nav.newManual': 'New Manual',
    'nav.generateSOP': 'Generate SOP',
    'nav.quickAccess': 'Quick Access',

    // Dashboard
    'dashboard.title': 'Good morning, Sarah! 👋',
    'dashboard.subtitle': 'Welcome back to The Golden Spoon Steakhouse. Here\'s what\'s happening with your operation manuals.',
    'dashboard.totalManuals': 'Total Manuals',
    'dashboard.activeUsers': 'Active Users',
    'dashboard.completedReviews': 'Completed Reviews',
    'dashboard.avgReadTime': 'Avg. Read Time',
    'dashboard.quickActions': 'Quick Actions',
    'dashboard.createManual': 'Create Manual',
    'dashboard.createManualDesc': 'Create a new operation manual',
    'dashboard.viewRecipes': 'View Recipes',
    'dashboard.viewRecipesDesc': 'Manage restaurant recipes',
    'dashboard.aiAssistant': 'AI Assistant',
    'dashboard.aiAssistantDesc': 'Generate SOPs with AI',
    'dashboard.manageTeams': 'Manage Teams',
    'dashboard.manageTeamsDesc': 'User roles & permissions',
    'dashboard.recentManuals': 'Recent Manuals',
    'dashboard.viewAll': 'View All',

    // Branches
    'branches.title': 'Branch Management',
    'branches.subtitle': 'Manage all your restaurant locations and regional operations.',
    'branches.addBranch': 'Add Branch',
    'branches.searchPlaceholder': 'Search branches...',
    'branches.region': 'Region',
    'branches.allRegions': 'All Regions',
    'branches.manager': 'Manager',
    'branches.revenue': 'Revenue',
    'branches.employees': 'Employees',
    'branches.performance': 'Performance',
    'branches.contactInfo': 'Contact Information',
    'branches.operatingHours': 'Operating Hours',
    'branches.capacity': 'Capacity',
    'branches.established': 'Established',

    // Reports
    'reports.title': 'Reports & Analytics',
    'reports.subtitle': 'Monitor your restaurant performance and operational metrics.',
    'reports.dateRange': 'Date Range',
    'reports.last7days': 'Last 7 Days',
    'reports.last30days': 'Last 30 Days',
    'reports.last3months': 'Last 3 Months',
    'reports.customRange': 'Custom Range',
    'reports.manualUsage': 'Manual Usage',
    'reports.userEngagement': 'User Engagement',
    'reports.complianceRate': 'Compliance Rate',
    'reports.trainingProgress': 'Training Progress',
    'reports.export': 'Export Report',
    'reports.download': 'Download',
    'reports.mostViewed': 'Most Viewed Manuals',
    'reports.leastViewed': 'Least Viewed Manuals',
    'reports.completionRate': 'Completion Rate',

    // Settings
    'settings.title': 'System Settings',
    'settings.subtitle': 'Configure your restaurant management platform.',
    'settings.general': 'General',
    'settings.notifications': 'Notifications',
    'settings.integrations': 'Integrations',
    'settings.security': 'Security',
    'settings.billing': 'Billing',
    'settings.restaurantName': 'Restaurant Name',
    'settings.timezone': 'Timezone',
    'settings.currency': 'Currency',
    'settings.language': 'Language',
    'settings.emailNotifications': 'Email Notifications',
    'settings.smsNotifications': 'SMS Notifications',
    'settings.whatsappIntegration': 'WhatsApp Integration',
    'settings.posIntegration': 'POS Integration',
    'settings.accountingSoftware': 'Accounting Software',
    'settings.changePassword': 'Change Password',
    'settings.twoFactorAuth': 'Two-Factor Authentication',
    'settings.apiKeys': 'API Keys',
    'settings.save': 'Save Changes',

    // Common
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.view': 'View',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.loading': 'Loading...',
    'common.noResults': 'No results found',
    'common.department': 'Department',
    'common.status': 'Status',
    'common.actions': 'Actions',
    'common.lastUpdated': 'Last Updated',
    'common.author': 'Author',
    'common.views': 'views',
    'common.minutes': 'min',
    'common.address': 'Address',
    'common.phone': 'Phone',
    'common.email': 'Email',
    'common.enabled': 'Enabled',
    'common.disabled': 'Disabled',
    'common.configure': 'Configure',

    // Status
    'status.published': 'Published',
    'status.underReview': 'Under Review',
    'status.draft': 'Draft',
    'status.active': 'Active',
    'status.inactive': 'Inactive',
    'status.open': 'Open',
    'status.closed': 'Closed',

    // Departments
    'dept.kitchen': 'Kitchen',
    'dept.frontOfHouse': 'Front of House',
    'dept.operations': 'Operations',
    'dept.bar': 'Bar',
    'dept.foodSafety': 'Food Safety',
    'dept.service': 'Service',
    'dept.management': 'Management',

    // Categories
    'cat.cooking': 'Cooking',
    'cat.service': 'Service',
    'cat.safety': 'Safety',
    'cat.operations': 'Operations',
    'cat.management': 'Management',

    // Time periods
    'time.today': 'Today',
    'time.yesterday': 'Yesterday',
    'time.thisWeek': 'This Week',
    'time.lastWeek': 'Last Week',
    'time.thisMonth': 'This Month',
    'time.lastMonth': 'Last Month',
    'time.hourAgo': 'hour ago',
    'time.hoursAgo': 'hours ago',
    'time.dayAgo': 'day ago',
    'time.daysAgo': 'days ago',
    'time.weekAgo': 'week ago',
    'time.weeksAgo': 'weeks ago',
    'time.monthAgo': 'month ago',
    'time.monthsAgo': 'months ago',
  },
  ar: {
    // Navigation
    'nav.dashboard': 'لوحة القيادة',
    'nav.manuals': 'أدلة التشغيل',
    'nav.recipes': 'الوصفات',
    'nav.templates': 'القوالب',
    'nav.ai-assistant': 'المساعد الذكي',
    'nav.users': 'المستخدمين والأدوار',
    'nav.branches': 'إدارة الفروع',
    'nav.analytics': 'التقارير',
    'nav.settings': 'الإعدادات',
    'nav.newManual': 'دليل جديد',
    'nav.generateSOP': 'إنشاء إجراء تشغيل',
    'nav.quickAccess': 'وصول سريع',

    // Dashboard
    'dashboard.title': 'صباح الخير، سارة! 👋',
    'dashboard.subtitle': 'مرحباً بك في مطعم الملعقة الذهبية. إليك ما يحدث مع أدلة التشغيل الخاصة بك.',
    'dashboard.totalManuals': 'إجمالي الأدلة',
    'dashboard.activeUsers': 'المستخدمين النشطين',
    'dashboard.completedReviews': 'المراجعات المكتملة',
    'dashboard.avgReadTime': 'متوسط وقت القراءة',
    'dashboard.quickActions': 'إجراءات سريعة',
    'dashboard.createManual': 'إنشاء دليل',
    'dashboard.createManualDesc': 'إنشاء دليل تشغيل جديد',
    'dashboard.viewRecipes': 'عرض الوصفات',
    'dashboard.viewRecipesDesc': 'إدارة وصفات المطعم',
    'dashboard.aiAssistant': 'المساعد الذكي',
    'dashboard.aiAssistantDesc': 'إنشاء إجراءات تشغيل بالذكاء الاصطناعي',
    'dashboard.manageTeams': 'إدارة الفرق',
    'dashboard.manageTeamsDesc': 'أدوار المستخدمين والصلاحيات',
    'dashboard.recentManuals': 'أحدث الأدلة',
    'dashboard.viewAll': 'عرض الكل',

    // Branches
    'branches.title': 'إدارة الفروع',
    'branches.subtitle': 'إدارة جميع مواقع مطعمك والعمليات الإقليمية.',
    'branches.addBranch': 'إضافة فرع',
    'branches.searchPlaceholder': 'البحث في الفروع...',
    'branches.region': 'المنطقة',
    'branches.allRegions': 'جميع المناطق',
    'branches.manager': 'المدير',
    'branches.revenue': 'الإيرادات',
    'branches.employees': 'الموظفين',
    'branches.performance': 'الأداء',
    'branches.contactInfo': 'معلومات الاتصال',
    'branches.operatingHours': 'ساعات العمل',
    'branches.capacity': 'السعة',
    'branches.established': 'تاريخ التأسيس',

    // Reports
    'reports.title': 'التقارير والتحليلات',
    'reports.subtitle': 'راقب أداء مطعمك والمقاييس التشغيلية.',
    'reports.dateRange': 'المدى الزمني',
    'reports.last7days': 'آخر ٧ أيام',
    'reports.last30days': 'آخر ٣٠ يوماً',
    'reports.last3months': 'آخر ٣ أشهر',
    'reports.customRange': 'مدى مخصص',
    'reports.manualUsage': 'استخدام الأدلة',
    'reports.userEngagement': 'تفاعل المستخدمين',
    'reports.complianceRate': 'معدل الامتثال',
    'reports.trainingProgress': 'تقدم التدريب',
    'reports.export': 'تصدير التقرير',
    'reports.download': 'تحميل',
    'reports.mostViewed': 'الأدلة الأكثر مشاهدة',
    'reports.leastViewed': 'الأدلة الأقل مشاهدة',
    'reports.completionRate': 'معدل الإنجاز',

    // Settings
    'settings.title': 'إعدادات النظام',
    'settings.subtitle': 'تكوين منصة إدارة مطعمك.',
    'settings.general': 'عام',
    'settings.notifications': 'الإشعارات',
    'settings.integrations': 'التكاملات',
    'settings.security': 'الأمان',
    'settings.billing': 'الفواتير',
    'settings.restaurantName': 'اسم المطعم',
    'settings.timezone': 'المنطقة الزمنية',
    'settings.currency': 'العملة',
    'settings.language': 'اللغة',
    'settings.emailNotifications': 'إشعارات البريد الإلكتروني',
    'settings.smsNotifications': 'إشعارات الرسائل النصية',
    'settings.whatsappIntegration': 'تكامل واتساب',
    'settings.posIntegration': 'تكامل نقاط البيع',
    'settings.accountingSoftware': 'برنامج المحاسبة',
    'settings.changePassword': 'تغيير كلمة المرور',
    'settings.twoFactorAuth': 'المصادقة الثنائية',
    'settings.apiKeys': 'مفاتيح واجهة البرمجة',
    'settings.save': 'حفظ التغييرات',

    // Common
    'common.search': 'بحث',
    'common.filter': 'تصفية',
    'common.view': 'عرض',
    'common.edit': 'تعديل',
    'common.delete': 'حذف',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.back': 'رجوع',
    'common.next': 'التالي',
    'common.previous': 'السابق',
    'common.loading': 'جاري التحميل...',
    'common.noResults': 'لم يتم العثور على نتائج',
    'common.department': 'القسم',
    'common.status': 'الحالة',
    'common.actions': 'الإجراءات',
    'common.lastUpdated': 'آخر تحديث',
    'common.author': 'المؤلف',
    'common.views': 'مشاهدة',
    'common.minutes': 'دقيقة',
    'common.address': 'العنوان',
    'common.phone': 'الهاتف',
    'common.email': 'البريد الإلكتروني',
    'common.enabled': 'مفعّل',
    'common.disabled': 'معطّل',
    'common.configure': 'تكوين',

    // Status
    'status.published': 'منشور',
    'status.underReview': 'قيد المراجعة',
    'status.draft': 'مسودة',
    'status.active': 'نشط',
    'status.inactive': 'غير نشط',
    'status.open': 'مفتوح',
    'status.closed': 'مغلق',

    // Departments
    'dept.kitchen': 'المطبخ',
    'dept.frontOfHouse': 'الاستقبال',
    'dept.operations': 'العمليات',
    'dept.bar': 'البار',
    'dept.foodSafety': 'سلامة الغذاء',
    'dept.service': 'الخدمة',
    'dept.management': 'الإدارة',

    // Categories
    'cat.cooking': 'الطبخ',
    'cat.service': 'الخدمة',
    'cat.safety': 'السلامة',
    'cat.operations': 'العمليات',
    'cat.management': 'الإدارة',

    // Time periods
    'time.today': 'اليوم',
    'time.yesterday': 'أمس',
    'time.thisWeek': 'هذا الأسبوع',
    'time.lastWeek': 'الأسبوع الماضي',
    'time.thisMonth': 'هذا الشهر',
    'time.lastMonth': 'الشهر الماضي',
    'time.hourAgo': 'منذ ساعة',
    'time.hoursAgo': 'منذ ساعات',
    'time.dayAgo': 'منذ يوم',
    'time.daysAgo': 'منذ أيام',
    'time.weekAgo': 'منذ أسبوع',
    'time.weeksAgo': 'منذ أسابيع',
    'time.monthAgo': 'منذ شهر',
    'time.monthsAgo': 'منذ أشهر',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const isRTL = language === 'ar';

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  const formatDate = (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    if (language === 'ar') {
      return new Intl.DateTimeFormat('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        calendar: 'gregory'
      }).format(dateObj);
    } else {
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(dateObj);
    }
  };

  const formatTime = (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    if (language === 'ar') {
      return new Intl.DateTimeFormat('ar-SA', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).format(dateObj);
    } else {
      return new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).format(dateObj);
    }
  };

  const formatDateTime = (date: Date | string): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    if (language === 'ar') {
      return new Intl.DateTimeFormat('ar-SA', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        calendar: 'gregory'
      }).format(dateObj);
    } else {
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).format(dateObj);
    }
  };

  const formatNumber = (num: number): string => {
    if (language === 'ar') {
      // Use Arabic-Indic digits
      return new Intl.NumberFormat('ar-SA', {
        useGrouping: true,
        numberingSystem: 'arab'
      }).format(num);
    } else {
      return new Intl.NumberFormat('en-US', {
        useGrouping: true
      }).format(num);
    }
  };

  const formatCurrency = (amount: number, currency: string = 'USD'): string => {
    if (language === 'ar') {
      return new Intl.NumberFormat('ar-SA', {
        style: 'currency',
        currency: currency,
        currencyDisplay: 'symbol',
        numberingSystem: 'arab'
      }).format(amount);
    } else {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        currencyDisplay: 'symbol'
      }).format(amount);
    }
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      isRTL, 
      t,
      formatDate,
      formatTime,
      formatDateTime,
      formatNumber,
      formatCurrency
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}