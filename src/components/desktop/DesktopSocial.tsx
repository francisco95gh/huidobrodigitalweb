import { links } from "@/config/links";
import { InstagramIcon, LinkedInIcon } from "@/components/shared/icons";
import { reveal } from "@/components/shared/reveal";
import styles from "./desktop.module.css";

export function DesktopSocial() {
  return (
    <section className={`${styles.section} ${styles.social}`}>
      <div className={styles.frame}>
        <h2 {...reveal(0)}>Síguenos en redes sociales</h2>
        <div className={styles.socialRow}>
          <a
            className={styles.socialLink}
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de Huidobro Digital"
            {...reveal(1)}
          >
            <InstagramIcon />
          </a>
          {links.linkedin ? (
            <a
              className={styles.socialLink}
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Huidobro Digital"
              {...reveal(2)}
            >
              <LinkedInIcon />
            </a>
          ) : (
            <span className={styles.socialLink} {...reveal(2)}>
              <LinkedInIcon />
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
