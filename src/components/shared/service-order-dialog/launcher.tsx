"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import type { ServiceOrderOption } from "./types";

const LazyServiceOrderDialog = dynamic(
  () => import("./dialog").then((module) => module.ServiceOrderDialog),
  { loading: () => null },
);

interface ServiceOrderLauncherProps {
  href: string;
  label: string;
  serviceName: string;
  types: readonly ServiceOrderOption[];
  complaints: readonly ServiceOrderOption[];
  className?: string;
  children?: ReactNode;
  initialType?: string;
  initialComplaint?: string;
}

export function ServiceOrderLauncher({
  href,
  label,
  serviceName,
  types,
  complaints,
  className,
  children,
  initialType,
  initialComplaint,
}: ServiceOrderLauncherProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <a
        aria-label={label}
        className={className}
        href={href}
        onClick={(event) => {
          event.preventDefault();
          setIsOpen(true);
        }}
        rel="noopener noreferrer"
        target="_blank"
      >
        {children ?? label}
      </a>
      {isOpen ? (
        <LazyServiceOrderDialog
          complaints={complaints}
          initialComplaint={initialComplaint}
          initialType={initialType}
          onClose={() => setIsOpen(false)}
          serviceName={serviceName}
          types={types}
        />
      ) : null}
    </>
  );
}
