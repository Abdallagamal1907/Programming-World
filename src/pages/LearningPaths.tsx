import React from 'react';

const LearningPaths: React.FC = () => {
  const learningPaths = [
    {
      field: 'Frontend Development',
      path: '/fields/frontend',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
      levels: [
        {
          level: 'مبتدئ',
          duration: '3-4 أشهر',
          skills: ['HTML أساسيات', 'CSS و Styling', 'JavaScript أساسيات', 'Git أساسيات'],
          projects: ['صفحة شخصية', 'صفحة هبوط بسيطة', 'آلة حاسبة'],
        },
        {
          level: 'متوسط',
          duration: '4-6 أشهر',
          skills: ['React أو Vue', 'State Management', 'API Integration', 'Responsive Design'],
          projects: ['To-Do App', 'Weather App', 'E-commerce Frontend'],
        },
        {
          level: 'متقدم',
          duration: '6+ أشهر',
          skills: ['Advanced React', 'Testing', 'Performance Optimization', 'TypeScript'],
          projects: ['Social Media Platform', 'Complex Dashboard', 'Progressive Web App'],
        },
      ],
    },
    {
      field: 'Backend Development',
      path: '/fields/backend',
      image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg',
      levels: [
        {
          level: 'مبتدئ',
          duration: '3-4 أشهر',
          skills: ['Programming Language اختيار', 'Database أساسيات', 'HTTP و REST APIs', 'Git'],
          projects: ['Simple REST API', 'Basic CRUD Operations', 'User Registration'],
        },
        {
          level: 'متوسط',
          duration: '4-6 أشهر',
          skills: ['Advanced Database Design', 'Authentication', 'API Security', 'Testing'],
          projects: ['E-commerce API', 'Blog Backend', 'File Upload System'],
        },
        {
          level: 'متقدم',
          duration: '6+ أشهر',
          skills: ['Microservices', 'Cloud Deployment', 'Performance Optimization', 'DevOps'],
          projects: ['Scalable API System', 'Real-time Applications', 'Distributed Systems'],
        },
      ],
    },
    {
      field: 'Artificial Intelligence',
      path: '/fields/ai',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
      levels: [
        {
          level: 'مبتدئ',
          duration: '4-6 أشهر',
          skills: ['Python أساسيات', 'Mathematics للـ AI', 'Data Analysis', 'Machine Learning مقدمة'],
          projects: ['Data Visualization', 'Simple Prediction Model', 'Image Classification'],
        },
        {
          level: 'متوسط',
          duration: '6-8 أشهر',
          skills: ['Deep Learning', 'Neural Networks', 'Computer Vision', 'NLP أساسيات'],
          projects: ['Chatbot', 'Object Detection', 'Sentiment Analysis'],
        },
        {
          level: 'متقدم',
          duration: '8+ أشهر',
          skills: ['Advanced Deep Learning', 'Model Deployment', 'AI Ethics', 'Research'],
          projects: ['Custom AI Models', 'Production AI Systems', 'Research Projects'],
        },
      ],
    },
  ];

  const resources = [
    { name: 'YouTube', description: 'فيديوهات تعليمية مجانية' },
    { name: 'Coursera', description: 'دورات أكاديمية معتمدة' },
    { name: 'Udemy', description: 'دورات عملية ومشاريع' },
    { name: 'freeCodeCamp', description: 'منهج مجاني شامل' },
    { name: 'Codecademy', description: 'تعلم تفاعلي' },
    { name: 'Documentation', description: 'المصادر الرسمية للتقنيات' },
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            مسارات التعلم
          </h1>
          <p className="text-slate-300 text-lg text-center mb-16 leading-relaxed" dir="rtl">
            خطط تعلم مفصلة لكل مجال برمجي مع جدول زمني واضح ومشاريع عملية لكل مستوى
          </p>

          {/* Learning Paths */}
          {learningPaths.map((pathData, pathIndex) => (
            <section key={pathData.field} className="mb-16">
              <div className="bg-slate-800 rounded-xl overflow-hidden shadow-xl">
                <div className="relative h-48">
                  <img
                    src={pathData.image}
                    alt={pathData.field}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent flex items-center">
                    <h2 className="text-3xl font-bold text-white ml-8">{pathData.field}</h2>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="space-y-8">
                    {pathData.levels.map((level, levelIndex) => (
                      <div
                        key={level.level}
                        className="border-l-4 border-blue-500 pl-6 relative"
                      >
                        <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">{levelIndex + 1}</span>
                        </div>
                        
                        <div className="bg-slate-700 rounded-lg p-6">
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-bold text-white">{level.level}</h3>
                            <span className="text-blue-400 font-semibold">{level.duration}</span>
                          </div>
                          
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-white font-semibold mb-3">المهارات المطلوبة:</h4>
                              <ul className="space-y-1" dir="rtl">
                                {level.skills.map((skill) => (
                                  <li key={skill} className="text-slate-300 text-sm">
                                    • {skill}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-white font-semibold mb-3">مشاريع عملية:</h4>
                              <ul className="space-y-1" dir="rtl">
                                {level.projects.map((project) => (
                                  <li key={project} className="text-slate-300 text-sm">
                                    • {project}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}

          {/* Learning Resources */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">مصادر التعلم الموصى بها</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((resource) => (
                <div
                  key={resource.name}
                  className="bg-slate-800 rounded-xl p-6 shadow-xl hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-lg font-bold text-white mb-3">{resource.name}</h3>
                  <p className="text-slate-300" dir="rtl">{resource.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Tips */}
          <section>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white text-center mb-6">نصائح مهمة للنجاح</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/10 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">الممارسة اليومية</h3>
                  <p className="text-white/90 text-sm" dir="rtl">
                    خصص ساعة واحدة على الأقل يومياً للبرمجة والتطبيق العملي
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">بناء Portfolio</h3>
                  <p className="text-white/90 text-sm" dir="rtl">
                    اجمع مشاريعك في Portfolio يعكس مهاراتك وتطورك
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">الانضمام للمجتمع</h3>
                  <p className="text-white/90 text-sm" dir="rtl">
                    شارك في مجتمعات المطورين للحصول على الدعم والتعلم من الخبرات
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-2">التعلم المستمر</h3>
                  <p className="text-white/90 text-sm" dir="rtl">
                    التكنولوجيا تتطور باستمرار، كن مستعداً لتعلم تقنيات جديدة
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

export default LearningPaths;