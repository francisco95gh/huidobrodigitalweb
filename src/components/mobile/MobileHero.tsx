import { links, sectionDomId } from "@/config/links";
import { site } from "@/content/site";
import { CtaButton } from "@/components/shared/CtaButton";
import { CalendarIcon } from "@/components/shared/icons";
import { SectionCanvas } from "@/components/shared/SectionCanvas";
import { reveal } from "@/components/shared/reveal";
import styles from "./mobile.module.css";

export function MobileHero() {
  return (
    <section id={sectionDomId("m", "portada")} className={styles.hero}>
      <SectionCanvas src={site.canvas.mobile} />
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow} {...reveal(0)}>{site.hero.eyebrow}</p>
        <h1 aria-label={`${site.hero.titleLead} ${site.hero.titleRest}`} {...reveal(1)}>
          <span>{site.hero.titleLead}</span>
          <span>{site.hero.titleRest}</span>
        </h1>
        <p {...reveal(2)}>{site.hero.subtitle}</p>
        <CtaButton href={links.agenda} className={styles.solid} {...reveal(3)}>
          <CalendarIcon className={styles.icon} />
          Agenda una reunión conmigo
        </CtaButton>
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
