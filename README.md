# Oprato – Operation Manuals 📚
*منصة إدارة دليل العمليات للمطاعم والخدمات*

## Overview | نظرة عامة

**Oprato** is a comprehensive SaaS platform designed for restaurants and service businesses to digitize their procedures, SOPs (Standard Operating Procedures), and recipes. The platform provides a modern, intuitive interface with full Arabic language support and RTL (Right-to-Left) layout capabilities.

**أوبراتو** منصة متكاملة للمطاعم والشركات الخدمية لرقمنة إجراءاتها ووصفاتها وأدلة العمليات. تتميز المنصة بواجهة عصرية وسهلة الاستخدام مع دعم كامل للغة العربية والتخطيط من اليمين إلى اليسار.

## ✨ Features | الميزات

### 🏢 Core Modules | الوحدات الأساسية
- **📊 Dashboard** - Real-time analytics and overview | لوحة تحكم مع إحصائيات فورية
- **📖 Manuals Management** - Create, edit, and organize operation manuals | إدارة أدلة العمليات
- **👨‍🍳 Recipe Management** - Comprehensive recipe database with ingredients and instructions | إدارة الوصفات مع المكونات والتعليمات
- **🤖 AI Assistant** - AI-powered SOP generation | مساعد ذكي لتوليد أدلة العمليات
- **👥 User & Role Management** - Advanced permission system | إدارة المستخدمين والصلاحيات
- **🏪 Branch Management** - Multi-location support | إدارة الفروع المتعددة
- **📈 Reports & Analytics** - Detailed performance insights | التقارير والتحليلات
- **🔔 Notifications** - Real-time notification system | نظام الإشعارات الفوري
- **👤 User Profile** - Comprehensive profile management | إدارة الملف الشخصي
- **⚙️ Settings** - System configuration and preferences | إعدادات النظام

### 🌍 Internationalization | الدعم متعدد اللغات
- **🇺🇸 English (LTR)** - Default language with Inter font
- **🇸🇦 Arabic (RTL)** - Complete Arabic support with specialized fonts:
  - Noto Kufi Arabic
  - Cairo
  - Tajawal
  - Noto Sans Arabic

### 🎨 Design System | نظام التصميم
- **Minimalist Aesthetic** - Professional black/gray/white color scheme
- **Typography** - Enhanced Arabic and English typography
- **RTL Support** - Complete right-to-left layout adaptation
- **Responsive Design** - Mobile-first approach with 12-column grid
- **Dark Mode** - Full dark theme support

## 🛠️ Technologies Used | التقنيات المستخدمة

### Frontend Framework
- **React 18** - Modern functional components with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server

### Backend Framework
- **PHP 8+** - Server-side scripting
- **MySQL** - Relational database management
- **JWT Authentication** - Secure token-based authentication
- **DeepSeek AI** - AI content generation integration

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS framework
- **Shadcn/UI** - High-quality React component library
- **Lucide React** - Beautiful SVG icons
- **CSS Custom Properties** - Dynamic theming system

### State Management
- **React Context** - Language and theme management
- **React Hooks** - useState, useEffect, custom hooks

### Fonts & Typography
```css
/* English Fonts */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');

/* Arabic Fonts */
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;700&display=swap');
```

### UI Components
- **shadcn/ui Components:**
  - Accordion, Alert Dialog, Avatar, Badge, Button
  - Card, Calendar, Chart, Checkbox, Dialog
  - Dropdown Menu, Form, Input, Label, Select
  - Table, Tabs, Textarea, Tooltip, Switch
  - And 30+ more components

### Images & Assets
- **Unsplash Integration** - High-quality stock images
- **ImageWithFallback** - Custom image component with error handling
- **Figma Assets** - Brand assets and logos

## 📁 Project Structure | هيكل المشروع

