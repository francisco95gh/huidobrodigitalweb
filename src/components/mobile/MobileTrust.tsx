import Image from "next/image";
import { sectionDomId } from "@/config/links";
import { site } from "@/content/site";
import { TrustReel } from "@/components/shared/TrustReel";
import { reveal } from "@/components/shared/reveal";
import styles from "./mobile.module.css";

export function MobileTrust() {
  return (
    <section id={sectionDomId("m", "confianza")} className={styles.trust}>
      <Image
        src={site.background.src}
        alt=""
        fill
        unoptimized
        sizes="100vw"
        className={styles.background}
        style={{ objectFit: "cover" }}
      />
      <h2 className={styles.frame} {...reveal(0)}>{site.trust.title}</h2>
      <p className={styles.trustHint} {...reveal(1)}>{site.trust.hint}</p>
      <TrustReel sources={site.trust.clients} />
    </section>
  );
}
