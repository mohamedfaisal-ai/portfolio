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
      
      // Detect active section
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
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900/95 backdrop-blur-md border-b border-slate-800/50 py-3' 
          : 'py-4'
      }`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo - Simplified */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <i className="fas fa-brain text-white text-sm"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold text-white">
                Mohamed Faisal
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                AI Student @FCAI
              </span>
            </div>
          </div>

          {/* Desktop Navigation - Minimal */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.href.substring(1))}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.href.substring(1)
                    ? 'text-white bg-slate-800/50'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/30'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button - Clean */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="menu-button lg:hidden p-2 rounded-lg hover:bg-slate-800/50 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center gap-1">
              <span className={`w-6 h-0.5 bg-slate-300 rounded-full transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}></span>
              <span className={`w-6 h-0.5 bg-slate-300 rounded-full transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}></span>
              <span className={`w-6 h-0.5 bg-slate-300 rounded-full transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer - Clean & Simple */}
      <div 
        className={`mobile-menu lg:hidden fixed inset-0 z-40 transition-all duration-300 ${
          isOpen 
            ? 'opacity-100 visible' 
            : 'opacity-0 invisible'
        }`}
        style={{ top: '4rem' }}
      >
        {/* Overlay */}
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
        
        {/* Drawer Content */}
        <div className="absolute top-0 right-0 w-64 h-full bg-slate-900 border-l border-slate-800/50 shadow-2xl">
          <div className="p-4 h-full flex flex-col">
            
            
            {/* Links - Simple */}
            <div className="flex-1 space-y-1 overflow-y-auto">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                    activeSection === link.href.substring(1)
                      ? 'bg-blue-600/20 text-blue-400 border-r-2 border-blue-500'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <i className={`${link.icon} w-5 text-center`}></i>
                  <span className="text-sm font-medium">{link.name}</span>
                </a>
              ))}
            </div>
            
            {/* Footer */}
            <div className="pt-4 border-t border-slate-800/50 mt-2">
              <div className="flex items-center justify-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  Available for work
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;