import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Mail,
  Shield,
  User,
  Crown
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface UsersRolesProps {
  onNavigate: (page: PageType) => void;
}

export function UsersRoles({ onNavigate }: UsersRolesProps) {
  const { isRTL } = useLanguage();

  const users = [
    {
      id: '1',
      name: isRTL ? 'سارة ويلسون' : 'Sarah Wilson',
      email: 'sarah.wilson@goldensteak.com',
      role: isRTL ? 'مدير المطبخ' : 'Kitchen Manager',
      department: isRTL ? 'المطبخ' : 'Kitchen',
      status: isRTL ? 'نشط' : 'Active',
      lastActive: isRTL ? 'منذ دقيقتين' : '2 minutes ago',
      permissions: isRTL ? ['إنشاء', 'تعديل', 'نشر'] : ['Create', 'Edit', 'Publish']
    },
    {
      id: '2',
      name: isRTL ? 'الشيف ماركوس رودريغيز' : 'Chef Marcus Rodriguez',
      email: 'marcus.r@goldensteak.com',
      role: isRTL ? 'الشيف الرئيسي' : 'Head Chef',
      department: isRTL ? 'المطبخ' : 'Kitchen',
      status: isRTL ? 'نشط' : 'Active',
      lastActive: isRTL ? 'منذ 5 دقائق' : '5 minutes ago',
      permissions: isRTL ? ['إنشاء', 'تعديل', 'نشر'] : ['Create', 'Edit', 'Publish']
    },
    {
      id: '3',
      name: isRTL ? 'جينيفر لي' : 'Jennifer Lee',
      email: 'jennifer.lee@goldensteak.com',
      role: isRTL ? 'مدير الاستقبال' : 'Front of House Manager',
      department: isRTL ? 'الخدمة' : 'Service',
      status: isRTL ? 'نشط' : 'Active',
      lastActive: isRTL ? 'منذ ساعة' : '1 hour ago',
      permissions: isRTL ? ['إنشاء', 'تعديل'] : ['Create', 'Edit']
    },
    {
      id: '4',
      name: isRTL ? 'مايك تومسون' : 'Mike Thompson',
      email: 'mike.t@goldensteak.com',
      role: isRTL ? 'نادل' : 'Server',
      department: isRTL ? 'الخدمة' : 'Service',
      status: isRTL ? 'نشط' : 'Active',
      lastActive: isRTL ? 'منذ 3 ساعات' : '3 hours ago',
      permissions: isRTL ? ['عرض'] : ['View']
    },
    {
      id: '5',
      name: isRTL ? 'أليكس تشين' : 'Alex Chen',
      email: 'alex.chen@goldensteak.com',
      role: isRTL ? 'نادل المشروبات' : 'Bartender',
      department: isRTL ? 'البار' : 'Bar',
      status: isRTL ? 'غير نشط' : 'Inactive',
      lastActive: isRTL ? 'منذ يومين' : '2 days ago',
      permissions: isRTL ? ['عرض'] : ['View']
    }
  ];

  const roles = [
    {
      id: 'admin',
      name: isRTL ? 'المدير العام' : 'Admin',
      description: isRTL ? 'وصول كامل لجميع الميزات والإعدادات' : 'Full access to all features and settings',
      permissions: isRTL ? ['إنشاء', 'تعديل', 'نشر', 'حذف', 'إدارة المستخدمين', 'الإعدادات'] : ['Create', 'Edit', 'Publish', 'Delete', 'Manage Users', 'Settings'],
      userCount: 1
    },
    {
      id: 'manager',
      name: isRTL ? 'مشرف القسم' : 'Manager',
      description: isRTL ? 'يمكن إنشاء وإدارة أدلة قسمه' : 'Can create and manage manuals for their department',
      permissions: isRTL ? ['إنشاء', 'تعديل', 'نشر', 'عرض التحليلات'] : ['Create', 'Edit', 'Publish', 'View Analytics'],
      userCount: 3
    },
    {
      id: 'staff',
      name: isRTL ? 'موظف' : 'Staff',
      description: isRTL ? 'يمكن عرض واتباع الأدلة المخصصة له' : 'Can view and follow manuals assigned to them',
      permissions: isRTL ? ['عرض', 'تعليق'] : ['View', 'Comment'],
      userCount: 8
    }
  ];

  const getRoleIcon = (role: string) => {
    if (role.includes('Manager') || role.includes('مدير') || role.includes('Admin') || role.includes('المدير العام') || role.includes('مشرف')) return Crown;
    if (role.includes('Chef') || role.includes('شيف') || role.includes('Lead')) return Shield;
    return User;
  };

  const getStatusColor = (status: string) => {
    return status === 'Active' || status === 'نشط' ? 'default' : 'secondary';
  };

  return (
    <div className={`p-8 space-y-6 ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
        <div>
          <h1>{isRTL ? 'المستخدمون والأدوار' : 'Users & Roles'}</h1>
          <p className="text-muted-foreground mt-2">
            {isRTL ? 'إدارة أعضاء الفريق والأدوار والصلاحيات لمطعمك.' : 'Manage team members, roles, and permissions for your restaurant.'}
          </p>
        </div>
        <Button>
          <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
          {isRTL ? 'دعوة مستخدم' : 'Invite User'}
        </Button>
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-6 ${isRTL ? 'rtl:grid-flow-col-dense' : ''}`}>
        {/* Users Table */}
        <div className="lg:col-span-2 space-y-6">
          {/* Search */}
          <Card className="p-4">
            <div className="relative">
              <Search className={`absolute top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground ${
                isRTL ? 'right-3' : 'left-3'
              }`} />
              <Input
                placeholder={isRTL ? 'البحث في المستخدمين...' : 'Search users...'}
                className={isRTL ? 'pr-10 text-right' : 'pl-10'}
                dir={isRTL ? 'rtl' : 'ltr'}
              />
            </div>
          </Card>

          {/* Users List */}
          <Card>
            <Table dir={isRTL ? 'rtl' : 'ltr'}>
              <TableHeader>
                <TableRow>
                  {isRTL ? (
                    <>
                      <TableHead className="w-[50px]"></TableHead>
                      <TableHead className="text-right">{isRTL ? 'آخر نشاط' : 'Last Active'}</TableHead>
                      <TableHead className="text-right">{isRTL ? 'الحالة' : 'Status'}</TableHead>
                      <TableHead className="text-right">{isRTL ? 'القسم' : 'Department'}</TableHead>
                      <TableHead className="text-right">{isRTL ? 'الدور' : 'Role'}</TableHead>
                      <TableHead className="text-right">{isRTL ? 'المستخدم' : 'User'}</TableHead>
                    </>
                  ) : (
                    <>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => {
                  const RoleIcon = getRoleIcon(user.role);
                  return (
                    <TableRow key={user.id}>
                      {isRTL ? (
                        <>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground text-right">
                            {user.lastActive}
                          </TableCell>
                          <TableCell>
                            <Badge variant={getStatusColor(user.status)} className="text-right">
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-right">{user.department}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className={`flex items-center justify-end ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                              <span className="text-sm">{user.role}</span>
                              <RoleIcon className="h-4 w-4 text-muted-foreground" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className={`flex items-center justify-end ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                              <div className="text-right">
                                <p className="font-medium">{user.name}</p>
                                <p className="text-sm text-muted-foreground">{user.email}</p>
                              </div>
                              <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
                                <User className="h-4 w-4 text-primary-foreground" />
                              </div>
                            </div>
                          </TableCell>
                        </>
                      ) : (
                        <>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
                                <User className="h-4 w-4 text-primary-foreground" />
                              </div>
                              <div>
                                <p className="font-medium">{user.name}</p>
                                <p className="text-sm text-muted-foreground">{user.email}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <RoleIcon className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{user.role}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{user.department}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={getStatusColor(user.status)}>
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {user.lastActive}
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </>
                      )}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        </div>

        {/* Roles & Permissions */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="mb-4">{isRTL ? 'الأدوار والصلاحيات' : 'Roles & Permissions'}</h3>
            <div className="space-y-4">
              {roles.map((role) => (
                <div key={role.id} className="p-4 border border-border rounded-lg">
                  <div className={`flex items-center justify-between mb-2 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <h4 className={isRTL ? 'text-right' : 'text-left'}>{role.name}</h4>
                    <Badge variant="outline">
                      {role.userCount} {isRTL ? 'مستخدم' : 'users'}
                    </Badge>
                  </div>
                  <p className={`text-sm text-muted-foreground mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {role.description}
                  </p>
                  <div className={`flex flex-wrap gap-1 ${isRTL ? 'rtl:flex-row-reverse justify-end' : ''}`}>
                    {role.permissions.map((permission, index) => (
                      <Badge key={`${role.id}-permission-${index}`} variant="secondary" className="text-xs">
                        {permission}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="w-full mt-3">
                    <Edit className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                    {isRTL ? 'تعديل الدور' : 'Edit Role'}
                  </Button>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {isRTL ? 'إنشاء دور' : 'Create Role'}
            </Button>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="mb-4">{isRTL ? 'إجراءات سريعة' : 'Quick Actions'}</h3>
            <div className="space-y-2">
              <Button variant="outline" className={`w-full ${isRTL ? 'rtl:text-right justify-end' : 'justify-start'}`}>
                <Mail className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {isRTL ? 'إرسال دعوات' : 'Send Invitations'}
              </Button>
              <Button variant="outline" className={`w-full ${isRTL ? 'rtl:text-right justify-end' : 'justify-start'}`}>
                <Shield className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                {isRTL ? 'إدارة الصلاحيات' : 'Manage Permissions'}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}