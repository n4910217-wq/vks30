import React from 'react';
import { COMPANY_NAME, CONTACT_INFO } from '../constants';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-vks-dark text-vks-light pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12 border-b border-white/10 pb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold tracking-wide uppercase text-white">{COMPANY_NAME}</h2>
            <p className="text-sm text-white/60 max-w-xs leading-relaxed">
              Более 25 лет опыта. Работаем официально. Собственный Таможенный Склад.
            </p>
          </div>

          {/* Navigation Links - reusing structure conceptually */}
          <div className="space-y-4">
             <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Навигация</h3>
             <ul className="space-y-2">
                <li><a href="#hero" className="text-white/70 hover:text-white transition-colors">Главная</a></li>
                <li><a href="#about" className="text-white/70 hover:text-white transition-colors">О компании</a></li>
                <li><a href="#services" className="text-white/70 hover:text-white transition-colors">Услуги</a></li>
                <li><a href="#contact" className="text-white/70 hover:text-white transition-colors">Контакты</a></li>
             </ul>
          </div>

          {/* Contacts */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Свяжитесь с нами</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="hover:text-white transition-colors">
                <a href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a>
              </li>
              <li className="hover:text-white transition-colors">
                <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">Написать в WhatsApp</a>
              </li>
              <li className="hover:text-white transition-colors">
                <a href={CONTACT_INFO.telegramUrl} target="_blank" rel="noopener noreferrer">Telegram-канал</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center text-xs text-white/40">
          <p>&copy; {currentYear} {COMPANY_NAME}. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};