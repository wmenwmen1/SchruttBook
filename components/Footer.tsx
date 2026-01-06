import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-slate-500 text-sm font-serif italic">
          &copy; {new Date().getFullYear()} Frankfurt School Verlag. All rights reserved.
        </p>
        <p className="text-slate-400 text-xs mt-2">
          Central Banks and Financial Markets – An Integrated Perspective
        </p>
      </div>
    </footer>
  );
};

export default Footer;