import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home', icon: 'fas fa-home' },
    { name: 'About', href: '#about', icon: 'fas fa-user' },
    { name: 'Skills', href: '#skills', icon: 'fas fa-code' },
    { name: 'Achievements', href: '#achievements', icon: 'fas fa-trophy' },
    { name: 'Certifications', href: '#certifications', icon: 'fas fa-certificate' },
    { name: 'Projects', href: '#projects', icon: 'fas fa-project-diagram' },
    { name: 'Contact', href: '#contact', icon: 'fas fa-envelope' }
  ];

  // Detect scroll for navbar effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Detect active section based on scroll position
      const sections = navLinks.map(link => link.href.substring(1));
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isOpen && !(e.target as Element).closest('.mobile-menu') && 
          !(e.target as Element).closest('.menu-button')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'glass border-b border-white/10 py-3 backdrop-blur-6000px' 
          : 'py-5 bg-transparent'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo with tech effect */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700  rounded-full blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative glass rounded-full p-2">
                <i className="fas fa-brain text-blue-400 text-2xl"></i>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-700 bg-clip-text text-transparent">
                Mohamed Faisal
              </span>
              <span className="text-xs text-slate-400 font-mono tracking-wider">
                AI & ML Student
              </span>
            </div>
          </div>

          {/* Desktop Navigation with tech effect */}
          <div className="hidden lg:flex items-center gap-1 glass rounded-2xl p-1.5 backdrop-blur-xl border border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.href.substring(1))}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 group ${
                  activeSection === link.href.substring(1)
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <i className={`${link.icon} text-sm`}></i>
                  {link.name}
                </div>
                
                {/* Animated border for active link */}
                {activeSection === link.href.substring(1) && (
                  <div className="absolute inset-0 rounded-xl border border-blue-500/30">
                    <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-blue-400 rounded-tl"></div>
                    <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-blue-400 rounded-tr"></div>
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-blue-400 rounded-bl"></div>
                    <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-blue-400 rounded-br"></div>
                  </div>
                )}
                
                {/* Hover effect - glowing dot */}
                <div className="absolute inset-0 rounded-xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-blue-500/10 rounded-full blur-xl"></div>
                </div>
              </a>
            ))}
          </div>

          {/* Mobile Menu Button with tech effect */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="menu-button lg:hidden relative glass rounded-xl p-3 border border-white/10 hover:border-blue-500/30 transition-all duration-300"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6 flex flex-col justify-between">
              <span className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transition-all duration-500 ${
                isOpen ? 'rotate-45 top-1/2 -translate-y-1/2' : ''
              }`}></span>
              <span className={`absolute top-1/2 -translate-y-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transition-all duration-500 ${
                isOpen ? 'opacity-0' : ''
              }`}></span>
              <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transition-all duration-500 ${
                isOpen ? '-rotate-45 bottom-1/2 translate-y-1/2' : ''
              }`}></span>
            </div>
            
            {/* Glowing effect */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </nav>

      {/* Enhanced Mobile Drawer with tech theme */}
      <div 
        className={`mobile-menu lg:hidden fixed inset-0 z-40 transition-all duration-700 ${
          isOpen 
            ? 'opacity-100 visible backdrop-blur-lg' 
            : 'opacity-0 invisible'
        }`}
        style={{ top: '5rem' }}
      >
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, rgba(59, 130, 246, 0.2) 2px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
          
          {/* Animated scan line */}
          <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent ${
            isOpen ? 'animate-scan' : ''
          }`}></div>
        </div>
        
        {/* Navigation Links with enhanced effects */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4 px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => {
                setIsOpen(false);
                setActiveSection(link.href.substring(1));
              }}
              className={`group relative w-full max-w-md px-6 py-4 rounded-2xl border transition-all duration-500 transform ${
                isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
              } ${
                activeSection === link.href.substring(1)
                  ? 'border-blue-500/40 bg-gradient-to-r from-blue-500/10 to-purple-500/10'
                  : 'border-white/10 hover:border-blue-400/30 bg-white/5'
              }`}
              style={{ 
                transitionDelay: isOpen ? `${navLinks.indexOf(link) * 100}ms` : '0ms'
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`relative p-2.5 rounded-xl ${
                    activeSection === link.href.substring(1)
                      ? 'bg-gradient-to-br from-blue-500 to-purple-600'
                      : 'glass bg-white/5'
                  }`}>
                    <i className={`${link.icon} ${
                      activeSection === link.href.substring(1) ? 'text-white' : 'text-blue-400'
                    } text-lg`}></i>
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-lg font-semibold ${
                      activeSection === link.href.substring(1) ? 'text-white' : 'text-slate-200'
                    }`}>
                      {link.name}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      Navigate to {link.name.toLowerCase()} section
                    </span>
                  </div>
                </div>
                
                <div className={`p-2 rounded-lg ${
                  activeSection === link.href.substring(1)
                    ? 'bg-blue-500/20'
                    : 'bg-white/5'
                }`}>
                  <i className={`fas fa-arrow-right text-sm ${
                    activeSection === link.href.substring(1) ? 'text-blue-400' : 'text-slate-400'
                  }`}></i>
                </div>
              </div>
              
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Active indicator */}
              {activeSection === link.href.substring(1) && (
                <>
                  <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-blue-400 rounded-tr"></div>
                  <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-blue-400 rounded-bl"></div>
                  <div className="absolute top-1/2 -left-2 w-2 h-6 bg-gradient-to-r from-blue-500 to-transparent rounded-r-full"></div>
                </>
              )}
            </a>
          ))}
          
          {/* Tech stats footer */}
          <div className={`mt-8 text-center text-slate-400 text-sm font-mono transition-all duration-700 transform ${
            isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`} style={{ transitionDelay: '800ms' }}>
            <div className="flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>AI Engineer</span>
              </div>
              <div className="w-px h-4 bg-slate-700"></div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <span>Full Stack</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Close button for mobile */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 z-50 p-3 rounded-xl glass border border-white/10 hover:border-red-500/30 transition-all duration-300"
          aria-label="Close menu"
        >
          <i className="fas fa-times text-slate-300 text-lg"></i>
        </button>
      </div>

      {/* Custom animation for scan line */}
      <style jsx>{`
        @keyframes scan {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh);
            opacity: 0;
          }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default Navbar;