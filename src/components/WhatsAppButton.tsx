import React from 'react';
import { whatsappLink } from '../data/contactData';

/** Official WhatsApp glyph. */
function WhatsAppGlyph({ className }: {className?: string;}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true">
      
      <path d="M16.04 4C9.9 4 4.92 8.98 4.92 15.12c0 1.96.51 3.88 1.49 5.57L4.5 28l7.5-1.87a11.1 11.1 0 0 0 4.04.76c6.14 0 11.12-4.98 11.12-11.12S22.18 4 16.04 4Zm0 20.2c-1.28 0-2.54-.27-3.7-.79l-.53-.24-4.45 1.11 1.13-4.33-.27-.55a9.06 9.06 0 0 1-1.04-4.28c0-5 4.07-9.07 9.07-9.07s9.06 4.07 9.06 9.07-4.07 9.08-9.07 9.08Zm5.12-6.54c-.28-.14-1.72-.85-1.99-.94-.27-.1-.46-.15-.66.14-.19.28-.76.94-.93 1.13-.17.19-.34.21-.62.07a7.4 7.4 0 0 1-2.19-1.35 8.2 8.2 0 0 1-1.51-1.88c-.16-.28-.02-.43.12-.57.14-.14.34-.36.5-.55.11-.13.18-.26.27-.43.09-.18.05-.34-.02-.48-.07-.14-.66-1.59-.9-2.17-.24-.57-.48-.49-.66-.5h-.56c-.19 0-.5.07-.76.36-.26.28-1 .97-1 2.38 0 1.4 1.02 2.76 1.16 2.95.14.19 1.98 3.16 4.86 4.32 2.4.96 2.88.83 3.4.78.52-.05 1.7-.69 1.94-1.36.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.54-.33Z" />
    </svg>);

}

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#1F8C4C] px-4 py-3 text-ivory shadow-[0_14px_34px_-12px_rgba(11,32,20,0.6)] transition-[background-color,transform] duration-200 ease-premium hover:bg-[#177040] active:translate-y-px sm:bottom-8 sm:right-8">
      
      <WhatsAppGlyph className="h-6 w-6" />
      <span className="hidden font-display text-[12px] font-bold uppercase tracking-overline sm:inline">
        Chat With Us on WhatsApp
      </span>
    </a>);

}

export { WhatsAppGlyph };