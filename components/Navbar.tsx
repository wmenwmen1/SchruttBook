import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Globe, BookOpen } from 'lucide-react';
import { Language, NavData } from '../types';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  navData: NavData;
}

const Navbar: React.FC<NavbarProps> = ({ language, setLanguage, navData }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) => `
    relative px-3 py-2 text-sm font-medium transition-colors duration-200
    ${isActive(path) ? 'text-brand-800' : 'text-slate-500 hover:text-brand-600'}
  `;

  const activeUnderline = (path: string) => isActive(path) && (
    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-500 rounded-full" />
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo / Title Area */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
             <div className="bg-brand-500 text-white p-1.5 rounded-lg">
                <BookOpen size={20} />
             </div>
             <NavLink to="/" className="font-serif font-bold text-slate-800 text-lg hidden md:block">
               Gerdesmeier & Schrutt
             </NavLink>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-1 md:space-x-8">
            <NavLink to="/" className={linkClass('/')}>
              {navData.home}
              {activeUnderline('/')}
            </NavLink>
            <NavLink to="/authors" className={linkClass('/authors')}>
              {navData.authors}
              {activeUnderline('/authors')}
            </NavLink>
            <NavLink to="/content" className={linkClass('/content')}>
              {navData.content}
              {activeUnderline('/content')}
            </NavLink>
          </div>

          {/* Language Toggle */}
          <div className="flex items-center">
            <button
              onClick={() => setLanguage(language === 'en' ? 'de' : 'en')}
              className="flex items-center gap-2 text-sm text-slate-600 hover:text-brand-700 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-full transition-all border border-slate-200"
              aria-label="Toggle Language"
            >
              <Globe size={16} />
              <span className="uppercase font-semibold tracking-wider text-xs">{language}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;