
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center border-t border-black/5 dark:border-white/5 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 stamp-circle bg-[#F7F3EB] dark:bg-[#121212] flex items-center justify-center opacity-40 scale-75">
         <span>OK</span>
      </div>
      
      <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40">© {new Date().getFullYear()} Arpita Ambad</p>
      
      <div className="flex space-x-10 mt-6 md:mt-0">
        <a href="#" className="text-[10px] uppercase tracking-widest font-black hover:text-[#910F19] transition-colors">Privacy Policy</a>
        <a href="#" className="text-[10px] uppercase tracking-widest font-black hover:text-[#910F19] transition-colors">Instagram</a>
        <a href="#" className="text-[10px] uppercase tracking-widest font-black hover:text-[#910F19] transition-colors">LinkedIn</a>
      </div>
      
      <p className="font-hand text-xl text-[#910F19] mt-6 md:mt-0 -rotate-3">Made with intention*</p>
    </footer>
  );
};

export default Footer;