```
src/
├── App.tsx                     # Main application component
├── components/
│   ├── Dashboard.tsx           # Main dashboard
│   ├── Header.tsx             # Top navigation bar
│   ├── Sidebar.tsx            # Side navigation
│   ├── LanguageContext.tsx    # Language management
│   ├── Recipes.tsx            # Recipe management
│   ├── ManualsList.tsx        # Manuals listing
│   ├── ManualDetails.tsx      # Manual details view
│   ├── CreateEditManual.tsx   # Manual editor
│   ├── AIAssistant.tsx        # AI-powered assistant
│   ├── UsersRoles.tsx         # User management
│   ├── Branches.tsx           # Branch management
│   ├── Reports.tsx            # Analytics & reports
│   ├── Notifications.tsx      # Notification center
│   ├── Profile.tsx            # User profile
│   ├── Settings.tsx           # System settings
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   └── ui/                    # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       └── ... (30+ components)
└── styles/
    └── globals.css            # Global styles and theme
```

## 🌐 Language Support | دعم اللغات

### English (Default)
- Font: Inter
- Direction: LTR (Left-to-Right)
- Full component support
- Default navigation and content

### Arabic (العربية)
- Fonts: Noto Kufi Arabic, Cairo, Tajawal, Noto Sans Arabic
- Direction: RTL (Right-to-Left)
- Features:
  - ✅ Arabic ligatures and contextual forms
  - ✅ Proper text shaping and kerning
  - ✅ Enhanced line spacing for Arabic
  - ✅ RTL layout for all components
  - ✅ Arabic number formatting
  - ✅ Localized date/time display

### Language Toggle
```tsx
// Language switching functionality
const { language, setLanguage, isRTL } = useLanguage();
const toggleLanguage = () => {
  setLanguage(language === 'en' ? 'ar' : 'en');
};
```

## 🎯 Key Features Implemented | الميزات المنجزة

### ✅ Recipe Management System
- **Create/Edit Recipes** - Full recipe creation with bilingual support
- **Ingredient Management** - Add/remove ingredients with quantities
- **Step-by-Step Instructions** - Numbered cooking instructions
- **Nutritional Information** - Calories, protein, carbs, fat tracking
- **Recipe Actions** - View, edit, duplicate, share, export, delete
- **Advanced Filtering** - Search, category, difficulty, cost filters
- **Recipe Statistics** - Analytics dashboard for recipes

### ✅ User Profile System
- **Personal Information** - Complete profile management
- **Notification Settings** - Email, SMS, push notification preferences
- **Security Settings** - Password change, 2FA, session management
- **Permissions View** - Current role and permission display
- **Avatar Management** - Profile picture upload functionality

### ✅ Notification Center
- **Real-time Notifications** - System, manual, recipe, user updates
- **Advanced Filtering** - Type, priority, category, read status
- **Notification Actions** - Mark as read/unread, archive, delete
- **Bulk Operations** - Mark all as read, delete all
- **Priority System** - Urgent, high, medium, low priorities
- **Notification Badge** - Unread count in header

### ✅ Navigation System
- **Header Navigation** - Logo, search, language toggle, notifications, user menu
- **Sidebar Navigation** - All main sections with active state
- **Breadcrumb Navigation** - Context-aware navigation
- **Responsive Layout** - Mobile-first design approach

## 🚀 Getting Started | البدء

### Prerequisites | المتطلبات
- Node.js 18+ 
- npm or yarn
- Modern web browser

### Installation | التثبيت

#### Frontend Setup
```bash
# Clone the repository
git clone https://github.com/your-repo/oprato.git
cd oprato

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your backend URL

# Start development server
npm run dev

# Build for production
npm run build
```

#### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Configure environment
cp .env.example .env
# Edit .env with your database and API credentials

# Run installation script
# For Linux/Mac:
bash install.sh

# For Windows:
install.bat

# Or manually run database setup
php setup/database_setup.php
```

### Environment Setup | إعداد البيئة
```bash
# Copy environment variables
cp .env.example .env.local

