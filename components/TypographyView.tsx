import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROJECTS } from '../constants.ts';

const TypographyView: React.FC = () => {
  const navigate = useNavigate();
  const [imagesLoaded, setImagesLoaded] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Get typography project data
  const project = PROJECTS.find(p => p.id === 'typography');
  const gallery = project?.gallery || [];
  
  const isFullyLoaded = imagesLoaded >= gallery.length;

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleImageLoad = () => {
    setImagesLoaded(prev => prev + 1);
  };

  return (
    <div className="bg-[#F7F3EB] dark:bg-[#0a0a0a] min-h-screen relative selection:bg-[#910F19] selection:text-white">
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-1.5 z-[120] bg-neutral-200 dark:bg-zinc-900">
        <div 
          className="h-full bg-[#910F19] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Back Button */}
      <button 
        onClick={() => navigate('/')}
        data-cursor="Return"
        className="fixed top-10 left-6 md:left-10 z-[110] group flex items-center space-x-4 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-6 py-3 rounded-full border border-black/5 dark:border-white/5 shadow-2xl transition-all hover:pr-8 hover:translate-x-[-5px]"
      >
        <span className="text-xl transition-transform group-hover:-translate-x-1">←</span>
        <span className="text-[10px] uppercase tracking-widest font-black">Back to Portfolio</span>
      </button>

      {/* Info Tag */}
      <div className="fixed top-12 right-12 z-[110] hidden lg:block opacity-40 hover:opacity-100 transition-opacity pointer-events-none">
        <div className="text-right">
          <p className="font-hand text-2xl text-[#910F19] -rotate-3 mb-1">Archive 01 / Type</p>
          <p className="text-[8px] uppercase tracking-widest font-bold">7 Plates / Full Exhibit</p>
        </div>
      </div>

      {/* Content Container */}
      <div className="w-full mx-auto flex flex-col items-center">
        {!isFullyLoaded && (
          <div className="fixed inset-0 w-full flex flex-col items-center justify-center bg-[#F7F3EB] dark:bg-[#0a0a0a] z-50">
            <div className="w-16 h-16 border-4 border-[#910F19]/10 border-t-[#910F19] rounded-full animate-spin mb-6"></div>
            <p className="font-serif italic text-2xl animate-pulse">Unrolling the archive...</p>
            <p className="text-[10px] uppercase tracking-widest mt-4 opacity-50">
              Loaded {imagesLoaded} of {gallery.length}
            </p>
          </div>
        )}
        
        <div className={`transition-opacity duration-1000 w-full ${isFullyLoaded ? 'opacity-100' : 'opacity-0'}`}>
          {/* Main Image Scrollable Section - No padding or space between images */}
          <div className="w-full pt-0 pb-0 px-0 space-y-0 flex flex-col">
            {gallery.map((src, index) => (
              <div 
                key={index} 
                className="w-full overflow-hidden relative"
              >
                <div className="absolute top-8 left-8 z-10 font-hand text-3xl opacity-20 text-[#910F19] drop-shadow-sm">
                   Plate No. 0{index + 1}
                </div>
                <img 
                  src={src} 
                  alt={`Typography Plate ${index + 1}`} 
                  className="w-full h-auto block"
                  onLoad={handleImageLoad}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/1600x900?text=Plate+Missing';
                    handleImageLoad();
                  }}
                />
              </div>
            ))}
          </div>
          
          {/* End of Page Section */}
          <div className="py-40 flex flex-col items-center justify-center space-y-10 bg-white dark:bg-black/20">
            <div className="stamp-circle rotate-12 scale-150 border-[#910F19]">
               <span className="text-[#910F19]">FIN</span>
            </div>
            <p className="font-serif italic text-xl">End of Exhibit</p>
            <button 
              onClick={() => navigate('/')}
              className="text-[10px] uppercase tracking-[0.4em] font-black border-b-2 border-current pb-2 hover:text-[#910F19] hover:border-[#910F19] transition-all"
            >
               Return Home
            </button>
          </div>
        </div>
      </div>

      <style>{`
        body {
          overflow-y: scroll !important;
          background-color: #F7F3EB;
        }
        .dark body {
          background-color: #0a0a0a;
        }
        body::before, body::after {
          display: none !important;
          animation: none !important;
        }
      `}</style>
    </div>
  );
};

export default TypographyView;