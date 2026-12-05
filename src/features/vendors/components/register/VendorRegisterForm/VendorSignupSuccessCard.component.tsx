import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { vendorRegisterFormStyles as styles } from "../../../styles/register/vendorRegisterForm.styles";

export function VendorSignupSuccessCard({ email }: { email: string }) {
  return (
    <Card className={styles.mainCard}>
      <CardHeader className={styles.cardHeader}>
        <div className="flex items-center gap-3">
          <div className={styles.stepIconBox}>
            <MailCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className={styles.eyebrow}>Application Submitted</p>
        </div>
        <h1 className={styles.cardTitle}>Verify your seller email</h1>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        <p className="text-body leading-relaxed text-ink-muted">
          Your vendor store application has been received. We sent a
          verification link to{" "}
          <span className="font-mono font-semibold text-ink">{email}</span>.
          Verify your email address, then sign in to upload KYC documents and
          manage your shop.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild>
            <Link href={PATHS.loginWithRedirect(PATHS.vendor.shopSettings)}>
              {LABELS.logIn}
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={PATHS.home}>Back to Marketplace</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
