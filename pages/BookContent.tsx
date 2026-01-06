import React from 'react';
import { ContentSection } from '../types';
import { Check, BookOpen, ChevronRight } from 'lucide-react';

interface BookContentProps {
  title: string;
  description: string;
  sections: ContentSection[];
}

const BookContent: React.FC<BookContentProps> = ({ title, description, sections }) => {
  return (
    <div className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
       {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-white rounded-2xl shadow-lg shadow-brand-100 text-brand-600 mb-6 ring-1 ring-slate-100">
          <BookOpen size={36} strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 tracking-tight">{title}</h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">{description}</p>
      </div>

      {/* Content List */}
      <div className="grid gap-8">
        {sections.map((section, idx) => (
          <div 
            key={idx} 
            className="group bg-white rounded-2xl shadow-sm hover:shadow-xl hover:shadow-slate-200/50 border border-slate-100 overflow-hidden transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row">
                {/* Number Column / Header */}
                <div className="md:w-16 bg-brand-50/50 md:bg-white flex items-center md:justify-center px-6 py-4 md:py-0 border-b md:border-b-0 md:border-r border-slate-100">
                    <span className="text-sm font-bold text-brand-300 group-hover:text-brand-600 transition-colors">
                        {String(idx + 1).padStart(2, '0')}
                    </span>
                </div>

                {/* Content Body */}
                <div className="flex-1 p-6 md:p-8">
                    <h3 className="text-xl font-serif font-bold text-slate-800 mb-4 group-hover:text-brand-800 transition-colors">
                        {section.title}
                    </h3>
                    
                    <ul className="space-y-3">
                        {section.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start group/item">
                            <span className="mt-1.5 mr-3 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-300 group-hover/item:bg-brand-500 transition-colors"></span>
                            <span className="text-slate-600 leading-relaxed group-hover/item:text-slate-800 transition-colors">
                                {item}
                            </span>
                        </li>
                        ))}
                    </ul>
                </div>

                {/* Decorative Action (Desktop) */}
                <div className="hidden md:flex w-12 items-center justify-center text-slate-200 group-hover:text-brand-400 group-hover:translate-x-1 transition-all duration-300">
                    <ChevronRight size={24} />
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookContent;