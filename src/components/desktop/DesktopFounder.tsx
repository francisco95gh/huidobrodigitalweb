import { links, sectionDomId } from "@/config/links";
import { site } from "@/content/site";
import { CtaButton } from "@/components/shared/CtaButton";
import { ContainedImage } from "@/components/shared/ContainedImage";
import { CalendarIcon } from "@/components/shared/icons";
import { SectionCanvas } from "@/components/shared/SectionCanvas";
import { reveal } from "@/components/shared/reveal";
import styles from "./desktop.module.css";

export function DesktopFounder() {
  return (
    <section id={sectionDomId("d", "founder")} className={`${styles.section} ${styles.founder}`}>
      <SectionCanvas src={site.canvas.desktop} />
      <div className={styles.frame}>
      <div {...reveal(0)}>
        <ContainedImage
          src={site.founder.src}
          alt={site.founder.alt}
          width={site.founder.width}
          height={site.founder.height}
        />
        <p className={styles.name}>Francisco García-Huidobro</p>
      </div>
      <div {...reveal(1)}>
        <p className={styles.eyebrow}>{site.founder.eyebrow}</p>
        <h2>{site.founder.title}</h2>
        <p>{site.founder.body}</p>
        <CtaButton href={links.agenda} className={styles.solid}>
          <CalendarIcon className={styles.icon} />
          {site.founder.cta}
        </CtaButton>
      </div>
      </div>
    </section>
  );
}
