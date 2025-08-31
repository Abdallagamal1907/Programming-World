import React from 'react';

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

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Programming World</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your comprehensive guide to learning programming and technology. 
              Built by Eng. Abdalla Gamal to help Arabic speakers enter the programming world.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Information</h4>
            <div className="space-y-2 text-slate-400 text-sm">
              <p>📞 Phone: 01284166815</p>
              <p>✉️ Email: contact@programmingworld.com</p>
              <p>🌍 Serving the Arabic programming community</p>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4 flex-wrap">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-110"
                  title={social.name}
                >
                  <img
                    src={social.icon}
                    alt={`${social.name} icon`}
                    className="w-5 h-5 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-6 text-center">
          <p className="text-slate-400 text-sm">
            © 2025 Programming World. Built with ❤️ by Eng. Abdalla Gamal
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
