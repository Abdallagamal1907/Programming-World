import React from 'react';
import { Link } from 'react-router-dom';

const ARVR: React.FC = () => {
  const experts = [
    {
      name: 'John Carmack',
      title: 'VR Technology Pioneer',
      description: 'مطور ألعاب أسطوري ورائد في VR technology، عمل في Oculus و id Software.',
      link: 'https://github.com/id-Software'
    },
    {
      name: 'Tim Sweeney',
      title: 'Metaverse & VR Advocate',
      description: 'مؤسس Epic Games ومطور Unreal Engine، يعمل على تطوير تقنيات Metaverse و VR.',
      link: 'https://en.wikipedia.org/wiki/Tim_Sweeney'
    },
    {
      name: 'Magic Leap Team',
      title: 'AR Technology Innovators',
      description: 'فريق تطوير تقنيات Augmented Reality المتقدمة وأجهزة AR المبتكرة.',
      link: 'https://www.magicleap.com/'
    },
    {
      name: 'أحمد الواقع',
      title: 'مطور AR/VR عربي',
      description: 'متخصص عربي في AR/VR Development، يقدم محتوى تعليمي باللغة العربية.',
      link: '#'
    },
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              AR/VR Development
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              تطوير الواقع المعزز والافتراضي هو إنشاء تجارب غامرة تدمج العالم الرقمي مع الواقع. 
              مستقبل التفاعل مع التكنولوجيا.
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
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك في AR/VR</h2>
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

export default ARVR;