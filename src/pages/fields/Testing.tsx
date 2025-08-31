import React from 'react';
import { Link } from 'react-router-dom';

const Testing: React.FC = () => {
  const experts = [
    {
      name: 'Kent C. Dodds',
      title: 'Testing Expert & Educator',
      description: 'خبير في Testing practices ومؤسس Testing Library، يقدم أفضل المصادر لتعلم Testing.',
      link: 'https://github.com/kentcdodds'
    },
    {
      name: 'Martin Fowler',
      title: 'Software Testing Pioneer',
      description: 'رائد في Test-Driven Development و Software Architecture، له مساهمات كبيرة في Testing.',
      link: 'https://github.com/MartinFowler'
    },
    {
      name: 'Lisa Crispin',
      title: 'Agile Testing Expert',
      description: 'خبيرة في Agile Testing و Test Automation، مؤلفة كتب مهمة في مجال Software Testing.',
      link: 'https://lisacrispin.com/'
    },
    {
      name: 'محمد الاختبار',
      title: 'مهندس اختبار عربي',
      description: 'متخصص عربي في Software Testing و Quality Assurance، يقدم محتوى تعليمي باللغة العربية.',
      link: '#'
    },
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Software Testing
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              اختبار البرمجيات هو عملية التحقق من أن التطبيق يعمل كما هو متوقع وخالي من الأخطاء. 
              مجال حيوي لضمان جودة المنتجات التقنية.
            </p>
          </div>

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

          <section>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك في اختبار البرمجيات</h2>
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

export default Testing;