"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createWhatsAppUrl } from "@/lib/contact-links";
import { createServiceOrderMessage } from "@/lib/service-order-message";
import type { ServiceOrderDialogProps } from "./types";

type DialogScreen = "summary" | "types" | "complaints";

export function ServiceOrderDialog({
  serviceName,
  types,
  complaints,
  initialType,
  initialComplaint,
  onClose,
}: ServiceOrderDialogProps) {
  const serviceNameLower = serviceName.toLowerCase();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const [screen, setScreen] = useState<DialogScreen>("summary");
  const [selectedType, setSelectedType] = useState(initialType);
  const [selectedComplaint, setSelectedComplaint] = useState(initialComplaint);

  const selectedTypeLabel = types.find(
    (type) => type.value === selectedType,
  )?.label;
  const selectedComplaintLabel = complaints.find(
    (complaint) => complaint.value === selectedComplaint,
  )?.label;
  const whatsappUrl =
    selectedTypeLabel && selectedComplaintLabel
      ? createWhatsAppUrl(
          createServiceOrderMessage(selectedTypeLabel, selectedComplaintLabel),
        )
      : undefined;
  const progressStep =
    screen === "types"
      ? 2
      : screen === "complaints"
        ? 3
        : !selectedType
          ? 1
          : !selectedComplaint
            ? 2
            : 3;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  useEffect(() => {
    if (dialogRef.current?.open) {
      titleRef.current?.focus();
    }
  }, [screen]);

  function closeDialog() {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }

  return (
    <dialog
      aria-labelledby={titleId}
      aria-modal="true"
      className="serviceOrderDialog"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeDialog();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeDialog();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      onClose={onClose}
      ref={dialogRef}
      role="dialog"
    >
      <div className="serviceOrderHeader">
        <p className="serviceOrderEyebrow">
          {screen === "summary"
            ? "PRIMA COOLER"
            : screen === "types"
              ? "PILIH JENIS"
              : "PILIH KELUHAN"}
        </p>
        <button
          aria-label="Tutup popup pemesanan"
          autoFocus
          className="serviceOrderClose"
          onClick={closeDialog}
          type="button"
        >
          ×
        </button>
      </div>

      <h2
        className="serviceOrderTitle"
        id={titleId}
        ref={titleRef}
        tabIndex={-1}
      >
        {screen === "summary"
          ? `Pesan Service ${serviceName}`
          : screen === "types"
            ? `${serviceName} Anda yang mana?`
            : "Apa kendalanya?"}
      </h2>
      <p className="serviceOrderDescription">
        {screen === "summary"
          ? "Ceritakan kebutuhan Anda. Tim kami siap membantu."
          : screen === "types"
            ? `Pilih satu jenis ${serviceNameLower} yang ingin diservis.`
            : `Pilih keluhan yang paling sesuai dengan kondisi ${serviceNameLower}.`}
      </p>
      <div
        aria-label={`Langkah ${progressStep} dari 3`}
        className="serviceOrderProgress"
        role="progressbar"
        aria-valuemax={3}
        aria-valuemin={1}
        aria-valuenow={progressStep}
      >
        {[1, 2, 3].map((step) => (
          <span
            aria-current={step === progressStep ? "step" : undefined}
            key={step}
          />
        ))}
      </div>

      {screen === "summary" ? (
        <div className="serviceOrderSummary">
          <div className="serviceOrderFieldGroup">
            <p className="serviceOrderFieldLabel">
              1. Jenis {serviceNameLower}
            </p>
            <button
              className="serviceOrderField"
              onClick={() => setScreen("types")}
              type="button"
            >
              {selectedTypeLabel ?? `Pilih jenis ${serviceNameLower}`}
            </button>
          </div>
          <div className="serviceOrderFieldGroup">
            <p className="serviceOrderFieldLabel">2. Keluhan utama</p>
            <button
              className="serviceOrderField"
              onClick={() => setScreen("complaints")}
              type="button"
            >
              {selectedComplaintLabel ?? "Pilih keluhan"}
            </button>
          </div>
          <p className="serviceOrderHelp">
            Pilih jenis dan keluhan, lalu lanjutkan ke WhatsApp.
          </p>
          <a
            aria-disabled={!whatsappUrl}
            className="serviceOrderWhatsApp"
            href={whatsappUrl ?? "#"}
            onClick={(event) => {
              if (!whatsappUrl) {
                event.preventDefault();
                return;
              }

              closeDialog();
            }}
            rel="noopener noreferrer"
            target="_blank"
          >
            Lanjut ke WhatsApp
          </a>
          <p className="serviceOrderNote">
            Jadwal dan biaya dikonfirmasi melalui chat.
          </p>
          <button
            className="serviceOrderLater"
            onClick={closeDialog}
            type="button"
          >
            Nanti saja
          </button>
        </div>
      ) : (
        <div
          aria-label={
            screen === "types"
              ? `Pilihan jenis ${serviceNameLower}`
              : "Pilihan keluhan"
          }
          className="serviceOrderChoices"
          role="group"
        >
          {(screen === "types" ? types : complaints).map((option) => (
            <button
              aria-pressed={
                screen === "types"
                  ? selectedType === option.value
                  : selectedComplaint === option.value
              }
              className={`serviceOrderChoice${option.image ? " serviceOrderTypeChoice" : ""}`}
              key={option.value}
              onClick={() => {
                if (screen === "types") {
                  setSelectedType(option.value);
                } else {
                  setSelectedComplaint(option.value);
                }
                setScreen("summary");
              }}
              type="button"
            >
              {option.image ? (
                <Image
                  alt={option.imageAlt ?? ""}
                  className="serviceOrderTypeImage"
                  height={52}
                  sizes="76px"
                  src={option.image}
                  width={76}
                />
              ) : null}
              <span>{option.label}</span>
            </button>
          ))}
          <button
            className="serviceOrderBack"
            onClick={() => setScreen("summary")}
            type="button"
          >
            Kembali
          </button>
        </div>
      )}
    </dialog>
  );
}
