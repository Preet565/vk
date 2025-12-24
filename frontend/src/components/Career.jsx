import React, { useState } from 'react';
import { careerTimeline } from '../mock';
import { Calendar, Award, Star } from 'lucide-react';

const Career = ({ darkMode, translations, language }) => {
  const [expandedId, setExpandedId] = useState(null);
  const t = translations[language].career;

  const getIcon = (type) => {
    switch (type) {
      case 'achievement':
        return <Award className="text-orange-500" size={24} />;
      case 'leadership':
        return <Star className="text-blue-600" size={24} />;
      default:
        return <Calendar className="text-blue-600" size={24} />;
    }
  };

  return (
    <section id="career" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {t.title}
          </h2>
          <p className={`text-lg sm:text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {t.subtitle}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className={`absolute left-1/2 transform -translate-x-1/2 w-1 h-full ${darkMode ? 'bg-gray-700' : 'bg-gray-300'} hidden lg:block`}></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {careerTimeline.map((item, index) => (
              <div
                key={item.id}
                className={`relative flex flex-col lg:flex-row items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div
                    className={`${
                      darkMode ? 'bg-gray-800' : 'bg-white'
                    } rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300 cursor-pointer`}
                    onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-blue-600">{item.year}</span>
                      {getIcon(item.type)}
                    </div>
                    <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {item.title}
                    </h3>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} leading-relaxed`}>
                      {item.description}
                    </p>
                    {expandedId === item.id && (
                      <div className="mt-4 animate-fade-in">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden lg:flex w-2/12 justify-center">
                  <div className={`w-6 h-6 rounded-full ${darkMode ? 'bg-blue-600' : 'bg-blue-600'} border-4 ${darkMode ? 'border-gray-900' : 'border-gray-50'} z-10`}></div>
                </div>

                {/* Spacer */}
                <div className="hidden lg:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;