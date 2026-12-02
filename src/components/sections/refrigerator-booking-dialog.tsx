"use client";

import { useRef, useState } from "react";
import { createWhatsAppUrl } from "@/lib/contact-links";
import {
  bookingComplaints,
  refrigeratorTypes,
} from "@/modules/refrigerator/data";
import { styles } from "./refrigerator-page.styles";

interface RefrigeratorBookingDialogProps {
  label?: string;
}

export function RefrigeratorBookingDialog({
  label = "Pesan Service",
}: RefrigeratorBookingDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedType, setSelectedType] = useState<
    (typeof refrigeratorTypes)[number]["slug"] | null
  >(null);
  const [selectedComplaint, setSelectedComplaint] = useState<
    (typeof bookingComplaints)[number]["slug"] | null
  >(null);

  const selectedTypeTitle = refrigeratorTypes.find(
    (type) => type.slug === selectedType,
  )?.title;
  const selectedComplaintTitle = bookingComplaints.find(
    (complaint) => complaint.slug === selectedComplaint,
  )?.title;
  const whatsappUrl =
    selectedTypeTitle && selectedComplaintTitle
      ? createWhatsAppUrl(
          `Halo Prima Cooler, saya ingin memesan service kulkas. Jenis kulkas: ${selectedTypeTitle}. Keluhan: ${selectedComplaintTitle}.`,
        )
      : undefined;

  function resetDialog() {
    setStep(1);
    setSelectedType(null);
    setSelectedComplaint(null);
  }

  function closeDialog() {
    dialogRef.current?.close();
    resetDialog();
  }

  return (
    <>
      <button
        className={styles.bookingButton}
        onClick={() => dialogRef.current?.showModal()}
        type="button"
      >
        {label === "Konsultasi via WhatsApp" ? (
          <svg
            aria-hidden="true"
            className={styles.whatsappIcon}
            viewBox="0 0 24 24"
          >
            <path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.5L3 20.5l1.3-4.6a8.6 8.6 0 1 1 16.2-4.1Z" />
            <path d="M8.7 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.6.5-1-.1-2.2-.7-3.4-1.8-1.4-1.2-2.2-2.7-2.4-3.7-.2-.7.1-1.4.5-1.8Z" />
          </svg>
        ) : null}
        {label}
      </button>
      <dialog
        aria-labelledby="booking-title"
        className={styles.bookingDialog}
        onClose={resetDialog}
        ref={dialogRef}
      >
        <div className={styles.dialogHeader}>
          <div>
            <p className={styles.dialogEyebrow}>PESAN LAYANAN</p>
            <h2 id="booking-title">
              {step === 1 ? "Pilih jenis kulkas" : "Pilih keluhan kulkas"}
            </h2>
          </div>
          <button
            aria-label="Tutup popup pemesanan"
            className={styles.dialogClose}
            onClick={closeDialog}
            type="button"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div
          aria-label={`Langkah ${step} dari 2`}
          className={styles.dialogProgress}
        >
          <span className={step >= 1 ? styles.progressActive : ""} />
          <span className={step >= 2 ? styles.progressActive : ""} />
        </div>
        {step === 1 ? (
          <fieldset className={styles.choiceList}>
            <legend className={styles.visuallyHidden}>
              Pilih jenis kulkas Anda
            </legend>
            {refrigeratorTypes.map((type) => (
              <label className={styles.choice} key={type.slug}>
                <input
                  checked={selectedType === type.slug}
                  name="refrigerator-type"
                  onChange={() => setSelectedType(type.slug)}
                  type="radio"
                  value={type.slug}
                />
                <span>{type.title}</span>
                <span className={styles.choiceCheck} aria-hidden="true">
                  ✓
                </span>
              </label>
            ))}
          </fieldset>
        ) : (
          <fieldset className={styles.choiceList}>
            <legend className={styles.visuallyHidden}>
              Pilih keluhan kulkas Anda
            </legend>
            {bookingComplaints.map((complaint) => (
              <label className={styles.choice} key={complaint.slug}>
                <input
                  checked={selectedComplaint === complaint.slug}
                  name="refrigerator-complaint"
                  onChange={() => setSelectedComplaint(complaint.slug)}
                  type="radio"
                  value={complaint.slug}
                />
                <span>{complaint.title}</span>
                <span className={styles.choiceCheck} aria-hidden="true">
                  ✓
                </span>
              </label>
            ))}
          </fieldset>
        )}
        <div className={styles.dialogActions}>
          {step === 2 ? (
            <button
              className={styles.backButton}
              onClick={() => setStep(1)}
              type="button"
            >
              Kembali
            </button>
          ) : null}
          {step === 1 ? (
            <button
              className={styles.dialogPrimary}
              disabled={!selectedType}
              onClick={() => setStep(2)}
              type="button"
            >
              Lanjut
              <span aria-hidden="true">→</span>
            </button>
          ) : (
            <a
              aria-disabled={!whatsappUrl}
              className={styles.dialogPrimary}
              href={whatsappUrl}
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
              <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </dialog>
    </>
  );
}
