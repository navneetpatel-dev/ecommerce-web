import Link from "next/link";
import { PackageCheck, ShieldCheck, Store } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { contentDocStyles as styles } from "../../styles/legal/contentDoc.styles";

const PILLARS = [
  {
    icon: Store,
    title: "Independent Vendors",
    body: "Discover curated catalogs from verified sellers across categories, each with transparent shop identity and ratings.",
  },
  {
    icon: PackageCheck,
    title: "Predictable Multi-Vendor Checkout",
    body: "Checkout once across multiple sellers with clear split-order tracking, shipping timelines, and order history.",
  },
  {
    icon: ShieldCheck,
    title: "Buyer Protection & Support",
    body: "Every vendor manages their own inventory and fulfillment, backed by platform return policies and support review.",
  },
] as const;

export function AboutView() {
  return (
    <div className={styles.pageWrapper}>
      <div aria-hidden="true" className={styles.pageGlow} />
      <div className={styles.pageContainer}>
        <div className={styles.docInner}>
          <header className={styles.docHeader}>
            <p className={styles.eyebrow}>About</p>
            <h1 className={styles.h1}>About Marketplace</h1>
            <p className={styles.leadText}>
              Marketplace connects shoppers with independent vendors across
              categories—built for trusted buying, clear vendor identity, and
              predictable checkout for multi-vendor orders.
            </p>
          </header>

          <div className={styles.pillarsGrid}>
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card key={pillar.title} className={styles.pillarCard}>
                  <div className={styles.pillarIconBox}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className={styles.pillarTitle}>{pillar.title}</h2>
                  <p className={styles.pillarBody}>{pillar.body}</p>
                </Card>
              );
            })}
          </div>

          <Card className={styles.storyCard}>
            <h2 className={styles.h2}>How multi-vendor fulfillment works</h2>
            <p className={styles.legalBody}>
              Every order may include products from different vendors, and each
              vendor is responsible for inventory, packaging, shipping, and
              fulfillment timelines. You can track each shipment individually,
              manage returns from your order history, and reach support whenever
              you need help.
            </p>

            <div className={styles.ctaRow}>
              <Button asChild>
                <Link href={PATHS.vendors}>{LABELS.allShops}</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={PATHS.vendor.register}>{LABELS.becomeSeller}</Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href={PATHS.contact}>{LABELS.contact}</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
