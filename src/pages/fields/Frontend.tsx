import React from 'react';
import { Link } from 'react-router-dom';

const Frontend: React.FC = () => {
  const technologies = [
    { name: 'HTML', description: 'هيكل صفحات الويب' },
    { name: 'CSS', description: 'تصميم وتنسيق الصفحات' },
    { name: 'JavaScript', description: 'التفاعل والحركة' },
    { name: 'React', description: 'مكتبة لبناء واجهات المستخدم' },
    { name: 'Vue.js', description: 'إطار عمل تدريجي' },
    { name: 'Angular', description: 'إطار عمل شامل' },
  ];

  const tools = [
    'VS Code', 'Chrome DevTools', 'Figma', 'Adobe XD', 'Sass/SCSS', 'Webpack', 'Vite', 'npm/yarn'
  ];

  const experts = [
    {
      name: 'Brad Traversy',
      title: 'YouTube Educator & Full-Stack Developer',
      description: 'مطور ومعلم مشهور على YouTube، يقدم دورات شاملة في تطوير المواقع باللغة الإنجليزية.',
      link: 'https://github.com/bradtraversy'
    },
    {
      name: 'Kevin Powell',
      title: 'CSS Expert & Educator',
      description: 'خبير CSS معروف بقدرته على تبسيط المفاهيم المعقدة وتقديم نصائح عملية للمطورين.',
      link: 'https://github.com/kevin-powell'
    },
    {
      name: 'Wes Bos',
      title: 'JavaScript & React Teacher',
      description: 'مطور كندي متخصص في JavaScript و React، يقدم دورات تفاعلية وعملية للمطورين.',
      link: 'https://github.com/wesbos'
    },
    {
      name: 'أحمد ناصر',
      title: 'محتوى عربي مفصل',
      description: 'مطور عربي يقدم محتوى تعليمي مفصل باللغة العربية في Frontend Development و React.',
      link: '#'
    },
  ];

  const projects = [
    'Personal Portfolio Website',
    'E-commerce Store Frontend',
    'Social Media Dashboard',
    'Weather App with API Integration',
    'Task Management Application',
    'Blog Platform with CMS',
  ];

  const careers = [
    'Frontend Developer',
    'React Developer',
    'Vue.js Developer',
    'Angular Developer',
    'UI Developer',
    'JavaScript Developer',
    'Mobile App Developer (React Native)',
    'Full-Stack Developer',
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Frontend Development
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              تطوير الواجهات الأمامية هو فن وعلم إنشاء الجزء المرئي من المواقع والتطبيقات الذي يتفاعل معه المستخدمون. 
              يتطلب مزيجاً من الإبداع والمهارات التقنية لإنشاء تجارب مستخدم مذهلة.
            </p>
          </div>

          {/* Overview */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">نظرة عامة على المجال</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    Frontend Developer هو المسؤول عن تطوير كل ما يراه ويتفاعل معه المستخدم في الموقع أو التطبيق. 
                    يشمل ذلك تصميم User Interface و User Experience، وضمان أن الموقع يعمل بسلاسة على جميع الأجهزة.
                  </p>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    يتطلب المجال فهماً عميقاً لـ HTML لبناء هيكل الصفحة، CSS لتصميمها وتنسيقها، 
                    و JavaScript لإضافة التفاعل والحركة. كما يتطلب معرفة بـ Frameworks الحديثة مثل React أو Vue.
                  </p>
                </div>
                <div>
                  <img
                    src="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg"
                    alt="Frontend Development"
                    className="rounded-xl shadow-xl w-full h-64 object-cover"
                  />
                </div>
              </div>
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

          {/* Tools */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">الأدوات المستخدمة</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {tools.map((tool) => (
                  <div key={tool} className="bg-slate-700 rounded-lg p-4 text-center">
                    <span className="text-white font-medium">{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Project Examples */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">أمثلة على المشاريع</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((project) => (
                  <div key={project} className="bg-slate-700 rounded-lg p-4">
                    <span className="text-slate-300">{project}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Career Opportunities */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">الفرص الوظيفية</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {careers.map((career) => (
                  <div key={career} className="bg-slate-700 rounded-lg p-4 text-center">
                    <span className="text-white font-medium">{career}</span>
                  </div>
                ))}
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

          {/* Learning Path CTA */}
          <section>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">جاهز لبدء تعلم Frontend Development؟</h2>
              <p className="text-white mb-6" dir="rtl">
                اتبع مسار التعلم المفصل واحصل على التوجيه اللازم لإتقان تطوير الواجهات الأمامية
              </p>
              <Link
                to="/learning-paths"
                className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                عرض مسار التعلم الكامل
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Frontend;