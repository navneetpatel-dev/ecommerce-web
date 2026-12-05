import Link from "next/link";
import { Card } from "@/shared/components/ui/card";
import { PATHS } from "@/shared/constants/paths/paths";
import { contentDocStyles as styles } from "../../styles/legal/contentDoc.styles";

const PRIVACY_SECTIONS = [
  { id: "collection", title: "Information we collect" },
  { id: "usage", title: "How we use data" },
  { id: "sharing", title: "Vendor & carrier sharing" },
  { id: "contact", title: "Privacy contact" },
] as const;

export function PrivacyView() {
  return (
    <div className={styles.pageWrapper}>
      <div aria-hidden="true" className={styles.pageGlow} />
      <div className={styles.pageContainer}>
        <div className={styles.docInner}>
          <header className={styles.docHeader}>
            <p className={styles.eyebrow}>Legal • Privacy</p>
            <h1 className={styles.h1}>Privacy Policy</h1>
            <p className={styles.leadText}>
              We collect only the account, order, and usage information required
              to provide marketplace functionality, shipping, payments, and
              support.
            </p>
            <div className={styles.metaRow}>
              <span className={styles.metaPill}>
                Marketplace Platform Policy
              </span>
            </div>
          </header>

          <div className={styles.legalGrid}>
            <Card className={styles.tocCard}>
              <p className={styles.tocTitle}>On this page</p>
              <nav
                aria-label="Privacy Policy sections"
                className={styles.tocList}
              >
                {PRIVACY_SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={styles.tocLink}
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </Card>

            <Card className={styles.legalDocCard}>
              <section id="collection" className={styles.legalSection}>
                <h2 className={styles.legalSectionTitle}>
                  <span className={styles.sectionIndex}>1</span>
                  Information we collect
                </h2>
                <p className={styles.legalBody}>
                  When you register, place an order, or contact support, we
                  collect the details needed to operate your account and fulfill
                  your purchases:
                </p>
                <ul className={styles.legalList}>
                  <li>
                    Account details such as your name, email, and authentication
                    credentials.
                  </li>
                  <li>Order, delivery address, and payment method metadata.</li>
                  <li>
                    Basic usage and security logs to prevent fraud and abuse.
                  </li>
                </ul>
              </section>

              <section id="usage" className={styles.legalSection}>
                <h2 className={styles.legalSectionTitle}>
                  <span className={styles.sectionIndex}>2</span>
                  How we use data
                </h2>
                <p className={styles.legalBody}>
                  Data is used to process orders, coordinate deliveries, prevent
                  abuse, and improve the shopping experience across devices.
                </p>
              </section>

              <section id="sharing" className={styles.legalSection}>
                <h2 className={styles.legalSectionTitle}>
                  <span className={styles.sectionIndex}>3</span>
                  Vendor &amp; carrier sharing
                </h2>
                <p className={styles.legalBody}>
                  Vendor-facing information is strictly limited to what is
                  required for order fulfillment, shipping labels, and customer
                  support on that specific sub-order.
                </p>
              </section>

              <section id="contact" className={styles.legalSection}>
                <h2 className={styles.legalSectionTitle}>
                  <span className={styles.sectionIndex}>4</span>
                  Privacy contact
                </h2>
                <div className={styles.calloutBox}>
                  For privacy questions or data requests, contact{" "}
                  <a
                    href="mailto:privacy@marketplace.local"
                    className={styles.inlineLink}
                  >
                    privacy@marketplace.local
                  </a>{" "}
                  or review our{" "}
                  <Link href={PATHS.terms} className={styles.inlineLink}>
                    Terms of Service
                  </Link>
                  .
                </div>
              </section>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
