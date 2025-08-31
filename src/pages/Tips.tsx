import React from 'react';

const Tips: React.FC = () => {
  const motivationalQuotes = [
    {
      quote: "Code is like humor. When you have to explain it, it's bad.",
      author: "Cory House"
    },
    {
      quote: "The best error message is the one that never shows up.",
      author: "Thomas Fuchs"
    },
    {
      quote: "Programming isn't about what you know; it's about what you can figure out.",
      author: "Chris Pine"
    },
    {
      quote: "First, solve the problem. Then, write the code.",
      author: "John Johnson"
    },
  ];

  const productivityTips = [
    {
      title: 'تقنية Pomodoro للبرمجة',
      description: 'اعمل لمدة 25 دقيقة متواصلة ثم خذ استراحة 5 دقائق. هذا يحسن التركيز ويمنع الإرهاق.',
      tips: ['استخدم مؤقت', 'تجنب المشتتات', 'راجع ما أنجزته', 'استرح عقلك في الاستراحة']
    },
    {
      title: 'تنظيم بيئة العمل',
      description: 'بيئة عمل نظيفة ومنظمة تؤثر إيجابياً على إنتاجيتك وإبداعك في البرمجة.',
      tips: ['اختر مكان هادئ', 'إضاءة جيدة', 'كرسي مريح', 'شاشة مناسبة للعين']
    },
    {
      title: 'تعلم مفاهيم جديدة',
      description: 'اجعل التعلم جزءاً من روتينك اليومي حتى لو لمدة 30 دقيقة فقط.',
      tips: ['خصص وقت ثابت للتعلم', 'اختر مصدر واحد', 'طبق ما تتعلمه فوراً', 'راجع القديم']
    },
  ];

  const consistencyTips = [
    {
      title: 'ابدأ صغيراً',
      content: 'لا تحاول تعلم كل شيء مرة واحدة. ابدأ بمهارة واحدة وأتقنها قبل الانتقال للتالية.'
    },
    {
      title: 'اصنع روتيناً',
      content: 'خصص وقتاً ثابتاً يومياً للبرمجة، حتى لو كان 30 دقيقة فقط. الاستمرارية أهم من الكمية.'
    },
    {
      title: 'تتبع تقدمك',
      content: 'احتفظ بسجل يومي لما تعلمته وما أنجزته. هذا يحفزك ويظهر لك التقدم.'
    },
    {
      title: 'انضم لمجتمع',
      content: 'انضم لمجموعات مطورين عبر الإنترنت للحصول على الدعم والتحفيز من أشخاص بنفس الاهتمامات.'
    },
  ];

  const imposterSyndrome = [
    {
      symptom: 'الشعور بأنك لا تعرف شيئاً',
      solution: 'تذكر أن كل خبير كان مبتدئاً يوماً ما. التعلم عملية مستمرة حتى للمحترفين.'
    },
    {
      symptom: 'مقارنة نفسك بالآخرين',
      solution: 'ركز على رحلتك الشخصية. كل شخص له ظروفه ووقته الخاص للتعلم.'
    },
    {
      symptom: 'الخوف من طرح الأسئلة',
      solution: 'الأسئلة علامة على الذكاء والرغبة في التعلم. لا يوجد سؤال غبي في البرمجة.'
    },
    {
      symptom: 'الشعور بالتخلف عن الآخرين',
      solution: 'التكنولوجيا تتطور بسرعة وحتى الخبراء يتعلمون أشياء جديدة باستمرار.'
    },
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            نصائح وتحفيز للمطورين
          </h1>
          <p className="text-slate-300 text-lg text-center mb-16 leading-relaxed" dir="rtl">
            نصائح عملية وتحفيزية لمساعدتك على النجاح في رحلة تعلم البرمجة والاستمرار في التطوير
          </p>

          {/* Productivity Tips */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">نصائح الإنتاجية</h2>
            <div className="space-y-8">
              {productivityTips.map((tip, index) => (
                <div
                  key={index}
                  className="bg-slate-800 rounded-xl p-8 shadow-xl hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-xl font-bold text-white mb-4">{tip.title}</h3>
                  <p className="text-slate-300 leading-relaxed mb-6" dir="rtl">
                    {tip.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tip.tips.map((tipItem, tipIndex) => (
                      <div
                        key={tipIndex}
                        className="bg-slate-700 rounded-lg p-3 flex items-center space-x-3"
                      >
                        <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0"></div>
                        <span className="text-slate-300 text-sm" dir="rtl">{tipItem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Consistency Tips */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">الحفاظ على الاستمرارية</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {consistencyTips.map((tip, index) => (
                <div
                  key={index}
                  className="bg-slate-800 rounded-xl p-6 shadow-xl hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-lg font-bold text-white mb-4">{tip.title}</h3>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    {tip.content}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Imposter Syndrome */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">التعامل مع متلازمة المحتال</h2>
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <p className="text-slate-300 text-center mb-8 leading-relaxed" dir="rtl">
                متلازمة المحتال شائعة جداً بين المطورين. إليك كيفية التعامل معها:
              </p>
              <div className="space-y-6">
                {imposterSyndrome.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-700 rounded-lg p-6"
                  >
                    <div>
                      <h3 className="text-red-400 font-semibold mb-2">المشكلة:</h3>
                      <p className="text-slate-300 text-sm" dir="rtl">{item.symptom}</p>
                    </div>
                    <div>
                      <h3 className="text-green-400 font-semibold mb-2">الحل:</h3>
                      <p className="text-slate-300 text-sm" dir="rtl">{item.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Motivational Quotes */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">اقتباسات ملهمة</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {motivationalQuotes.map((quote, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 shadow-xl text-center"
                >
                  <blockquote className="text-white text-lg font-medium mb-4 leading-relaxed">
                    "{quote.quote}"
                  </blockquote>
                  <cite className="text-blue-200 font-semibold">— {quote.author}</cite>
                </div>
              ))}
            </div>
          </section>

          {/* Success Habits */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white text-center mb-8">عادات النجاح في البرمجة</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h3 className="text-white font-semibold mb-3">ضع أهدافاً واضحة</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    حدد هدفاً محدداً لكل جلسة تعلم واعمل على تحقيقه
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔄</span>
                  </div>
                  <h3 className="text-white font-semibold mb-3">راجع باستمرار</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    راجع الكود القديم والمفاهيم السابقة لترسيخ المعرفة
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <h3 className="text-white font-semibold mb-3">طبق فوراً</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    لا تكتفِ بالمشاهدة، طبق ما تتعلمه في مشاريع حقيقية
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Final Motivation */}
          <section>
            <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-3xl font-bold text-white mb-6">تذكر دائماً</h2>
              <div className="max-w-3xl mx-auto">
                <p className="text-white text-lg leading-relaxed mb-4" dir="rtl">
                  البرمجة ليست مجرد مهارة تقنية، بل طريقة تفكير لحل المشاكل. 
                  كل خطأ تواجهه هو درس، وكل مشروع تكمله هو خطوة نحو إتقان هذا الفن.
                </p>
                <p className="text-white/90 text-lg font-semibold" dir="rtl">
                  "الرحلة قد تكون طويلة، لكن كل سطر كود تكتبه يقربك أكثر من هدفك"
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Tips;