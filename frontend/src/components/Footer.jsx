import React from 'react';
import { Twitter, Instagram, Facebook, Heart } from 'lucide-react';
import { socialLinks } from '../mock';

const Footer = ({ darkMode }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`py-12 ${darkMode ? 'bg-gray-900 border-t border-gray-800' : 'bg-gray-900 text-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-blue-600">VIRAT</span> KOHLI
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Cricket legend, former Indian captain, and inspiration to millions worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#career" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Career
                </a>
              </li>
              <li>
                <a href="#stats" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Statistics
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#fanzone" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Fan Zone
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Follow</h4>
            <div className="flex space-x-4">
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 hover:bg-blue-600 rounded-full transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 hover:bg-pink-600 rounded-full transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 hover:bg-blue-700 rounded-full transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 sm:mb-0">
            © {currentYear} Virat Kohli. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center">
            Made with <Heart size={16} className="mx-1 text-red-500" /> for cricket fans worldwide
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;