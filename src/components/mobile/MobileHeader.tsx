"use client";

import { useState } from "react";
import Image from "next/image";
import { links, sectionHref } from "@/config/links";
import { site } from "@/content/site";
import { CtaButton } from "@/components/shared/CtaButton";
import { CalendarIcon, CloseIcon, MenuIcon } from "@/components/shared/icons";
import { reveal } from "@/components/shared/reveal";
import styles from "./mobile.module.css";

const items = [
  { href: sectionHref("m", "soluciones"), label: site.nav.servicios },
  { href: sectionHref("m", "proceso"), label: site.nav.proceso },
  { href: sectionHref("m", "founder"), label: site.nav.founder },
];

export function MobileHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href={sectionHref("m", "portada")} onClick={() => setOpen(false)} {...reveal(0)}>
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              width={site.logo.width}
              height={site.logo.height}
              priority
              unoptimized
              className={styles.logo}
              style={{ width: "3rem", height: "3rem", objectFit: "contain" }}
            />
          </a>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? site.nav.close : site.nav.open}
            onClick={() => setOpen((value) => !value)}
            {...reveal(1)}
          >
            {open ? <CloseIcon className={styles.icon} /> : <MenuIcon className={styles.icon} />}
          </button>
        </div>
      </header>
      {open ? (
        <nav id="menu-mobile" className={styles.menu} aria-label="Secciones">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <CtaButton href={links.agenda} className={styles.menuCta} onClick={() => setOpen(false)}>
            <CalendarIcon className={styles.icon} />
            {site.founder.cta}
          </CtaButton>
        </nav>
      ) : null}
    </>
  );
}
