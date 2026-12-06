import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mazhar Munir on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#0E0F12]/92 backdrop-blur-xl border border-white/15 p-2 sm:px-4 sm:py-2.5 text-[#F4F1EB] shadow-2xl transition-all duration-300 hover:bg-[#191B20] hover:border-[#B1111A]/60 hover:-translate-y-0.5"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-[#0E0F12]">
        <MessageCircle className="w-4 h-4 fill-current" />
      </span>
      <span className="hidden sm:inline text-[10.5px] font-semibold tracking-[0.16em] uppercase pr-1">
        WhatsApp
      </span>
    </a>
  );
}
