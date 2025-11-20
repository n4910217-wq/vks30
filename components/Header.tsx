import React, { useState } from 'react';
import { Menu, X, MessageCircle, Send } from 'lucide-react';
import { COMPANY_NAME, NAV_ITEMS, CONTACT_INFO } from '../constants';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-vks-light/95 backdrop-blur-sm border-b border-vks-beige/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Text */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#hero" className="text-vks-dark font-bold text-lg sm:text-xl tracking-wide uppercase hover:opacity-80 transition-opacity">
              {COMPANY_NAME}
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-vks-dark hover:text-vks-brown px-1 py-2 text-sm font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex flex-col items-end space-y-1">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-sm text-white bg-vks-brown hover:bg-vks-dark transition-colors"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Консультация
            </a>
            <a 
              href={CONTACT_INFO.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-vks-brown hover:text-vks-dark hover:underline flex items-center"
            >
              <Send className="w-3 h-3 mr-1" /> Telegram-канал
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-vks-dark hover:text-vks-brown hover:bg-vks-beige/20 focus:outline-none"
            >
              <span className="sr-only">Открыть меню</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-vks-light border-t border-vks-beige/30">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleNavClick}
                className="text-vks-dark hover:text-vks-brown hover:bg-vks-beige/20 block px-3 py-2 rounded-md text-base font-medium"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 pb-2 border-t border-vks-beige/20 mt-4">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-base font-medium rounded-sm text-white bg-vks-brown hover:bg-vks-dark mb-2"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Консультация в WhatsApp
                </a>
                <a
                  href={CONTACT_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center px-4 py-2 text-base font-medium text-vks-brown hover:bg-vks-beige/10"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Telegram-канал
                </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};