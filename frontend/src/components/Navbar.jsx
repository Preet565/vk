import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Globe } from 'lucide-react';

const Navbar = ({ darkMode, setDarkMode, language, setLanguage, translations }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const t = translations[language].nav;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-gray-900/95 backdrop-blur-md shadow-lg'
            : 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1
              className={`text-xl sm:text-2xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
            >
              <span className="text-blue-600">VIRAT</span> KOHLI
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className={`font-medium transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {t.home}
            </button>
            <button
              onClick={() => scrollToSection('career')}
              className={`font-medium transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {t.career}
            </button>
            <button
              onClick={() => scrollToSection('stats')}
              className={`font-medium transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {t.stats}
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className={`font-medium transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {t.gallery}
            </button>
            <button
              onClick={() => scrollToSection('fanzone')}
              className={`font-medium transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {t.fanZone}
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Globe size={20} />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-gray-800 text-gray-300'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              <Globe size={18} />
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-gray-800 text-yellow-400'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-gray-800 text-gray-300'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden ${
            darkMode ? 'bg-gray-900/95' : 'bg-white/95'
          } backdrop-blur-md`}
        >
          <div className="px-4 pt-2 pb-4 space-y-2">
            <button
              onClick={() => scrollToSection('home')}
              className={`block w-full text-left py-2 px-4 rounded-lg transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:bg-gray-800'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {t.home}
            </button>
            <button
              onClick={() => scrollToSection('career')}
              className={`block w-full text-left py-2 px-4 rounded-lg transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:bg-gray-800'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {t.career}
            </button>
            <button
              onClick={() => scrollToSection('stats')}
              className={`block w-full text-left py-2 px-4 rounded-lg transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:bg-gray-800'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {t.stats}
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className={`block w-full text-left py-2 px-4 rounded-lg transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:bg-gray-800'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {t.gallery}
            </button>
            <button
              onClick={() => scrollToSection('fanzone')}
              className={`block w-full text-left py-2 px-4 rounded-lg transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:bg-gray-800'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {t.fanZone}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;