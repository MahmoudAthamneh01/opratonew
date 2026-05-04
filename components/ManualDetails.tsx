import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Edit, 
  Share, 
  MoreHorizontal, 
  Clock, 
  Eye, 
  Calendar,
  User,
  FileText,
  Paperclip,
  MessageSquare,
  CheckCircle,
  AlertTriangle,
  Download
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface ManualDetailsProps {
  manualId: string | null;
  onNavigate: (page: PageType) => void;
}

export function ManualDetails({ manualId, onNavigate }: ManualDetailsProps) {
  const { isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState('content');

  const sampleManual = {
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
    estimatedTime: isRTL ? '15 دقيقة' : '15 min',
    content: [
      {
        type: 'heading',
        content: isRTL ? '1. التحضير' : '1. Preparation'
      },
      {
        type: 'text',
        content: isRTL ? 'قبل شوي أي ستيك، تأكد من التحضير المناسب للحم والمعدات. أخرج الستيك من الثلاجة 30-45 دقيقة قبل الطبخ ليصل إلى درجة حرارة الغرفة.' : 'Before grilling any steak, ensure proper preparation of both the meat and equipment. Remove steaks from refrigeration 30-45 minutes before cooking to allow them to reach room temperature.'
      },
      {
        type: 'checklist',
        content: isRTL ? [
          'أخرج الستيك من الثلاجة قبل 30-45 دقيقة',
          'تبّل بالملح والفلفل',
          'سخّن الشواية على حرارة عالية (450-500°ف)',
          'نظّف وزيّت شبكة الشواية',
          'حضّر مقياس حرارة اللحم'
        ] : [
          'Remove steaks from refrigeration 30-45 minutes prior',
          'Season with salt and pepper',
          'Preheat grill to high heat (450-500°F)',
          'Clean and oil grill grates',
          'Prepare meat thermometer'
        ]
      },
      {
        type: 'heading',
        content: isRTL ? '2. إرشادات درجة الحرارة' : '2. Temperature Guidelines'
      },
      {
        type: 'text',
        content: isRTL ? 'درجة الحرارة الداخلية ضرورية لتحقيق درجة النضج المطلوبة. استخدم مقياس حرارة اللحم للدقة.' : 'Internal temperature is crucial for achieving the desired doneness. Use a meat thermometer for accuracy.'
      },
      {
        type: 'table',
        content: {
          headers: isRTL ? ['درجة النضج', 'درجة الحرارة الداخلية', 'الوصف'] : ['Doneness', 'Internal Temperature', 'Description'],
          rows: isRTL ? [
            ['نيء', '120-125°ف', 'مركز أحمر بارد'],
            ['نصف نيء', '130-135°ف', 'مركز أحمر دافئ'],
            ['متوسط', '135-145°ف', 'مركز وردي دافئ'],
            ['أكثر من متوسط', '145-155°ف', 'مركز وردي قليلاً'],
            ['مطبوخ جيداً', '155°ف+', 'بدون وردي، مطبوخ تماماً']
          ] : [
            ['Rare', '120-125°F', 'Cool red center'],
            ['Medium Rare', '130-135°F', 'Warm red center'],
            ['Medium', '135-145°F', 'Warm pink center'],
            ['Medium Well', '145-155°F', 'Slightly pink center'],
            ['Well Done', '155°F+', 'No pink, fully cooked']
          ]
        }
      },
      {
        type: 'heading',
        content: isRTL ? '3. عملية الشوي' : '3. Grilling Process'
      },
      {
        type: 'text',
        content: isRTL ? 'اتبع هذه الخطوات للحصول على نتائج ثابتة في كل مرة.' : 'Follow these steps for consistent results every time.'
      },
      {
        type: 'steps',
        content: isRTL ? [
          'ضع الستيك على الشواية المسخنة',
          'اشوِ لمدة 3-4 دقائق دون تحريك',
          'أدر 45° للحصول على علامات شوي ماسية',
          'اشوِ لـ 3-4 دقائق أخرى',
          'اقلب وكرر على الجانب الآخر',
          'افحص درجة الحرارة الداخلية',
          'اتركه يرتاح لمدة 5 دقائق قبل التقديم'
        ] : [
          'Place steak on preheated grill',
          'Grill for 3-4 minutes without moving',
          'Rotate 45° for diamond grill marks',
          'Grill another 3-4 minutes',
          'Flip and repeat on other side',
          'Check internal temperature',
          'Rest for 5 minutes before serving'
        ]
      }
    ],
    attachments: [
      { 
        name: isRTL ? 'جدول درجات الحرارة.pdf' : 'Temperature Chart.pdf', 
        size: '245 KB', 
        type: 'PDF' 
      },
      { 
        name: isRTL ? 'صيانة الشواية.docx' : 'Grill Maintenance.docx', 
        size: '128 KB', 
        type: 'Word' 
      },
      { 
        name: isRTL ? 'دليل اختيار الستيك.jpg' : 'Steak Selection Guide.jpg', 
        size: '892 KB', 
        type: 'Image' 
      }
    ]
  };

  const renderContent = (item: any, index: number) => {
    const textDirection = isRTL ? 'rtl' : 'ltr';
    const textAlign = isRTL ? 'text-right' : 'text-left';
    
    switch (item.type) {
      case 'heading':
        return <h3 key={index} className={`mt-6 mb-3 ${textAlign}`} dir={textDirection}>{item.content}</h3>;
      
      case 'text':
        return <p key={index} className={`mb-4 ${textAlign}`} dir={textDirection}>{item.content}</p>;
      
      case 'checklist':
        return (
          <div key={index} className="mb-6">
            <ul className="space-y-2">
              {item.content.map((item: string, i: number) => (
                <li key={i} className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className={`text-sm ${textAlign}`} dir={textDirection}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      
      case 'steps':
        return (
          <div key={index} className="mb-6">
            <ol className="space-y-3">
              {item.content.map((step: string, i: number) => (
                <li key={i} className={`flex items-start ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm">
                    {isRTL ? (item.content.length - i) : (i + 1)}
                  </span>
                  <span className={`text-sm ${textAlign}`} dir={textDirection}>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        );
      
      case 'table':
        return (
          <div key={index} className="mb-6 overflow-x-auto">
            <table className="w-full border border-border rounded-lg" dir={textDirection}>
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  {item.content.headers.map((header: string, i: number) => (
                    <th key={i} className={`px-4 py-3 text-sm font-medium ${textAlign}`}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {item.content.rows.map((row: string[], i: number) => (
                  <tr key={i} className="border-b border-border last:border-b-0">
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 text-sm ${textAlign}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={`p-8 max-w-4xl mx-auto space-y-6 ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
        <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-4' : 'space-x-4'}`}>
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('manuals')}
          >
            <ArrowLeft className={`h-4 w-4 ${isRTL ? 'ml-2 rtl-flip-icon' : 'mr-2'}`} />
            {isRTL ? 'العودة للأدلة' : 'Back to Manuals'}
          </Button>
        </div>
        <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
          <Button variant="outline" size="sm">
            <Share className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            {isRTL ? 'مشاركة' : 'Share'}
          </Button>
          <Button size="sm" onClick={() => onNavigate('edit-manual')}>
            <Edit className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            {isRTL ? 'تعديل' : 'Edit'}
          </Button>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Manual Header */}
      <Card className="p-8">
        <div className="space-y-4">
          <div className={`flex items-start justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
            <div className="flex-1">
              <div className={`flex items-center mb-2 ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                <h1 className={isRTL ? 'text-right' : 'text-left'}>{sampleManual.title}</h1>
                <Badge variant="default">v{sampleManual.version}</Badge>
                <Badge variant="default">{sampleManual.status}</Badge>
              </div>
              <p className={`text-muted-foreground ${isRTL ? 'text-right' : 'text-left'}`}>
                {sampleManual.description}
              </p>
            </div>
          </div>
          
          <div className={`flex items-center text-sm text-muted-foreground ${
            isRTL ? 'rtl:space-x-reverse space-x-6' : 'space-x-6'
          }`}>
            <div className={`flex items-center ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
              <User className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {sampleManual.author}
            </div>
            <div className={`flex items-center ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
              <Calendar className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {isRTL ? `تم التحديث ${sampleManual.lastUpdated}` : `Updated ${sampleManual.lastUpdated}`}
            </div>
            <div className={`flex items-center ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
              <Clock className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {isRTL ? `${sampleManual.estimatedTime} للقراءة` : `${sampleManual.estimatedTime} read`}
            </div>
            <div className={`flex items-center ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
              <Eye className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {sampleManual.views} {isRTL ? 'مشاهدة' : 'views'}
            </div>
          </div>
        </div>
      </Card>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} dir={isRTL ? 'rtl' : 'ltr'}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="content" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
            <FileText className="h-4 w-4" />
            <span>{isRTL ? 'المحتوى' : 'Content'}</span>
          </TabsTrigger>
          <TabsTrigger value="attachments" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
            <Paperclip className="h-4 w-4" />
            <span>{isRTL ? 'المرفقات' : 'Attachments'}</span>
          </TabsTrigger>
          <TabsTrigger value="notes" className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
            <MessageSquare className="h-4 w-4" />
            <span>{isRTL ? 'الملاحظات' : 'Notes'}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="mt-6">
          <Card className="p-8">
            <div className="prose prose-neutral max-w-none">
              {sampleManual.content.map((item, index) => renderContent(item, index))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="attachments" className="mt-6">
          <Card className="p-6">
            <div className="space-y-4">
              <h3>{isRTL ? `المرفقات (${sampleManual.attachments.length})` : `Attachments (${sampleManual.attachments.length})`}</h3>
              <div className="space-y-3">
                {sampleManual.attachments.map((attachment, index) => (
                  <div key={index} className={`flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors ${
                    isRTL ? 'rtl:flex-row-reverse' : ''
                  }`}>
                    <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                      <div className="p-2 bg-muted rounded-lg">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className={isRTL ? 'text-right' : 'text-left'}>
                        <p className="font-medium">{attachment.name}</p>
                        <p className="text-sm text-muted-foreground">{attachment.type} • {attachment.size}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notes" className="mt-6">
          <Card className="p-6">
            <div className="text-center py-12">
              <div className="mx-auto w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3>{isRTL ? 'لا توجد ملاحظات بعد' : 'No notes yet'}</h3>
              <p className="text-muted-foreground mt-2">
                {isRTL ? 'ستظهر الملاحظات والتعليقات من أعضاء الفريق هنا.' : 'Notes and comments from team members will appear here.'}
              </p>
              <Button className="mt-4">{isRTL ? 'إضافة ملاحظة' : 'Add Note'}</Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}