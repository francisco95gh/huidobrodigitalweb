"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

const PHONE = "56979760958";

type ProductDetailProps = {
  detail: string;
  detailWidth: number;
  detailHeight: number;
  product: string;
  price: string;
  label: string;
  className: string;
  children: ReactNode;
};

function quote(product: string, price: string) {
  return encodeURIComponent(
    `Hola Francisco, quiero cotizar ${product}. Vi el precio desde ${price}. ¿Me cuentas más detalles?`,
  );
}

export function ProductDetail({
  detail,
  detailWidth,
  detailHeight,
  product,
  price,
  label,
  className,
  children,
}: ProductDetailProps) {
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
      <button type="button" className={className} aria-label={label} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open
        ? createPortal(
            <div className="product-layer" onClick={close}>
              <div
                className="product-panel"
                role="dialog"
                aria-modal="true"
                aria-label={product}
                onClick={keep}
              >
                <button type="button" className="product-close" aria-label="Cerrar" autoFocus onClick={close} />
                <Image src={detail} alt={product} width={detailWidth} height={detailHeight} unoptimized />
                <a
                  className="product-wa"
                  href={`https://wa.me/${PHONE}?text=${quote(product, price)}`}
                  aria-label={`Cotizar ${product} por WhatsApp`}
                  onClick={keep}
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
