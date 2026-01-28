
import React, { useState, useEffect } from 'react';
import { ViewMode } from '../types';

interface NavbarProps {
  viewMode: ViewMode;
  onToggleView: () => void;
  name: string;
}

const Navbar: React.FC<NavbarProps> = ({ viewMode, onToggleView, name }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter">
          <span className="text-primary">{name.split(' ')[0]}</span>
          <span className="text-slate-900">{name.split(' ')[1]}</span>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          </div>
          
          <button 
            onClick={onToggleView}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
              viewMode === ViewMode.ADMIN 
                ? 'bg-primary text-white' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {viewMode === ViewMode.ADMIN ? 'Exit CMS' : 'Admin Login'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
