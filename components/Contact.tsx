import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants';
import { MapPin, Phone, MessageCircle, Send } from 'lucide-react';
import { Button } from './Button';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    comment: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert(`Спасибо, ${formState.name}! Ваш запрос отправлен. Мы свяжемся с вами по телефону ${formState.phone}.`);
      setIsSubmitting(false);
      setFormState({ name: '', phone: '', comment: '' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold text-vks-dark mb-12 uppercase tracking-wider text-center md:text-left">Контакты</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-vks-brown mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-vks-dark mb-1">Адрес</h3>
                  <p className="text-gray-600">{CONTACT_INFO.address}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-vks-brown mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-vks-dark mb-1">Телефон</h3>
                  <a href={`tel:${CONTACT_INFO.phone}`} className="text-gray-600 hover:text-vks-brown transition-colors">
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6 space-y-4">
              <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="block max-w-xs">
                <Button fullWidth className="justify-center bg-[#25D366] hover:bg-[#128C7E] text-white border-transparent">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Написать в WhatsApp
                </Button>
              </a>
              <a href={CONTACT_INFO.telegramUrl} target="_blank" rel="noopener noreferrer" className="block max-w-xs">
                <Button variant="outline" fullWidth className="justify-center border-[#0088cc] text-[#0088cc] hover:bg-[#0088cc] hover:text-white">
                  <Send className="w-5 h-5 mr-2" />
                  Telegram-канал ВКС
                </Button>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-vks-light p-8 rounded-sm shadow-sm border border-vks-beige/30">
            <h3 className="text-xl font-bold text-vks-dark mb-6">Оставить заявку</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-vks-dark mb-2">Имя</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 bg-white border border-vks-beige rounded-sm focus:ring-2 focus:ring-vks-brown focus:border-transparent outline-none transition-all"
                  placeholder="Иван Иванов"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-vks-dark mb-2">Телефон</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formState.phone}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 bg-white border border-vks-beige rounded-sm focus:ring-2 focus:ring-vks-brown focus:border-transparent outline-none transition-all"
                  placeholder="+7 (999) 000-00-00"
                />
              </div>

              <div>
                <label htmlFor="comment" className="block text-sm font-medium text-vks-dark mb-2">Комментарий</label>
                <textarea
                  id="comment"
                  name="comment"
                  rows={4}
                  value={formState.comment}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 bg-white border border-vks-beige rounded-sm focus:ring-2 focus:ring-vks-brown focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Ваш вопрос..."
                />
              </div>

              <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Отправка...' : 'Отправить запрос'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};