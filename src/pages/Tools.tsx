import React from 'react';

const Tools: React.FC = () => {
  const toolCategories = [
    {
      category: 'Code Editors & IDEs',
      tools: [
        {
          name: 'Visual Studio Code',
          description: 'محرر نصوص مجاني وقوي من Microsoft، الأكثر شعبية بين المطورين',
          pros: ['مجاني ومفتوح المصدر', 'Extensions واسعة', 'دعم ممتاز للغات متعددة'],
          cons: ['قد يستهلك ذاكرة كبيرة', 'يحتاج إعداد للمشاريع الكبيرة'],
          bestFor: 'جميع أنواع التطوير',
        },
        {
          name: 'WebStorm',
          description: 'IDE متخصص من JetBrains لتطوير الويب والجافاسكريبت',
          pros: ['ذكي جداً مع الكود', 'أدوات تشخيص متقدمة', 'دعم ممتاز للـ frameworks'],
          cons: ['مدفوع', 'ثقيل على الموارد', 'منحنى تعلم أطول'],
          bestFor: 'مشاريع JavaScript الكبيرة',
        },
      ],
    },
    {
      category: 'Version Control',
      tools: [
        {
          name: 'Git',
          description: 'نظام التحكم في الإصدارات الأكثر استخداماً في العالم',
          pros: ['معيار الصناعة', 'مجاني', 'قوي وموثوق'],
          cons: ['منحنى تعلم حاد للمبتدئين', 'Command Line معقد أحياناً'],
          bestFor: 'جميع المشاريع البرمجية',
        },
        {
          name: 'GitHub Desktop',
          description: 'واجهة رسومية لـ Git تسهل استخدامه للمبتدئين',
          pros: ['سهل الاستخدام', 'واجهة بصرية', 'مجاني'],
          cons: ['ميزات محدودة', 'أبطأ من Command Line'],
          bestFor: 'المبتدئين في Git',
        },
      ],
    },
    {
      category: 'Design & Prototyping',
      tools: [
        {
          name: 'Figma',
          description: 'أداة تصميم تعاونية لتصميم واجهات المستخدم والنماذج الأولية',
          pros: ['مجاني للاستخدام الأساسي', 'تعاون فريقي ممتاز', 'يعمل في المتصفح'],
          cons: ['يحتاج اتصال انترنت', 'ميزات محدودة في النسخة المجانية'],
          bestFor: 'تصميم UI/UX',
        },
        {
          name: 'Adobe XD',
          description: 'أداة تصميم وتطوير نماذج أولية من Adobe',
          pros: ['تكامل مع Adobe Suite', 'أدوات تصميم متقدمة', 'نماذج أولية تفاعلية'],
          cons: ['مدفوع للميزات المتقدمة', 'أثقل من Figma'],
          bestFor: 'التصميم الاحترافي المتقدم',
        },
      ],
    },
    {
      category: 'API Testing',
      tools: [
        {
          name: 'Postman',
          description: 'أداة شاملة لتطوير واختبار APIs',
          pros: ['سهل الاستخدام', 'ميزات تعاون فريقي', 'دعم جميع أنواع APIs'],
          cons: ['قد يكون معقد للمبتدئين', 'بعض الميزات مدفوعة'],
          bestFor: 'اختبار وتطوير APIs',
        },
        {
          name: 'Insomnia',
          description: 'أداة بسيطة وسريعة لاختبار APIs',
          pros: ['واجهة نظيفة', 'سريع', 'مجاني للاستخدام الأساسي'],
          cons: ['ميزات أقل من Postman', 'مجتمع أصغر'],
          bestFor: 'اختبار APIs البسيط',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            أدوات التطوير الأساسية
          </h1>
          <p className="text-slate-300 text-lg text-center mb-16 leading-relaxed" dir="rtl">
            دليل شامل للأدوات الضرورية لكل مطور، مع مقارنات ونصائح لاختيار الأنسب لاحتياجاتك
          </p>

          {/* Tool Categories */}
          {toolCategories.map((category, categoryIndex) => (
            <section key={category.category} className="mb-16">
              <h2 className="text-3xl font-bold text-white mb-8">{category.category}</h2>
              
              <div className="space-y-8">
                {category.tools.map((tool, toolIndex) => (
                  <div
                    key={tool.name}
                    className="bg-slate-800 rounded-xl p-8 shadow-xl hover:bg-slate-700 transition-colors"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Tool Info */}
                      <div className="lg:col-span-1">
                        <h3 className="text-2xl font-bold text-white mb-3">{tool.name}</h3>
                        <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                          {tool.description}
                        </p>
                        <div className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm inline-block">
                          مناسب لـ: {tool.bestFor}
                        </div>
                      </div>

                      {/* Pros and Cons */}
                      <div className="lg:col-span-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-green-400 font-semibold mb-3">✅ المميزات</h4>
                            <ul className="space-y-2">
                              {tool.pros.map((pro, index) => (
                                <li key={index} className="text-slate-300 text-sm" dir="rtl">
                                  • {pro}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-red-400 font-semibold mb-3">❌ العيوب</h4>
                            <ul className="space-y-2">
                              {tool.cons.map((con, index) => (
                                <li key={index} className="text-slate-300 text-sm" dir="rtl">
                                  • {con}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Setup Guide */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">دليل الإعداد للمبتدئين</h2>
              <div className="space-y-6">
                <div className="bg-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">الخطوة 1: تثبيت Code Editor</h3>
                  <p className="text-slate-300 text-sm leading-relaxed" dir="rtl">
                    ابدأ بتحميل وتثبيت VS Code من الموقع الرسمي. ثم قم بتثبيت Extensions الأساسية مثل 
                    Prettier للتنسيق و Live Server لتجربة المواقع.
                  </p>
                </div>
                <div className="bg-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">الخطوة 2: تعلم Git</h3>
                  <p className="text-slate-300 text-sm leading-relaxed" dir="rtl">
                    تثبيت Git وإنشاء حساب GitHub. تعلم الأوامر الأساسية: git add, git commit, git push.
                  </p>
                </div>
                <div className="bg-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">الخطوة 3: إعداد البيئة</h3>
                  <p className="text-slate-300 text-sm leading-relaxed" dir="rtl">
                    تثبيت Node.js لتشغيل JavaScript، وتعلم استخدام Terminal أو Command Prompt الأساسي.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Recommendations */}
          <section>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">نصائح اختيار الأدوات</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="bg-white/10 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">للمبتدئين</h3>
                  <p className="text-white/90 text-sm" dir="rtl">
                    ابدأ بـ VS Code و Git و Chrome DevTools فقط. لا تشتت نفسك بأدوات كثيرة في البداية.
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">للمطورين المتوسطين</h3>
                  <p className="text-white/90 text-sm" dir="rtl">
                    أضف Postman للـ APIs، Figma للتصميم، وابدأ تعلم DevOps tools مثل Docker.
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">للمحترفين</h3>
                  <p className="text-white/90 text-sm" dir="rtl">
                    استخدم IDEs متخصصة، أدوات CI/CD، Monitoring tools، وأدوات Testing متقدمة.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Tools;