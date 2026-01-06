import React from 'react';
import { HomeContent } from '../types';
import { ArrowRight, Book, Anchor, Target } from 'lucide-react';

// Pfad zum Buchcover im "Images"-Ordner (relativ zur index.html)
const bookCover = './Images/book_cover.jpg';

interface HomeProps {
  content: HomeContent;
  btnText: string;
}

const Home: React.FC<HomeProps> = ({ content, btnText }) => {
  return (
    <div className="animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-sky-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            
            {/* Text Content */}
            <div className="lg:col-span-7 text-center lg:text-left mb-12 lg:mb-0">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/60 border border-brand-100 text-brand-700 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm shadow-sm">
                Frankfurt School Verlag
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
                {content.title}
              </h1>
              <p className="text-xl sm:text-2xl text-slate-600 font-light mb-10 leading-relaxed">
                {content.subtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                  href="https://forum.frankfurt-school.de/publikationen/central-banks-and-financial-markets/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex justify-center items-center px-8 py-4 text-base font-semibold rounded-xl text-white bg-brand-800 overflow-hidden transition-all duration-300 shadow-[0_10px_20px_-10px_rgba(7,89,133,0.5)] hover:shadow-[0_20px_30px_-10px_rgba(7,89,133,0.6)] hover:-translate-y-0.5"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                  <span className="relative flex items-center">
                    {btnText}
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </div>
            </div>

            {/* Book Visual */}
            <div className="lg:col-span-5 relative perspective-1000">
              <div className="relative mx-auto w-64 lg:w-80 transform rotate-y-6 hover:rotate-y-0 transition-transform duration-700 ease-out cursor-pointer group">
                {/* Book Cover Image Container */}
                <div className="relative rounded-r-lg shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] bg-slate-900 min-h-[400px]">
                    <img 
                      src={bookCover} 
                      alt="Central Banks and Financial Markets Book Cover" 
                      className="relative z-10 w-full h-auto rounded-r-sm object-cover border-l-[3px] border-l-white/20"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement?.classList.add('bg-slate-200', 'flex', 'items-center', 'justify-center');
                        const span = document.createElement('span');
                        span.innerText = 'Book Cover';
                        span.className = 'text-slate-400 font-bold';
                        e.currentTarget.parentElement?.appendChild(span);
                      }}
                    />
                     {/* Gloss effect */}
                    <div className="absolute inset-0 z-20 bg-gradient-to-tr from-white/0 via-white/10 to-white/30 rounded-r-sm pointer-events-none mix-blend-overlay"></div>
                    {/* Spine Shadow */}
                    <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/20 to-transparent z-20 pointer-events-none"></div>
                </div>
                
                {/* Floor Shadow */}
                <div className="absolute -bottom-8 left-4 right-4 h-6 bg-brand-900/20 blur-xl rounded-full transform scale-y-50"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Cards Section */}
      <section className="relative py-20">
         {/* Subtle background separation */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-slate-50/80 to-slate-100/50 -skew-y-2 transform origin-top-left z-0"></div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Core Message Card */}
            <div className="group relative bg-white/70 backdrop-blur-md p-1 rounded-2xl shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-brand-900/10 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-brand-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative h-full bg-white/50 rounded-xl p-8 border border-white/60">
                <div className="bg-gradient-to-br from-brand-100 to-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-brand-700 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  <Target size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif font-bold text-slate-900 mb-4">{content.coreMessageTitle}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {content.coreMessageText}
                </p>
              </div>
            </div>

            {/* Goal Card */}
            <div className="group relative bg-white/70 backdrop-blur-md p-1 rounded-2xl shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-brand-900/10 transition-all duration-300 hover:-translate-y-1">
               <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-brand-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <div className="relative h-full bg-white/50 rounded-xl p-8 border border-white/60">
                <div className="bg-gradient-to-br from-brand-100 to-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-brand-700 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  <Book size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif font-bold text-slate-900 mb-4">{content.goalTitle}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {content.goalText}
                </p>
              </div>
            </div>

            {/* Analogy Card (Featured) */}
            <div className="group relative bg-brand-900 p-1 rounded-2xl shadow-xl shadow-brand-900/30 hover:shadow-2xl hover:shadow-brand-900/40 transition-all duration-300 hover:-translate-y-1">
               <div className="absolute inset-0 bg-gradient-to-br from-brand-800 to-brand-950 rounded-2xl"></div>
               <div className="relative h-full rounded-xl p-8 overflow-hidden">
                  {/* Decorative faint circle */}
                  <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
                  
                  <div className="bg-white/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-brand-100 backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    <Anchor size={28} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-4 text-white">{content.analogyTitle}</h3>
                  <p className="text-brand-100/90 leading-relaxed text-sm">
                    {content.analogyText}
                  </p>
               </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;