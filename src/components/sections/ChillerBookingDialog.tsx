"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { chillerIssues, chillerServices } from "@/modules/services/chiller";
import { createWhatsAppUrl } from "@/lib/whatsapp";

type BookingStep = "form" | "service" | "issue";

interface ChillerBookingDialogProps {
  initialServiceSlug?: string;
  onClose: () => void;
}

export function ChillerBookingDialog({
  initialServiceSlug,
  onClose,
}: ChillerBookingDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const serviceChoiceRef = useRef<HTMLButtonElement>(null);
  const issueChoiceRef = useRef<HTMLButtonElement>(null);
  const serviceOptionRef = useRef<HTMLButtonElement>(null);
  const issueOptionRef = useRef<HTMLButtonElement>(null);
  const focusTargetRef = useRef<
    "service-choice" | "issue-choice" | "service-option" | "issue-option" | null
  >(null);
  const [serviceSlug, setServiceSlug] = useState(initialServiceSlug ?? "");
  const [draftServiceSlug, setDraftServiceSlug] = useState(
    initialServiceSlug ?? "",
  );
  const [issueTitle, setIssueTitle] = useState("");
  const [draftIssueTitle, setDraftIssueTitle] = useState("");
  const [step, setStep] = useState<BookingStep>("form");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    closeButtonRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const focusTarget = focusTargetRef.current;
    if (focusTarget === "service-choice") {
      serviceChoiceRef.current?.focus();
    } else if (focusTarget === "issue-choice") {
      issueChoiceRef.current?.focus();
    } else if (focusTarget === "service-option") {
      serviceOptionRef.current?.focus();
    } else if (focusTarget === "issue-option") {
      issueOptionRef.current?.focus();
    }
    focusTargetRef.current = null;
  }, [step]);

  const selectedService = chillerServices.find(
    (service) => service.slug === serviceSlug,
  );
  const selectedIssue = chillerIssues.find(
    (issue) => issue.title === issueTitle,
  );
  const whatsappUrl =
    selectedService && selectedIssue
      ? createWhatsAppUrl(
          `${selectedService.whatsappMessage} Keluhan: ${selectedIssue.title}.`,
        )
      : null;

  const isServiceStep = step === "service";
  const isIssueStep = step === "issue";

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") {
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const focusableElements = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.offsetParent !== null);

    if (focusableElements.length === 0) {
      event.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (!firstElement || !lastElement) {
      event.preventDefault();
      return;
    }

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  const handleRadioKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    slugs: readonly string[],
    selectedSlug: string,
    onSelect: (slug: string) => void,
  ) => {
    const currentIndex = slugs.indexOf(selectedSlug);
    let nextIndex = currentIndex;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % slugs.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + slugs.length) % slugs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = slugs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextSlug = slugs[nextIndex];
    if (nextSlug) {
      onSelect(nextSlug);
      dialogRef.current
        ?.querySelector<HTMLButtonElement>(`[data-radio-value="${nextSlug}"]`)
        ?.focus();
    }
  };
  return (
    <dialog
      aria-describedby="booking-dialog-help"
      aria-labelledby="booking-dialog-title"
      aria-modal="true"
      className="booking-dialog"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={handleKeyDown}
      ref={dialogRef}
      role="dialog"
    >
      <div className="booking-dialog__content">
        <div className="booking-dialog__header">
          <div>
            <p className="booking-dialog__eyebrow">
              {isServiceStep
                ? "PILIH JENIS"
                : isIssueStep
                  ? "PILIH KELUHAN"
                  : "PRIMA COOLER"}
            </p>
            <h2 id="booking-dialog-title">
              {isServiceStep
                ? "Chiller Anda yang mana?"
                : isIssueStep
                  ? "Apa kendalanya?"
                  : "Pesan Service Chiller"}
            </h2>
          </div>
          <button
            aria-label="Tutup pemesanan"
            className="booking-dialog__close"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        {isServiceStep ? (
          <>
            <p className="booking-dialog__intro" id="booking-dialog-help">
              Pilih satu jenis chiller yang ingin diservis.
            </p>
            <div
              aria-label="Jenis chiller"
              className="booking-dialog__options"
              role="radiogroup"
            >
              {chillerServices.map((service) => (
                <button
                  aria-checked={service.slug === draftServiceSlug}
                  className="booking-dialog__option booking-dialog__option--service"
                  data-radio-value={service.slug}
                  key={service.slug}
                  onClick={() => {
                    setServiceSlug(service.slug);
                    setDraftServiceSlug(service.slug);
                    focusTargetRef.current = "service-choice";
                    setStep("form");
                  }}
                  onKeyDown={(event) =>
                    handleRadioKeyDown(
                      event,
                      chillerServices.map((item) => item.slug),
                      draftServiceSlug,
                      setDraftServiceSlug,
                    )
                  }
                  ref={
                    service.slug ===
                    (draftServiceSlug || chillerServices[0]?.slug)
                      ? serviceOptionRef
                      : undefined
                  }
                  role="radio"
                  tabIndex={
                    service.slug ===
                    (draftServiceSlug || chillerServices[0]?.slug)
                      ? 0
                      : -1
                  }
                  type="button"
                >
                  <Image
                    alt=""
                    height={54}
                    loading="lazy"
                    src={service.image}
                    width={54}
                  />
                  <span>{service.title}</span>
                  {service.slug === draftServiceSlug ? (
                    <span aria-hidden="true" className="booking-dialog__check">
                      ✓
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </>
        ) : isIssueStep ? (
          <>
            <p className="booking-dialog__intro" id="booking-dialog-help">
              Pilih keluhan yang paling sesuai dengan kondisi chiller.
            </p>
            <div
              aria-label="Keluhan utama"
              className="booking-dialog__options"
              role="radiogroup"
            >
              {chillerIssues.map((issue) => (
                <button
                  aria-checked={issue.title === draftIssueTitle}
                  className="booking-dialog__option"
                  data-radio-value={issue.title}
                  key={issue.title}
                  onClick={() => {
                    setIssueTitle(issue.title);
                    setDraftIssueTitle(issue.title);
                    focusTargetRef.current = "issue-choice";
                    setStep("form");
                  }}
                  onKeyDown={(event) =>
                    handleRadioKeyDown(
                      event,
                      chillerIssues.map((item) => item.title),
                      draftIssueTitle,
                      setDraftIssueTitle,
                    )
                  }
                  ref={
                    issue.title === (draftIssueTitle || chillerIssues[0]?.title)
                      ? issueOptionRef
                      : undefined
                  }
                  role="radio"
                  tabIndex={
                    issue.title === (draftIssueTitle || chillerIssues[0]?.title)
                      ? 0
                      : -1
                  }
                  type="button"
                >
                  <span>{issue.title}</span>
                  {issue.title === draftIssueTitle ? (
                    <span aria-hidden="true" className="booking-dialog__check">
                      ✓
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="booking-dialog__intro" id="booking-dialog-help">
              Ceritakan kebutuhan Anda. Tim kami siap membantu.
            </p>
            <div className="booking-field">
              <span>1. Jenis chiller</span>
              <button
                className="booking-dialog__choice"
                onClick={() => {
                  setDraftServiceSlug(serviceSlug);
                  focusTargetRef.current = "service-option";
                  setStep("service");
                }}
                ref={serviceChoiceRef}
                type="button"
              >
                {selectedService?.title ?? "Pilih jenis chiller"}
              </button>
            </div>
            <div className="booking-field">
              <span>2. Keluhan utama</span>
              <button
                className="booking-dialog__choice"
                onClick={() => {
                  setDraftIssueTitle(issueTitle);
                  focusTargetRef.current = "issue-option";
                  setStep("issue");
                }}
                ref={issueChoiceRef}
                type="button"
              >
                {selectedIssue?.title ?? "Pilih keluhan"}
              </button>
            </div>
            <p className="booking-dialog__help">
              Pilih jenis dan keluhan, lalu lanjutkan ke WhatsApp.
            </p>
            {whatsappUrl ? (
              <a
                aria-label="Lanjutkan pemesanan service chiller via WhatsApp"
                className="button button--green booking-dialog__submit"
                href={whatsappUrl}
                onClick={onClose}
                rel="noopener noreferrer"
                target="_blank"
              >
                Lanjut ke WhatsApp
              </a>
            ) : (
              <button
                className="button button--green booking-dialog__submit"
                disabled
                type="button"
              >
                Lanjut ke WhatsApp
              </button>
            )}
            <p className="booking-dialog__note">
              Jadwal dan biaya dikonfirmasi melalui chat.
            </p>
            <button
              className="booking-dialog__later"
              onClick={onClose}
              type="button"
            >
              Nanti saja
            </button>
          </>
        )}
        {selectedService && selectedIssue && !whatsappUrl ? (
          <p className="booking-dialog__notice" role="status">
            Nomor WhatsApp resmi belum dikonfigurasi.
          </p>
        ) : null}
        {(isServiceStep || isIssueStep) && (
          <button
            className="booking-dialog__later"
            onClick={() => {
              if (isServiceStep) {
                setDraftServiceSlug(serviceSlug);
              } else {
                setDraftIssueTitle(issueTitle);
              }
              setStep("form");
            }}
            type="button"
          >
            Kembali
          </button>
        )}
      </div>
    </dialog>
  );
}
