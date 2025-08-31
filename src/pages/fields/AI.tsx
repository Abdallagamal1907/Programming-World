import React from 'react';
import { Link } from 'react-router-dom';

const AI: React.FC = () => {
  const technologies = [
    { name: 'Python', description: 'اللغة الأساسية لتطوير AI' },
    { name: 'TensorFlow', description: 'مكتبة Google للتعلم العميق' },
    { name: 'PyTorch', description: 'إطار عمل Facebook للـ AI' },
    { name: 'Scikit-learn', description: 'مكتبة Machine Learning' },
    { name: 'OpenCV', description: 'معالجة الصور والرؤية الحاسوبية' },
    { name: 'Natural Language Processing', description: 'معالجة اللغات الطبيعية' },
  ];

  const subfields = [
    { name: 'Machine Learning', description: 'تعليم الآلة والتنبؤ بالأنماط' },
    { name: 'Deep Learning', description: 'التعلم العميق والشبكات العصبية' },
    { name: 'Computer Vision', description: 'الرؤية الحاسوبية وتحليل الصور' },
    { name: 'Natural Language Processing', description: 'معالجة وفهم اللغات الطبيعية' },
    { name: 'Robotics', description: 'الروبوتات والذكاء الاصطناعي' },
    { name: 'Data Mining', description: 'استخراج المعرفة من البيانات' },
  ];

  const experts = [
    {
      name: 'Andrew Ng',
      title: 'AI Pioneer & Stanford Professor',
      description: 'رائد في مجال الذكاء الاصطناعي ومؤسس Coursera، يقدم أفضل الدورات في Machine Learning.',
      link: 'https://www.andrewng.org/'
    },
    {
      name: 'Yann LeCun',
      title: 'Deep Learning Expert',
      description: 'رائد في Deep Learning وحائز على جائزة Turing، يعمل في Meta AI ويساهم في تطوير المجال.',
      link: 'https://github.com/ylecun'
    },
    {
      name: 'Fei-Fei Li',
      title: 'Computer Vision Expert',
      description: 'خبيرة في Computer Vision و AI Ethics، مديرة Stanford AI Lab سابقاً وتعمل على تطوير AI المسؤول.',
      link: 'https://profiles.stanford.edu/fei-fei-li'
    },
    {
      name: 'أحمد زويل التقني',
      title: 'خبير AI عربي',
      description: 'متخصص عربي في Machine Learning و Data Science، يقدم محتوى تعليمي باللغة العربية.',
      link: '#'
    },
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Artificial Intelligence
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              الذكاء الاصطناعي هو مجال يهدف لإنشاء أنظمة ذكية قادرة على التفكير والتعلم واتخاذ القرارات. 
              يعتبر من أسرع المجالات نمواً في التكنولوجيا.
            </p>
          </div>

          {/* Overview */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">نظرة عامة على المجال</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    الذكاء الاصطناعي يمكّن الكمبيوتر من تنفيذ مهام تتطلب ذكاءً بشرياً مثل التعرف على الصور، 
                    فهم اللغة، واتخاذ القرارات. يستخدم Machine Learning و Deep Learning لتحليل البيانات الضخمة.
                  </p>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    يطبق في مجالات متنوعة: الطب للتشخيص، المالية للتنبؤ، التسويق للتخصيص، 
                    والسيارات الذكية للقيادة الآمنة.
                  </p>
                </div>
                <div>
                  <img
                    src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg"
                    alt="Artificial Intelligence"
                    className="rounded-xl shadow-xl w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Subfields */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">فروع الذكاء الاصطناعي</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subfields.map((field, index) => (
                <div
                  key={field.name}
                  className="bg-slate-800 rounded-xl p-6 shadow-xl hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-xl font-bold text-white mb-3">{field.name}</h3>
                  <p className="text-slate-300" dir="rtl">{field.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technologies */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">التقنيات الأساسية</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {technologies.map((tech, index) => (
                <div
                  key={tech.name}
                  className="bg-slate-800 rounded-xl p-6 shadow-xl hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-xl font-bold text-white mb-3">{tech.name}</h3>
                  <p className="text-slate-300" dir="rtl">{tech.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">مشاريع AI للتطبيق</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-700 rounded-lg p-4">
                  <span className="text-slate-300">Image Classification System</span>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <span className="text-slate-300">Chatbot with NLP</span>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <span className="text-slate-300">Recommendation Engine</span>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <span className="text-slate-300">Sentiment Analysis Tool</span>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <span className="text-slate-300">Predictive Analytics Dashboard</span>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <span className="text-slate-300">Object Detection System</span>
                </div>
              </div>
            </div>
          </section>

          {/* Top Experts */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">خبراء المجال</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {experts.map((expert) => (
                <div key={expert.name} className="bg-slate-800 rounded-xl p-6 shadow-xl">
                  <h3 className="text-xl font-bold text-white mb-2">{expert.name}</h3>
                  <p className="text-blue-400 font-semibold mb-3">{expert.title}</p>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    {expert.description}
                  </p>
                  <a
                    href={expert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Visit Profile
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Challenges */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">التحديات الشائعة</h2>
              <div className="space-y-4" dir="rtl">
                <div className="bg-slate-700 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">فهم الرياضيات والإحصاء</h3>
                  <p className="text-slate-300 text-sm">
                    AI يتطلب فهماً جيداً للرياضيات، خاصة Linear Algebra و Statistics و Calculus.
                  </p>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">التعامل مع البيانات الضخمة</h3>
                  <p className="text-slate-300 text-sm">
                    تحتاج لتعلم كيفية تنظيف وتحليل البيانات الكبيرة باستخدام أدوات مثل Pandas و NumPy.
                  </p>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">مواكبة التطورات السريعة</h3>
                  <p className="text-slate-300 text-sm">
                    المجال يتطور بسرعة كبيرة، تحتاج للتعلم المستمر ومتابعة أحدث Research Papers والتقنيات.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Learning Path CTA */}
          <section>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك في الذكاء الاصطناعي</h2>
              <p className="text-white mb-6" dir="rtl">
                احصل على مسار تعلم مفصل وموارد شاملة لإتقان تقنيات الذكاء الاصطناعي والتعلم الآلي
              </p>
              <Link
                to="/learning-paths"
                className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                عرض مسار التعلم
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AI;