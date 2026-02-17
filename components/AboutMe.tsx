import React from 'react';

const AboutMe: React.FC = () => {
  return (
    <section id="about-me" className="py-40 px-6 max-w-7xl mx-auto border-t border-black/5 dark:border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        <div className="md:col-span-7 reveal order-2 md:order-1">
          <span className="text-[10px] uppercase tracking-[0.8em] font-black text-[#910F19] mb-8 block">The Human Behind the Screen</span>
          <h2 className="text-4xl md:text-6xl font-serif editorial-title mb-10">
            A designer's journey from <span className="italic text-[#5B6333]">canvas</span> to code.
          </h2>
          
          <div className="space-y-6 text-lg font-light text-[#111111]/70 dark:text-[#F7F3EB]/70 leading-relaxed max-w-xl">
            <p>
              I'm Arpita, a UX Designer based in Mumbai with a penchant for high-contrast aesthetics and low-friction experiences. My journey didn't start in front of a monitor, but with a stack of magazines and a film camera.
            </p>
            <p>
              This background in editorial design shapes how I approach digital interfaces: I treat every scroll as a page turn and every button as a tactile element. I believe that digital experiences shouldn't feel sterile; they should feel collected, curated, and deeply human.
            </p>
            <p>
              When I'm not pushing pixels, you'll find me exploring the busy streets of South Bombay, hunting for rare second-hand books, or obsessing over the perfect kerning on a vintage poster.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8">
            <div className="reveal" style={{ transitionDelay: '0.2s' }}>
              <h4 className="font-serif italic text-2xl mb-4">Values</h4>
              <ul className="space-y-2 font-hand text-xl text-[#5B6333]">
                <li>• Clarity over cleverness</li>
                <li>• Empathy as a tool</li>
                <li>• Beauty in utility</li>
              </ul>
            </div>
            <div className="reveal" style={{ transitionDelay: '0.3s' }}>
              <h4 className="font-serif italic text-2xl mb-4">Inspiration</h4>
              <ul className="space-y-2 font-hand text-xl text-[#5B6333]">
                <li>• 70s Brutalism</li>
                <li>• Analog Synthesis</li>
                <li>• Street Typography</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 reveal order-1 md:order-2">
          <div className="relative">
            {/* Scrapbook elements for the "Me" image */}
            <div className="absolute -top-10 -right-4 stamp-circle bg-[#F7F3EB] dark:bg-[#121212] z-20 scale-75 rotate-12 flex flex-col items-center justify-center border-dashed border-[#910F19]">
              <span className="text-[10px]">VERIFIED</span>
              <span className="text-lg">2025</span>
            </div>
            
            <div className="photo-frame shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-1000 p-3 bg-white dark:bg-zinc-900 border border-black/5">
              <div className="corner-tl corner absolute top-2 left-2 w-4 h-4 border-t border-l border-black/10"></div>
              <div className="corner-tr corner absolute top-2 right-2 w-4 h-4 border-t border-r border-black/10"></div>
              <div className="aspect-[3/4] overflow-hidden grayscale contrast-125">
                <img 
                  src="https://i.ibb.co/bgsG47zW/Whats-App-Image-2026-02-17-at-7-36-09-PM.jpg" 
                  alt="Personal Photo" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
            </div>
            
            <div className="mt-8 flex justify-center">
              <div className="tape w-32 h-10 opacity-30 rotate-3"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;