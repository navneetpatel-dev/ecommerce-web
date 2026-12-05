import Link from "next/link";
import { Check, FileCheck2, ShieldCheck, Store } from "lucide-react";
import { Card } from "@/shared/components/ui/card";
import { PATHS } from "@/shared/constants/paths/paths";
import { cn } from "@/shared/utils/dom/cn";
import { vendorRegisterFormStyles as styles } from "../../../styles/register/vendorRegisterForm.styles";

export interface VendorChecklistState {
  accountComplete?: boolean;
  businessComplete: boolean;
  categoriesComplete: boolean;
  bankComplete: boolean;
}

const ONBOARDING_STEPS = [
  {
    icon: Store,
    title: "Business & Categories",
    body: "Tell us your shop name, entity type, and the categories you plan to sell in.",
  },
  {
    icon: FileCheck2,
    title: "Document Preview",
    body: "See the exact KYC documents required for your entity and category selection.",
  },
  {
    icon: ShieldCheck,
    title: "Payout & Review",
    body: "Add your settlement bank account so payouts can start as soon as you are approved.",
  },
] as const;

export function VendorRegisterSidebar({
  checklist,
  isGuest = false,
}: {
  checklist: VendorChecklistState;
  isGuest?: boolean;
}) {
  const items = [
    ...(isGuest
      ? [
          {
            label: "Account credentials",
            done: Boolean(checklist.accountComplete),
          },
        ]
      : []),
    { label: "Business details", done: checklist.businessComplete },
    { label: "Selling categories", done: checklist.categoriesComplete },
    { label: "Payout bank account", done: checklist.bankComplete },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <p className={styles.eyebrow}>Seller Onboarding</p>
        <h2 className={styles.sidebarTitle}>Grow your shop on Marketplace</h2>
        <p className={styles.sidebarBody}>
          Reach shoppers across categories with transparent payouts, order
          management, and built-in shipping support.
        </p>
      </div>

      <Card className={styles.sidebarCard}>
        <p className={styles.sidebarSectionLabel}>How it works</p>
        <ol className={styles.stepsList}>
          {ONBOARDING_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className={styles.stepItem}>
                <div className={styles.stepIconBox}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className={styles.stepText}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepBody}>{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Card>

      <Card className={styles.sidebarCard}>
        <p className={styles.sidebarSectionLabel}>Application checklist</p>
        <ul className={styles.checklist}>
          {items.map((item) => (
            <li key={item.label} className={styles.checklistItem}>
              <span
                className={cn(
                  styles.checklistDot,
                  item.done && styles.checklistDotDone,
                )}
              >
                {item.done ? (
                  <Check className="h-3 w-3" aria-hidden="true" />
                ) : null}
              </span>
              <span
                className={
                  item.done ? styles.checklistLabelDone : styles.checklistLabel
                }
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.sidebarHelp}>
          Questions?{" "}
          <Link href={PATHS.help} className={styles.sidebarLink}>
            Visit Help Center
          </Link>
        </p>
      </Card>
    </aside>
  );
}
