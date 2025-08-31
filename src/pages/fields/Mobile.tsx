import React from 'react';
import { Link } from 'react-router-dom';

const Mobile: React.FC = () => {
  const approaches = [
    { name: 'Native Development', description: 'تطوير مخصص لكل نظام تشغيل' },
    { name: 'Cross-Platform', description: 'تطبيق واحد يعمل على أنظمة متعددة' },
    { name: 'Hybrid Development', description: 'مزج بين تقنيات الويب والتطبيقات' },
    { name: 'Progressive Web Apps', description: 'تطبيقات ويب تعمل مثل التطبيقات المحلية' },
  ];

  const technologies = [
    { name: 'React Native', description: 'إطار عمل Facebook للتطوير متعدد المنصات' },
    { name: 'Flutter', description: 'إطار عمل Google بلغة Dart' },
    { name: 'Swift (iOS)', description: 'لغة Apple الرسمية لتطوير iOS' },
    { name: 'Kotlin (Android)', description: 'لغة Google المفضلة لتطوير Android' },
    { name: 'Xamarin', description: 'حل Microsoft للتطوير متعدد المنصات' },
    { name: 'Ionic', description: 'إطار عمل لتطوير Hybrid Apps' },
  ];

  const experts = [
    {
      name: 'Spencer Carli',
      title: 'React Native Expert',
      description: 'خبير في React Native ومؤسس React Native School، يقدم دورات عملية في تطوير التطبيقات.',
      link: 'https://github.com/spencercarli'
    },
    {
      name: 'Andrea Bizzotto',
      title: 'Flutter Developer',
      description: 'مطور Flutter مع خبرة واسعة، يقدم محتوى تعليمي ممتاز في تطوير تطبيقات Flutter.',
      link: 'https://github.com/bizz84'
    },
    {
      name: 'Paul Hudson',
      title: 'iOS Development Teacher',
      description: 'مؤسس Hacking with Swift، يقدم أفضل المصادر لتعلم iOS development و Swift.',
      link: 'https://github.com/twostraws'
    },
    {
      name: 'أحمد التطبيقات',
      title: 'مطور تطبيقات عربي',
      description: 'متخصص عربي في Mobile Development، يقدم دورات شاملة باللغة العربية في تطوير التطبيقات.',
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
              Mobile Development
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              تطوير التطبيقات المحمولة هو إنشاء تطبيقات تعمل على الهواتف الذكية والأجهزة اللوحية. 
              مجال سريع النمو مع فرص وظيفية ممتازة.
            </p>
          </div>

          {/* Overview */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">ما هو Mobile Development؟</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    Mobile Developer يبني تطبيقات للهواتف والأجهزة اللوحية. يتضمن تصميم User Interface مناسب 
                    للشاشات الصغيرة، وإدارة Battery Life، والتعامل مع Touch Gestures.
                  </p>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    يمكن تطوير التطبيقات بطرق مختلفة: Native Development لكل نظام منفصل، 
                    أو Cross-Platform لتطبيق واحد يعمل على أنظمة متعددة.
                  </p>
                </div>
                <div>
                  <img
                    src="https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg"
                    alt="Mobile Development"
                    className="rounded-xl shadow-xl w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Development Approaches */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">طرق التطوير</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {approaches.map((approach, index) => (
                <div
                  key={approach.name}
                  className="bg-slate-800 rounded-xl p-6 shadow-xl hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-xl font-bold text-white mb-3">{approach.name}</h3>
                  <p className="text-slate-300" dir="rtl">{approach.description}</p>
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

          {/* Key Considerations */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">اعتبارات مهمة في تطوير التطبيقات</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">User Experience</h3>
                    <p className="text-slate-300 text-sm" dir="rtl">
                      تجربة المستخدم على الهاتف مختلفة عن سطح المكتب. يجب مراعاة حجم الشاشة واللمس.
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">Performance</h3>
                    <p className="text-slate-300 text-sm" dir="rtl">
                      الهواتف لها موارد محدودة. يجب تحسين الأداء واستهلاك البطارية والذاكرة.
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">Security</h3>
                    <p className="text-slate-300 text-sm" dir="rtl">
                      حماية بيانات المستخدم وتطبيق أفضل ممارسات الأمان في التطبيقات.
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">Platform Guidelines</h3>
                    <p className="text-slate-300 text-sm" dir="rtl">
                      اتباع إرشادات Apple App Store و Google Play Store للنشر الناجح.
                    </p>
                  </div>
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
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ تطوير التطبيقات المحمولة</h2>
              <p className="text-white mb-6" dir="rtl">
                احصل على خطة تعلم مفصلة لإتقان تطوير التطبيقات للهواتف الذكية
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

export default Mobile;