import Image from "next/image";
import { sectionDomId } from "@/config/links";
import { site } from "@/content/site";
import { ContainedImage } from "@/components/shared/ContainedImage";
import { ProductDetail } from "@/components/shared/ProductDetail";
import { reveal } from "@/components/shared/reveal";
import styles from "./desktop.module.css";

export function DesktopSolutions() {
  return (
    <section id={sectionDomId("d", "soluciones")} className={`${styles.section} ${styles.solutions}`}>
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
      <div className={styles.center}>
        <p className={styles.eyebrow} {...reveal(0)}>{site.solutions.eyebrow}</p>
        <h2 {...reveal(1)}>{site.solutions.title}</h2>
      </div>
      <div className={styles.cardRow}>
        {site.solutions.items.map((item, index) => (
          <div key={item.id} {...reveal(index + 2)}>
          <ProductDetail
            detail={item.detail}
            product={item.product}
            price={item.price}
            label={item.alt}
            className={styles.card}
          >
            <ContainedImage
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
            />
          </ProductDetail>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
