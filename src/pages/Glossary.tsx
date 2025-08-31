import React, { useState } from 'react';
import { Search } from 'lucide-react';

const Glossary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const terms = [
    {
      english: 'API',
      arabic: 'واجهة برمجة التطبيقات',
      definition: 'مجموعة من القوانين والبروتوكولات التي تسمح للتطبيقات المختلفة بالتواصل مع بعضها البعض',
      analogy: 'مثل قائمة طعام في مطعم - تخبرك ما يمكنك طلبه وكيفية طلبه',
    },
    {
      english: 'Framework',
      arabic: 'إطار العمل',
      definition: 'مجموعة من الأدوات والمكتبات المجهزة مسبقاً لتسريع عملية التطوير',
      analogy: 'مثل أساس المنزل الجاهز - يوفر عليك بناء الأساسيات من الصفر',
    },
    {
      english: 'Database',
      arabic: 'قاعدة البيانات',
      definition: 'نظام منظم لتخزين واسترجاع وإدارة البيانات بطريقة فعالة',
      analogy: 'مثل مكتبة ضخمة منظمة - كل كتاب في مكانه المحدد وسهل العثور عليه',
    },
    {
      english: 'Frontend',
      arabic: 'الواجهة الأمامية',
      definition: 'الجزء المرئي من الموقع أو التطبيق الذي يتفاعل معه المستخدم مباشرة',
      analogy: 'مثل واجهة المحل التجاري - كل ما يراه العميل ويتفاعل معه',
    },
    {
      english: 'Backend',
      arabic: 'الخادم الخلفي',
      definition: 'الجزء غير المرئي الذي يدير البيانات والعمليات خلف الكواليس',
      analogy: 'مثل المطبخ في المطعم - العمليات المهمة تحدث هناك لكن العملاء لا يرونها',
    },
    {
      english: 'Variable',
      arabic: 'متغير',
      definition: 'مساحة في الذاكرة لتخزين قيمة يمكن تغييرها أثناء تشغيل البرنامج',
      analogy: 'مثل صندوق بريد - يمكنك وضع أشياء مختلفة فيه وتغييرها عند الحاجة',
    },
    {
      english: 'Function',
      arabic: 'دالة',
      definition: 'مجموعة من الأوامر البرمجية المجمعة لتنفيذ مهمة محددة',
      analogy: 'مثل وصفة طبخ - خطوات محددة تؤدي لنتيجة محددة',
    },
    {
      english: 'Algorithm',
      arabic: 'خوارزمية',
      definition: 'مجموعة من الخطوات المنطقية المنظمة لحل مشكلة معينة',
      analogy: 'مثل خريطة الطريق - توضح لك الخطوات للوصول من نقطة أ إلى نقطة ب',
    },
    {
      english: 'Bug',
      arabic: 'خطأ برمجي',
      definition: 'خطأ في الكود يسبب عدم عمل البرنامج كما هو متوقع',
      analogy: 'مثل عطل في السيارة - يمنعها من العمل بشكل صحيح',
    },
    {
      english: 'Debug',
      arabic: 'تصحيح الأخطاء',
      definition: 'عملية العثور على الأخطاء في الكود وإصلاحها',
      analogy: 'مثل دور المحقق - البحث عن الدلائل لحل اللغز',
    },
    {
      english: 'Repository',
      arabic: 'مستودع الكود',
      definition: 'مكان تخزين ملفات المشروع مع تتبع تاريخ التغييرات',
      analogy: 'مثل خزانة ملفات منظمة - كل ملف في مكانه مع سجل بالتعديلات',
    },
    {
      english: 'Loop',
      arabic: 'حلقة تكرار',
      definition: 'تركيب برمجي يكرر تنفيذ مجموعة من الأوامر حتى تحقق شرط معين',
      analogy: 'مثل غسالة الملابس - تكرر دورة الغسيل حتى انتهاء الوقت المحدد',
    },
    {
      english: 'Array',
      arabic: 'مصفوفة',
      definition: 'هيكل بيانات يحتوي على مجموعة من العناصر مرتبة بفهارس',
      analogy: 'مثل رف الكتب - كل كتاب له رقم ومكان محدد',
    },
    {
      english: 'Object',
      arabic: 'كائن',
      definition: 'هيكل بيانات يحتوي على خصائص ووظائف مترابطة',
      analogy: 'مثل ملف شخصي - يحتوي على معلومات مختلفة عن شخص واحد',
    },
    {
      english: 'Class',
      arabic: 'فئة',
      definition: 'قالب لإنشاء كائنات متشابهة بنفس الخصائص والوظائف',
      analogy: 'مثل مخطط المنزل - يمكن استخدامه لبناء منازل متشابهة',
    },
    {
      english: 'Deployment',
      arabic: 'النشر',
      definition: 'عملية رفع التطبيق أو الموقع ليصبح متاحاً للمستخدمين على الإنترنت',
      analogy: 'مثل افتتاح المحل - جعله متاحاً للعملاء للزيارة والتسوق',
    },
  ];

  const filteredTerms = terms.filter(term =>
    term.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
    term.arabic.includes(searchTerm) ||
    term.definition.includes(searchTerm)
  );

  const groupedTerms = filteredTerms.reduce((acc, term) => {
    const firstLetter = term.english[0].toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(term);
    return acc;
  }, {} as Record<string, typeof terms>);

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            قاموس المصطلحات البرمجية
          </h1>
          <p className="text-slate-300 text-lg text-center mb-12 leading-relaxed" dir="rtl">
            قاموس شامل للمصطلحات البرمجية بالإنجليزية والعربية مع شرح مبسط وأمثلة من الحياة العملية
          </p>

          {/* Search */}
          <div className="mb-12">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="ابحث عن مصطلح..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Terms */}
          <div className="space-y-8">
            {Object.keys(groupedTerms).sort().map((letter) => (
              <section key={letter}>
                <h2 className="text-2xl font-bold text-blue-400 mb-6 border-b border-slate-700 pb-2">
                  {letter}
                </h2>
                <div className="space-y-6">
                  {groupedTerms[letter].map((term) => (
                    <div
                      key={term.english}
                      className="bg-slate-800 rounded-xl p-6 shadow-xl hover:bg-slate-700 transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">{term.english}</h3>
                          <p className="text-blue-400 font-semibold">{term.arabic}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-white font-semibold mb-2">التعريف:</h4>
                          <p className="text-slate-300 leading-relaxed" dir="rtl">
                            {term.definition}
                          </p>
                        </div>
                        
                        <div className="bg-slate-700 rounded-lg p-4">
                          <h4 className="text-white font-semibold mb-2">مثال من الحياة:</h4>
                          <p className="text-slate-300 text-sm leading-relaxed" dir="rtl">
                            {term.analogy}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* No Results */}
          {filteredTerms.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400 text-lg" dir="rtl">
                لم يتم العثور على مصطلحات تطابق بحثك. جرب كلمات أخرى.
              </p>
            </div>
          )}

          {/* Add Term Suggestion */}
          <section className="mt-16">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">مصطلح غير موجود؟</h2>
              <p className="text-white mb-6" dir="rtl">
                إذا كنت تبحث عن مصطلح غير موجود في القاموس، اقترحه علينا وسنضيفه
              </p>
              <a
                href="/contact"
                className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                اقتراح مصطلح جديد
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Glossary;