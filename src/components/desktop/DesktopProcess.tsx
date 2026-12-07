import Image from "next/image";
import { sectionDomId } from "@/config/links";
import { site } from "@/content/site";
import { ContainedImage } from "@/components/shared/ContainedImage";
import type { CSSProperties } from "react";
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
          <div
            key={step.title}
            className="bubble"
            data-reveal=""
            style={{ "--i": index + 1, "--float": ["9.6s", "11.4s", "8.6s"][index] } as CSSProperties}
          >
            <div className="float">
            <ContainedImage
              src={step.src}
              alt={step.alt}
              width={step.width}
              height={step.height}
            />
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
