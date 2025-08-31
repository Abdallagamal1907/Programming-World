import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';

interface Field {
  name: string;
  path: string;
  description: string;
  image: string;
}

// Hook لمراقبة دخول وخروج العنصر من الشاشة، لعمل أنيميشن في كل مرة
function useInViewRepeat() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
      observer.disconnect();
    };
  }, []);

  return { ref, isVisible };
}

// كارد الحقل البرمجي مع تأثير ظهور متكرر عند السكروول
const FieldCard: React.FC<{ field: Field; index: number }> = ({ field, index }) => {
  const { ref, isVisible } = useInViewRepeat();

  return (
    <div
      ref={ref}
      className={`group bg-slate-700 rounded-xl overflow-hidden transition-all duration-700 transform ${
        isVisible
          ? 'opacity-100 translate-y-0 shadow-2xl scale-105 hover:scale-110 hover:bg-slate-600'
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={field.image}
          alt={field.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
          {field.name}
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed mb-4">{field.description}</p>
        <Link
          to={field.path}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Learn More
          <span className="ml-2">→</span>
        </Link>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  const programmingFields: Field[] = [
    {
      name: 'Frontend Development',
      path: '/fields/frontend',
      description: 'Create beautiful user interfaces with HTML, CSS, JavaScript, and React',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
    },
    {
      name: 'Backend Development',
      path: '/fields/backend',
      description: 'Build server-side applications, APIs, and database systems',
      image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg',
    },
    {
      name: 'Artificial Intelligence',
      path: '/fields/ai',
      description: 'Develop intelligent systems using machine learning and deep learning',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
    },
    {
      name: 'Cyber Security',
      path: '/fields/cybersecurity',
      description: 'Protect systems and data from digital threats and vulnerabilities',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg',
    },
    {
      name: 'Mobile Development',
      path: '/fields/mobile',
      description: 'Create mobile applications for iOS and Android platforms',
      image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg',
    },
    {
      name: 'Game Development',
      path: '/fields/gamedev',
      description: 'Design and develop interactive games using modern engines',
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
    },
    {
      name: 'Data Science',
      path: '/fields/datascience',
      description: 'Extract insights from data using statistics and programming',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg',
    },
    {
      name: 'DevOps & Cloud',
      path: '/fields/devops',
      description: 'Automate deployment and manage cloud infrastructure',
      image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg',
    },
  ];

  return (
    <div className="animate-fade-in">
      <HeroSection />

      {/* Programming Fields Cards */}
      <section className="py-16 bg-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Explore Programming Fields</h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
              Discover different areas of programming and technology. Choose your path and start your journey{' '}
              with comprehensive guides in Arabic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {programmingFields.map((field, index) => (
              <FieldCard key={field.path} field={field} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">About Programming World</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Programming World is a comprehensive educational platform designed specifically for Arabic speakers{' '}
                who want to enter the world of programming and technology. Our mission is to break down language{' '}
                barriers and make programming education accessible to everyone.
              </p>
              <p className="text-slate-300 leading-relaxed mb-8">
                Created by Eng. Abdalla Gamal, this platform offers structured learning paths, expert recommendations,{' '}
                and practical guidance to help you build a successful career in technology.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg"
                alt="Programming education"
                className="rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 bg-slate-800">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Get in touch with us for personalized guidance and support on your programming journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              to="/how-to-start"
              className="px-8 py-3 border border-slate-500 text-slate-300 rounded-lg font-semibold hover:bg-slate-700 hover:text-white transition-colors"
            >
              Start Learning
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
