import React from 'react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: 'fab fa-discord', url: 'https://discord.com/users/aixy06', color: 'bg-gradient-to-br from-indigo-800 to-purple-900' },
    { icon: 'fab fa-linkedin-in', url: 'https://linkedin.com/in/mohamed-faisal-748051360', color: 'bg-gradient-to-br from-blue-800 to-indigo-900' },
    { icon: 'fab fa-github', url: 'https://github.com/mohamed-faisal-salem', color: 'bg-gradient-to-br from-slate-600 to-slate-700' },
    { icon: 'fab fa-whatsapp', url: 'https://wa.me/201063941971', color: 'bg-gradient-to-br from-green-600 to-teal-700' }
  ];

  return (
    <footer className="border-t border-white/10 pt-0 pb-8 mt-0 relative z-10">
      <div className="container mx-auto px-6 text-center">
        
        {/* قسم الأيقونات الاجتماعية */}
        <div className="mt-4 mb-0">


          {/* الأيقونات مرتبة أفقيًا */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center"
              >
                <div className="relative mb-2">
                  <div className={`relative w-10 h-10 rounded-full ${link.color} flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                    <i className={`${link.icon} text-white text-base`}></i>
                    
                    {/* تأثير حدود متحركة */}
                    <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-white/30 transition-all duration-300"></div>
                  </div>
                </div>

              </a>
            ))}
          </div>
        </div>
        
        <p className="text-slate-500 pt-0 text-sm">
          © 2026 Mohamed Faisal. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;