import React, { useState } from 'react';
import { statsData, achievements } from '../mock';
import { Trophy, Award, Medal, Star } from 'lucide-react';

const Stats = ({ darkMode, translations, language }) => {
  const [selectedFormat, setSelectedFormat] = useState('ODI');
  const t = translations[language].stats;

  const getAchievementIcon = (iconName) => {
    switch (iconName) {
      case 'Trophy':
        return <Trophy size={32} className="text-orange-500" />;
      case 'Medal':
        return <Medal size={32} className="text-blue-600" />;
      case 'Star':
        return <Star size={32} className="text-orange-500" />;
      default:
        return <Award size={32} className="text-blue-600" />;
    }
  };

  const currentStats = statsData.batting[selectedFormat];

  return (
    <section id="stats" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {t.title}
          </h2>
          <p className={`text-lg sm:text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {t.subtitle}
          </p>
        </div>

        {/* Format Selector */}
        <div className="flex justify-center mb-12">
          <div className={`inline-flex rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} p-1`}>
            {['ODI', 'Test', 'T20I'].map((format) => (
              <button
                key={format}
                onClick={() => setSelectedFormat(format)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedFormat === format
                    ? 'bg-blue-600 text-white shadow-lg'
                    : darkMode
                    ? 'text-gray-300 hover:bg-gray-600'
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                {format}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-20">
          <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300`}>
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {currentStats.matches}
            </div>
            <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>
              Matches
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300`}>
            <div className="text-4xl font-bold text-orange-500 mb-2">
              {currentStats.runs.toLocaleString()}
            </div>
            <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>
              Runs
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300`}>
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {currentStats.average}
            </div>
            <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>
              Average
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300`}>
            <div className="text-4xl font-bold text-orange-500 mb-2">
              {currentStats.hundreds}
            </div>
            <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>
              Hundreds
            </div>
          </div>
          <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300`}>
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {currentStats.fifties}
            </div>
            <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>
              Fifties
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-16">
          <h3 className={`text-3xl font-bold text-center mb-10 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Major Achievements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`${
                  darkMode ? 'bg-gray-700' : 'bg-gray-50'
                } rounded-2xl p-6 transform hover:scale-105 transition-all duration-300 hover:shadow-xl`}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {getAchievementIcon(achievement.icon)}
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {achievement.title}
                    </h4>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {achievement.year}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;