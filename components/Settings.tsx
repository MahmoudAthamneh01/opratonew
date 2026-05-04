import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  CreditCard, 
  Globe, 
  Smartphone,
  Mail,
  Lock,
  Key,
  Eye,
  EyeOff,
  Check,
  X,
  ExternalLink,
  Zap
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface SettingsProps {
  onNavigate: (page: PageType) => void;
}

export function Settings({ onNavigate }: SettingsProps) {
  const { isRTL, t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('general');
  const [showPassword, setShowPassword] = useState(false);
  const [settings, setSettings] = useState({
    restaurantName: isRTL ? 'مطعم الملعقة الذهبية' : 'The Golden Spoon Steakhouse',
    timezone: 'Asia/Riyadh',
    currency: 'SAR',
    emailNotifications: true,
    smsNotifications: false,
    whatsappEnabled: true,
    posIntegration: false,
    twoFactorAuth: true,
    autoBackup: true,
    dataRetention: '12months'
  });

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    alert(isRTL ? 'تم حفظ الإعدادات بنجاح!' : 'Settings saved successfully!');
  };

  const integrations = [
    {
      name: 'WhatsApp Business',
      description: isRTL ? 'إرسال إشعارات وتحديثات عبر واتساب' : 'Send notifications and updates via WhatsApp',
      enabled: settings.whatsappEnabled,
      icon: Smartphone,
      status: isRTL ? 'متصل' : 'Connected'
    },
    {
      name: 'POS System',
      description: isRTL ? 'مزامنة البيانات مع نظام نقاط البيع' : 'Sync data with Point of Sale system',
      enabled: settings.posIntegration,
      icon: CreditCard,
      status: isRTL ? 'غير متصل' : 'Not Connected'
    },
    {
      name: isRTL ? 'برنامج المحاسبة' : 'QuickBooks',
      description: isRTL ? 'مزامنة التقارير المالية مع برنامج المحاسبة' : 'Sync financial reports with accounting software',
      enabled: false,
      icon: Globe,
      status: isRTL ? 'متاح' : 'Available'
    }
  ];

  const securitySettings = [
    {
      title: isRTL ? 'المصادقة الثنائية' : 'Two-Factor Authentication',
      description: isRTL ? 'أضف طبقة حماية إضافية لحسابك' : 'Add an extra layer of security to your account',
      enabled: settings.twoFactorAuth,
      key: 'twoFactorAuth'
    },
    {
      title: isRTL ? 'النسخ الاحتياطي التلقائي' : 'Automatic Backup',
      description: isRTL ? 'نسخ احتياطية يومية لجميع البيانات' : 'Daily backups of all your data',
      enabled: settings.autoBackup,
      key: 'autoBackup'
    },
    {
      title: isRTL ? 'تسجيل دخول المجلسات' : 'Session Logging',
      description: isRTL ? 'تتبع جميع عمليات تسجيل الدخول والخروج' : 'Track all login and logout activities',
      enabled: true,
      key: 'sessionLogging'
    }
  ];

  return (
    <div className={`p-8 max-w-6xl mx-auto space-y-6 ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div>
        <h1>{t('settings.title')}</h1>
        <p className="text-muted-foreground mt-2">
          {t('settings.subtitle')}
        </p>
      </div>

      {/* Settings Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} dir={isRTL ? 'rtl' : 'ltr'}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
            <SettingsIcon className="h-4 w-4" />
            <span>{t('settings.general')}</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
            <Bell className="h-4 w-4" />
            <span>{t('settings.notifications')}</span>
          </TabsTrigger>
          <TabsTrigger value="integrations" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
            <Zap className="h-4 w-4" />
            <span>{t('settings.integrations')}</span>
          </TabsTrigger>
          <TabsTrigger value="security" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
            <Shield className="h-4 w-4" />
            <span>{t('settings.security')}</span>
          </TabsTrigger>
          <TabsTrigger value="billing" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
            <CreditCard className="h-4 w-4" />
            <span>{t('settings.billing')}</span>
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="mb-4">{isRTL ? 'معلومات المطعم' : 'Restaurant Information'}</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="restaurantName">{t('settings.restaurantName')}</Label>
                  <Input
                    id="restaurantName"
                    value={settings.restaurantName}
                    onChange={(e) => updateSetting('restaurantName', e.target.value)}
                    className={isRTL ? 'text-right' : 'text-left'}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>
                <div>
                  <Label htmlFor="address">{t('common.address')}</Label>
                  <Textarea
                    id="address"
                    placeholder={isRTL ? 'أدخل عنوان المطعم...' : 'Enter restaurant address...'}
                    className={isRTL ? 'text-right' : 'text-left'}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">{t('common.phone')}</Label>
                    <Input
                      id="phone"
                      placeholder="+966 11 123 4567"
                      className="ltr-numbers"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">{t('common.email')}</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="info@restaurant.com"
                      dir="ltr"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4">{isRTL ? 'التفضيلات' : 'Preferences'}</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="language">{t('settings.language')}</Label>
                  <Select value={language} onValueChange={(value: 'en' | 'ar') => setLanguage(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ar">العربية</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="timezone">{t('settings.timezone')}</Label>
                  <Select value={settings.timezone} onValueChange={(value) => updateSetting('timezone', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Riyadh">{isRTL ? 'الرياض (UTC+3)' : 'Riyadh (UTC+3)'}</SelectItem>
                      <SelectItem value="Asia/Dubai">{isRTL ? 'دبي (UTC+4)' : 'Dubai (UTC+4)'}</SelectItem>
                      <SelectItem value="America/New_York">{isRTL ? 'نيويورك (UTC-5)' : 'New York (UTC-5)'}</SelectItem>
                      <SelectItem value="Europe/London">{isRTL ? 'لندن (UTC+0)' : 'London (UTC+0)'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="currency">{t('settings.currency')}</Label>
                  <Select value={settings.currency} onValueChange={(value) => updateSetting('currency', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SAR">{isRTL ? 'ريال سعودي (SAR)' : 'Saudi Riyal (SAR)'}</SelectItem>
                      <SelectItem value="AED">{isRTL ? 'درهم إماراتي (AED)' : 'UAE Dirham (AED)'}</SelectItem>
                      <SelectItem value="USD">{isRTL ? 'دولار أمريكي (USD)' : 'US Dollar (USD)'}</SelectItem>
                      <SelectItem value="EUR">{isRTL ? 'يورو (EUR)' : 'Euro (EUR)'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="dataRetention">{isRTL ? 'الاحتفاظ بالبيانات' : 'Data Retention'}</Label>
                  <Select value={settings.dataRetention} onValueChange={(value) => updateSetting('dataRetention', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6months">{isRTL ? '٦ أشهر' : '6 months'}</SelectItem>
                      <SelectItem value="12months">{isRTL ? '١٢ شهر' : '12 months'}</SelectItem>
                      <SelectItem value="24months">{isRTL ? '٢٤ شهر' : '24 months'}</SelectItem>
                      <SelectItem value="unlimited">{isRTL ? 'غير محدود' : 'Unlimited'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="mt-6">
          <Card className="p-6">
            <h3 className="mb-6">{isRTL ? 'تفضيلات الإشعارات' : 'Notification Preferences'}</h3>
            <div className="space-y-6">
              <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h4>{t('settings.emailNotifications')}</h4>
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? 'تلقي تحديثات عبر البريد الإلكتروني' : 'Receive updates via email'}
                  </p>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => updateSetting('emailNotifications', checked)}
                />
              </div>

              <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h4>{t('settings.smsNotifications')}</h4>
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? 'تلقي تنبيهات عبر الرسائل النصية' : 'Receive alerts via SMS'}
                  </p>
                </div>
                <Switch
                  checked={settings.smsNotifications}
                  onCheckedChange={(checked) => updateSetting('smsNotifications', checked)}
                />
              </div>

              <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h4>{isRTL ? 'إشعارات الدفع' : 'Push Notifications'}</h4>
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? 'إشعارات فورية في المتصفح' : 'Instant browser notifications'}
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h4>{isRTL ? 'تقارير أسبوعية' : 'Weekly Reports'}</h4>
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? 'ملخص أسبوعي للأنشطة' : 'Weekly summary of activities'}
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h4>{isRTL ? 'تحديثات النظام' : 'System Updates'}</h4>
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? 'إشعارات حول تحديثات المنصة' : 'Notifications about platform updates'}
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Integrations */}
        <TabsContent value="integrations" className="mt-6">
          <div className="space-y-6">
            {integrations.map((integration) => (
              <Card key={integration.name} className="p-6">
                <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                  <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'}`}>
                    <div className="p-3 bg-muted rounded-lg">
                      <integration.icon className="h-6 w-6" />
                    </div>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <h4>{integration.name}</h4>
                      <p className="text-sm text-muted-foreground">{integration.description}</p>
                      <div className={`flex items-center mt-2 ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                        {integration.enabled ? (
                          <>
                            <Check className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-green-600">{integration.status}</span>
                          </>
                        ) : (
                          <>
                            <X className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">{integration.status}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <Button variant="outline" size="sm">
                      <ExternalLink className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {t('common.configure')}
                    </Button>
                    <Switch
                      checked={integration.enabled}
                      onCheckedChange={(checked) => {
                        if (integration.name === 'WhatsApp Business') {
                          updateSetting('whatsappEnabled', checked);
                        } else if (integration.name === 'POS System') {
                          updateSetting('posIntegration', checked);
                        }
                      }}
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="mt-6">
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-4">{t('settings.changePassword')}</h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <Label htmlFor="currentPassword">{isRTL ? 'كلمة المرور الحالية' : 'Current Password'}</Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      type={showPassword ? 'text' : 'password'}
                      className={isRTL ? 'pe-10' : 'pr-10'}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className={`absolute top-0 ${isRTL ? 'left-0' : 'right-0'} h-full px-3`}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="newPassword">{isRTL ? 'كلمة المرور الجديدة' : 'New Password'}</Label>
                  <Input id="newPassword" type="password" />
                </div>
                <div>
                  <Label htmlFor="confirmPassword">{isRTL ? 'تأكيد كلمة المرور' : 'Confirm Password'}</Label>
                  <Input id="confirmPassword" type="password" />
                </div>
                <Button className="w-full">
                  <Lock className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {isRTL ? 'تحديث كلمة المرور' : 'Update Password'}
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-6">{isRTL ? 'إعدادات الأمان' : 'Security Settings'}</h3>
              <div className="space-y-6">
                {securitySettings.map((setting) => (
                  <div key={setting.key} className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <h4>{setting.title}</h4>
                      <p className="text-sm text-muted-foreground">{setting.description}</p>
                    </div>
                    <Switch
                      checked={setting.enabled}
                      onCheckedChange={(checked) => updateSetting(setting.key, checked)}
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4">{t('settings.apiKeys')}</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="apiKey">{isRTL ? 'مفتاح واجهة البرمجة' : 'API Key'}</Label>
                  <div className={`flex ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <Input
                      id="apiKey"
                      value="pk_live_************************"
                      readOnly
                      className="font-mono"
                    />
                    <Button variant="outline">
                      <Key className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {isRTL ? 'إعادة إنشاء' : 'Regenerate'}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Billing */}
        <TabsContent value="billing" className="mt-6">
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-4">{isRTL ? 'الخطة الحالية' : 'Current Plan'}</h3>
              <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <h4>{isRTL ? 'الخطة المهنية' : 'Professional Plan'}</h4>
                  <p className="text-sm text-muted-foreground">
                    {isRTL ? 'مناسبة للمطاعم المتوسطة والكبيرة' : 'Perfect for medium to large restaurants'}
                  </p>
                  <div className={`flex items-center mt-2 ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <span className="text-2xl font-bold ltr-numbers">
                      {isRTL ? '٤٩٩ ر.س' : '$129'}
                    </span>
                    <span className="text-muted-foreground">
                      {isRTL ? '/شهرياً' : '/month'}
                    </span>
                  </div>
                </div>
                <Button variant="outline">
                  {isRTL ? 'تغيير الخطة' : 'Change Plan'}
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4">{isRTL ? 'طريقة الدفع' : 'Payment Method'}</h3>
              <div className={`flex items-center justify-between p-4 border border-border rounded-lg ${
                isRTL ? 'rtl:flex-row-reverse' : ''
              }`}>
                <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <div className="w-10 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded"></div>
                  <div className={isRTL ? 'text-right' : 'text-left'}>
                    <p className="font-medium ltr-numbers">•••• •••• •••• 4242</p>
                    <p className="text-sm text-muted-foreground ltr-numbers">
                      {isRTL ? 'تنتهي في ١٢/٢٥' : 'Expires 12/25'}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {isRTL ? 'تحديث' : 'Update'}
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4">{isRTL ? 'الفواتير الأخيرة' : 'Recent Invoices'}</h3>
              <div className="space-y-3">
                {[
                  { date: '2024-01-01', amount: isRTL ? '٤٩٩ ر.س' : '$129', status: isRTL ? 'مدفوع' : 'Paid' },
                  { date: '2023-12-01', amount: isRTL ? '٤٩٩ ر.س' : '$129', status: isRTL ? 'مدفوع' : 'Paid' },
                  { date: '2023-11-01', amount: isRTL ? '٤٩٩ ر.س' : '$129', status: isRTL ? 'مدفوع' : 'Paid' }
                ].map((invoice, index) => (
                  <div key={index} className={`flex items-center justify-between p-3 border border-border rounded-lg ${
                    isRTL ? 'rtl:flex-row-reverse' : ''
                  }`}>
                    <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                      <div className="p-2 bg-green-50 rounded-lg">
                        <Check className="h-4 w-4 text-green-600" />
                      </div>
                      <div className={isRTL ? 'text-right' : 'text-left'}>
                        <p className="font-medium ltr-numbers">{invoice.date}</p>
                        <p className="text-sm text-muted-foreground">{invoice.status}</p>
                      </div>
                    </div>
                    <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                      <span className="font-medium ltr-numbers">{invoice.amount}</span>
                      <Button variant="ghost" size="sm">
                        {t('reports.download')}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className={`flex items-center justify-end pt-6 border-t border-border ${
        isRTL ? 'rtl:flex-row-reverse' : ''
      }`}>
        <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
          <Button variant="outline">{t('common.cancel')}</Button>
          <Button onClick={handleSave}>{t('settings.save')}</Button>
        </div>
      </div>
    </div>
  );
}