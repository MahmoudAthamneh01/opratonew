import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ArrowLeft, 
  Save, 
  Eye, 
  Plus, 
  GripVertical, 
  Type, 
  Image, 
  Video, 
  CheckSquare, 
  Table,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface CreateEditManualProps {
  mode: 'create' | 'edit';
  manualId?: string | null;
  onNavigate: (page: PageType) => void;
}

interface ContentBlock {
  id: string;
  type: 'text' | 'heading' | 'image' | 'video' | 'checklist' | 'table' | 'steps';
  content: any;
}

export function CreateEditManual({ mode, manualId, onNavigate }: CreateEditManualProps) {
  const { isRTL } = useLanguage();
  const [title, setTitle] = useState(mode === 'edit' ? (isRTL ? 'إجراءات شوي الستيك' : 'Steak Grilling Procedures') : '');
  const [description, setDescription] = useState(mode === 'edit' ? (isRTL ? 'دليل شامل لشوي الستيك بالطريقة المثالية مع إرشادات درجة الحرارة والتوقيت.' : 'Complete guide for grilling steaks to perfection with temperature guidelines and timing.') : '');
  const [department, setDepartment] = useState(mode === 'edit' ? 'Kitchen' : '');
  const [category, setCategory] = useState(mode === 'edit' ? 'Cooking' : '');
  const [estimatedTime, setEstimatedTime] = useState(mode === 'edit' ? '15' : '');
  
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>(
    mode === 'edit' ? [
      {
        id: '1',
        type: 'heading',
        content: isRTL ? 'التحضير' : 'Preparation'
      },
      {
        id: '2',
        type: 'text',
        content: isRTL ? 'قبل شوي أي ستيك، تأكد من التحضير المناسب للحم والمعدات.' : 'Before grilling any steak, ensure proper preparation of both the meat and equipment.'
      }
    ] : []
  );

  const blockTypes = [
    { type: 'text', label: isRTL ? 'مقطع نص' : 'Text Block', icon: Type },
    { type: 'heading', label: isRTL ? 'عنوان' : 'Heading', icon: Type },
    { type: 'image', label: isRTL ? 'صورة' : 'Image', icon: Image },
    { type: 'video', label: isRTL ? 'فيديو' : 'Video', icon: Video },
    { type: 'checklist', label: isRTL ? 'قائمة مراجعة' : 'Checklist', icon: CheckSquare },
    { type: 'table', label: isRTL ? 'جدول' : 'Table', icon: Table },
  ];

  const addContentBlock = (type: ContentBlock['type']) => {
    const newBlock: ContentBlock = {
      id: Date.now().toString(),
      type,
      content: getDefaultContent(type)
    };
    setContentBlocks([...contentBlocks, newBlock]);
  };

  const getDefaultContent = (type: ContentBlock['type']) => {
    switch (type) {
      case 'heading': return isRTL ? 'عنوان جديد' : 'New Heading';
      case 'text': return isRTL ? 'أدخل النص هنا...' : 'Enter your text here...';
      case 'checklist': return [isRTL ? 'عنصر جديد في قائمة المراجعة' : 'New checklist item'];
      case 'steps': return [isRTL ? 'الخطوة الأولى' : 'First step'];
      case 'table': return { headers: [isRTL ? 'العمود الأول' : 'Column 1'], rows: [[isRTL ? 'الصف الأول' : 'Row 1']] };
      default: return '';
    }
  };

  const updateBlockContent = (blockId: string, newContent: any) => {
    setContentBlocks(blocks => 
      blocks.map(block => 
        block.id === blockId ? { ...block, content: newContent } : block
      )
    );
  };

  const removeBlock = (blockId: string) => {
    setContentBlocks(blocks => blocks.filter(block => block.id !== blockId));
  };

  const renderBlockEditor = (block: ContentBlock) => {
    const inputDirection = isRTL ? 'rtl' : 'ltr';
    const textAlign = isRTL ? 'text-right' : 'text-left';

    switch (block.type) {
      case 'heading':
        return (
          <Input
            value={block.content}
            onChange={(e) => updateBlockContent(block.id, e.target.value)}
            className={`text-lg font-semibold ${textAlign}`}
            placeholder={isRTL ? 'أدخل العنوان...' : 'Enter heading...'}
            dir={inputDirection}
          />
        );
      
      case 'text':
        return (
          <Textarea
            value={block.content}
            onChange={(e) => updateBlockContent(block.id, e.target.value)}
            placeholder={isRTL ? 'أدخل النص هنا...' : 'Enter your text here...'}
            rows={4}
            className={textAlign}
            dir={inputDirection}
          />
        );
      
      case 'checklist':
        return (
          <div className="space-y-2">
            {block.content.map((item: string, index: number) => (
              <div key={index} className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                <CheckSquare className="h-4 w-4 text-muted-foreground" />
                <Input
                  value={item}
                  onChange={(e) => {
                    const newItems = [...block.content];
                    newItems[index] = e.target.value;
                    updateBlockContent(block.id, newItems);
                  }}
                  placeholder={isRTL ? 'عنصر في القائمة...' : 'Checklist item...'}
                  className={textAlign}
                  dir={inputDirection}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const newItems = block.content.filter((_: any, i: number) => i !== index);
                    updateBlockContent(block.id, newItems);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() => updateBlockContent(block.id, [...block.content, isRTL ? 'عنصر جديد' : 'New item'])}
            >
              <Plus className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {isRTL ? 'إضافة عنصر' : 'Add Item'}
            </Button>
          </div>
        );
      
      case 'image':
        return (
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <Image className="h-8 w-8 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              {isRTL ? 'انقر لرفع صورة أو اسحب وأفلت' : 'Click to upload image or drag and drop'}
            </p>
            <Button variant="outline" className="mt-4">
              {isRTL ? 'رفع صورة' : 'Upload Image'}
            </Button>
          </div>
        );
      
      case 'video':
        return (
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <Video className="h-8 w-8 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              {isRTL ? 'انقر لرفع فيديو أو إضافة رابط فيديو' : 'Click to upload video or add video URL'}
            </p>
            <Button variant="outline" className="mt-4">
              {isRTL ? 'رفع فيديو' : 'Upload Video'}
            </Button>
          </div>
        );
      
      default:
        return (
          <Textarea
            value={block.content}
            onChange={(e) => updateBlockContent(block.id, e.target.value)}
            placeholder={isRTL ? 'أدخل المحتوى...' : 'Enter content...'}
            className={textAlign}
            dir={inputDirection}
          />
        );
    }
  };

  const handleSave = () => {
    alert(isRTL ? 'تم حفظ الدليل بنجاح!' : 'Manual saved successfully!');
  };

  const handlePreview = () => {
    onNavigate('manual-details');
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
          <h1>{mode === 'create' ? (isRTL ? 'إنشاء دليل جديد' : 'Create New Manual') : (isRTL ? 'تعديل الدليل' : 'Edit Manual')}</h1>
        </div>
        <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
          <Button variant="outline" onClick={handlePreview}>
            <Eye className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            {isRTL ? 'معاينة' : 'Preview'}
          </Button>
          <Button onClick={handleSave}>
            <Save className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            {isRTL ? 'حفظ الدليل' : 'Save Manual'}
          </Button>
        </div>
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-6 ${isRTL ? 'rtl:grid-flow-col-dense' : ''}`}>
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card className="p-6">
            <h3 className="mb-4">{isRTL ? 'المعلومات الأساسية' : 'Basic Information'}</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">{isRTL ? 'العنوان' : 'Title'}</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={isRTL ? 'أدخل عنوان الدليل...' : 'Enter manual title...'}
                  className={isRTL ? 'text-right' : 'text-left'}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>
              <div>
                <Label htmlFor="description">{isRTL ? 'الوصف' : 'Description'}</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={isRTL ? 'أدخل وصف الدليل...' : 'Enter manual description...'}
                  rows={3}
                  className={isRTL ? 'text-right' : 'text-left'}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>
              <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 ${isRTL ? 'rtl:grid-flow-col-dense' : ''}`}>
                <div>
                  <Label htmlFor="department">{isRTL ? 'القسم' : 'Department'}</Label>
                  <Select value={department} onValueChange={setDepartment}>
                    <SelectTrigger>
                      <SelectValue placeholder={isRTL ? 'اختر القسم' : 'Select department'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Kitchen">{isRTL ? 'المطبخ' : 'Kitchen'}</SelectItem>
                      <SelectItem value="Front of House">{isRTL ? 'الاستقبال' : 'Front of House'}</SelectItem>
                      <SelectItem value="Operations">{isRTL ? 'العمليات' : 'Operations'}</SelectItem>
                      <SelectItem value="Bar">{isRTL ? 'البار' : 'Bar'}</SelectItem>
                      <SelectItem value="Food Safety">{isRTL ? 'سلامة الغذاء' : 'Food Safety'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="category">{isRTL ? 'الفئة' : 'Category'}</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder={isRTL ? 'اختر الفئة' : 'Select category'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cooking">{isRTL ? 'الطبخ' : 'Cooking'}</SelectItem>
                      <SelectItem value="Service">{isRTL ? 'الخدمة' : 'Service'}</SelectItem>
                      <SelectItem value="Safety">{isRTL ? 'السلامة' : 'Safety'}</SelectItem>
                      <SelectItem value="Operations">{isRTL ? 'العمليات' : 'Operations'}</SelectItem>
                      <SelectItem value="Management">{isRTL ? 'الإدارة' : 'Management'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="time">{isRTL ? 'وقت القراءة المتوقع (دقيقة)' : 'Est. Read Time (min)'}</Label>
                  <Input
                    id="time"
                    type="number"
                    value={estimatedTime}
                    onChange={(e) => setEstimatedTime(e.target.value)}
                    placeholder="15"
                    className={isRTL ? 'text-right' : 'text-left'}
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Content Builder */}
          <Card className="p-6">
            <h3 className="mb-4">{isRTL ? 'محتوى الدليل' : 'Manual Content'}</h3>
            <div className="space-y-4">
              {contentBlocks.map((block, index) => (
                <div key={block.id} className="border border-border rounded-lg p-4">
                  <div className={`flex items-center justify-between mb-3 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                      <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
                      <span className="text-sm text-muted-foreground capitalize">
                        {isRTL && block.type === 'text' ? 'نص' :
                         isRTL && block.type === 'heading' ? 'عنوان' :
                         isRTL && block.type === 'checklist' ? 'قائمة مراجعة' :
                         isRTL && block.type === 'image' ? 'صورة' :
                         isRTL && block.type === 'video' ? 'فيديو' :
                         isRTL && block.type === 'table' ? 'جدول' :
                         block.type}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeBlock(block.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  {renderBlockEditor(block)}
                </div>
              ))}
              
              {contentBlocks.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <AlertTriangle className="h-8 w-8 mx-auto mb-4" />
                  <p>{isRTL ? 'لا توجد كتل محتوى بعد. أضف كتلتك الأولى للبدء.' : 'No content blocks yet. Add your first block to get started.'}</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Add Content Blocks */}
          <Card className="p-6">
            <h3 className="mb-4">{isRTL ? 'إضافة محتوى' : 'Add Content'}</h3>
            <div className="space-y-2">
              {blockTypes.map((blockType) => (
                <Button
                  key={blockType.type}
                  variant="outline"
                  className={`w-full ${isRTL ? 'rtl:text-right justify-end' : 'justify-start'}`}
                  onClick={() => addContentBlock(blockType.type as ContentBlock['type'])}
                >
                  <blockType.icon className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {blockType.label}
                </Button>
              ))}
            </div>
          </Card>

          {/* Publishing Options */}
          <Card className="p-6">
            <h3 className="mb-4">{isRTL ? 'النشر' : 'Publishing'}</h3>
            <div className="space-y-4">
              <div>
                <Label>{isRTL ? 'الحالة' : 'Status'}</Label>
                <Select defaultValue="draft">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">{isRTL ? 'مسودة' : 'Draft'}</SelectItem>
                    <SelectItem value="review">{isRTL ? 'قيد المراجعة' : 'Under Review'}</SelectItem>
                    <SelectItem value="published">{isRTL ? 'منشور' : 'Published'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="pt-4 space-y-2">
                <Button variant="outline" className="w-full">
                  {isRTL ? 'حفظ كمسودة' : 'Save as Draft'}
                </Button>
                <Button className="w-full">
                  {isRTL ? 'نشر الدليل' : 'Publish Manual'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}