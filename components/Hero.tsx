
import React from 'react';

interface HeroProps {
  name: string;
  title: string;
  bio: string;
  onRequestDownload: () => void;
}

const Hero: React.FC<HeroProps> = ({ name, title, bio, onRequestDownload }) => {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
            Available for New Opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
            I'm <span className="text-primary">{name}</span>,<br />
            {title}
          </h1>
          <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
            {bio}
          </p>
          <div className="flex gap-4 pt-4">
            <button 
              onClick={onRequestDownload}
              className="bg-primary hover:bg-[#02846d] text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
            >
              Download Resume
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <a 
              href="#experience"
              className="px-8 py-4 rounded-xl font-semibold text-slate-600 border border-slate-200 hover:border-primary hover:text-primary transition-all"
            >
              View Work
            </a>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="w-64 h-64 md:w-96 md:h-96 bg-primary/5 rounded-3xl rotate-3 absolute -z-10 animate-pulse"></div>
          <img 
            src="https://picsum.photos/seed/nishat/800/800" 
            alt="Profile" 
            className="w-64 h-64 md:w-96 md:h-96 rounded-3xl object-cover shadow-2xl -rotate-2"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
