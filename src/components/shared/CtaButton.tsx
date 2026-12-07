"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useContact, type ServiceKey } from "@/components/shared/ContactFlow";

type CtaButtonProps = {
  href: string;
  className: string;
  children: ReactNode;
  label?: string;
  service?: ServiceKey;
} & Omit<HTMLAttributes<HTMLElement>, "className" | "children">;

export function CtaButton({ href, className, children, label, service, ...rest }: CtaButtonProps) {
  const openContact = useContact();
  const { onClick, ...dom } = rest;

  if (!href && openContact) {
    return (
      <button
        type="button"
        className={className}
        aria-label={label}
        {...dom}
        onClick={(event) => {
          onClick?.(event);
          openContact(service);
        }}
      >
        {children}
      </button>
    );
  }

  if (!href) {
    return (
      <button type="button" className={className} aria-label={label} {...rest}>
        {children}
      </button>
    );
  }

  const external = href.startsWith("http://") || href.startsWith("https://");

  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
