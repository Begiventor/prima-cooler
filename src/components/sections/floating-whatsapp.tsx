import { getWhatsappUrl } from "@/lib/links";
import { WhatsappIcon } from "@/components/sections/whatsapp-icon";

export function FloatingWhatsapp() {
  return (
    <a
      href={getWhatsappUrl("Halo Prima Cooler, saya ingin konsultasi layanan.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Prima Cooler melalui WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 grid size-12 place-items-center rounded-full bg-whatsapp text-on-whatsapp shadow-md hover:-translate-y-1 sm:right-6"
    >
      <WhatsappIcon className="size-7" />
    </a>
  );
}
