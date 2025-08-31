import React from 'react';
import { Link } from 'react-router-dom';

const HowToStart: React.FC = () => {
  const steps = [
    {
      title: 'فهم أساسيات البرمجة',
      description: 'تعلم المفاهيم الأساسية للبرمجة مثل Variables و Functions و Loops و Conditions. هذه هي اللبنات الأساسية لأي لغة برمجة.',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
    },
    {
      title: 'اختيار مجال التخصص',
      description: 'حدد المجال الذي يناسب اهتماماتك: Frontend Development للواجهات، Backend Development للخوادم، أو AI للذكاء الاصطناعي.',
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg',
    },
    {
      title: 'تعلم الأدوات الأساسية',
      description: 'ابدأ بتعلم استخدام Code Editor مثل VS Code، وتعلم Git للتحكم في الإصدارات، و Command Line للتفاعل مع النظام.',
      image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg',
    },
    {
      title: 'بناء مشاريع عملية',
      description: 'طبق ما تعلمته ببناء Projects حقيقية. ابدأ بمشاريع صغيرة ثم انتقل للمشاريع الأكثر تعقيداً تدريجياً.',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
    },
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            كيف تبدأ في البرمجة
          </h1>
          <p className="text-slate-300 text-lg text-center mb-16 leading-relaxed">
            دليل شامل للمبتدئين في عالم البرمجة. اتبع هذه الخطوات لبناء أساس قوي في البرمجة
          </p>

          {/* Introduction */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">ما هي البرمجة؟</h2>
              <p className="text-slate-300 leading-relaxed text-lg mb-4" dir="rtl">
                البرمجة هي عملية إنشاء التعليمات والأوامر للكمبيوتر لحل مشاكل معينة أو تنفيذ مهام محددة. 
                المبرمج يستخدم Programming Languages مثل Python أو JavaScript لكتابة Code يفهمه الكمبيوتر.
              </p>
              <p className="text-slate-300 leading-relaxed text-lg" dir="rtl">
                في عصرنا الحالي، البرمجة موجودة في كل شيء حولنا: التطبيقات على هاتفك، المواقع الإلكترونية، 
                الألعاب، وحتى السيارات الذكية. تعلم البرمجة يفتح أمامك فرص لا محدودة في سوق العمل.
              </p>
            </div>
          </section>

          {/* Steps */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">خطوات البداية</h2>
            <div className="space-y-12">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className="lg:w-1/2">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="rounded-xl shadow-xl w-full h-64 object-cover"
                    />
                  </div>
                  <div className="lg:w-1/2">
                    <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
                      <div className="flex items-center mb-4">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                          {index + 1}
                        </div>
                        <h3 className="text-xl font-bold text-white">{step.title}</h3>
                      </div>
                      <p className="text-slate-300 leading-relaxed" dir="rtl">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Programming Languages Overview */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">لغات البرمجة الأساسية</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Python</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    لغة سهلة التعلم ومتعددة الاستخدامات. مثالية للمبتدئين وتُستخدم في AI و Data Science و Web Development.
                  </p>
                </div>
                <div className="bg-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">JavaScript</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    لغة أساسية لتطوير المواقع. تُستخدم في Frontend و Backend و Mobile Apps. ضرورية لأي Web Developer.
                  </p>
                </div>
                <div className="bg-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Java</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    لغة قوية تُستخدم في Enterprise Applications و Android Development. لها مجتمع كبير ومصادر تعليمية واسعة.
                  </p>
                </div>
                <div className="bg-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">C++</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    لغة قوية للأداء العالي. تُستخدم في Game Development و System Programming و Competitive Programming.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Next Steps */}
          <section>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">الخطوة التالية</h2>
              <p className="text-white mb-6" dir="rtl">
                الآن بعد أن فهمت الأساسيات، حان الوقت لاختيار مجال التخصص وبدء رحلة التعلم العملية
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/learning-paths"
                  className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  استكشف مسارات التعلم
                </Link>
                <Link
                  to="/tools"
                  className="px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                >
                  تعرف على الأدوات
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default HowToStart;