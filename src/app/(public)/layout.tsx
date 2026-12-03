import type { ReactNode } from "react";
import { FloatingWhatsapp } from "@/components/sections/floating-whatsapp";

export default function PublicLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="min-h-screen">
      {children}
      <FloatingWhatsapp />
    </div>
  );
}
