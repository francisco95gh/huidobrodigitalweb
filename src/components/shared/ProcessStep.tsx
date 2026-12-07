"use client";

import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ContainedImage } from "@/components/shared/ContainedImage";

type ProcessStepData = {
  title: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  detail: string;
  detailWidth: number;
  detailHeight: number;
};

export function ProcessStep({ step, index }: { step: ProcessStepData; index: number }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const keep = (event: MouseEvent) => event.stopPropagation();

  return (
    <>
      <button
        type="button"
        className="bubble"
        aria-label={`${step.alt}. Ver detalle`}
        data-reveal=""
        style={{ "--i": index + 1, "--float": ["9.6s", "11.4s", "8.6s"][index] } as CSSProperties}
        onClick={() => setOpen(true)}
      >
        <div className="float">
          <ContainedImage src={step.src} alt="" width={step.width} height={step.height} />
        </div>
      </button>
      {open
        ? createPortal(
            <div className="product-layer" onClick={close}>
              <div className="process-panel" role="dialog" aria-modal="true" aria-label={step.title} onClick={keep}>
                <Image src={step.detail} alt={step.title} width={step.detailWidth} height={step.detailHeight} unoptimized />
                <button type="button" className="process-close" aria-label="Cerrar" autoFocus onClick={close}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