# Add your configuration
VITE_API_URL=your_api_url
VITE_APP_NAME=Oprato
```

## 🎨 Theming System | نظام الألوان

### Color Palette | لوحة الألوان
```css
:root {
  /* Brand Colors */
  --primary: #000000;           /* Black */
  --secondary: #666666;         /* Gray */
  --accent: #4a90e2;           /* Blue */
  --destructive: #d4183d;      /* Red */
  
  /* Background Colors */
  --background: #ffffff;        /* White */
  --card: #ffffff;             /* White */
  --muted: #e5e5e5;           /* Light Gray */
}
```

### Dark Mode Support
```css
.dark {
  --background: #000000;
  --foreground: #ffffff;
  --card: #1a1a1a;
  --primary: #ffffff;
  /* ... additional dark theme colors */
}
```

## 📱 Responsive Design | التصميم التفاعلي

### Breakpoints | نقاط التوقف
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px  
- **Desktop:** > 1024px

### Grid System | نظام الشبكة
- 12-column grid system
- Flexible spacing scales
- RTL-compatible layouts

## 🔧 Advanced Features | الميزات المتقدمة

### RTL Layout System
```css
/* Automatic RTL transformations */
[dir="rtl"] .rtl\:flex-row-reverse {
  flex-direction: row-reverse;
}

[dir="rtl"] .rtl\:space-x-reverse > :not([hidden]) ~ :not([hidden]) {
  --tw-space-x-reverse: 1;
}

/* Icon flipping for RTL */
[dir="rtl"] .rtl-flip-icon {
  transform: scaleX(-1);
}
```

### Enhanced Typography
```css
/* Arabic text rendering */
[dir="rtl"] body {
  font-feature-settings: 
    "liga" 1,      /* Standard ligatures */
    "clig" 1,      /* Contextual ligatures */
    "calt" 1,      /* Contextual alternates */
    "ccmp" 1,      /* Glyph composition */
    "locl" 1,      /* Localized forms */
    "mark" 1,      /* Mark positioning */
    "mkmk" 1;      /* Mark-to-mark positioning */
}
```

## 🧩 Component Architecture | معمارية المكونات

### Page Components
```tsx
interface PageProps {
  onNavigate: (page: PageType) => void;
}

// All pages follow this pattern for consistent navigation
export function ComponentName({ onNavigate }: PageProps) {
  // Component logic
}
```

### Language Context
```tsx
interface LanguageContextType {
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  isRTL: boolean;
  t: (key: string) => string;
}
```

## 🔜 Future Enhancements | التحسينات المستقبلية

### Planned Features | الميزات المخططة
- [ ] **Real-time Collaboration** - Multi-user editing
- [ ] **Mobile App** - React Native implementation  
- [ ] **Offline Support** - PWA capabilities
- [ ] **API Integration** - Backend connectivity
- [ ] **Advanced Analytics** - Enhanced reporting
- [ ] **Multi-tenant Support** - Multiple restaurant chains
- [ ] **Integration APIs** - Third-party service connections
- [ ] **Advanced Search** - Full-text search capabilities

### Technical Improvements | التحسينات التقنية
- [ ] **Performance Optimization** - Code splitting and lazy loading
- [ ] **Testing Suite** - Unit and integration tests
- [ ] **Documentation** - Component documentation with Storybook
- [ ] **Accessibility** - WCAG 2.1 AA compliance
- [ ] **SEO Optimization** - Meta tags and structured data

## 📄 License | الترخيص
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing | المساهمة
Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📞 Support | الدعم
For support and questions:
- Email: support@oprato.com
- Documentation: [docs.oprato.com](https://docs.oprato.com)
- Issues: [GitHub Issues](https://github.com/your-repo/oprato/issues)

---

**Made with ❤️ for the restaurant industry | صُنع بحب لصناعة المطاعم**

*Oprato - Streamlining Operations, One Manual at a Time*  
*أوبراتو - تبسيط العمليات، دليل واحد في كل مرة*