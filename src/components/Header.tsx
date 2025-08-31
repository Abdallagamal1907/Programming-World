import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'How to Start', path: '/how-to-start' },
  { name: 'Tools', path: '/tools' },
  { name: 'Learning Paths', path: '/learning-paths' },
  { name: 'Glossary', path: '/glossary' },
  { name: 'Tips', path: '/tips' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/abdallagamal1907',
    icon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/abdallagamal1907',
    icon: 'https://cdn-icons-png.flaticon.com/512/174/174855.png',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/abdalla.gamal.83513',
    icon: 'https://cdn-icons-png.flaticon.com/512/733/733547.png',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/abdalla-gamal-258a4937',
    icon: 'https://cdn-icons-png.flaticon.com/512/174/174857.png',
  },
  {
    name: 'Email',
    url: 'mailto:contact@programmingworld.com',
    icon: 'https://cdn-icons-png.flaticon.com/512/732/732200.png',
  },
];

const Header: React.FC = () => {
  const location = useLocation();

  return (
    <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-30">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Navigation Links */}
        <nav className="hidden lg:flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? 'text-blue-400'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="flex items-center space-x-4">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 flex items-center justify-center"
              title={social.name}
            >
              <img
                src={social.icon}
                alt={`${social.name} icon`}
                className="w-5 h-5 object-contain filter brightness-90 hover:brightness-110 transition"
              />
            </a>
          ))}
          <span className="text-slate-400 text-sm ml-4 whitespace-nowrap">📞 01284166815</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
