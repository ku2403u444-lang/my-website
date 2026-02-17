
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-40 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-20 items-start">
        <div className="md:col-span-5 reveal relative">
          {/* Collage Photo */}
          <div className="relative p-6 bg-white dark:bg-zinc-900 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-1000">
             <div className="paper-clip -top-4 left-8 border-neutral-400 dark:border-neutral-700"></div>
             <div className="tape -top-4 right-1/4 opacity-40 rotate-12"></div>
             
             <div className="aspect-[3/4] overflow-hidden bg-neutral-100">
                <img 
                  src="https://picsum.photos/seed/arpita_portrait/1000/1300" 
                  alt="Arpita" 
                  className="w-full h-full object-cover grayscale brightness-105 hover:grayscale-0 transition-all duration-1000"
                />
             </div>
             <div className="mt-6 flex justify-between items-center px-2">
                <span className="font-hand text-xl text-neutral-500 italic">"The process"</span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-30">Mumbai, 2025</span>
             </div>
          </div>
        </div>
        
        <div className="md:col-span-7 flex flex-col pt-10">
          <div className="reveal">
            <span className="text-xs uppercase tracking-[0.8em] font-black text-[#5B6333] mb-8 block">Brief Biography</span>
            <h2 className="text-4xl md:text-6xl font-serif editorial-title mb-12">
              Building <span className="italic text-[#910F19]">tactile systems</span> in a digital-first world.
            </h2>
          </div>
          
          <div className="max-w-xl space-y-10 reveal" style={{ transitionDelay: '0.2s' }}>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-[#111111]/80 dark:text-[#F7F3EB]/80 font-cursive">
              I am Arpita—a designer who believes that every pixel should serve a purpose and every interaction should tell a part of the brand's larger narrative.
            </p>
            
            <p className="text-lg font-light leading-relaxed text-[#111111]/70 dark:text-[#F7F3EB]/70">
              My methodology balances the Swiss principles of typography and grid systems with the fluid, emotional quality of manual illustration. I aim to create work that doesn't just solve problems, but lingers in the user's mind long after the screen is off.
            </p>
            
            <div className="pt-8 border-t border-black/5 dark:border-white/5 flex flex-wrap gap-8">
               <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-black tracking-widest text-[#910F19] mb-3">Disciplines</span>
                  <ul className="font-hand text-lg text-[#5B6333]">
                     <li>UX Architecture</li>
                     <li>High-Fidelity UI</li>
                     <li>Graphic Illustration</li>
                  </ul>
               </div>
               <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-black tracking-widest text-[#910F19] mb-3">Interests</span>
                  <ul className="font-hand text-lg text-[#5B6333]">
                     <li>Analog Photography</li>
                     <li>Minimalist Systems</li>
                     <li>Visual Poetry</li>
                  </ul>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
