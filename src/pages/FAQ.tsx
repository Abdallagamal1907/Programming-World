import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ: React.FC = () => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // مراقبة ظهور القسم في الشاشة للأنيميشن
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach(section => {
      if (section) observer.observe(section);
    });

    return () => {
      Object.values(sectionRefs.current).forEach(section => {
        if (section) observer.unobserve(section);
      });
      observer.disconnect();
    };
  }, []);

  const faqSections = [
    {
      id: 'general',
      title: 'أسئلة عامة عن البرمجة',
      questions: [
        
     { id: 'q1', question: 'كم من الوقت أحتاج لتعلم البرمجة؟', answer: 'يعتمد على المجال والوقت المخصص للتعلم. بشكل عام من 3 إلى 6 أشهر للتعلم الأساسي.' },
  { id: 'q2', question: 'هل أحتاج شهادة جامعية لأصبح مبرمجًا؟', answer: 'لا، الشهادة ليست ضرورية لكن قد تساعد في بعض الوظائف. المهارات والخبرة أهم.' },
  { id: 'q3', question: 'ما هي أفضل لغة برمجة للمبتدئين؟', answer: 'Python سهلة ومناسبة للمبتدئين، لكن JavaScript مهمة لتطوير الويب.' },
  { id: 'q4', question: 'هل البرمجة صعبة؟', answer: 'تحتاج صبر وممارسة، لكنها تصبح أسهل مع الوقت.' },
  { id: 'q5', question: 'كيف أبدأ تعلم البرمجة؟', answer: 'ابدأ بتعلم المفاهيم الأساسية مثل المتغيرات، الحلقات، والشروط، ثم مارس بكتابة كود بسيط.' },
  { id: 'q6', question: 'هل أحتاج جهاز كمبيوتر قوي للبرمجة؟', answer: 'ليس بالضرورة، كمبيوتر متوسط يمكنه تشغيل معظم أدوات البرمجة.' },
  { id: 'q7', question: 'ما هي أفضل المصادر لتعلم البرمجة؟', answer: 'مواقع مثل freeCodeCamp, Codecademy, Coursera، وقنوات يوتيوب متخصصة.' },
  { id: 'q8', question: 'كيف أحسن مهاراتي في البرمجة؟', answer: 'مارس مشاريع واقعية، اقرأ كود الآخرين، وشارك في مسابقات أو مشاريع مفتوحة المصدر.' },
  { id: 'q9', question: 'ما الفرق بين Frontend و Backend؟', answer: 'Frontend هو الجزء الذي يراه المستخدم، Backend هو الخادم والبرمجة التي تدير البيانات.' },
  { id: 'q10', question: 'هل يمكنني تعلم البرمجة بدون خلفية تقنية؟', answer: 'نعم، مع المثابرة والتعلم المنتظم يمكنك ذلك.' },
  { id: 'q11', question: 'هل تعلم البرمجة وحده يكفي للحصول على وظيفة؟', answer: 'غالبًا تحتاج إلى مهارات إضافية مثل العمل الجماعي، وأساسيات الكمبيوتر.' },
  { id: 'q12', question: 'كيف أتعامل مع الأخطاء في الكود؟', answer: 'اقرأ الرسائل، ابحث عنها في الإنترنت، واستخدم أدوات التصحيح.' },
  { id: 'q13', question: 'ما هي أفضل لغة برمجة لتطوير تطبيقات الهاتف؟', answer: 'Swift لـ iOS و Kotlin لـ Android، أو Flutter لتطوير متعدد المنصات.' },
  { id: 'q14', question: 'هل يمكن تعلم البرمجة دون مدرس؟', answer: 'نعم، الانترنت مليء بالمصادر المجانية والتفاعلية.' },
  { id: 'q15', question: 'ما هو Git ولماذا أحتاجه؟', answer: 'Git أداة لإدارة نسخ الكود ومشاركته، مهم جدًا للعمل الجماعي.' },
  { id: 'q16', question: 'كيف أختار مشروعًا للتعلم؟', answer: 'اختر مشاريع بسيطة تلبي اهتمامك وابدأ بتطبيقها تدريجيًا.' },
  { id: 'q17', question: 'هل أحتاج أن أكون جيدًا في الرياضيات لأتعلم البرمجة؟', answer: 'ليست ضرورية في معظم مجالات البرمجة، لكن قد تساعد في مجالات معينة مثل AI.' },
  { id: 'q18', question: 'ما الفرق بين لغة البرمجة ولغة البرمجة النصية؟', answer: 'اللغات النصية مثل JavaScript تفسر بشكل مباشر، أما لغات البرمجة الأخرى قد تحتاج للترجمة.' },
  { id: 'q19', question: 'كيف أتعلم العمل مع قواعد البيانات؟', answer: 'ابدأ بتعلم SQL وفهم كيفية تخزين واسترجاع البيانات.' },
  { id: 'q20', question: 'هل يجب علي تعلم أكثر من لغة برمجة؟', answer: 'من الأفضل التركيز على واحدة في البداية، ثم تعلم أخرى حسب الحاجة.' },
  { id: 'q21', question: 'ما هي البرمجة الشيئية (OOP)؟', answer: 'هي طريقة لتنظيم الكود باستخدام الكائنات التي تجمع البيانات والوظائف.' },
  { id: 'q22', question: 'هل البرمجة تستفيد من العمل الجماعي؟', answer: 'نعم، العمل الجماعي يزيد من الإنتاجية ويوفر تعلم مستمر.' },
  { id: 'q23', question: 'ما هو الفرق بين الويب الثابت والويب الديناميكي؟', answer: 'الويب الثابت يعرض محتوى ثابت، والديناميكي يتفاعل مع المستخدم ويغير المحتوى.' },
  { id: 'q24', question: 'كيف أتعلم التعامل مع API؟', answer: 'تعلم أساسيات HTTP ثم جرب استدعاء APIs باستخدام أدوات مثل Postman.' },
  { id: 'q25', question: 'هل يجب تعلم الخوارزميات؟', answer: 'نعم، لفهم كيفية حل المشكلات بفعالية وتحسين الأداء.' },
  { id: 'q26', question: 'كيف أحصل على وظيفة في البرمجة؟', answer: 'بناء Portfolio قوي، تعلم مهارات مطلوبة، و التقديم المستمر للمؤسسات.' },
  { id: 'q27', question: 'هل يمكنني العمل عن بعد كمبرمج؟', answer: 'نعم، كثير من الوظائف البرمجية تدعم العمل عن بعد.' },
  { id: 'q28', question: 'ما هو دور ال Stack في تطوير البرمجيات؟', answer: 'مجموعة التقنيات والأدوات التي يستخدمها المطور لبناء التطبيقات.' },
  { id: 'q29', question: 'كيف أتعلم برمجة الألعاب؟', answer: 'ابدأ بتعلم لغة مثل C# مع Unity أو C++ مع Unreal Engine.' },
  { id: 'q30', question: 'هل البرمجة مناسبة للأطفال؟', answer: 'نعم، هناك لغات وأدوات تعليمية مخصصة للأطفال مثل Scratch.' },
  { id: 'q31', question: 'ما هو الفرق بين البرمجة التقليدية و البرمجة الوظيفية؟', answer: 'البرمجة الوظيفية تركز على كتابة وظائف بدون حالة متغيرة.' },
  { id: 'q32', question: 'كيف أتعلم تحسين أداء التطبيقات؟', answer: 'بفهم طرق تحسين الكود، تقليل استهلاك الموارد، واستخدام التخزين المؤقت.' },
  { id: 'q33', question: 'هل هناك أخطاء شائعة للمبتدئين؟', answer: 'نعم، مثل نسيان إغلاق الأقواس، وعدم التحقق من المدخلات.' },
  { id: 'q34', question: 'ما هي أفضل بيئة تطوير متكاملة (IDE)؟', answer: 'VSCode، IntelliJ IDEA، وPyCharm من أفضل الخيارات حسب اللغة.' },
  { id: 'q35', question: 'هل البرمجة تحتاج إبداع؟', answer: 'نعم، خاصة في حل المشكلات وتصميم واجهات مستخدم.' },
  { id: 'q36', question: 'كيف أتعلم قراءة الكود المكتوب من قبل الآخرين؟', answer: 'ابدأ بقراءة مشاريع صغيرة، استخدم التعليقات، واطلب شرح من مطورين خبراء.' },
  { id: 'q37', question: 'هل من الضروري معرفة اللغة الإنجليزية؟', answer: 'نعم، معظم المصادر والوثائق البرمجية باللغة الإنجليزية.' },
  { id: 'q38', question: 'كيف أتعامل مع التحديثات والتغييرات في لغات البرمجة؟', answer: 'تابع الأخبار الرسمية، اقرأ التحديثات، وجرب الميزات الجديدة تدريجيًا.' },
  { id: 'q39', question: 'هل يمكنني تعلم البرمجة بشكل ذاتي؟', answer: 'نعم، مع توفر المصادر الكثيرة، الممارسة هي مفتاح النجاح.' },
  { id: 'q40', question: 'كيف أحافظ على دافعيتي لتعلم البرمجة؟', answer: 'حدد أهداف واضحة، شارك في مجتمع، واحتفل بالنجاحات الصغيرة.' 
        },
      ]
    }
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6" dir="rtl">
            الأسئلة الشائعة
          </h1>
          <p className="text-slate-300 text-lg text-center mb-16 leading-relaxed" dir="rtl">
            إجابات شاملة على أكثر الأسئلة شيوعاً في مجالات البرمجة المختلفة
          </p>

          {/* FAQ Sections */}
          {faqSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              ref={el => (sectionRefs.current[section.id] = el)}
              className={`mb-12 transition-all duration-700 transform ${
                visibleSections[section.id]
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <h2 className="text-2xl font-bold text-white mb-8 text-center" dir="rtl">
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.questions.map((faq) => (
                  <div
                    key={faq.id}
                    className="bg-slate-800 rounded-xl shadow-xl overflow-hidden"
                  >
                    <button
                      onClick={() => toggleItem(faq.id)}
                      className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-slate-700 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-white" dir="rtl">
                        {faq.question}
                      </h3>
                      {expandedItems[faq.id] ? (
                        <ChevronDown className="text-blue-400 flex-shrink-0" size={20} />
                      ) : (
                        <ChevronRight className="text-blue-400 flex-shrink-0" size={20} />
                      )}
                    </button>

                    {expandedItems[faq.id] && (
                      <div className="px-8 pb-6 border-t border-slate-700" dir="rtl">
                        <p className="text-slate-300 leading-relaxed pt-4">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Common Mistakes */}
          <section
            id="common-mistakes"
            ref={el => (sectionRefs.current['common-mistakes'] = el)}
            className={`mb-16 transition-all duration-700 transform ${
              visibleSections['common-mistakes']
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl" dir="rtl">
              <h2 className="text-2xl font-bold text-white text-center mb-8">أخطاء شائعة يجب تجنبها</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-red-600/20 border border-red-500/30 rounded-lg p-6">
                  <h3 className="text-red-400 font-semibold mb-3">تعلم كل شيء مرة واحدة</h3>
                  <p className="text-slate-300 text-sm">
                    التشتت بين لغات وتقنيات كثيرة في نفس الوقت. ركز على إتقان أساسيات واحدة أولاً.
                  </p>
                </div>
                <div className="bg-red-600/20 border border-red-500/30 rounded-lg p-6">
                  <h3 className="text-red-400 font-semibold mb-3">تجاهل الأساسيات</h3>
                  <p className="text-slate-300 text-sm">
                    الانتقال للتقنيات المتقدمة بدون فهم الأساسيات جيداً. أساسيات قوية = مستقبل أفضل.
                  </p>
                </div>
                <div className="bg-red-600/20 border border-red-500/30 rounded-lg p-6">
                  <h3 className="text-red-400 font-semibold mb-3">عدم ممارسة البرمجة</h3>
                  <p className="text-slate-300 text-sm">
                    التعلم النظري فقط بدون تطبيق عملي. البرمجة مهارة عملية تحتاج ممارسة يومية.
                  </p>
                </div>
                <div className="bg-red-600/20 border border-red-500/30 rounded-lg p-6">
                  <h3 className="text-red-400 font-semibold mb-3">الخوف من الأخطاء</h3>
                  <p className="text-slate-300 text-sm">
                    تجنب تجربة أشياء جديدة خوفاً من الأخطاء. الأخطاء جزء طبيعي من التعلم والتطوير.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Suggest Question */}
          <section
            id="suggest-question"
            ref={el => (sectionRefs.current['suggest-question'] = el)}
            className={`transition-all duration-700 transform ${
              visibleSections['suggest-question']
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-xl text-center" dir="rtl">
              <h2 className="text-2xl font-bold text-white mb-4">لديك سؤال آخر؟</h2>
              <p className="text-white mb-6">
                لم تجد إجابة لسؤالك؟ اقترحه علينا وسنضيفه للقائمة
              </p>
              <Link
                to="/contact"
                className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                اقتراح سؤال جديد
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
