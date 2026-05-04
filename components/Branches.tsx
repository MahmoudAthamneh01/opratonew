import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Plus, 
  Search, 
  MapPin, 
  Phone, 
  Mail, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Edit,
  MoreHorizontal,
  Calendar,
  Building2
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface BranchesProps {
  onNavigate: (page: PageType) => void;
}

export function Branches({ onNavigate }: BranchesProps) {
  const { isRTL, t, formatCurrency, formatDate, formatNumber } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const branches = [
    {
      id: '1',
      name: isRTL ? 'الفرع الرئيسي - وسط المدينة' : 'Main Branch - Downtown',
      address: isRTL ? 'شارع الملك فهد ١٢٣، الرياض ١١٤٣٣' : '123 Main Street, Downtown, NY 10001',
      region: isRTL ? 'المنطقة الوسطى' : 'Central Region',
      manager: isRTL ? 'أحمد الخالد' : 'Ahmed Al-Khalid',
      phone: '+966 11 123 4567',
      email: 'downtown@goldensteak.com',
      status: isRTL ? 'نشط' : 'Active',
      employees: 45,
      capacity: 120,
      monthlyRevenue: 125000,
      performance: 92,
      established: new Date('2018-03-15'),
      operatingHours: isRTL ? 'السبت - الخميس: ١١:٠٠ ص - ١١:٠٠ م' : 'Sat - Thu: 11:00 AM - 11:00 PM',
      features: isRTL ? ['موقف سيارات', 'واي فاي مجاني', 'قسم عائلي', 'خدمة توصيل'] : ['Parking', 'Free WiFi', 'Family Section', 'Delivery Service']
    },
    {
      id: '2',
      name: isRTL ? 'فرع المول التجاري' : 'Mall Branch',
      address: isRTL ? 'العليا مول، طريق العروبة، الرياض ١١٥٦٣' : '456 Shopping Center Blvd, Mall Plaza, NY 10002',
      region: isRTL ? 'المنطقة الشمالية' : 'North Region',
      manager: isRTL ? 'فاطمة العتيبي' : 'Fatima Al-Otaibi',
      phone: '+966 11 234 5678',
      email: 'mall@goldensteak.com',
      status: isRTL ? 'نشط' : 'Active',
      employees: 38,
      capacity: 90,
      monthlyRevenue: 98000,
      performance: 88,
      established: new Date('2019-11-20'),
      operatingHours: isRTL ? 'يومياً: ١٠:٠٠ ص - ١٢:٠٠ م' : 'Daily: 10:00 AM - 12:00 AM',
      features: isRTL ? ['موقع تجاري', 'واي فاي مجاني', 'تكييف مركزي'] : ['Mall Location', 'Free WiFi', 'Central AC']
    },
    {
      id: '3',
      name: isRTL ? 'فرع الحي السكني' : 'Residential Branch',
      address: isRTL ? 'شارع التحلية ٧٨٩، حي النخيل، الرياض ١١٤٧٨' : '789 Residential Ave, Suburb District, NY 10003',
      region: isRTL ? 'المنطقة الجنوبية' : 'South Region',
      manager: isRTL ? 'محمد الشهراني' : 'Mohammed Al-Shahrani',
      phone: '+966 11 345 6789',
      email: 'residential@goldensteak.com',
      status: isRTL ? 'نشط' : 'Active',
      employees: 32,
      capacity: 75,
      monthlyRevenue: 78000,
      performance: 85,
      established: new Date('2020-07-10'),
      operatingHours: isRTL ? 'السبت - الخميس: ١٢:٠٠ ظ - ١٠:٠٠ م' : 'Sat - Thu: 12:00 PM - 10:00 PM',
      features: isRTL ? ['حديقة خارجية', 'موقف سيارات', 'منطقة ألعاب أطفال'] : ['Outdoor Garden', 'Parking', 'Kids Play Area']
    },
    {
      id: '4',
      name: isRTL ? 'فرع المطار' : 'Airport Branch',
      address: isRTL ? 'مطار الملك خالد الدولي، المبنى ٣، الرياض' : 'International Airport, Terminal 3, Gate Area, NY 10004',
      region: isRTL ? 'المنطقة الوسطى' : 'Central Region',
      manager: isRTL ? 'نورا السالم' : 'Nora Al-Salem',
      phone: '+966 11 456 7890',
      email: 'airport@goldensteak.com',
      status: isRTL ? 'قيد الصيانة' : 'Under Maintenance',
      employees: 28,
      capacity: 60,
      monthlyRevenue: 145000,
      performance: 95,
      established: new Date('2021-01-25'),
      operatingHours: isRTL ? '٢٤ ساعة' : '24/7',
      features: isRTL ? ['موقع مطار', 'خدمة سريعة', 'واي فاي مجاني', 'متعدد اللغات'] : ['Airport Location', 'Quick Service', 'Free WiFi', 'Multilingual Staff']
    },
    {
      id: '5',
      name: isRTL ? 'فرع المنطقة الصناعية' : 'Business District Branch',
      address: isRTL ? 'شارع الأعمال ٣٢١، المنطقة الصناعية، الرياض ١١٦٢٣' : '321 Business District Rd, Corporate Zone, NY 10005',
      region: isRTL ? 'المنطقة الشرقية' : 'East Region',
      manager: isRTL ? 'خالد المطيري' : 'Khalid Al-Mutairi',
      phone: '+966 11 567 8901',
      email: 'business@goldensteak.com',
      status: isRTL ? 'نشط' : 'Active',
      employees: 35,
      capacity: 85,
      monthlyRevenue: 89000,
      performance: 90,
      established: new Date('2019-05-18'),
      operatingHours: isRTL ? 'الأحد - الخميس: ٧:٠٠ ص - ١٠:٠٠ م' : 'Sun - Thu: 7:00 AM - 10:00 PM',
      features: isRTL ? ['قاعات اجتماعات', 'واي فاي عالي السرعة', 'موقف سيارات كبير'] : ['Meeting Rooms', 'High-Speed WiFi', 'Large Parking']
    }
  ];

  const filteredBranches = branches.filter(branch => {
    const matchesSearch = branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         branch.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         branch.manager.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || 
                         branch.region === selectedRegion ||
                         (isRTL && getRegionTranslation(selectedRegion) === branch.region);
    
    return matchesSearch && matchesRegion;
  });

  const getRegionTranslation = (region: string) => {
    const regionMap: { [key: string]: string } = {
      'Central Region': 'المنطقة الوسطى',
      'North Region': 'المنطقة الشمالية',
      'South Region': 'المنطقة الجنوبية',
      'East Region': 'المنطقة الشرقية',
      'West Region': 'المنطقة الغربية'
    };
    return regionMap[region] || region;
  };

  const getStatusColor = (status: string) => {
    if (status === 'Active' || status === 'نشط') return 'default';
    if (status === 'Under Maintenance' || status === 'قيد الصيانة') return 'secondary';
    return 'outline';
  };

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return 'text-green-600';
    if (performance >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className={`p-8 space-y-6 ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
        <div>
          <h1>{t('branches.title')}</h1>
          <p className="text-muted-foreground mt-2">
            {t('branches.subtitle')}
          </p>
        </div>
        <Button>
          <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
          {t('branches.addBranch')}
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <div>
              <p className="text-muted-foreground caption mb-2">{isRTL ? 'إجمالي الفروع' : 'Total Branches'}</p>
              <h3 className="ltr-numbers">{formatNumber(branches.length)}</h3>
              <p className="text-green-600 text-sm mt-1 ltr-numbers">+١ {isRTL ? 'هذا الشهر' : 'this month'}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Building2 className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <div>
              <p className="text-muted-foreground caption mb-2">{isRTL ? 'إجمالي الموظفين' : 'Total Employees'}</p>
              <h3 className="ltr-numbers">{formatNumber(branches.reduce((sum, b) => sum + b.employees, 0))}</h3>
              <p className="text-green-600 text-sm mt-1 ltr-numbers">+٥ {isRTL ? 'هذا الشهر' : 'this month'}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Users className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <div>
              <p className="text-muted-foreground caption mb-2">{isRTL ? 'إجمالي الإيرادات' : 'Total Revenue'}</p>
              <h3 className="ltr-numbers">{formatCurrency(branches.reduce((sum, b) => sum + b.monthlyRevenue, 0), 'SAR')}</h3>
              <p className="text-green-600 text-sm mt-1 ltr-numbers">+١٢% {isRTL ? 'مقارنة بالشهر الماضي' : 'vs last month'}</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <DollarSign className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <div>
              <p className="text-muted-foreground caption mb-2">{isRTL ? 'متوسط الأداء' : 'Avg Performance'}</p>
              <h3 className="ltr-numbers">{formatNumber(Math.round(branches.reduce((sum, b) => sum + b.performance, 0) / branches.length))}%</h3>
              <p className="text-green-600 text-sm mt-1 ltr-numbers">+٣% {isRTL ? 'تحسن' : 'improvement'}</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <TrendingUp className="h-5 w-5 text-orange-600" />
            </div>
          </div>
        </Card>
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
                placeholder={t('branches.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={isRTL ? 'pr-10 text-right' : 'pl-10'}
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>
          </div>
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder={t('branches.region')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('branches.allRegions')}</SelectItem>
              <SelectItem value="Central Region">{isRTL ? 'المنطقة الوسطى' : 'Central Region'}</SelectItem>
              <SelectItem value="North Region">{isRTL ? 'المنطقة الشمالية' : 'North Region'}</SelectItem>
              <SelectItem value="South Region">{isRTL ? 'المنطقة الجنوبية' : 'South Region'}</SelectItem>
              <SelectItem value="East Region">{isRTL ? 'المنطقة الشرقية' : 'East Region'}</SelectItem>
              <SelectItem value="West Region">{isRTL ? 'المنطقة الغربية' : 'West Region'}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Branches Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBranches.map((branch) => (
          <Card key={branch.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              {/* Header */}
              <div className={`flex items-start justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <div className={`flex items-center mb-2 ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                    <h4 className={isRTL ? 'text-right' : 'text-left'}>{branch.name}</h4>
                    <Badge variant={getStatusColor(branch.status)}>
                      {branch.status}
                    </Badge>
                  </div>
                  <div className={`flex items-center text-muted-foreground ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <MapPin className="h-4 w-4" />
                    <p className={`text-sm ${isRTL ? 'text-right' : 'text-left'}`}>{branch.address}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className={`text-center p-3 bg-muted/50 rounded-lg ${isRTL ? 'text-right' : 'text-left'}`}>
                  <div className={`flex items-center justify-center mb-1 ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{t('branches.employees')}</span>
                  </div>
                  <p className="font-semibold ltr-numbers">{formatNumber(branch.employees)}</p>
                </div>
                <div className={`text-center p-3 bg-muted/50 rounded-lg ${isRTL ? 'text-right' : 'text-left'}`}>
                  <div className={`flex items-center justify-center mb-1 ${isRTL ? 'rtl:space-x-reverse space-x-1' : 'space-x-1'}`}>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{t('branches.revenue')}</span>
                  </div>
                  <p className="font-semibold ltr-numbers">{formatCurrency(branch.monthlyRevenue, 'SAR')}</p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3">
                <div className={`flex items-center text-sm ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{t('branches.manager')}:</span>
                  <span className={isRTL ? 'text-right' : 'text-left'}>{branch.manager}</span>
                </div>
                <div className={`flex items-center text-sm ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="ltr-numbers">{branch.phone}</span>
                </div>
                <div className={`flex items-center text-sm ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className={isRTL ? 'text-right' : 'text-left'}>{branch.operatingHours}</span>
                </div>
                <div className={`flex items-center text-sm ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{t('branches.established')}:</span>
                  <span className="ltr-numbers">{formatDate(branch.established)}</span>
                </div>
                <div className={`flex items-center text-sm ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <TrendingUp className={`h-4 w-4 ${getPerformanceColor(branch.performance)}`} />
                  <span className="text-muted-foreground">{t('branches.performance')}:</span>
                  <span className={`font-medium ltr-numbers ${getPerformanceColor(branch.performance)}`}>
                    {formatNumber(branch.performance)}%
                  </span>
                </div>
              </div>

              {/* Features */}
              <div>
                <p className={`text-sm text-muted-foreground mb-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {isRTL ? 'المميزات:' : 'Features:'}
                </p>
                <div className={`flex flex-wrap gap-1 ${isRTL ? 'rtl:flex-row-reverse justify-end' : ''}`}>
                  {branch.features.map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className={`flex items-center justify-between pt-4 border-t border-border ${
                isRTL ? 'rtl:flex-row-reverse' : ''
              }`}>
                <Button variant="outline" size="sm">
                  <MapPin className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {isRTL ? 'عرض الموقع' : 'View Location'}
                </Button>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Mail className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredBranches.length === 0 && (
        <Card className="p-12 text-center">
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
              <Building2 className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <h3>{isRTL ? 'لم يتم العثور على فروع' : 'No branches found'}</h3>
              <p className="text-muted-foreground mt-2">
                {isRTL ? 'حاول تعديل البحث أو المرشحات للعثور على ما تبحث عنه.' : 'Try adjusting your search or filters to find what you\'re looking for.'}
              </p>
            </div>
            <Button>
              <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {isRTL ? 'إضافة أول فرع' : 'Add First Branch'}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}