import React from 'react';
import { Link } from 'react-router-dom';

const Blockchain: React.FC = () => {
  const concepts = [
    { name: 'Blockchain Technology', description: 'التقنية الأساسية للعملات المشفرة' },
    { name: 'Smart Contracts', description: 'عقود ذكية تنفذ تلقائياً' },
    { name: 'Cryptocurrency', description: 'العملات الرقمية المشفرة' },
    { name: 'DeFi', description: 'التمويل اللامركزي' },
    { name: 'NFTs', description: 'الرموز غير القابلة للاستبدال' },
    { name: 'Web3', description: 'الجيل الجديد من الإنترنت اللامركزي' },
  ];

  const technologies = [
    { name: 'Solidity', description: 'لغة كتابة Smart Contracts على Ethereum' },
    { name: 'JavaScript/TypeScript', description: 'لتطوير DApps والواجهات' },
    { name: 'Web3.js/Ethers.js', description: 'مكتبات للتفاعل مع Blockchain' },
    { name: 'Truffle/Hardhat', description: 'إطارات تطوير Smart Contracts' },
    { name: 'MetaMask', description: 'محفظة رقمية للتفاعل مع DApps' },
    { name: 'IPFS', description: 'نظام تخزين ملفات لامركزي' },
  ];

  const experts = [
    {
      name: 'Vitalik Buterin',
      title: 'Ethereum Co-founder',
      description: 'مؤسس Ethereum والعقول المدبرة وراء Smart Contracts، رائد في مجال Blockchain.',
      link: 'https://github.com/vbuterin'
    },
    {
      name: 'Andreas Antonopoulos',
      title: 'Bitcoin & Blockchain Educator',
      description: 'خبير في Bitcoin و Blockchain، مؤلف كتب مشهورة ومعلم متميز في المجال.',
      link: 'https://github.com/aantonop'
    },
    {
      name: 'Patrick Collins',
      title: 'Smart Contract Developer',
      description: 'مطور Smart Contracts ومعلم، يقدم دورات شاملة في Solidity و DeFi Development.',
      link: 'https://github.com/PatrickAlphaC'
    },
    {
      name: 'محمد البلوكتشين',
      title: 'خبير بلوكتشين عربي',
      description: 'متخصص عربي في Blockchain و Cryptocurrency، يقدم محتوى تعليمي باللغة العربية.',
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
              Blockchain Development
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              تطوير البلوكتشين هو إنشاء تطبيقات لامركزية وعقود ذكية. تقنية ثورية تعيد تشكيل 
              المالية والتجارة والعديد من الصناعات.
            </p>
          </div>

          {/* Overview */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">فهم البلوكتشين</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    Blockchain هو قاعدة بيانات موزعة تحفظ سجلات المعاملات بطريقة آمنة وشفافة. 
                    كل Block يحتوي على معاملات مشفرة ومرتبط بالـ Block السابق، مما يجعل التلاعب صعباً جداً.
                  </p>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    Smart Contracts هي برامج تعمل على Blockchain وتنفذ الاتفاقيات تلقائياً بدون وسطاء. 
                    تمكن من إنشاء DApps (Decentralized Applications) مع شفافية كاملة.
                  </p>
                </div>
                <div>
                  <img
                    src="https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg"
                    alt="Blockchain"
                    className="rounded-xl shadow-xl w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Core Concepts */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">المفاهيم الأساسية</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {concepts.map((concept, index) => (
                <div
                  key={concept.name}
                  className="bg-slate-800 rounded-xl p-6 shadow-xl hover:bg-slate-700 transition-colors"
                >
                  <h3 className="text-xl font-bold text-white mb-3">{concept.name}</h3>
                  <p className="text-slate-300" dir="rtl">{concept.description}</p>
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

          {/* Use Cases */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">حالات الاستخدام</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">DeFi Applications</h3>
                    <p className="text-slate-300 text-sm" dir="rtl">
                      تطبيقات التمويل اللامركزي مثل Lending و Trading و Yield Farming.
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">NFT Marketplaces</h3>
                    <p className="text-slate-300 text-sm" dir="rtl">
                      أسواق لتداول الرموز غير القابلة للاستبدال والأعمال الفنية الرقمية.
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">Supply Chain</h3>
                    <p className="text-slate-300 text-sm" dir="rtl">
                      تتبع المنتجات من المصدر للمستهلك بشفافية كاملة.
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">Digital Identity</h3>
                    <p className="text-slate-300 text-sm" dir="rtl">
                      أنظمة هوية رقمية آمنة ولامركزية.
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
            <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك في البلوكتشين</h2>
              <p className="text-white mb-6" dir="rtl">
                احصل على مسار تعلم مفصل لإتقان تطوير التطبيقات اللامركزية والعقود الذكية
              </p>
              <Link
                to="/learning-paths"
                className="px-8 py-3 bg-white text-yellow-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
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

export default Blockchain;