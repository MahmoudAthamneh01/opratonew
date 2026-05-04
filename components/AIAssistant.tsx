import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  Bot, 
  Send, 
  Sparkles, 
  FileText, 
  Clock, 
  Copy,
  Download,
  History
} from 'lucide-react';
import { PageType } from '../App';
import { useLanguage } from './LanguageContext';

interface AIAssistantProps {
  onNavigate: (page: PageType) => void;
}

export function AIAssistant({ onNavigate }: AIAssistantProps) {
  const { isRTL } = useLanguage();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');

  const sampleHistory = [
    {
      id: '1',
      prompt: isRTL ? 'إنشاء إجراءات تنظيف آلة الإسبريسو' : 'Create an SOP for cleaning the espresso machine',
      generatedAt: isRTL ? 'منذ ساعتين' : '2 hours ago',
      status: isRTL ? 'مكتمل' : 'completed'
    },
    {
      id: '2',
      prompt: isRTL ? 'كتابة إجراءات للتعامل مع حساسية الطعام' : 'Write procedures for handling food allergies',
      generatedAt: isRTL ? 'منذ يوم' : '1 day ago',
      status: isRTL ? 'مكتمل' : 'completed'
    },
    {
      id: '3',
      prompt: isRTL ? 'إنشاء قائمة افتتاح للمطبخ' : 'Generate opening checklist for kitchen staff',
      generatedAt: isRTL ? 'منذ 3 أيام' : '3 days ago',
      status: isRTL ? 'مكتمل' : 'completed'
    }
  ];

  const quickPrompts = [
    isRTL ? 'قائمة الافتتاح اليومية' : 'Daily opening checklist',
    isRTL ? 'إجراءات سلامة الغذاء' : 'Food safety procedures',
    isRTL ? 'التعامل مع شكاوى العملاء' : 'Customer complaint handling',
    isRTL ? 'صيانة المعدات' : 'Equipment maintenance',
    isRTL ? 'إجراءات الإغلاق' : 'Closing procedures'
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      const generatedTitle = isRTL ? prompt : prompt;
      setGeneratedContent(isRTL ? `
# ${generatedTitle}

## نظرة عامة
يوضح هذا الإجراء العملية خطوة بخطوة لـ ${prompt.toLowerCase()}.

## المتطلبات المسبقة
- التأكد من تدريب جميع أعضاء الفريق بشكل صحيح
- توفر المعدات المطلوبة وجاهزيتها للعمل
- فهم بروتوكولات السلامة

## خطوات الإجراء

1. **مرحلة التحضير**
   - جمع جميع المواد اللازمة
   - مراجعة متطلبات السلامة
   - إخطار أعضاء الفريق المعنيين

2. **مرحلة التنفيذ**
   - اتباع بروتوكولات السلامة في جميع الأوقات
   - إكمال كل خطوة بطريقة منهجية
   - توثيق أي انحرافات أو مشاكل

3. **مرحلة الإنجاز**
   - التحقق من إكمال جميع الخطوات
   - تنظيف وتخزين المعدات بشكل صحيح
   - تحديث السجلات والوثائق

## مراقبة الجودة
- التحقق من الإنجاز مقابل قائمة المراجعة
- المراجعة مع المشرف إذا لزم الأمر
- توثيق الإنجاز في النظام

## ملاحظات السلامة
⚠️ اتبع دائماً بروتوكولات السلامة
⚠️ أبلغ عن أي حوادث فوراً
⚠️ تأكد من استخدام معدات الحماية المناسبة

## موارد إضافية
- اتصل بالمشرف للأسئلة
- ارجع إلى دليل السلامة للطوارئ
- راجع الإجراءات ذات الصلة حسب الحاجة
      ` : `
# ${generatedTitle}

## Overview
This procedure outlines the step-by-step process for ${prompt.toLowerCase()}.

## Prerequisites
- Ensure all staff members are properly trained
- Required equipment is available and functional
- Safety protocols are understood

## Procedure Steps

1. **Preparation Phase**
   - Gather all necessary materials
   - Review safety requirements
   - Notify relevant team members

2. **Execution Phase**
   - Follow safety protocols at all times
   - Complete each step methodically
   - Document any deviations or issues

3. **Completion Phase**
   - Verify all steps have been completed
   - Clean and store equipment properly
   - Update logs and documentation

## Quality Control
- Verify completion against checklist
- Review with supervisor if required
- Document completion in system

## Safety Notes
⚠️ Always follow safety protocols
⚠️ Report any incidents immediately
⚠️ Ensure proper protective equipment is used

## Additional Resources
- Contact supervisor for questions
- Refer to safety manual for emergencies
- Review related procedures as needed
      `);
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className={`p-8 max-w-6xl mx-auto space-y-6 ${isRTL ? 'rtl:text-right' : ''}`}>
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
          <Bot className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1>{isRTL ? 'المساعد الذكي' : 'AI Assistant'}</h1>
          <p className="text-muted-foreground mt-2">
            {isRTL ? 'اوصف العملية الخاصة بك ودع الذكاء الاصطناعي ينشئ إجراء تشغيل قياسي كامل.' : 'Describe your process and let AI generate a complete standard operating procedure.'}
          </p>
        </div>
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-6 ${isRTL ? 'rtl:grid-flow-col-dense' : ''}`}>
        {/* Input Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h3 className="mb-4">{isRTL ? 'اوصف العملية الخاصة بك' : 'Describe Your Process'}</h3>
            <div className="space-y-4">
              <Textarea
                placeholder={isRTL ? 'مثال: إنشاء إجراء لتنظيف آلة الإسبريسو في نهاية كل وردية، بما في ذلك عملية إزالة الترسبات وفحوصات السلامة...' : 'Example: Create a procedure for cleaning the espresso machine at the end of each shift, including descaling process and safety checks...'}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={6}
                className={`resize-none ${isRTL ? 'text-right' : 'text-left'}`}
                dir={isRTL ? 'rtl' : 'ltr'}
              />
              <div className={`flex items-center justify-between ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <p className="text-sm text-muted-foreground">
                  {isRTL ? 'كن محدداً حول العملية للحصول على نتائج أفضل' : 'Be specific about your process for better results'}
                </p>
                <Button 
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Sparkles className={`h-4 w-4 animate-spin ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {isRTL ? 'جاري الإنشاء...' : 'Generating...'}
                    </>
                  ) : (
                    <>
                      <Send className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {isRTL ? 'إنشاء إجراء تشغيل' : 'Generate SOP'}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>

          {/* Generated Content */}
          {(generatedContent || isGenerating) && (
            <Card className="p-6">
              <div className={`flex items-center justify-between mb-4 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                <h3>{isRTL ? 'إجراء التشغيل المُنشأ' : 'Generated SOP'}</h3>
                {generatedContent && (
                  <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                    <Button variant="outline" size="sm">
                      <Copy className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {isRTL ? 'نسخ' : 'Copy'}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {isRTL ? 'تصدير' : 'Export'}
                    </Button>
                    <Button size="sm" onClick={() => onNavigate('create-manual')}>
                      <FileText className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {isRTL ? 'إنشاء دليل' : 'Create Manual'}
                    </Button>
                  </div>
                )}
              </div>
              
              {isGenerating ? (
                <div className="space-y-4">
                  <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-3' : 'space-x-3'}`}>
                    <Sparkles className="h-5 w-5 text-purple-500 animate-spin" />
                    <span className="text-muted-foreground">
                      {isRTL ? 'الذكاء الاصطناعي ينشئ إجراء التشغيل...' : 'AI is generating your SOP...'}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded animate-pulse"></div>
                    <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
                    <div className="h-4 bg-muted rounded animate-pulse w-1/2"></div>
                  </div>
                </div>
              ) : (
                <div className={`prose prose-neutral max-w-none ${isRTL ? 'text-right' : 'text-left'}`}>
                  <pre className={`whitespace-pre-wrap text-sm ${isRTL ? 'text-right' : 'text-left'}`} dir={isRTL ? 'rtl' : 'ltr'}>
                    {generatedContent}
                  </pre>
                </div>
              )}
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Prompts */}
          <Card className="p-6">
            <h3 className="mb-4">{isRTL ? 'اقتراحات سريعة' : 'Quick Prompts'}</h3>
            <div className="space-y-2">
              {quickPrompts.map((quickPrompt) => (
                <Button
                  key={quickPrompt}
                  variant="outline"
                  size="sm"
                  className={`w-full text-left ${isRTL ? 'rtl:text-right' : 'justify-start'}`}
                  onClick={() => setPrompt(quickPrompt)}
                >
                  {quickPrompt}
                </Button>
              ))}
            </div>
          </Card>

          {/* Generation History */}
          <Card className="p-6">
            <div className={`flex items-center mb-4 ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
              <History className="h-4 w-4" />
              <h3>{isRTL ? 'العمليات الأخيرة' : 'Recent Generations'}</h3>
            </div>
            <div className="space-y-3">
              {sampleHistory.map((item) => (
                <div key={item.id} className="p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                  <p className={`text-sm font-medium line-clamp-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {item.prompt}
                  </p>
                  <div className={`flex items-center justify-between mt-2 ${isRTL ? 'rtl:flex-row-reverse' : ''}`}>
                    <div className={`flex items-center ${isRTL ? 'rtl:space-x-reverse space-x-2' : 'space-x-2'}`}>
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{item.generatedAt}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {item.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}