import Link from "next/link";
import { Card } from "@/shared/components/ui/card";
import { PATHS } from "@/shared/constants/paths/paths";
import { contentDocStyles as styles } from "../../styles/legal/contentDoc.styles";

const TERMS_SECTIONS = [
  { id: "acceptance", title: "Platform policies" },
  { id: "orders", title: "Orders and payments" },
  { id: "returns", title: "Returns and disputes" },
  { id: "support", title: "Questions & support" },
] as const;

export function TermsView() {
  return (
    <div className={styles.pageWrapper}>
      <div aria-hidden="true" className={styles.pageGlow} />
      <div className={styles.pageContainer}>
        <div className={styles.docInner}>
          <header className={styles.docHeader}>
            <p className={styles.eyebrow}>Legal • Terms</p>
            <h1 className={styles.h1}>Terms of Service</h1>
            <p className={styles.leadText}>
              By using Marketplace, you agree to follow platform policies for
              account usage, order behavior, and vendor interactions.
            </p>
            <div className={styles.metaRow}>
              <span className={styles.metaPill}>
                Marketplace User Agreement
              </span>
            </div>
          </header>

          <div className={styles.legalGrid}>
            <Card className={styles.tocCard}>
              <p className={styles.tocTitle}>On this page</p>
              <nav
                aria-label="Terms of Service sections"
                className={styles.tocList}
              >
                {TERMS_SECTIONS.map((section) => (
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
              <section id="acceptance" className={styles.legalSection}>
                <h2 className={styles.legalSectionTitle}>
                  <span className={styles.sectionIndex}>1</span>
                  Platform policies
                </h2>
                <p className={styles.legalBody}>
                  Accounts must provide accurate contact and delivery details.
                  Marketplace reserves the right to restrict accounts involved
                  in policy violations, payment abuse, or fraudulent listings.
                </p>
              </section>

              <section id="orders" className={styles.legalSection}>
                <h2 className={styles.legalSectionTitle}>
                  <span className={styles.sectionIndex}>2</span>
                  Orders and payments
                </h2>
                <p className={styles.legalBody}>
                  Orders containing items from multiple sellers may be split
                  into separate vendor sub-orders. Payment and refund timelines
                  follow the selected payment method and applicable policy.
                </p>
              </section>

              <section id="returns" className={styles.legalSection}>
                <h2 className={styles.legalSectionTitle}>
                  <span className={styles.sectionIndex}>3</span>
                  Returns and disputes
                </h2>
                <p className={styles.legalBody}>
                  Return eligibility depends on item type, vendor policy, and
                  order state. Disputes are handled through support review—see
                  our{" "}
                  <Link href={PATHS.returns} className={styles.inlineLink}>
                    Returns Policy
                  </Link>{" "}
                  for step-by-step details.
                </p>
              </section>

              <section id="support" className={styles.legalSection}>
                <h2 className={styles.legalSectionTitle}>
                  <span className={styles.sectionIndex}>4</span>
                  Questions &amp; support
                </h2>
                <div className={styles.calloutBox}>
                  Need clarification on an order or policy? Visit the{" "}
                  <Link href={PATHS.help} className={styles.inlineLink}>
                    Help Center
                  </Link>
                  ,{" "}
                  <Link href={PATHS.contact} className={styles.inlineLink}>
                    Contact us
                  </Link>
                  , or read our{" "}
                  <Link href={PATHS.privacy} className={styles.inlineLink}>
                    Privacy Policy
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
