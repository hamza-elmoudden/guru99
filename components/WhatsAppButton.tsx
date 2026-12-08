import { IconWhatsApp } from "./Icons";

/** Floating WhatsApp chat button (bottom-right), linked to the number from Sanity's Contact Info. */
export function WhatsAppButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed right-6 bottom-6 z-90 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-hover max-md:right-4 max-md:bottom-4 max-md:size-12"
    >
      <IconWhatsApp size={28} />
    </a>
  );
}
