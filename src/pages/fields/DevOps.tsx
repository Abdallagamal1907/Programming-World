import React from 'react';
import { Link } from 'react-router-dom';

const DevOps: React.FC = () => {
  const experts = [
    {
      name: 'Kelsey Hightower',
      title: 'Kubernetes & Cloud Native Expert',
      description: 'خبير في Kubernetes و Cloud Native technologies، يعمل في Google ويقدم محتوى ممتاز.',
      link: 'https://github.com/kelseyhightower'
    },
    {
      name: 'Martin Fowler',
      title: 'Software Architecture & DevOps',
      description: 'خبير في Software Architecture و Continuous Integration، له مساهمات كبيرة في DevOps.',
      link: 'https://github.com/MartinFowler'
    },
    {
      name: 'Jez Humble',
      title: 'Continuous Delivery Expert',
      description: 'مؤلف كتاب Continuous Delivery وخبير في DevOps practices و Lean software development.',
      link: 'https://github.com/jezhumble'
    },
    {
      name: 'أحمد الديفأوبس',
      title: 'مهندس DevOps عربي',
      description: 'متخصص عربي في DevOps و Cloud Infrastructure، يقدم محتوى تعليمي باللغة العربية.',
      link: '#'
    },
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              DevOps & Cloud
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              DevOps هو دمج التطوير والعمليات لتسريع تسليم البرمجيات بجودة عالية. 
              يركز على الأتمتة والتعاون والمراقبة المستمرة.
            </p>
          </div>

          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">ما هو DevOps؟</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    DevOps Engineer يجسر الفجوة بين فرق Development و Operations. يركز على أتمتة عمليات 
                    الـ Deployment والـ Testing والـ Monitoring لضمان تسليم سريع وموثوق للبرمجيات.
                  </p>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    يستخدم Cloud Platforms مثل AWS و Azure، وأدوات CI/CD للنشر المستمر، 
                    و Containerization مع Docker لضمان عمل التطبيقات في أي بيئة.
                  </p>
                </div>
                <div>
                  <img
                    src="https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg"
                    alt="DevOps"
                    className="rounded-xl shadow-xl w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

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
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك في DevOps</h2>
              <p className="text-white mb-6" dir="rtl">
                احصل على مسار تعلم مفصل لإتقان أدوات وممارسات DevOps والحوسبة السحابية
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

export default DevOps;