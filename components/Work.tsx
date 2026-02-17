import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROJECTS } from '../constants.ts';
import { Project } from '../types.ts';

const Work: React.FC = () => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      setImageLoaded(false);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  const handleProjectClick = (project: Project) => {
    if (project.id === 'typography') {
      navigate('/project/typography');
    } else if (project.id === 'illustrations') {
      navigate('/project/illustrations');
    } else if (project.id === 'creative-images') {
      navigate('/project/creative-images');
    } else {
      setSelectedProject(project);
    }
  };

  return (
    <section id="work" className="py-40 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 border-b border-black/5 dark:border-white/5 pb-10">
        <div className="reveal">
          <h2 className="text-5xl md:text-6xl font-serif editorial-title">
            Case <span className="italic text-[#910F19]">Selections</span>
          </h2>
        </div>
        <div className="mt-6 md:mt-0 reveal" style={{ transitionDelay: '0.2s' }}>
           <p className="font-hand text-2xl text-[#5B6333] -rotate-2">
             Volume 01 / Three Core Pillars
           </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-48">
        {PROJECTS.map((project, idx) => {
          const isStaggered = idx % 2 === 1;
          const isFullWidth = idx === 2;
          const isScrollProject = project.displayType === 'scroll';
          
          return (
            <div 
              key={project.id}
              className={`reveal group relative flex flex-col ${isStaggered ? 'md:translate-y-24' : ''} ${isFullWidth ? 'md:col-span-2 md:max-w-4xl md:mx-auto' : ''}`}
            >
              <div 
                className="relative p-4 bg-white dark:bg-zinc-900 shadow-xl transition-transform duration-700 group-hover:rotate-1"
                onClick={() => handleProjectClick(project)}
              >
                <div className="tape -top-3 left-10 opacity-40 rotate-[-5deg]"></div>
                <div className="tape -bottom-2 right-4 opacity-40 rotate-[12deg]"></div>
                
                <div className={`${isFullWidth ? 'aspect-[16/9]' : 'aspect-[4/5]'} bg-neutral-100 dark:bg-neutral-800 overflow-hidden relative cursor-pointer`}>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-[2s] ease-out group-hover:scale-105 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute top-4 left-4 font-hand text-2xl opacity-40 group-hover:opacity-100 transition-opacity">
                    #{idx + 1}
                  </div>
                  <div className="absolute inset-0 bg-[#910F19]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-black px-6 py-3 text-[10px] font-bold uppercase tracking-widest shadow-xl">
                      View Full Project
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 px-2">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-[9px] uppercase tracking-[0.4em] font-black text-[#910F19]">
                    {project.category}
                  </span>
                  <div className="h-[1px] w-8 bg-[#910F19]/20 group-hover:w-16 transition-all duration-700"></div>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-serif mb-4 leading-tight text-[#111111] dark:text-[#F7F3EB] group-hover:italic transition-all duration-500">
                  {project.title}
                </h3>
                
                <p className="text-sm font-light text-[#111111]/60 dark:text-[#F7F3EB]/60 max-w-sm mb-6">
                  {project.description}
                </p>
                
                <button 
                  onClick={() => handleProjectClick(project)}
                  className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold hover:text-[#910F19] transition-colors"
                >
                   <span>Enter Gallery</span>
                   <span className="text-lg">→</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Standard Gallery Modal for non-scroll projects */}
      {selectedProject && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-0 md:p-10">
          <div 
            className="absolute inset-0 bg-[#111111]/95 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          ></div>
          
          <div className="relative w-full max-w-7xl h-full md:h-[90vh] bg-[#F7F3EB] dark:bg-[#121212] overflow-hidden rounded-sm shadow-2xl flex flex-col md:flex-row">
            {/* Modal Info Sidebar */}
            <div className="w-full md:w-1/3 p-8 md:p-12 border-b md:border-b-0 md:border-r border-black/5 dark:border-white/5 flex flex-col justify-between overflow-y-auto">
              <div>
                <button 
                  className="mb-12 flex items-center space-x-3 text-[10px] uppercase font-bold tracking-widest opacity-40 hover:opacity-100 transition-opacity"
                  onClick={() => setSelectedProject(null)}
                >
                  <span className="text-xl">←</span>
                  <span>Back to selections</span>
                </button>
                
                <span className="text-xs uppercase tracking-[0.4em] font-black text-[#910F19] mb-4 block">
                  Archive / {selectedProject.category}
                </span>
                <h2 className="text-4xl md:text-5xl font-serif mb-8 editorial-title leading-tight">{selectedProject.title}</h2>
                <div className="space-y-6 text-base font-light opacity-80 leading-relaxed">
                  <p>{selectedProject.description}</p>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-black/5 dark:border-white/5">
                <span className="block font-hand text-2xl text-[#5B6333] mb-4 rotate-[-2deg]">Format: Case Study Strip</span>
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 leading-loose">
                  A collection of curated works representing the intersection of logic and expression.
                </p>
              </div>
            </div>

            {/* Modal Content Area */}
            <div className="w-full md:w-2/3 h-full overflow-y-auto bg-neutral-100 dark:bg-black/40 custom-scrollbar p-0 md:p-0 flex flex-col items-center relative">
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-neutral-100 dark:bg-[#121212] z-10">
                   <div className="flex flex-col items-center">
                     <div className="w-12 h-12 border-4 border-[#910F19]/20 border-t-[#910F19] rounded-full animate-spin mb-4"></div>
                     <p className="font-hand text-xl text-[#910F19]">Preparing the archive...</p>
                   </div>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full p-8 md:p-12">
                {[selectedProject.image, ...selectedProject.gallery].map((img, i) => (
                  <div key={i} className="photo-frame p-2 bg-white dark:bg-zinc-800 shadow-lg group">
                    <div className="aspect-square overflow-hidden bg-neutral-200">
                      <img 
                        src={img} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                        alt={`Work ${i}`} 
                        onLoad={() => setImageLoaded(true)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white dark:bg-zinc-900 shadow-lg flex items-center justify-center hover:rotate-90 transition-transform z-[210] border border-black/5"
              onClick={() => setSelectedProject(null)}
              aria-label="Close"
            >
              <span className="text-xl">✕</span>
            </button>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #910F19;
          border-radius: 10px;
        }
        .photo-frame {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </section>
  );
};

export default Work;