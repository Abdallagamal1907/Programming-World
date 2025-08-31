import React, { useState } from 'react';

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/abdallagamal1907',
    icon: 'https://cdn-icons-png.flaticon.com/512/25/25231.png', // أيقونة GitHub أصلية
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/abdallagamal1907',
    icon: 'https://cdn-icons-png.flaticon.com/512/174/174855.png', // أيقونة Instagram أصلية
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/abdalla.gamal.83513',
    icon: 'https://cdn-icons-png.flaticon.com/512/733/733547.png', // أيقونة Facebook أصلية
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/abdalla-gamal-258a4937',
    icon: 'https://cdn-icons-png.flaticon.com/512/174/174857.png', // أيقونة LinkedIn أصلية
  },
  {
    name: 'Email',
    url: 'mailto:contact@programmingworld.com',
    icon: 'https://cdn-icons-png.flaticon.com/512/732/732200.png', // أيقونة Email أصلية
  },
];

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen py-16 animate-fade-in bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
            Get in Touch
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-slate-300 font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-slate-300 font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-slate-300 font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Tell us about your programming goals or ask any questions..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-xl">📞</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Phone</h3>
                      <p className="text-slate-300">01284166815</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-xl">✉️</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Email</h3>
                      <p className="text-slate-300">contact@programmingworld.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-xl">🌍</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Service Area</h3>
                      <p className="text-slate-300">Arabic Programming Community Worldwide</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Follow Us Section */}
              <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-white mb-6">Follow Us</h2>
                <div className="grid grid-cols-3 gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-3 bg-slate-700 rounded-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-105"
                      style={{ minWidth: '120px' }}
                    >
                      <img
                        src={social.icon}
                        alt={`${social.name} icon`}
                        className="w-5 h-5 object-contain flex-shrink-0"
                      />
                      <span className="text-white font-medium truncate">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-white mb-4">Response Time</h2>
                <p className="text-slate-300 leading-relaxed">
                  We typically respond to messages within 24-48 hours. For urgent inquiries, please call
                  us directly at 01284166815.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
