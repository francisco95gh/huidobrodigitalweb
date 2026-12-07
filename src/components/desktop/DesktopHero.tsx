import { links, sectionDomId } from "@/config/links";
import { site } from "@/content/site";
import { CtaButton } from "@/components/shared/CtaButton";
import { CalendarIcon } from "@/components/shared/icons";
import { SectionCanvas } from "@/components/shared/SectionCanvas";
import { reveal } from "@/components/shared/reveal";
import styles from "./desktop.module.css";

export function DesktopHero() {
  return (
    <section id={sectionDomId("d", "portada")} className={styles.hero}>
      <SectionCanvas src={site.canvas.desktop} />
      <div className={styles.heroStage}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow} {...reveal(0)}>{site.hero.eyebrow}</p>
        <h1 aria-label={`${site.hero.titleLead} ${site.hero.titleRest}`} {...reveal(1)}>
          <span>{site.hero.titleLead}</span>
          <span>{site.hero.titleRest}</span>
        </h1>
        <p {...reveal(2)}>{site.hero.subtitle}</p>
        <CtaButton href={links.agenda} className={styles.solid} {...reveal(3)}>
          <CalendarIcon className={styles.icon} />
          {site.hero.cta}
        </CtaButton>
      </div>
      <SectionCanvas
        src={site.hero.video}
        className={styles.heroVideo}
        type="video/webm"
        {...reveal(4)}
      />
      </div>
    </section>
  );
}
