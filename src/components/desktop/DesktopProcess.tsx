import Image from "next/image";
import { sectionDomId } from "@/config/links";
import { site } from "@/content/site";
import { ProcessStep } from "@/components/shared/ProcessStep";
import { reveal } from "@/components/shared/reveal";
import styles from "./desktop.module.css";

export function DesktopProcess() {
  return (
    <section id={sectionDomId("d", "proceso")} className={`${styles.section} ${styles.process}`}>
      <Image
        src={site.background.src}
        alt=""
        fill
        unoptimized
        sizes="100vw"
        className={styles.background}
        style={{ objectFit: "cover" }}
      />
      <div className={styles.frame}>
      <h2 className={styles.center} {...reveal(0)}>{site.process.title}</h2>
      <div className={styles.bubbleRow}>
        {site.process.steps.map((step, index) => (
          <ProcessStep key={step.title} step={step} index={index} />
        ))}
      </div>
      </div>
    </section>
  );
}
