
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 max-w-7xl mx-auto pt-20 relative overflow-hidden">
      {/* Background Scrapbook Layers */}
      <div className="absolute top-[15%] right-[10%] rotate-6 opacity-30 pointer-events-none hidden lg:block">
        <div className="bg-white/40 dark:bg-white/5 p-8 border border-black/5 rotate-[-12deg] shadow-sm max-w-[200px]">
          <span className="font-hand text-sm block mb-2">Note 04:</span>
          <p className="font-hand text-lg leading-tight">Interfaces are just stories we haven't read yet.</p>
        </div>
      </div>
      
      <div className="absolute top-[25%] left-[5%] stamp-circle -rotate-12 hidden lg:flex">
        <span>Est. 2025</span>
      </div>

      <div className="reveal relative z-10 w-full lg:w-3/4">
        <div className="curtain-reveal mb-10">
          <span className="curtain-text text-[11px] uppercase tracking-[0.6em] text-[#5B6333] font-bold">
            Arpita Ambad / UX Designer & Visual Thinker
          </span>
        </div>
        
        <div className="tilt-target transition-transform duration-1000 ease-out will-change-transform" data-speed="60">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif editorial-title mb-10 text-[#111111] dark:text-[#F7F3EB]">
            <span className="curtain-reveal">
              <span className="curtain-text" style={{ transitionDelay: '0.1s' }}>Designing for the</span>
            </span><br/>
            <span className="curtain-reveal">
              <span className="curtain-text italic text-[#910F19]" style={{ transitionDelay: '0.2s' }}>Human Experience</span>
            </span>
            <span className="curtain-reveal ml-4">
              <span className="curtain-text" style={{ transitionDelay: '0.3s' }}>through Narrative.</span>
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mt-12">
          <div className="md:col-span-8 lg:col-span-6 reveal" style={{ transitionDelay: '0.8s' }}>
            <p className="text-xl md:text-2xl font-light text-[#111111]/80 dark:text-[#F7F3EB]/80 leading-relaxed font-cursive">
              Merging <span className="text-[#910F19] italic font-serif font-bold underline decoration-1 underline-offset-4">visual poetry</span> with the rigors of digital architecture. I craft tactile interfaces that feel as intentional as a printed volume.
            </p>
            
            <div className="mt-12 flex items-center space-x-12">
               <div className="relative">
                 <div className="tape -top-2 left-0 opacity-40"></div>
                 <a 
                   href="#work" 
                   data-cursor="The Portfolio"
                   className="text-xs uppercase tracking-[0.4em] font-black border-b-2 border-[#910F19] pb-2 hover:text-[#910F19] transition-all"
                 >
                   View Exhibition
                 </a>
               </div>
               <span className="font-hand text-xl text-[#5B6333] -rotate-6">Scroll to explore*</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
