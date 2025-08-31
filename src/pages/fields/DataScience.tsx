import React from 'react';
import { Link } from 'react-router-dom';

const DataScience: React.FC = () => {
  const subfields = [
    { name: 'Data Analysis', description: 'تحليل البيانات واستخراج الأنماط' },
    { name: 'Machine Learning', description: 'بناء نماذج تنبؤية ذكية' },
    { name: 'Data Visualization', description: 'تمثيل البيانات بصرياً بطريقة مفهومة' },
    { name: 'Statistical Analysis', description: 'التحليل الإحصائي المتقدم' },
    { name: 'Big Data Engineering', description: 'التعامل مع البيانات الضخمة' },
    { name: 'Business Intelligence', description: 'تحويل البيانات لرؤى تجارية' },
  ];

  const technologies = [
    { name: 'Python', description: 'اللغة الأساسية لعلم البيانات' },
    { name: 'R', description: 'لغة متخصصة في التحليل الإحصائي' },
    { name: 'SQL', description: 'للتعامل مع قواعد البيانات' },
    { name: 'Pandas', description: 'مكتبة Python لمعالجة البيانات' },
    { name: 'NumPy', description: 'حوسبة علمية وعمليات رياضية' },
    { name: 'Matplotlib/Seaborn', description: 'مكتبات التمثيل البصري' },
  ];

  const experts = [
    {
      name: 'Andrew Ng',
      title: 'AI & Machine Learning Pioneer',
      description: 'أحد أشهر الخبراء في Machine Learning، مؤسس Coursera ومقدم أفضل الدورات في المجال.',
      link: 'https://www.andrewng.org/'
    },
    {
      name: 'Hadley Wickham',
      title: 'Chief Scientist at RStudio',
      description: 'خبير في Data Science و R programming، مطور العديد من packages الشهيرة في R.',
      link: 'https://github.com/hadley'
    },
    {
      name: 'Cassie Kozyrkov',
      title: 'Google Chief Decision Scientist',
      description: 'خبيرة في Decision Intelligence و Applied AI في Google، تقدم محتوى ممتاز في Data Science.',
      link: 'https://kozyrkov.medium.com/'
    },
    {
      name: 'سارة البيانات',
      title: 'عالمة بيانات عربية',
      description: 'متخصصة عربية في Data Science و Analytics، تقدم محتوى تعليمي باللغة العربية.',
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
              Data Science
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              علم البيانات هو استخدام الطرق العلمية والخوارزميات والأنظمة لاستخراج المعرفة والرؤى من البيانات. 
              مجال يجمع بين الإحصاء والبرمجة والخبرة التجارية.
            </p>
          </div>

          {/* Overview */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">ما هو Data Science؟</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    Data Scientist يجمع البيانات من مصادر مختلفة، ينظفها ويحللها لاستخراج insights مفيدة 
                    لاتخاذ قرارات تجارية أفضل. يستخدم Statistical Methods و Machine Learning لبناء نماذج تنبؤية.
                  </p>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    يعمل على مشاكل متنوعة: التنبؤ بسلوك العملاء، تحسين العمليات، اكتشاف الاحتيال، 
                    وبناء Recommendation Systems.
                  </p>
                </div>
                <div>
                  <img
                    src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg"
                    alt="Data Science"
                    className="rounded-xl shadow-xl w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Subfields */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">مجالات علم البيانات</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

          {/* Data Science Process */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">عملية علم البيانات</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📊</span>
                  </div>
                  <h3 className="text-white font-semibold mb-2">جمع البيانات</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    جمع البيانات من مصادر مختلفة
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🧹</span>
                  </div>
                  <h3 className="text-white font-semibold mb-2">تنظيف البيانات</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    إزالة الأخطاء والبيانات الناقصة
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔍</span>
                  </div>
                  <h3 className="text-white font-semibold mb-2">التحليل</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    استخراج الأنماط والرؤى
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📈</span>
                  </div>
                  <h3 className="text-white font-semibold mb-2">التمثيل البصري</h3>
                  <p className="text-slate-300 text-sm" dir="rtl">
                    عرض النتائج بطريقة مفهومة
                  </p>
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

          {/* Learning Path CTA */}
          <section>
            <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك في علم البيانات</h2>
              <p className="text-white mb-6" dir="rtl">
                احصل على مسار تعلم مفصل لإتقان تحليل البيانات والتعلم الآلي
              </p>
              <Link
                to="/learning-paths"
                className="px-8 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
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

export default DataScience;