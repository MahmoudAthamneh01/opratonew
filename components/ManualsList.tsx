import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit, 
  Copy, 
  Archive, 
  MoreHorizontal,
  Clock,
  Users,
  Calendar
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface ManualsListProps {
  onNavigate: (page: PageType) => void;
  onSelectManual: (manualId: string) => void;
}

export function ManualsList({ onNavigate, onSelectManual }: ManualsListProps) {
  const { isRTL, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const manuals = [
    {
      id: '1',
      title: isRTL ? 'إجراءات شوي الستيك' : 'Steak Grilling Procedures',
      description: isRTL ? 'دليل شامل لشوي الستيك بالطريقة المثالية مع إرشادات درجة الحرارة والتوقيت.' : 'Complete guide for grilling steaks to perfection with temperature guidelines and timing.',
      department: isRTL ? 'المطبخ' : 'Kitchen',
      category: isRTL ? 'الطبخ' : 'Cooking',
      status: isRTL ? 'منشور' : 'Published',
      version: '2.1',
      lastUpdated: isRTL ? 'منذ ساعتين' : '2 hours ago',
      author: isRTL ? 'الشيف ماركوس' : 'Chef Marcus',
      views: 347,
      estimatedTime: isRTL ? '15 دقيقة' : '15 min'
    },
    {
      id: '2',
      title: isRTL ? 'بروتوكول سلامة الغذاء والنظافة' : 'Food Safety & Hygiene Protocol',
      description: isRTL ? 'إجراءات سلامة الغذاء الأساسية ومعايير النظافة لجميع موظفي المطبخ.' : 'Essential food safety procedures and hygiene standards for all kitchen staff.',
      department: isRTL ? 'سلامة الغذاء' : 'Food Safety',
      category: isRTL ? 'السلامة' : 'Safety',
      status: isRTL ? 'قيد المراجعة' : 'Under Review',
      version: '1.8',
      lastUpdated: isRTL ? 'منذ 5 ساعات' : '5 hours ago',
      author: isRTL ? 'سارة ويلسون' : 'Sarah Wilson',
      views: 189,
      estimatedTime: isRTL ? '12 دقيقة' : '12 min'
    },
    {
      id: '3',
      title: isRTL ? 'تميز خدمة العملاء' : 'Customer Service Excellence',
      description: isRTL ? 'إرشادات لتقديم خدمة عملاء استثنائية والتعامل مع الشكاوى.' : 'Guidelines for providing exceptional customer service and handling complaints.',
      department: isRTL ? 'الاستقبال' : 'Front of House',
      category: isRTL ? 'الخدمة' : 'Service',
      status: isRTL ? 'منشور' : 'Published',
      version: '3.0',
      lastUpdated: isRTL ? 'منذ يوم' : '1 day ago',
      author: isRTL ? 'جينيفر لي' : 'Jennifer Lee',
      views: 892,
      estimatedTime: isRTL ? '20 دقيقة' : '20 min'
    },
    {
      id: '4',
      title: isRTL ? 'قائمة افتتاح وإغلاق المطعم' : 'Opening & Closing Checklist',
      description: isRTL ? 'إجراءات الافتتاح والإغلاق اليومية لعمليات المطعم.' : 'Daily opening and closing procedures for restaurant operations.',
      department: isRTL ? 'العمليات' : 'Operations',
      category: isRTL ? 'العمليات' : 'Operations',
      status: isRTL ? 'مسودة' : 'Draft',
      version: '1.0',
      lastUpdated: isRTL ? 'منذ يومين' : '2 days ago',
      author: isRTL ? 'مايك رودريغيز' : 'Mike Rodriguez',
      views: 156,
      estimatedTime: isRTL ? '8 دقائق' : '8 min'
    },
    {
      id: '5',
      title: isRTL ? 'دليل مزج الأنبذة' : 'Wine Pairing Guide',
      description: isRTL ? 'توصيات شاملة لمزج الأنبذة مع عناصر القائمة.' : 'Comprehensive wine pairing recommendations for menu items.',
      department: isRTL ? 'البار' : 'Bar',
      category: isRTL ? 'الخدمة' : 'Service',
      status: isRTL ? 'منشور' : 'Published',
      version: '1.5',
      lastUpdated: isRTL ? 'منذ 3 أيام' : '3 days ago',
      author: isRTL ? 'أليكس تومسون' : 'Alex Thompson',
      views: 234,
      estimatedTime: isRTL ? '25 دقيقة' : '25 min'
    },
    {
      id: '6',
      title: isRTL ? 'نظام إدارة المخزون' : 'Inventory Management System',
      description: isRTL ? 'إجراءات تتبع وإدارة مخزون المطعم.' : 'Procedures for tracking and managing restaurant inventory.',
      department: isRTL ? 'العمليات' : 'Operations',
      category: isRTL ? 'الإدارة' : 'Management',
      status: isRTL ? 'منشور' : 'Published',
      version: '2.0',
      lastUpdated: isRTL ? 'منذ أسبوع' : '1 week ago',
      author: isRTL ? 'سارة ويلسون' : 'Sarah Wilson',
      views: 445,
      estimatedTime: isRTL ? '18 دقيقة' : '18 min'
    }
  ];

  const filteredManuals = manuals.filter(manual => {
    const matchesSearch = manual.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         manual.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || 
                             manual.department === selectedDepartment ||
                             (isRTL && getDepartmentTranslation(selectedDepartment) === manual.department);
    const matchesStatus = selectedStatus === 'all' || 
                         manual.status === selectedStatus ||
                         (isRTL && getStatusTranslation(selectedStatus) === manual.status);
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const getDepartmentTranslation = (dept: string) => {
    const deptMap: { [key: string]: string } = {
      'Kitchen': 'المطبخ',
      'Front of House': 'الاستقبال',
      'Operations': 'العمليات',
      'Bar': 'البار',
      'Food Safety': 'سلامة الغذاء'
    };
    return deptMap[dept] || dept;
  };

  const getStatusTranslation = (status: string) => {
    const statusMap: { [key: string]: string } = {
      'Published': 'منشور',
      'Under Review': 'قيد المراجعة',
      'Draft': 'مسودة'
    };
    return statusMap[status] || status;
  };

  const handleViewManual = (manualId: string) => {
    onSelectManual(manualId);
    onNavigate('manual-details');
  };

  const handleEditManual = (manualId: string) => {
    onSelectManual(manualId);
    onNavigate('edit-manual');
  };

  const getStatusColor = (status: string) => {
    if (status === 'Published' || status === 'منشور') return 'default';
    if (status === 'Under Review' || status === 'قيد المراجعة') return 'secondary';
    if (status === 'Draft' || status === 'مسودة') return 'outline';
    return 'outline';
  };

  return (
    <div className={`p-8 space-y-6 ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
        <div>
          <h1>{isRTL ? 'أدلة التشغيل' : 'Operation Manuals'}</h1>
          <p className="text-muted-foreground mt-2">
            {isRTL ? 'إدارة جميع أدلة التشغيل والإجراءات الخاصة بمطعمك.' : 'Manage all your restaurant\'s operation manuals and procedures.'}
          </p>
        </div>
        <Button onClick={() => onNavigate('create-manual')}>
          <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
          {isRTL ? 'دليل جديد' : 'New Manual'}
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className={`flex flex-col md:flex-row gap-4 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
          <div className="flex-1">
            <div className="relative">
              <Search className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground ${
                isRTL ? 'right-3' : 'left-3'
              }`} />
              <Input
                placeholder={isRTL ? 'البحث في الأدلة...' : 'Search manuals...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={isRTL ? 'pr-10 text-right' : 'pl-10'}
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>
          </div>
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder={isRTL ? 'القسم' : 'Department'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{isRTL ? 'جميع الأقسام' : 'All Departments'}</SelectItem>
              <SelectItem value="Kitchen">{isRTL ? 'المطبخ' : 'Kitchen'}</SelectItem>
              <SelectItem value="Front of House">{isRTL ? 'الاستقبال' : 'Front of House'}</SelectItem>
              <SelectItem value="Operations">{isRTL ? 'العمليات' : 'Operations'}</SelectItem>
              <SelectItem value="Bar">{isRTL ? 'البار' : 'Bar'}</SelectItem>
              <SelectItem value="Food Safety">{isRTL ? 'سلامة الغذاء' : 'Food Safety'}</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full md:w-32">
              <SelectValue placeholder={isRTL ? 'الحالة' : 'Status'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{isRTL ? 'جميع الحالات' : 'All Status'}</SelectItem>
              <SelectItem value="Published">{isRTL ? 'منشور' : 'Published'}</SelectItem>
              <SelectItem value="Under Review">{isRTL ? 'قيد المراجعة' : 'Under Review'}</SelectItem>
              <SelectItem value="Draft">{isRTL ? 'مسودة' : 'Draft'}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Manuals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredManuals.map((manual) => (
          <Card key={manual.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              {/* Header */}
              <div className={`flex items-start justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <h4 className={`mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>{manual.title}</h4>
                  <p className={`text-sm text-muted-foreground line-clamp-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {manual.description}
                  </p>
                </div>
                <Badge variant={getStatusColor(manual.status)} className="text-xs">
                  {manual.status}
                </Badge>
              </div>

              {/* Metadata */}
              <div className="space-y-2">
                <div className={`flex items-center justify-between text-sm text-muted-foreground ${
                  isRTL ? 'rtl:flex-row-reverse' : ''
                }`}>
                  <span>{manual.department} • {manual.category}</span>
                  <span>v{manual.version}</span>
                </div>
                <div className={`flex items-center text-sm text-muted-foreground ${
                  isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'
                }`}>
                  <div className={`flex items-center ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <Clock className={`h-3 w-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                    {manual.estimatedTime}
                  </div>
                  <div className={`flex items-center ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <Eye className={`h-3 w-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                    {manual.views}
                  </div>
                </div>
                <div className={`flex items-center text-sm text-muted-foreground ${
                  isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'
                }`}>
                  <Calendar className="h-3 w-3" />
                  <span>{isRTL ? `تم التحديث ${manual.lastUpdated} بواسطة ${manual.author}` : `Updated ${manual.lastUpdated} by ${manual.author}`}</span>
                </div>
              </div>

              {/* Actions */}
              <div className={`flex items-center justify-between pt-4 border-t border-border ${
                isRTL ? 'rtl:flex-row-reverse' : ''
              }`}>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleViewManual(manual.id)}
                >
                  <Eye className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {isRTL ? 'عرض' : 'View'}
                </Button>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleEditManual(manual.id)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Archive className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredManuals.length === 0 && (
        <Card className="p-12 text-center">
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <h3>{isRTL ? 'لم يتم العثور على أدلة' : 'No manuals found'}</h3>
              <p className="text-muted-foreground mt-2">
                {isRTL ? 'حاول تعديل البحث أو المرشحات للعثور على ما تبحث عنه.' : 'Try adjusting your search or filters to find what you\'re looking for.'}
              </p>
            </div>
            <Button onClick={() => onNavigate('create-manual')}>
              <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {isRTL ? 'إنشاء أول دليل' : 'Create First Manual'}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}