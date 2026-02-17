
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-32 px-6 max-w-7xl mx-auto border-t border-[#5B6333]/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5 reveal">
          <h2 className="text-5xl md:text-7xl font-serif mb-8 italic text-[#910F19]">Let's talk.</h2>
          <p className="text-xl text-[#111111]/70 dark:text-[#F7F3EB]/70 mb-12 font-light">
            I'm currently available for freelance opportunities and long-term partnerships. 
            Have an idea? Drop me a line.
          </p>
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-widest text-[#5B6333] font-bold">Socials</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-[#910F19] transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-[#910F19] transition-colors">Dribbble</a>
              <a href="#" className="hover:text-[#910F19] transition-colors">Instagram</a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 reveal">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-[#5B6333] font-bold">Your Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-transparent border-b border-[#5B6333]/30 py-4 focus:outline-none focus:border-[#910F19] transition-colors dark:text-[#F7F3EB]"
                  placeholder="John Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-[#5B6333] font-bold">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-transparent border-b border-[#5B6333]/30 py-4 focus:outline-none focus:border-[#910F19] transition-colors dark:text-[#F7F3EB]"
                  placeholder="john@example.com"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-[#5B6333] font-bold">Your Message</label>
              <textarea 
                rows={4} 
                required
                className="w-full bg-transparent border-b border-[#5B6333]/30 py-4 focus:outline-none focus:border-[#910F19] transition-colors resize-none dark:text-[#F7F3EB]"
                placeholder="Tell me about your project..."
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
              />
            </div>
            <button 
              type="submit"
              className="px-12 py-5 bg-[#910F19] text-white uppercase tracking-[0.3em] text-sm hover:bg-[#111111] dark:hover:bg-white dark:hover:text-[#111111] transition-all font-medium"
            >
              {submitted ? 'Message Sent' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
