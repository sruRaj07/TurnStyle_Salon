import { MessageCircleMore } from 'lucide-react';
import salonConfig from '../data/salonConfig.json';

const WhatsAppButton = () => {
  const phoneNumber = salonConfig.phone.replace(/[^\d]/g, '');
  const href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(salonConfig.whatsappMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-5 py-4 text-sm font-semibold text-white shadow-luxe transition duration-300 hover:-translate-y-1"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircleMore size={20} />
      WhatsApp
    </a>
  );
};

export default WhatsAppButton;
