import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Shield, 
  Bell, 
  Eye, 
  Lock, 
  Camera,
  Save,
  ArrowLeft,
  Building2,
  UserCog,
  Globe,
  Smartphone
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface ProfileProps {
  onNavigate: (page: PageType) => void;
}

export function Profile({ onNavigate }: ProfileProps) {
  const { isRTL, t } = useLanguage();
  
  // User profile state
  const [profile, setProfile] = useState({
    firstName: isRTL ? 'سارة' : 'Sarah',
    lastName: isRTL ? 'الأحمد' : 'Ahmed',
    email: 'sarah.ahmed@oprato.com',
    phone: '+966 50 123 4567',
    jobTitle: isRTL ? 'مديرة العمليات' : 'Operations Manager',
    department: isRTL ? 'العمليات' : 'Operations',
    branch: isRTL ? 'الفرع الرئيسي - الرياض' : 'Main Branch - Riyadh',
    bio: isRTL ? 'مديرة عمليات متخصصة في تطوير وتحسين العمليات التشغيلية في قطاع المطاعم والضيافة.' : 'Operations manager specialized in developing and improving operational processes in the restaurant and hospitality sector.',
    joinDate: '2022-03-15',
    role: isRTL ? 'مدير' : 'Manager',
    permissions: ['manuals.read', 'manuals.write', 'users.read', 'reports.read']
  });

  // Settings state
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: true,
    weeklyReports: true,
    systemUpdates: false,
    newManuals: true,
    taskReminders: true
  });

  // Security settings
  const [security, setSecurity] = useState({
    twoFactorEnabled: false,
    loginAlerts: true,
    sessionTimeout: '30'
  });

  // Form states
  const [isEditing, setIsEditing] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleProfileUpdate = () => {
    // Handle profile update logic
    console.log('Updating profile:', profile);
    setIsEditing(false);
    // Show success message
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      alert(isRTL ? 'كلمات المرور غير متطابقة' : 'Passwords do not match');
      return;
    }
    // Handle password change logic
    console.log('Changing password...');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    // Show success message
  };

  const handleAvatarChange = () => {
    // Handle avatar upload
    console.log('Changing avatar...');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (isRTL) {
      return date.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getPermissionName = (permission: string) => {
    const permissionMap: { [key: string]: { en: string; ar: string } } = {
      'manuals.read': { en: 'View Manuals', ar: 'عرض الأدلة' },
      'manuals.write': { en: 'Edit Manuals', ar: 'تحرير الأدلة' },
      'users.read': { en: 'View Users', ar: 'عرض المستخدمين' },
      'reports.read': { en: 'View Reports', ar: 'عرض التقارير' }
    };
    return permissionMap[permission]?.[isRTL ? 'ar' : 'en'] || permission;
  };

  return (
    <div className={`container mx-auto p-6 max-w-4xl ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div className={`flex items-center justify-between mb-6 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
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
          <h1 className="text-2xl font-bold">{isRTL ? 'الملف الشخصي' : 'Profile'}</h1>
        </div>
        <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
          <Button
            variant={isEditing ? 'default' : 'outline'}
            onClick={() => isEditing ? handleProfileUpdate() : setIsEditing(true)}
            className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}
          >
            {isEditing ? <Save className="h-4 w-4" /> : <UserCog className="h-4 w-4" />}
            <span>{isEditing ? (isRTL ? 'حفظ التغييرات' : 'Save Changes') : (isRTL ? 'تحرير الملف' : 'Edit Profile')}</span>
          </Button>
          {isEditing && (
            <Button
              variant="ghost"
              onClick={() => setIsEditing(false)}
            >
              {isRTL ? 'إلغاء' : 'Cancel'}
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full" dir={isRTL ? 'rtl' : 'ltr'}>
        <TabsList className={`grid w-full grid-cols-4 ${isRTL ? 'rtl:text-right' : ''}`}>
          <TabsTrigger value="profile" className={isRTL ? 'rtl:text-right' : ''}>
            {isRTL ? 'المعلومات الشخصية' : 'Profile Info'}
          </TabsTrigger>
          <TabsTrigger value="notifications" className={isRTL ? 'rtl:text-right' : ''}>
            {isRTL ? 'الإشعارات' : 'Notifications'}
          </TabsTrigger>
          <TabsTrigger value="security" className={isRTL ? 'rtl:text-right' : ''}>
            {isRTL ? 'الأمان' : 'Security'}
          </TabsTrigger>
          <TabsTrigger value="permissions" className={isRTL ? 'rtl:text-right' : ''}>
            {isRTL ? 'الصلاحيات' : 'Permissions'}
          </TabsTrigger>
        </TabsList>

        {/* Profile Information Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                <User className="h-5 w-5" />
                <span>{isRTL ? 'المعلومات الأساسية' : 'Basic Information'}</span>
              </CardTitle>
              <CardDescription>
                {isRTL ? 'إدارة معلوماتك الشخصية والمهنية' : 'Manage your personal and professional information'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar Section */}
              <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-6' : 'space-x-6'}`}>
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="/api/placeholder/96/96" alt={`${profile.firstName} ${profile.lastName}`} />
                    <AvatarFallback className="text-xl">
                      {profile.firstName.charAt(0)}{profile.lastName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button
                      size="sm"
                      variant="secondary"
                      className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                      onClick={handleAvatarChange}
                    >
                      <Camera className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className={isRTL ? 'rtl:text-right' : ''}>
                  <h3 className="text-xl font-semibold">{profile.firstName} {profile.lastName}</h3>
                  <p className="text-muted-foreground">{profile.jobTitle}</p>
                  <div className={`flex items-center mt-2 ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <Badge variant="secondary">{profile.role}</Badge>
                    <Badge variant="outline">{profile.department}</Badge>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Personal Information Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">{isRTL ? 'الاسم الأول' : 'First Name'}</Label>
                  <Input
                    id="firstName"
                    value={profile.firstName}
                    onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                    disabled={!isEditing}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">{isRTL ? 'اسم العائلة' : 'Last Name'}</Label>
                  <Input
                    id="lastName"
                    value={profile.lastName}
                    onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                    disabled={!isEditing}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <Mail className="h-4 w-4" />
                    <span>{isRTL ? 'البريد الإلكتروني' : 'Email'}</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    disabled={!isEditing}
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <Phone className="h-4 w-4" />
                    <span>{isRTL ? 'رقم الهاتف' : 'Phone Number'}</span>
                  </Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    disabled={!isEditing}
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jobTitle">{isRTL ? 'المسمى الوظيفي' : 'Job Title'}</Label>
                  <Input
                    id="jobTitle"
                    value={profile.jobTitle}
                    onChange={(e) => setProfile({ ...profile, jobTitle: e.target.value })}
                    disabled={!isEditing}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <Building2 className="h-4 w-4" />
                    <span>{isRTL ? 'القسم' : 'Department'}</span>
                  </Label>
                  <Select value={profile.department} onValueChange={(value) => setProfile({ ...profile, department: value })} disabled={!isEditing}>
                    <SelectTrigger>
                      <SelectValue placeholder={isRTL ? 'اختر القسم' : 'Select Department'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={isRTL ? 'العمليات' : 'Operations'}>{isRTL ? 'العمليات' : 'Operations'}</SelectItem>
                      <SelectItem value={isRTL ? 'الموارد البشرية' : 'Human Resources'}>{isRTL ? 'الموارد البشرية' : 'Human Resources'}</SelectItem>
                      <SelectItem value={isRTL ? 'المالية' : 'Finance'}>{isRTL ? 'المالية' : 'Finance'}</SelectItem>
                      <SelectItem value={isRTL ? 'تقنية المعلومات' : 'IT'}>{isRTL ? 'تقنية المعلومات' : 'IT'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="branch" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <MapPin className="h-4 w-4" />
                    <span>{isRTL ? 'الفرع' : 'Branch'}</span>
                  </Label>
                  <Input
                    id="branch"
                    value={profile.branch}
                    onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
                    disabled={!isEditing}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="bio">{isRTL ? 'نبذة تعريفية' : 'Bio'}</Label>
                  <Textarea
                    id="bio"
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    disabled={!isEditing}
                    rows={3}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>
              </div>

              <Separator />

              {/* Account Information */}
              <div>
                <h4 className="text-lg font-medium mb-4">{isRTL ? 'معلومات الحساب' : 'Account Information'}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {isRTL ? 'تاريخ الانضمام:' : 'Member since:'}
                    </span>
                    <span className="text-sm">{formatDate(profile.joinDate)}</span>
                  </div>
                  <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {isRTL ? 'الدور:' : 'Role:'}
                    </span>
                    <span className="text-sm">{profile.role}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                <Bell className="h-5 w-5" />
                <span>{isRTL ? 'إعدادات الإشعارات' : 'Notification Settings'}</span>
              </CardTitle>
              <CardDescription>
                {isRTL ? 'إدارة تفضيلات الإشعارات الخاصة بك' : 'Manage your notification preferences'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {[
                  { key: 'emailNotifications', label: isRTL ? 'إشعارات البريد الإلكتروني' : 'Email Notifications', icon: Mail },
                  { key: 'pushNotifications', label: isRTL ? 'الإشعارات الفورية' : 'Push Notifications', icon: Smartphone },
                  { key: 'smsNotifications', label: isRTL ? 'رسائل SMS' : 'SMS Notifications', icon: Phone },
                  { key: 'weeklyReports', label: isRTL ? 'التقارير الأسبوعية' : 'Weekly Reports', icon: Calendar },
                  { key: 'systemUpdates', label: isRTL ? 'تحديثات النظام' : 'System Updates', icon: Globe },
                  { key: 'newManuals', label: isRTL ? 'أدلة جديدة' : 'New Manuals', icon: User },
                  { key: 'taskReminders', label: isRTL ? 'تذكير المهام' : 'Task Reminders', icon: Bell }
                ].map(({ key, label, icon: Icon }) => (
                  <div key={key} className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{label}</span>
                    </div>
                    <Switch
                      checked={notifications[key as keyof typeof notifications]}
                      onCheckedChange={(checked) => 
                        setNotifications({ ...notifications, [key]: checked })
                      }
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                <Lock className="h-5 w-5" />
                <span>{isRTL ? 'إعدادات الأمان' : 'Security Settings'}</span>
              </CardTitle>
              <CardDescription>
                {isRTL ? 'إدارة كلمة المرور وإعدادات الأمان' : 'Manage your password and security settings'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Password Change */}
              <div className="space-y-4">
                <h4 className="text-lg font-medium">{isRTL ? 'تغيير كلمة المرور' : 'Change Password'}</h4>
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">{isRTL ? 'كلمة المرور الحالية' : 'Current Password'}</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">{isRTL ? 'كلمة المرور الجديدة' : 'New Password'}</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">{isRTL ? 'تأكيد كلمة المرور' : 'Confirm Password'}</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      dir="ltr"
                    />
                  </div>
                  <Button onClick={handlePasswordChange} className="w-fit">
                    {isRTL ? 'تحديث كلمة المرور' : 'Update Password'}
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Security Options */}
              <div className="space-y-4">
                <h4 className="text-lg font-medium">{isRTL ? 'خيارات الأمان' : 'Security Options'}</h4>
                <div className="space-y-4">
                  <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <div>
                      <p className="text-sm font-medium">{isRTL ? 'المصادقة الثنائية' : 'Two-Factor Authentication'}</p>
                      <p className="text-xs text-muted-foreground">
                        {isRTL ? 'إضافة طبقة أمان إضافية لحسابك' : 'Add an extra layer of security to your account'}
                      </p>
                    </div>
                    <Switch
                      checked={security.twoFactorEnabled}
                      onCheckedChange={(checked) => 
                        setSecurity({ ...security, twoFactorEnabled: checked })
                      }
                    />
                  </div>
                  <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <div>
                      <p className="text-sm font-medium">{isRTL ? 'تنبيهات تسجيل الدخول' : 'Login Alerts'}</p>
                      <p className="text-xs text-muted-foreground">
                        {isRTL ? 'إشعار عند تسجيل الدخول من جهاز جديد' : 'Get notified when someone logs into your account'}
                      </p>
                    </div>
                    <Switch
                      checked={security.loginAlerts}
                      onCheckedChange={(checked) => 
                        setSecurity({ ...security, loginAlerts: checked })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sessionTimeout">{isRTL ? 'انتهاء صلاحية الجلسة (دقيقة)' : 'Session Timeout (minutes)'}</Label>
                    <Select value={security.sessionTimeout} onValueChange={(value) => setSecurity({ ...security, sessionTimeout: value })}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 {isRTL ? 'دقيقة' : 'minutes'}</SelectItem>
                        <SelectItem value="30">30 {isRTL ? 'دقيقة' : 'minutes'}</SelectItem>
                        <SelectItem value="60">60 {isRTL ? 'دقيقة' : 'minutes'}</SelectItem>
                        <SelectItem value="120">120 {isRTL ? 'دقيقة' : 'minutes'}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Permissions Tab */}
        <TabsContent value="permissions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                <Shield className="h-5 w-5" />
                <span>{isRTL ? 'الصلاحيات والأدوار' : 'Permissions & Roles'}</span>
              </CardTitle>
              <CardDescription>
                {isRTL ? 'عرض صلاحياتك وأدوارك في النظام' : 'View your permissions and roles in the system'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-medium mb-4">{isRTL ? 'الدور الحالي' : 'Current Role'}</h4>
                  <Badge variant="default" className="text-base px-4 py-2">
                    {profile.role}
                  </Badge>
                </div>
                
                <Separator />
                
                <div>
                  <h4 className="text-lg font-medium mb-4">{isRTL ? 'الصلاحيات المتاحة' : 'Available Permissions'}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {profile.permissions.map((permission) => (
                      <div key={permission} className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'} p-3 border rounded-lg`}>
                        <Eye className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{getPermissionName(permission)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    {isRTL 
                      ? 'للحصول على صلاحيات إضافية، يرجى التواصل مع مدير النظام.' 
                      : 'To request additional permissions, please contact your system administrator.'
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}