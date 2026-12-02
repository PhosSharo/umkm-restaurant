import { floatingWa, waMessages } from "@/lib/data";
import { waLink } from "@/lib/utils";

export default function WhatsAppFab() {
  return (
    <a
      href={waLink(waMessages.generic)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floatingWa.label}
      className="wa-pulse fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-[#25d366] px-4 font-bold text-white shadow-soft transition active:scale-95 hover:brightness-95 md:h-16 md:px-6"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
        <path d="M12.04 2a9.9 9.9 0 00-8.5 14.9L2 22l5.25-1.4A9.9 9.9 0 1012.04 2zm5.8 14.1c-.25.7-1.45 1.3-2 1.4-.5.1-1.1.1-1.8-.1a14 14 0 01-1.6-.6c-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.300 2.400 1.500.3.1.5.1.6-.1l.9-1.100c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.2 1.400z" />
      </svg>
      <span className="hidden sm:inline">{floatingWa.label}</span>
    </a>
  );
}
