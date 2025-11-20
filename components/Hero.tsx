import React from 'react';
import { CONTACT_INFO } from '../constants';
import { MessageCircle, Send } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="pt-32 pb-20 md:pt-48 md:pb-32 bg-vks-light px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-vks-dark tracking-tight mb-6 leading-tight">
          Легальный импорт и<br className="hidden md:block" /> сопровождение бизнеса
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-vks-dark/80 mb-10 font-light">
          ВКС — один партнёр для честного и безопасного бизнеса.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button className="text-base px-8 py-4 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              <MessageCircle className="w-5 h-5 mr-2" />
              Получить консультацию
            </Button>
          </a>
          
          <a 
            href={CONTACT_INFO.telegramUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center text-vks-brown font-medium hover:text-vks-dark transition-colors border-b border-transparent hover:border-vks-dark pb-0.5"
          >
            <Send className="w-4 h-4 mr-2 transform group-hover:translate-x-1 transition-transform" />
            Перейти в Telegram-канал
          </a>
        </div>
      </div>
    </section>
  );
};