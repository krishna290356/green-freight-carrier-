import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/mock';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

export const FloatingButtons = () => {
  const handleWhatsAppClick = () => {
    trackWhatsAppClick('floating_button');
    const message = encodeURIComponent("Hi, I'm interested in your logistics services. Please provide more details.");
    window.open(`https://wa.me/${companyInfo.phone.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  const handlePhoneClick = () => {
    trackPhoneClick('floating_button', companyInfo.phone);
  };

  return (
    <div className="floating-buttons">
      <a 
        href={`tel:${companyInfo.phone}`}
        className="floating-btn floating-btn-call"
        aria-label="Call us"
        onClick={handlePhoneClick}
      >
        <Phone size={24} />
      </a>
      <button 
        onClick={handleWhatsAppClick}
        className="floating-btn floating-btn-whatsapp"
        aria-label="WhatsApp us"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
};
