import React from 'react';
import { Link } from 'react-router-dom';

const CyberSecurity: React.FC = () => {
  const subfields = [
    { name: 'Ethical Hacking', description: 'اختبار أمان الأنظمة للعثور على الثغرات' },
    { name: 'Network Security', description: 'حماية الشبكات من الهجمات والتسلل' },
    { name: 'Application Security', description: 'تأمين التطبيقات من الثغرات البرمجية' },
    { name: 'Digital Forensics', description: 'تحليل الأدلة الرقمية والتحقيق في الجرائم الإلكترونية' },
    { name: 'Incident Response', description: 'التعامل مع الحوادث الأمنية وإدارة الأزمات' },
    { name: 'Compliance & Risk Management', description: 'إدارة المخاطر والامتثال للمعايير الأمنية' },
  ];

  const technologies = [
    { name: 'Linux', description: 'نظام التشغيل الأساسي للأمان' },
    { name: 'Python', description: 'لكتابة scripts أمنية وأتمتة المهام' },
    { name: 'Wireshark', description: 'تحليل حركة مرور الشبكة' },
    { name: 'Metasploit', description: 'إطار عمل لاختبار الاختراق' },
    { name: 'Burp Suite', description: 'اختبار أمان تطبيقات الويب' },
    { name: 'Nmap', description: 'مسح الشبكات واكتشاف الخدمات' },
  ];

  const experts = [
    {
      name: 'Kevin Mitnick',
      title: 'Security Consultant & Author',
      description: 'هاكر أصبح خبير أمان، مؤلف كتب مشهورة في Cyber Security وConsultant لشركات كبيرة.',
      link: 'https://en.wikipedia.org/wiki/Kevin_Mitnick'
    },
    {
      name: 'Kali Linux Team',
      title: 'Penetration Testing Distribution',
      description: 'فريق تطوير توزيعة Kali Linux الشهيرة في Penetration Testing و Security Research.',
      link: 'https://www.kali.org/'
    },
    {
      name: 'Troy Hunt',
      title: 'Security Researcher',
      description: 'خبير أمان ومؤسس موقع Have I Been Pwned، يقدم محتوى تعليمي ممتاز في Web Security.',
      link: 'https://github.com/troyhunt'
    },
    {
      name: 'محمد الأمين',
      title: 'خبير أمان عربي',
      description: 'متخصص عربي في Cyber Security و Ethical Hacking، يقدم محتوى تعليمي باللغة العربية.',
      link: '#'
    },
  ];

  const careers = [
    'Security Analyst',
    'Penetration Tester',
    'Security Engineer',
    'Incident Response Specialist',
    'Security Consultant',
    'Forensics Investigator',
    'Compliance Officer',
    'Chief Information Security Officer (CISO)',
  ];

  return (
    <div className="min-h-screen py-16 animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Cyber Security
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed" dir="rtl">
              الأمن السيبراني هو حماية الأنظمة والشبكات والبيانات من الهجمات الرقمية والتهديدات الإلكترونية. 
              مجال حيوي ومطلوب بشدة في عصر التكنولوجيا.
            </p>
          </div>

          {/* Overview */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">نظرة عامة على المجال</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4" dir="rtl">
                    Cyber Security Specialist يحمي المؤسسات من التهديدات الرقمية مثل Malware و Phishing 
                    و Data Breaches. يتطلب فهماً عميقاً لكيفية عمل الأنظمة وطرق مهاجمتها وحمايتها.
                  </p>
                  <p className="text-slate-300 leading-relaxed" dir="rtl">
                    المجال يشمل Penetration Testing لاختبار الأنظمة، Digital Forensics للتحقيق في الحوادث، 
                    و Security Architecture لتصميم أنظمة آمنة من البداية.
                  </p>
                </div>
                <div>
                  <img
                    src="https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg"
                    alt="Cyber Security"
                    className="rounded-xl shadow-xl w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Subfields */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">تخصصات الأمن السيبراني</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            <h2 className="text-3xl font-bold text-white text-center mb-12">الأدوات والتقنيات</h2>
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

          {/* Skills Required */}
          <section className="mb-16">
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">المهارات المطلوبة</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-4">التقنية</h3>
                  <ul className="space-y-2 text-slate-300" dir="rtl">
                    <li>• فهم أنظمة التشغيل وخاصة Linux</li>
                    <li>• معرفة بـ Network Protocols و TCP/IP</li>
                    <li>• Programming بـ Python أو Bash scripting</li>
                    <li>• فهم Cryptography و Encryption</li>
                    <li>• معرفة بـ Web Technologies و OWASP Top 10</li>
                    <li>• أساسيات Cloud Security</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-4">الشخصية</h3>
                  <ul className="space-y-2 text-slate-300" dir="rtl">
                    <li>• التفكير مثل المهاجم والمدافع</li>
                    <li>• الدقة والاهتمام بالتفاصيل</li>
                    <li>• القدرة على العمل تحت الضغط</li>
                    <li>• حب الاستطلاع والبحث المستمر</li>
                    <li>• الأخلاق المهنية والمسؤولية</li>
                    <li>• التعلم المستمر ومتابعة التهديدات الجديدة</li>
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

          {/* Learning Path CTA */}
          <section>
            <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-8 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك في الأمن السيبراني</h2>
              <p className="text-white mb-6" dir="rtl">
                احصل على مسار تعلم مفصل لإتقان مهارات الحماية والأمان الرقمي
              </p>
              <Link
                to="/learning-paths"
                className="px-8 py-3 bg-white text-red-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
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

export default CyberSecurity;