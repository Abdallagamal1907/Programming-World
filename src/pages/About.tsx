import React, { useEffect, useRef, useState } from 'react';

// هوك لمراقبة ظهور العنصر في الشاشة مع تكرار التفعيل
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

// الكلاس animate-floatUp سيتم تعريفه في CSS كما هو موضح أسفل الكود
const AnimatedSection: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 0,
}) => {
  const { ref, isVisible } = useInViewRepeat();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 transform ${
        isVisible
          ? 'opacity-100 translate-y-0 animate-floatUp'
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const About: React.FC = () => {
  return (
    <div className="min-h-screen py-16 animate-fade-in bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
              About Programming World
            </h1>
          </AnimatedSection>

          {/* Mission Section */}
          <AnimatedSection delay={100}>
            <section className="mb-16">
              <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-white mb-6">Our Mission</h2>
                <p className="text-slate-300 leading-relaxed text-lg mb-4">
                  Programming World was created with a simple yet powerful vision: to make programming education{' '}
                  accessible to Arabic speakers around the world. We believe that language should never be a barrier{' '}
                  to learning technology and building a successful career in programming.
                </p>
                <p className="text-slate-300 leading-relaxed text-lg">
                  Our platform combines the best of both worlds - comprehensive programming education in Arabic while{' '}
                  maintaining all technical terms in English, preparing you for the global tech industry.
                </p>
              </div>
            </section>
          </AnimatedSection>

          {/* Founder Section */}
          <AnimatedSection delay={200}>
            <section className="mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <h2 className="text-3xl font-bold text-white mb-6">Meet the Founder</h2>
                  <h3 className="text-xl font-semibold text-blue-400 mb-4">Eng. Abdalla Gamal</h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    A passionate software engineer and educator dedicated to bridging the gap between Arabic speakers{' '}
                    and the global programming community. With years of experience in full-stack development and{' '}
                    teaching, Abdalla created this platform to share knowledge and inspire the next generation of{' '}
                    Arab programmers.
                  </p>
                  <div className="space-y-3 text-slate-300">
                    <p>
                      <strong className="text-white">Specialization:</strong> Full-Stack Development, AI, Web Technologies
                    </p>
                   
                    <p>
                      <strong className="text-white">Mission:</strong> Empowering Arabic speakers to succeed in tech
                    </p>
                  </div>
                  <div className="mt-6 flex space-x-4">
                    <a
                      href="https://github.com/abdallagamal1907"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      GitHub Profile
                    </a>
                    <a
                      href="mailto:contact@programmingworld.com"
                      className="px-4 py-2 border border-slate-500 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-colors"
                    >
                      Get in Touch
                    </a>
                  </div>
                </div>
                <div className="order-1 lg:order-2 flex justify-center">
                  {/* الصورة دائرية */}
                  <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-2xl">
                    <img
                      src="https://i.postimg.cc/PNHShNV0/Whats-App-Image-2025-08-27-at-19-51-31-2c2afe7f.jpg"
                      alt="Eng. Abdalla Gamal"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent rounded-full"></div>
                  </div>
                </div>
              </div>
            </section>
          </AnimatedSection>
          {/* About Me Section */}
<AnimatedSection delay={300}>
  <section className="mb-16">
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 shadow-2xl border border-slate-700">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">👨‍💻 About Me</h2>

      {/* Header */}
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-blue-400 mb-2">Frontend Developer & CS Student</h3>
        <p className="text-slate-300 leading-relaxed">
          I'm a passionate <strong>Computer Science student at MTI University</strong>, constantly learning and growing in the world of web development.
        </p>
      </div>

      {/* Grid Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Education & Training */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">🎓 Education & Training</h4>
          <ul className="list-disc list-inside text-slate-300 space-y-2">
            <li>Studying Computer Science at MTI University</li>
            <li>Completed professional IT courses at <strong>IT Sharks</strong></li>
            <li>Hands-on experience in:
              <ul className="list-disc list-inside ml-5 mt-1 space-y-1">
                <li>Networking Fundamentals</li>
                <li>Cloud & Systems Administration</li>
                <li>Cybersecurity Essentials</li>
                <li>Web Development</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Skills Section */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">⚙️ Front-End Skills</h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-slate-300">
            <li>✅ HTML5</li>
            <li>✅ CSS3 / Tailwind</li>
            <li>✅ JavaScript</li>
            <li>✅ TypeScript</li>
            <li>✅ React.js</li>
            <li>✅ Next.js</li>
            <li>✅ Git & GitHub</li>
            <li>✅ Responsive Design</li>
          </ul>
        </div>

      </div>

      {/* Final Note */}
      <p className="mt-8 text-slate-400 text-center italic">
        "Always pushing boundaries and building creative web experiences."
      </p>
    </div>
  </section>
</AnimatedSection>


          {/* Vision Section */}
          <AnimatedSection delay={300}>
            <section className="mb-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
                  <h3 className="text-xl font-bold text-white mb-4">🎯 Our Vision</h3>
                  <p className="text-slate-300 leading-relaxed">
                    To become the leading Arabic programming education platform, empowering thousands of Arabic{' '}
                    speakers to build successful careers in technology and contribute to the global tech community.
                  </p>
                </div>
                <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
                  <h3 className="text-xl font-bold text-white mb-4">🚀 Our Goals</h3>
                  <p className="text-slate-300 leading-relaxed">
                    Provide structured learning paths, expert guidance, and practical resources to help you master{' '}
                    programming skills, build real projects, and land your dream job in tech.
                  </p>
                </div>
              </div>
            </section>
          </AnimatedSection>

          {/* Values Section */}
          <AnimatedSection delay={400}>
            <section>
              <h2 className="text-3xl font-bold text-white text-center mb-12">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📚</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">Quality Education</h3>
                  <p className="text-slate-300">
                    We provide high-quality, comprehensive programming education that meets industry standards.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🌍</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">Arabic Accessibility</h3>
                  <p className="text-slate-300">
                    Breaking language barriers by offering programming education in Arabic while maintaining technical accuracy.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🤝</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">Community Support</h3>
                  <p className="text-slate-300">
                    Building a supportive community where Arabic speakers can learn, grow, and succeed together.
                  </p>
                </div>
              </div>
            </section>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
};

export default About;
