import { MobileFounder } from "@/components/mobile/MobileFounder";
import { MobileSocial } from "@/components/mobile/MobileSocial";
import { MobileHeader } from "@/components/mobile/MobileHeader";
import { MobileHero } from "@/components/mobile/MobileHero";
import { MobileProcess } from "@/components/mobile/MobileProcess";
import { MobileSolutions } from "@/components/mobile/MobileSolutions";
import { MobileTrust } from "@/components/mobile/MobileTrust";
import styles from "./mobile.module.css";
import { ContactProvider } from "@/components/shared/ContactFlow";
import { Motion } from "@/components/shared/Motion";

export function MobileSite() {
  return (
    <ContactProvider channel="mobile">
    <div className={styles.shell}>
      <Motion />
      <MobileHeader />
      <main>
        <MobileHero />
        <MobileSolutions />
        <MobileProcess />
        <MobileTrust />
        <MobileFounder />
        <MobileSocial />
      </main>
    </div>
    </ContactProvider>
  );
}
