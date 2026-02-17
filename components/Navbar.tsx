
import React, { useState, useEffect } from 'react';
import { NavLink, Theme } from '../types.ts';
import { NAV_LINKS } from '../constants.ts';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [activeSection, setActiveSection] = useState<string>('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    }, observerOptions);

    const sections = ['work', 'about', 'about-me', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] backdrop-blur-xl bg-[#F7F3EB]/80 dark:bg-[#111111]/80 border-b border-[#5B6333]/10 dark:border-[#5B6333]/20 transition-all duration-700">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="text-xl font-serif font-bold tracking-tight text-[#111111] dark:text-[#F7F3EB] hover:text-[#910F19] transition-colors group z-10">
          <span className="inline-block group-hover:-rotate-3 transition-transform">Arpita</span> 
          <span className="inline-block italic text-[#910F19] ml-1 group-hover:rotate-3 transition-transform">Ambad</span>
        </a>
        
        <div className="flex items-center space-x-10">
          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-all relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-[#910F19] after:transition-all after:duration-500 ${
                  activeSection === link.href 
                  ? 'text-[#910F19] after:w-full' 
                  : 'text-[#111111] dark:text-[#F7F3EB] hover:text-[#910F19] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#111111] dark:bg-[#F7F3EB] text-[#F7F3EB] dark:text-[#111111] shadow-xl hover:scale-110 active:scale-95 transition-all duration-500 z-[101] overflow-hidden"
              aria-label="Toggle Theme"
            >
              <div className={`transition-all duration-700 ${theme === 'light' ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className="h-10 md:h-12 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                </div>
                <div className="h-10 md:h-12 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
                </div>
              </div>
            </button>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1 z-[101]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#F7F3EB] dark:bg-[#111111] z-[99] flex flex-col items-center justify-center space-y-8 transition-all duration-700 ease-in-out ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className="text-4xl font-serif italic text-[#111111] dark:text-[#F7F3EB] hover:text-[#910F19] transition-colors"
          >
            {link.label}
          </a>
        ))}
        <div className="pt-10 flex space-x-6 opacity-40">
           <a href="#" className="text-[10px] uppercase tracking-widest font-black">LinkedIn</a>
           <a href="#" className="text-[10px] uppercase tracking-widest font-black">Dribbble</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
