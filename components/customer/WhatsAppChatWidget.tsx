
import React from 'react';
import { WhatsAppIcon } from '../Icons';

const WhatsAppChatWidget: React.FC = () => {
  // --- Configuration ---
  // IMPORTANT: Replace this with your actual WhatsApp Business phone number, including the country code without '+'.
  // For example, for a US number like +1 (555) 123-4567, you would use '15551234567'.
  const phoneNumber = '1234567890'; // Replace with a real number for production

  // Optional: Pre-filled message. URL-encode the text.
  const message = encodeURIComponent("Hello! I'm interested in one of your products.");
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="w-8 h-8" />
    </a>
  );
};

export default WhatsAppChatWidget;
