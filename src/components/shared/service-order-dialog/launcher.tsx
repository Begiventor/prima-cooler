"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import type { ServiceOrderOption } from "./types";

const LazyServiceOrderDialog = dynamic(
  () => import("./dialog").then((module) => module.ServiceOrderDialog),
  { loading: () => null },
);

interface ServiceOrderLauncherProps {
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
      <button
        aria-label={label}
        className={`serviceOrderTrigger ${className ?? ""}`}
        onClick={() => setIsOpen(true)}
        type="button"
      >
        {children ?? label}
      </button>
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
