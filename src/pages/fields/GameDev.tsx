import React from 'react';
import { Link } from 'react-router-dom';

const GameDev: React.FC = () => {
  const gameTypes = [
    { name: '2D Games', description: 'ألعاب ثنائية الأبعاد مثل Platformers و Puzzle Games' },
    { name: '3D Games', description: 'ألعاب ثلاثية الأبعاد معقدة مع عوالم واسعة' },
    { name: 'Mobile Games', description: 'ألعاب الهواتف الذكية والأجهزة اللوحية' },
    { name: 'Indie Games', description: 'ألعاب مستقلة صغيرة ومبتكرة' },
    { name: 'AAA Games', description: 'ألعاب ضخمة بميزانيات كبيرة وفرق تطوير واسعة' },
    { name: 'VR/AR Games', description: 'ألعاب الواقع الافتراضي والمعزز' },
  ];

  const gameEngines = [
    { name: 'Unity', description: 'محرك ألعاب شامل للمبتدئين والمحترفين' },
    { name: 'Unreal Engine', description: 'محرك Epic Games للألعاب عالية الجودة' },
    { name: 'Godot', description: 'محرك مجاني ومفتوح المصدر' },
    { name: 'GameMaker Studio', description: 'مثالي للألعاب ثنائية الأبعاد' },
    { name: 'Construct 3', description: 'لتطوير الألعاب بدون برمجة معقدة' },
    { name: 'Custom Engines', description: 'بناء محرك ألعاب مخصص' },
  ];

  const experts = [
    {
      name: 'Brackeys',
      title: 'Unity Game Development',
      description: 'قناة YouTube شهيرة قدمت أفضل المحتوى التعليمي لتطوير الألعاب باستخدام Unity.',
      link: 'https://www.youtube.com/c/Brackeys'
    },
    {
      name: 'Tim Sweeney',
      title: 'Epic Games CEO & Founder',
      description: 'مؤسس Epic Games ومطور Unreal Engine، رائد في مجال تكنولوجيا الألعاب والـ Metaverse.',
      link: 'https://en.wikipedia.org/wiki/Tim_Sweeney'
    },
    {
      name: 'Jonathan Blow',
      title: 'Independent Game Developer',
      description: 'مطور ألعاب مستقل مشهور بألعاب Braid و The Witness، فيلسوف تصميم الألعاب.',
      link: 'https://en.wikipedia.org/wiki/Jonathan_Blow'
    },
    {
      name: 'أحمد الألعاب',
      title: 'مطور ألعاب عربي',
      description: 'مطور عربي متخصص في Game Development، يقدم محتوى تعليمي باللغة العربية.',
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
              Game Development
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              تطوير الألعاب هو فن وعلم إنشاء تجارب تفاعلية ممتعة. يجمع بين البرمجة والفن والتصميم والموسيقى 
              لخلق عوالم افتراضية مذهلة.
            </p>
          </div>

          {/* Overview */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">نظرة عامة على المجال</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    Game Developer يقوم بتصميم وبرمجة الألعاب من الفكرة إلى المنتج النهائي. يشمل ذلك 
                    Game Logic و Physics و Graphics و Audio و User Interface.
                  </p>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    المجال يتطلب إبداعاً في تصميم Gameplay ومهارات تقنية في البرمجة. 
                    كما يحتاج فهماً لـ Game Design Principles و Player Psychology.
                  </p>
                </div>
                <div>
                  <img
                    src="https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg"
                    alt="Game Development"
                    className="rounded-xl shadow-xl w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Game Types */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">أنواع الألعاب</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gameTypes.map((type, index) => (
                <div
                  key={type.name}
                  className="bg-slate-800 rounded-xl p-6 shadow-xl hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-xl font-bold text-white mb-3">{type.name}</h3>
                  <p className="text-slate-300" dir="rtl">{type.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Game Engines */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">محركات الألعاب</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gameEngines.map((engine, index) => (
                <div
                  key={engine.name}
                  className="bg-slate-800 rounded-xl p-6 shadow-xl hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-xl font-bold text-white mb-3">{engine.name}</h3>
                  <p className="text-slate-300" dir="rtl">{engine.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills Required */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">المهارات المطلوبة</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-4">البرمجة</h3>
                  <ul className="space-y-2 text-slate-300 text-sm" dir="rtl">
                    <li>• C# للـ Unity</li>
                    <li>• C++ للأداء العالي</li>
                    <li>• JavaScript للألعاب البسيطة</li>
                    <li>• Python للـ Prototyping</li>
                    <li>• Shader Programming</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-4">التصميم</h3>
                  <ul className="space-y-2 text-slate-300 text-sm" dir="rtl">
                    <li>• Game Design Principles</li>
                    <li>• Level Design</li>
                    <li>• UI/UX للألعاب</li>
                    <li>• Player Psychology</li>
                    <li>• Storytelling</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-4">الفن والصوت</h3>
                  <ul className="space-y-2 text-slate-300 text-sm" dir="rtl">
                    <li>• 2D/3D Art أساسيات</li>
                    <li>• Animation</li>
                    <li>• Sound Design</li>
                    <li>• Music Composition</li>
                    <li>• Visual Effects</li>
                  </ul>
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
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك في تطوير الألعاب</h2>
              <p className="text-white mb-6" dir="rtl">
                احصل على مسار تعلم مفصل لإتقان تطوير الألعاب وإنشاء تجارب تفاعلية مذهلة
              </p>
              <Link
                to="/learning-paths"
                className="px-8 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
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

export default GameDev;