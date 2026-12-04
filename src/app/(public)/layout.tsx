import type { ReactNode } from "react";
import { FloatingPhone } from "@/components/sections/floating-phone";
import { FloatingWhatsapp } from "@/components/sections/floating-whatsapp";

export default function PublicLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="min-h-screen">
      {children}
      <FloatingPhone />
      <FloatingWhatsapp />
    </div>
  );
}
