import React from 'react';
import { Author } from '../types';

interface AuthorsProps {
  title: string;
  authors: Author[];
}

const Authors: React.FC<AuthorsProps> = ({ title, authors }) => {
  return (
    <div className="relative min-h-[80vh] py-20 overflow-hidden animate-fade-in-up">
       {/* Background Decoration */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-[10%] left-[5%] w-96 h-96 bg-brand-100/40 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
          <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-blue-50/60 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
       </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 relative inline-block">
            {title}
            <div className="absolute -bottom-3 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-brand-500 to-transparent rounded-full opacity-60"></div>
          </h1>
        </div>

        <div className="grid gap-16 lg:gap-24">
          {authors.map((author, index) => (
            <div 
              key={index} 
              className={`relative group flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-10 lg:gap-16 items-center`}
            >
               {/* Card Background for Mobile / Decoration for Desktop */}
               <div className={`absolute inset-0 bg-white/40 backdrop-blur-sm rounded-3xl -z-10 md:hidden shadow-lg border border-white/50`}></div>

              {/* Image Container */}
              <div className="w-full md:w-5/12 flex justify-center">
                <div className="relative">
                   {/* Spinning or static rings */}
                  <div className="absolute inset-0 rounded-full border border-slate-200 scale-110"></div>
                  <div className="absolute inset-0 rounded-full border border-brand-100 scale-125 opacity-50"></div>
                  
                  <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-2 bg-white shadow-2xl shadow-brand-900/10">
                    <div className="w-full h-full rounded-full overflow-hidden relative">
                        <img 
                            src={author.image} 
                            alt={author.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                const span = document.createElement('span');
                                span.innerText = author.name.charAt(0);
                                span.className = 'absolute inset-0 flex items-center justify-center text-6xl font-serif text-slate-300 bg-slate-100';
                                e.currentTarget.parentElement?.appendChild(span);
                            }}
                        />
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Container */}
              <div className="w-full md:w-7/12 text-center md:text-left">
                <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-64 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-2xl -z-10 pointer-events-none rounded-full"></div>
                
                <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6 group-hover:text-brand-800 transition-colors">
                  {author.name}
                </h2>
                <div className="prose prose-lg text-slate-600 leading-relaxed font-light">
                  <p>{author.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Authors;