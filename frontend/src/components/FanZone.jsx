import React, { useState } from 'react';
import { Twitter, Instagram, Facebook, Send } from 'lucide-react';
import { socialLinks } from '../mock';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const FanZone = ({ darkMode, translations, language }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const t = translations[language].fanZone;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/fan-messages`, formData);
      
      if (response.data.success) {
        toast({
          title: language === 'en' ? "Message Sent!" : "संदेश भेजा गया!",
          description: language === 'en' 
            ? "Thank you for your support! Your message has been received." 
            : "आपके समर्थन के लिए धन्यवाद! आपका संदेश प्राप्त हो गया है।",
        });
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Error submitting fan message:', error);
      toast({
        title: language === 'en' ? "Error" : "त्रुटि",
        description: language === 'en' 
          ? "Failed to send message. Please try again." 
          : "संदेश भेजने में विफल। कृपया पुनः प्रयास करें।",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="fanzone" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {t.title}
          </h2>
          <p className={`text-lg sm:text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {t.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Social Media Section */}
          <div className="space-y-8">
            <div>
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Connect on Social Media
              </h3>
              <div className="space-y-4">
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
                    darkMode
                      ? 'bg-gray-700 hover:bg-blue-600'
                      : 'bg-gray-50 hover:bg-blue-50'
                  } transform hover:scale-105`}
                >
                  <div className="p-3 bg-blue-500 rounded-full">
                    <Twitter className="text-white" size={24} />
                  </div>
                  <div>
                    <div className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Twitter
                    </div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      @imVkohli
                    </div>
                  </div>
                </a>
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
                    darkMode
                      ? 'bg-gray-700 hover:bg-pink-600'
                      : 'bg-gray-50 hover:bg-pink-50'
                  } transform hover:scale-105`}
                >
                  <div className="p-3 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-full">
                    <Instagram className="text-white" size={24} />
                  </div>
                  <div>
                    <div className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Instagram
                    </div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      @virat.kohli
                    </div>
                  </div>
                </a>
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
                    darkMode
                      ? 'bg-gray-700 hover:bg-blue-700'
                      : 'bg-gray-50 hover:bg-blue-50'
                  } transform hover:scale-105`}
                >
                  <div className="p-3 bg-blue-600 rounded-full">
                    <Facebook className="text-white" size={24} />
                  </div>
                  <div>
                    <div className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Facebook
                    </div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      virat.kohli
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.namePlaceholder}
                  required
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                    darkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500'
                  }`}
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.emailPlaceholder}
                  required
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                    darkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500'
                  }`}
                />
              </div>
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.messagePlaceholder}
                  required
                  rows="5"
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none ${
                    darkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500'
                  }`}
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-orange-500 text-white font-bold py-4 rounded-xl hover:from-blue-700 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <span>{isSubmitting ? 'Sending...' : t.submit}</span>
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FanZone;