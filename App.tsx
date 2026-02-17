import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Theme } from './types.ts';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import AboutMe from './components/AboutMe.tsx';
import Work from './components/Work.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import TypographyView from './components/TypographyView.tsx';
import IllustrationsView from './components/IllustrationsView.tsx';
import CreativeImagesView from './components/CreativeImagesView.tsx';

const Marquee: React.FC = () => {
  const items = [
    "Design Research", 
    "UX Strategy", 
    "Art Direction", 
    "Typography", 
    "Motion Design", 
    "Branding"
  ];
  return (
    <div className="py-20 border-y border-black/5 dark:border-white/5 overflow-hidden whitespace-nowrap bg-white/10 dark:bg-black/10">
      <div className="flex animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center">
            {items.map((item, idx) => (
              <span key={idx} className="text-[4vw] font-serif italic mx-16 opacity-20 uppercase tracking-tighter transition-opacity hover:opacity-100 duration-500">
                {item} <span className="mx-16 not-italic text-[#910F19]">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
      `}</style>
    </div>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const MainPortfolio: React.FC<{ theme: Theme; toggleTheme: () => void }> = ({ theme, toggleTheme }) => {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '10% 0px 10% 0px',
      threshold: [0, 0.1]
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const refreshObserver = () => {
      const elements = document.querySelectorAll('.reveal, .curtain-reveal');
      elements.forEach(el => {
        observer.observe(el);
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('active');
        }
      });
    };

    const timeout = setTimeout(refreshObserver, 200);
    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Work />
        <About />
        <AboutMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <Router>
      <ScrollToTop />
      <div className={`${theme === 'dark' ? 'dark' : ''} min-h-screen relative text-[#111111] dark:text-[#F7F3EB]`}>
        <Routes>
          <Route path="/" element={<MainPortfolio theme={theme} toggleTheme={toggleTheme} />} />
          <Route path="/project/typography" element={<TypographyView />} />
          <Route path="/project/illustrations" element={<IllustrationsView />} />
          <Route path="/project/creative-images" element={<CreativeImagesView />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;