import React from 'react';
import { Link } from 'react-router-dom';

const Backend: React.FC = () => {
  const technologies = [
    { name: 'Node.js', description: 'تشغيل JavaScript على الخادم' },
    { name: 'Python (Django/Flask)', description: 'إطارات عمل قوية للتطوير السريع' },
    { name: 'Java (Spring)', description: 'منصة قوية للتطبيقات الكبيرة' },
    { name: 'C# (.NET)', description: 'تقنيات Microsoft للتطوير' },
    { name: 'PHP', description: 'لغة شائعة لتطوير المواقع' },
    { name: 'Go', description: 'لغة حديثة سريعة وفعالة' },
  ];

  const databases = [
    'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Oracle', 'Microsoft SQL Server'
  ];

  const experts = [
    {
      name: 'Maximilian Schwarzmüller',
      title: 'Full-Stack Developer & Instructor',
      description: 'مطور ومعلم متخصص في Node.js و Backend Development، يقدم دورات شاملة في تطوير الخوادم.',
      link: 'https://github.com/maxschwarzmueller'
    },
    {
      name: 'Traversy Media',
      title: 'Web Development Education',
      description: 'قناة تعليمية رائدة تقدم محتوى عالي الجودة في Backend Development وتقنيات الخادم.',
      link: 'https://github.com/bradtraversy'
    },
    {
      name: 'Hussein Nasser',
      title: 'Backend Engineering Expert',
      description: 'مهندس عربي متخصص في Backend Systems و Database Engineering، يقدم محتوى تقني متقدم.',
      link: 'https://github.com/hnasr'
    },
    {
      name: 'محمد الحمادي',
      title: 'مطور Backend عربي',
      description: 'متخصص في Node.js و Database Design، يقدم محتوى تعليمي باللغة العربية للمطورين العرب.',
      link: '#'
    },
  ];

  const projects = [
    'RESTful API for E-commerce',
    'Authentication System with JWT',
    'Real-time Chat Application',
    'File Upload and Storage System',
    'Payment Processing Integration',
    'Social Media Backend API',
  ];

  const careers = [
    'Backend Developer',
    'API Developer',
    'Database Administrator',
    'DevOps Engineer',
    'System Architect',
    'Cloud Engineer',
    'Full-Stack Developer',
    'Software Engineer',
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Backend Development
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              تطوير الخوادم (Backend Development) هو العمود الفقري لأي تطبيق أو موقع ويب. 
              يتعامل مع قواعد البيانات، الأمان، APIs، والمنطق الأساسي للتطبيق.
            </p>
          </div>

          {/* Overview */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">ما هو Backend Development؟</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    Backend Developer يعمل على الجزء غير المرئي من التطبيق - الخادم، قاعدة البيانات، 
                    و Server-side Logic. يضمن أن التطبيق يعمل بكفاءة، أمان، وسرعة.
                  </p>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    يشمل العمل تطوير APIs للتواصل بين Frontend و Backend، إدارة قواعد البيانات، 
                    تنفيذ Authentication والأمان، وضمان Scalability للتطبيق.
                  </p>
                </div>
                <div>
                  <img
                    src="https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg"
                    alt="Backend Development"
                    className="rounded-xl shadow-xl w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Technologies */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">التقنيات والأدوات</h2>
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

          {/* Databases */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">قواعد البيانات المستخدمة</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {databases.map((db) => (
                  <div key={db} className="bg-slate-700 rounded-lg p-4 text-center">
                    <span className="text-white font-medium">{db}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Key Skills */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">المهارات المطلوبة</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-4">التقنية</h3>
                  <ul className="space-y-2 text-slate-300" dir="rtl">
                    <li>• إتقان لغة برمجة واحدة على الأقل (Node.js, Python, Java)</li>
                    <li>• فهم قواعد البيانات وكيفية تصميمها</li>
                    <li>• معرفة بـ RESTful APIs و GraphQL</li>
                    <li>• فهم مبادئ Security و Authentication</li>
                    <li>• معرفة بـ Version Control مثل Git</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-4">الشخصية</h3>
                  <ul className="space-y-2 text-slate-300" dir="rtl">
                    <li>• القدرة على حل المشاكل المعقدة</li>
                    <li>• التفكير المنطقي والتحليلي</li>
                    <li>• الدقة في التعامل مع البيانات</li>
                    <li>• القدرة على العمل مع فرق متعددة</li>
                    <li>• التعلم المستمر ومواكبة التطورات</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">مشاريع للتطبيق</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((project) => (
                  <div key={project} className="bg-slate-700 rounded-lg p-4">
                    <span className="text-slate-300">{project}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Career Paths */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">المسارات الوظيفية</h2>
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
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك في Backend Development</h2>
              <p className="text-white mb-6" dir="rtl">
                احصل على خطة تعلم مفصلة وتوجيه شخصي لإتقان تطوير الخوادم والأنظمة الخلفية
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

export default Backend;