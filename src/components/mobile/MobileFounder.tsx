import { links, sectionDomId } from "@/config/links";
import { site } from "@/content/site";
import { CtaButton } from "@/components/shared/CtaButton";
import { ContainedImage } from "@/components/shared/ContainedImage";
import { CalendarIcon } from "@/components/shared/icons";
import { SectionCanvas } from "@/components/shared/SectionCanvas";
import { reveal } from "@/components/shared/reveal";
import styles from "./mobile.module.css";

export function MobileFounder() {
  return (
    <section id={sectionDomId("m", "founder")} className={`${styles.section} ${styles.founder}`}>
      <SectionCanvas src={site.canvas.mobile} />
      <div className={styles.frame}>
      <div className={styles.portrait} {...reveal(0)}>
        <ContainedImage
          src={site.founder.src}
          alt={site.founder.alt}
          width={site.founder.width}
          height={site.founder.height}
        />
        <p className={styles.name}>Francisco García-Huidobro</p>
      </div>
      <p className={styles.eyebrow} {...reveal(1)}>{site.founder.eyebrow}</p>
      <h2 {...reveal(2)}>{site.founder.title}</h2>
      <p {...reveal(3)}>{site.founder.body}</p>
      <CtaButton href={links.agenda} className={styles.solid} {...reveal(4)}>
        <CalendarIcon className={styles.icon} />
        {site.founder.cta}
      </CtaButton>
      </div>
    </section>
  );
}
