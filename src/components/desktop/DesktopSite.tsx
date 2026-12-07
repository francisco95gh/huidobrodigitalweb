import { DesktopFounder } from "@/components/desktop/DesktopFounder";
import { DesktopSocial } from "@/components/desktop/DesktopSocial";
import { DesktopHeader } from "@/components/desktop/DesktopHeader";
import { DesktopHero } from "@/components/desktop/DesktopHero";
import { DesktopProcess } from "@/components/desktop/DesktopProcess";
import { DesktopSolutions } from "@/components/desktop/DesktopSolutions";
import { DesktopTrust } from "@/components/desktop/DesktopTrust";
import styles from "./desktop.module.css";
import { ContactProvider } from "@/components/shared/ContactFlow";
import { Motion } from "@/components/shared/Motion";

export function DesktopSite() {
  return (
    <ContactProvider channel="desktop">
    <div className={styles.page}>
      <Motion />
      <DesktopHeader />
      <main>
        <DesktopHero />
        <DesktopTrust />
        <DesktopSolutions />
        <DesktopProcess />
        <DesktopFounder />
        <DesktopSocial />
      </main>
    </div>
    </ContactProvider>
  );
}
