import { sectionDomId } from "@/config/links";
import { site } from "@/content/site";
import { ContainedImage } from "@/components/shared/ContainedImage";
import { ProductDetail } from "@/components/shared/ProductDetail";
import { SectionCanvas } from "@/components/shared/SectionCanvas";
import { reveal } from "@/components/shared/reveal";
import styles from "./mobile.module.css";

export function MobileSolutions() {
  return (
    <section id={sectionDomId("m", "soluciones")} className={`${styles.section} ${styles.solutions}`}>
      <SectionCanvas src={site.canvas.mobile} />
      <div className={styles.frame}>
        <h2 className={styles.solutionsTitle} {...reveal(0)}>{site.solutions.eyebrow}</h2>
        <div className={styles.cardList}>
        {site.solutions.items.map((item, index) => (
          <div key={item.id} {...reveal(index + 2)}>
          <ProductDetail
            detail={item.detail}
            detailWidth={item.detailWidth}
            detailHeight={item.detailHeight}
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
