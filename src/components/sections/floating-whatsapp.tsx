"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { WhatsappIcon } from "@/components/sections/whatsapp-icon";
import { getWhatsappUrl } from "@/lib/links";

interface Position {
  x: number;
  y: number;
}

interface DragState extends Position {
  pointerId: number;
  pointerX: number;
  pointerY: number;
  moved: boolean;
}

const positionStorageKey = "prima-cooler-whatsapp-position";
const positionMargin = 16;
const dragThreshold = 5;

function isPosition(value: unknown): value is Position {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "x" in value &&
    typeof value.x === "number" &&
    Number.isFinite(value.x) &&
    "y" in value &&
    typeof value.y === "number" &&
    Number.isFinite(value.y)
  );
}

function clampPosition(
  position: Position,
  element: HTMLAnchorElement,
): Position {
  const { width, height } = element.getBoundingClientRect();
  const maxX = Math.max(
    positionMargin,
    window.innerWidth - width - positionMargin,
  );
  const maxY = Math.max(
    positionMargin,
    window.innerHeight - height - positionMargin,
  );

  return {
    x: Math.min(Math.max(position.x, positionMargin), maxX),
    y: Math.min(Math.max(position.y, positionMargin), maxY),
  };
}

function readStoredPosition(): Position | null {
  try {
    const storedPosition = window.localStorage.getItem(positionStorageKey);

    if (storedPosition === null) {
      return null;
    }

    const parsedPosition: unknown = JSON.parse(storedPosition);

    if (!isPosition(parsedPosition)) {
      console.warn("Ignoring invalid saved WhatsApp button position.");
      return null;
    }

    return parsedPosition;
  } catch (error) {
    console.error("Unable to read the saved WhatsApp button position.", error);
    return null;
  }
}

function savePosition(position: Position) {
  try {
    window.localStorage.setItem(positionStorageKey, JSON.stringify(position));
  } catch (error) {
    console.error("Unable to save the WhatsApp button position.", error);
  }
}

export function FloatingWhatsapp() {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const draggedRef = useRef(false);
  const positionRef = useRef<Position | null>(null);
  const [position, setPosition] = useState<Position | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = useCallback(
    (nextPosition: Position, persist = true) => {
      const link = linkRef.current;

      if (!link) {
        return;
      }

      const clampedPosition = clampPosition(nextPosition, link);
      positionRef.current = clampedPosition;
      setPosition(clampedPosition);

      if (persist) {
        savePosition(clampedPosition);
      }
    },
    [],
  );

  useEffect(() => {
    const storedPosition = readStoredPosition();

    if (storedPosition) {
      updatePosition(storedPosition);
    }

    function handleResize() {
      const currentPosition = positionRef.current;

      if (currentPosition) {
        updatePosition(currentPosition);
      }
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [updatePosition]);

  function handlePointerDown(event: ReactPointerEvent<HTMLAnchorElement>) {
    if (!event.isPrimary || event.button !== 0) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    dragRef.current = {
      pointerId: event.pointerId,
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: rect.left,
      y: rect.top,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLAnchorElement>) {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - drag.pointerX;
    const deltaY = event.clientY - drag.pointerY;

    if (!drag.moved && Math.hypot(deltaX, deltaY) < dragThreshold) {
      return;
    }

    drag.moved = true;
    setIsDragging(true);
    updatePosition({ x: drag.x + deltaX, y: drag.y + deltaY }, false);
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLAnchorElement>) {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    dragRef.current = null;
    setIsDragging(false);

    if (!drag.moved) {
      return;
    }

    event.preventDefault();
    draggedRef.current = true;
    updatePosition({
      x: drag.x + event.clientX - drag.pointerX,
      y: drag.y + event.clientY - drag.pointerY,
    });
    window.setTimeout(() => {
      draggedRef.current = false;
    }, 0);
  }

  function handlePointerCancel(event: ReactPointerEvent<HTMLAnchorElement>) {
    const drag = dragRef.current;

    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    dragRef.current = null;
    setIsDragging(false);

    if (drag.moved) {
      const rect = event.currentTarget.getBoundingClientRect();
      updatePosition({ x: rect.left, y: rect.top });
    }
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLAnchorElement>) {
    const directions: Record<string, Position> = {
      ArrowDown: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 },
      ArrowUp: { x: 0, y: -1 },
    };
    const direction = directions[event.key];

    if (!direction) {
      return;
    }

    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    const step = event.shiftKey ? 32 : 8;
    updatePosition({
      x: rect.left + direction.x * step,
      y: rect.top + direction.y * step,
    });
  }

  return (
    <a
      href={getWhatsappUrl("Halo Prima Cooler, saya ingin konsultasi layanan.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Prima Cooler melalui WhatsApp"
      aria-describedby="floating-whatsapp-instructions"
      className={`fixed right-4 z-50 grid size-16 touch-none place-items-center rounded-full bg-brand-green text-on-whatsapp shadow-md transition-transform hover:scale-105 sm:right-6 ${
        isDragging ? "cursor-grabbing shadow-lg" : "cursor-grab"
      }`}
      draggable={false}
      onClick={(event) => {
        if (draggedRef.current) {
          event.preventDefault();
          event.stopPropagation();
          draggedRef.current = false;
        }
      }}
      onKeyDown={handleKeyDown}
      onPointerCancel={handlePointerCancel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      ref={linkRef}
      style={
        position
          ? {
              bottom: "auto",
              left: position.x,
              right: "auto",
              top: position.y,
            }
          : { bottom: "max(1rem, env(safe-area-inset-bottom))" }
      }
      title="Tahan dan geser untuk memindahkan"
    >
      <WhatsappIcon className="size-11" />
      <span className="sr-only" id="floating-whatsapp-instructions">
        Tahan dan geser untuk memindahkan tombol. Saat fokus, gunakan tombol
        panah untuk mengatur posisinya.
      </span>
    </a>
  );
}
