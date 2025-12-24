import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Career from './components/Career';
import Stats from './components/Stats';
import Gallery from './components/Gallery';
import FanZone from './components/FanZone';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';
import { translations } from './mock';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }

    // Check for saved language preference
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    // Save theme preference
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    // Save language preference
    localStorage.setItem('language', language);
  }, [language]);

  return (
    <div className={darkMode ? 'dark bg-gray-900' : 'bg-white'}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
        translations={translations}
      />
      <Hero darkMode={darkMode} translations={translations} language={language} />
      <Career darkMode={darkMode} translations={translations} language={language} />
      <Stats darkMode={darkMode} translations={translations} language={language} />
      <Gallery darkMode={darkMode} translations={translations} language={language} />
      <FanZone darkMode={darkMode} translations={translations} language={language} />
      <Footer darkMode={darkMode} />
      <Toaster />
    </div>
  );
}

export default App;