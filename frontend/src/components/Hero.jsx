import React, { useState, useEffect } from 'react';
import { heroData } from '../mock';

const Hero = ({ darkMode, translations, language }) => {
  const [counters, setCounters] = useState({
    runs: 0,
    centuries: 0,
    followers: 0,
    awards: 0
  });

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const runIncrement = heroData.stats.runs / steps;
    const centuriesIncrement = heroData.stats.centuries / steps;
    const followersIncrement = heroData.stats.followers / steps;
    const awardsIncrement = heroData.stats.awards / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      if (currentStep < steps) {
        setCounters({
          runs: Math.min(Math.floor(runIncrement * currentStep), heroData.stats.runs),
          centuries: Math.min(Math.floor(centuriesIncrement * currentStep), heroData.stats.centuries),
          followers: Math.min(Math.floor(followersIncrement * currentStep), heroData.stats.followers),
          awards: Math.min(Math.floor(awardsIncrement * currentStep), heroData.stats.awards)
        });
        currentStep++;
      } else {
        clearInterval(timer);
        setCounters(heroData.stats);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const t = translations[language].hero;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroData.heroImage}
          alt="Virat Kohli"
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-b from-gray-900/80 via-gray-900/70 to-gray-900' : 'bg-gradient-to-b from-white/50 via-blue-900/60 to-blue-900/80'}`}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-6 mb-12 animate-fade-in">
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-tight">
            {heroData.name}
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-blue-200 font-medium">
            {heroData.title}
          </p>
          <p className="text-lg sm:text-xl text-orange-400 italic font-semibold">
            "{heroData.tagline}"
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
          <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/90'} backdrop-blur-sm rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-transform duration-300`}>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-600 mb-2">
              {counters.runs.toLocaleString()}+
            </div>
            <div className={`text-sm sm:text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium`}>
              {t.runs}
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/90'} backdrop-blur-sm rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-transform duration-300`}>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-500 mb-2">
              {counters.centuries}+
            </div>
            <div className={`text-sm sm:text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium`}>
              {t.centuries}
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/90'} backdrop-blur-sm rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-transform duration-300`}>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-600 mb-2">
              {counters.followers}M+
            </div>
            <div className={`text-sm sm:text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium`}>
              {t.followers}
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-800/80' : 'bg-white/90'} backdrop-blur-sm rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-transform duration-300`}>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-500 mb-2">
              {counters.awards}+
            </div>
            <div className={`text-sm sm:text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium`}>
              {t.awards}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className={`w-6 h-10 rounded-full border-2 ${darkMode ? 'border-white' : 'border-white'} flex items-start justify-center p-2`}>
          <div className={`w-1 h-2 ${darkMode ? 'bg-white' : 'bg-white'} rounded-full animate-scroll`}></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;