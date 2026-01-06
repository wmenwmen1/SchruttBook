import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Authors from './pages/Authors';
import BookContent from './pages/BookContent';
import { CONTENT } from './constants';
import { Language } from './types';

// ScrollToTop component to handle scroll position on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const currentContent = CONTENT[language];

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar 
          language={language} 
          setLanguage={setLanguage} 
          navData={currentContent.nav}
        />
        
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  content={currentContent.home} 
                  btnText={currentContent.nav.buyNow} 
                />
              } 
            />
            <Route 
              path="/authors" 
              element={
                <Authors 
                  title={currentContent.authors.title} 
                  authors={currentContent.authors.list} 
                />
              } 
            />
            <Route 
              path="/content" 
              element={
                <BookContent 
                  title={currentContent.content.title}
                  description={currentContent.content.description}
                  sections={currentContent.content.sections} 
                />
              } 
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;