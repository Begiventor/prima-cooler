"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

const ChillerBookingDialog = dynamic(
  () =>
    import("@/components/sections/ChillerBookingDialog").then(
      (module) => module.ChillerBookingDialog,
    ),
  { ssr: false },
);

interface BookingContextValue {
  openBooking: (
    trigger: HTMLButtonElement,
    initialServiceSlug?: string,
  ) => void;
}

interface BookingDialogState {
  initialServiceSlug?: string;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function ChillerBookingProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [dialogState, setDialogState] = useState<BookingDialogState | null>(
    null,
  );
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openBooking = useCallback(
    (trigger: HTMLButtonElement, initialServiceSlug?: string) => {
      triggerRef.current = trigger;
      setDialogState({ initialServiceSlug });
    },
    [],
  );

  const closeBooking = useCallback(() => {
    setDialogState(null);
    window.requestAnimationFrame(() => {
      if (triggerRef.current?.isConnected) {
        triggerRef.current.focus();
      }
    });
  }, []);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {dialogState ? (
        <ChillerBookingDialog
          initialServiceSlug={dialogState.initialServiceSlug}
          onClose={closeBooking}
        />
      ) : null}
    </BookingContext.Provider>
  );
}

export function useChillerBooking(): BookingContextValue {
  const booking = useContext(BookingContext);
  if (!booking) {
    throw new Error(
      "ChillerBookingButton must be rendered inside ChillerBookingProvider.",
    );
  }

  return booking;
}
