import React, { useState, useEffect } from 'react';

const HeroSection: React.FC = () => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const phrases = [
    "Welcome to Programming World",
    "Explore. Build. Grow.",
    "Your programming journey starts here"
  ];

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    
    if (isTyping) {
      if (currentText.length < currentPhrase.length) {
        const timeout = setTimeout(() => {
          setCurrentText(currentPhrase.slice(0, currentText.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (currentText.length > 0) {
        const timeout = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        setIsTyping(true);
      }
    }
  }, [currentText, isTyping, currentPhraseIndex, phrases]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg"
          alt="Programming background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800/90 to-slate-900"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 min-h-[4rem] md:min-h-[6rem] flex items-center justify-center">
            {currentText}
            <span className="animate-pulse">|</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light">
            By Eng. Abdalla Gamal
          </p>
        </div>
        
        <div className="space-y-4">
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Your comprehensive guide to mastering programming and technology in Arabic
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105">
              Start Learning
            </button>
            <button className="px-8 py-3 border border-slate-500 text-slate-300 rounded-lg font-semibold hover:bg-slate-700 hover:text-white transition-all duration-300">
              Explore Fields
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;