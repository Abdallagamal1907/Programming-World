import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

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
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/abdalla-gamal-258a4937',
    icon: 'https://cdn-icons-png.flaticon.com/512/174/174857.png',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/abdalla.gamal.83513',
    icon: 'https://cdn-icons-png.flaticon.com/512/733/733547.png',
  },
  {
    name: 'Email',
    url: 'mailto:contact@programmingworld.com',
    icon: 'https://cdn-icons-png.flaticon.com/512/732/732200.png',
  },
];

// روابط Home و About اللي هتضاف فوق الكل
const topLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    tutorials: true,
    fields: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const quickLinks = [
    { name: 'FAQ', path: '/faq' },
    { name: 'Tips & Motivation', path: '/tips' },
    { name: 'Learning Paths', path: '/learning-paths' },
    { name: 'Contact', path: '/contact' },
  ];

  const tutorials = [
    { name: 'Getting Started', path: '/how-to-start' },
    { name: 'Learning Paths', path: '/learning-paths' },
    { name: 'Tools', path: '/tools' },
    { name: 'Glossary', path: '/glossary' },
  ];

  const programmingFields = [
    { name: 'Frontend Development', path: '/fields/frontend' },
    { name: 'Backend Development', path: '/fields/backend' },
    { name: 'Artificial Intelligence', path: '/fields/ai' },
    { name: 'Cyber Security', path: '/fields/cybersecurity' },
    { name: 'Mobile Development', path: '/fields/mobile' },
    { name: 'Game Development', path: '/fields/gamedev' },
    { name: 'Data Science', path: '/fields/datascience' },
    { name: 'Blockchain', path: '/fields/blockchain' },
    { name: 'DevOps & Cloud', path: '/fields/devops' },
    { name: 'Software Testing', path: '/fields/testing' },
    { name: 'IoT Development', path: '/fields/iot' },
    { name: 'UX/UI Design', path: '/fields/uxui' },
    { name: 'AR/VR Development', path: '/fields/arvr' },
  ];

  const filteredFields = programmingFields.filter((field) =>
    field.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside
      className={`fixed top-0 left-0 h-full w-80 bg-slate-800 border-r border-slate-700 transform transition-transform duration-300 ease-in-out z-50 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 overflow-y-auto`}
    >
      <div className="p-6">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Programming World</h1>
          <p className="text-slate-300 text-sm mt-1">By Eng. Abdalla Gamal</p>
        </div>

        {/* روابط Home و About فوق الكل */}
        <div className="mb-8">
          <ul className="space-y-2">
            {topLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={onClose}
                  className={`block px-4 py-2 rounded-lg transition-colors ${
                    location.pathname === link.path
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search fields..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Quick Links */}
        <div className="mb-8">
          <h3 className="text-slate-300 font-semibold mb-4 uppercase tracking-wide text-sm">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={onClose}
                  className={`block px-4 py-2 rounded-lg transition-colors ${
                    location.pathname === link.path
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Tutorials */}
        <div className="mb-8">
          <button
            onClick={() => toggleSection('tutorials')}
            className="flex items-center justify-between w-full text-slate-300 font-semibold mb-4 uppercase tracking-wide text-sm hover:text-white transition-colors"
          >
            Tutorials
            {expandedSections.tutorials ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
          {expandedSections.tutorials && (
            <ul className="space-y-2">
              {tutorials.map((tutorial) => (
                <li key={tutorial.path}>
                  <Link
                    to={tutorial.path}
                    onClick={onClose}
                    className={`block px-4 py-2 rounded-lg transition-colors ${
                      location.pathname === tutorial.path
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {tutorial.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Programming Fields */}
        <div className="mb-8">
          <button
            onClick={() => toggleSection('fields')}
            className="flex items-center justify-between w-full text-slate-300 font-semibold mb-4 uppercase tracking-wide text-sm hover:text-white transition-colors"
          >
            Programming Fields
            {expandedSections.fields ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
          {expandedSections.fields && (
            <ul className="space-y-2">
              {filteredFields.map((field) => (
                <li key={field.path}>
                  <Link
                    to={field.path}
                    onClick={onClose}
                    className={`block px-4 py-2 rounded-lg transition-colors text-sm ${
                      location.pathname === field.path
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {field.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Social Links */}
        <div className="border-t border-slate-700 pt-6">
          <h3 className="text-slate-300 font-semibold mb-4 uppercase tracking-wide text-sm">
            Connect
          </h3>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                title={social.name}
              >
                <img
                  src={social.icon}
                  alt={`${social.name} icon`}
                  className="w-6 h-6 object-contain filter brightness-90 hover:brightness-110"
                />
              </a>
            ))}
          </div>
          <div className="mt-4 text-slate-400 text-sm">📞 01284166815</div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
