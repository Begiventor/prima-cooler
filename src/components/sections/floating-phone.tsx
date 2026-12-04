import { PhoneIcon } from "@/components/sections/phone-icon";
import { createPhoneUrl } from "@/lib/contact-links";

export function FloatingPhone() {
  return (
    <a
      href={createPhoneUrl()}
      aria-label="Telepon Prima Cooler"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-50 grid size-16 place-items-center rounded-full border border-line bg-surface text-brand shadow-md transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:left-6"
      title="Telepon Prima Cooler."
    >
      <PhoneIcon className="size-9" />
    </a>
  );
}
