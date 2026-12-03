"use client";

import { useChillerBooking } from "@/components/sections/ChillerBookingProvider";

interface ChillerBookingButtonProps {
  label: string;
  variant?: "primary" | "green" | "outline";
  initialServiceSlug?: string;
}

export function ChillerBookingButton({
  label,
  variant = "primary",
  initialServiceSlug,
}: ChillerBookingButtonProps) {
  const { openBooking } = useChillerBooking();

  return (
    <button
      className={`button button--${variant}`}
      onClick={(event) => openBooking(event.currentTarget, initialServiceSlug)}
      type="button"
    >
      {label}
    </button>
  );
}
