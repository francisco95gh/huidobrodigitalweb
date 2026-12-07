import Image from "next/image";
import { links, sectionHref } from "@/config/links";
import { site } from "@/content/site";
import { CtaButton } from "@/components/shared/CtaButton";
import styles from "./desktop.module.css";
import { reveal } from "@/components/shared/reveal";

export function DesktopHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <a href={sectionHref("d", "portada")} {...reveal(0)}>
          <Image
            src={site.logo.src}
            alt={site.logo.alt}
            width={site.logo.width}
            height={site.logo.height}
            priority
            unoptimized
            className={styles.logo}
            style={{ width: "5.25rem", height: "5.25rem", objectFit: "contain" }}
          />
        </a>
        <nav className={styles.nav} aria-label="Secciones" {...reveal(1)}>
          <a href={sectionHref("d", "soluciones")}>{site.nav.servicios}</a>
          <a href={sectionHref("d", "proceso")}>{site.nav.proceso}</a>
          <a href={sectionHref("d", "founder")}>{site.nav.founder}</a>
        </nav>
        <CtaButton href={links.agenda} className={styles.outline} {...reveal(2)}>
          {site.founder.cta}
        </CtaButton>
      </div>
    </header>
  );
}
