"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, LogOut, ShieldAlert, Store, UserPlus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { MAIN_CONTENT_ID } from "@/shared/constants/a11y/landmarks";
import { LABELS, type RoleName } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { API } from "@/shared/constants/apiRoutes";
import { apiClient } from "@/shared/api/client/client";
import { clearPersistedCredentials } from "@/shared/api/client/sessionAdapter";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { isAdminRole } from "@/shared/utils/roles/roles";
import { marketplaceRoleBlockedStyles as styles } from "../../styles/system/marketplaceRoleBlocked.styles";

interface MarketplaceRoleBlockedViewProps {
  role: RoleName;
}

export function MarketplaceRoleBlockedView({
  role,
}: MarketplaceRoleBlockedViewProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const currentUser = useAuthStore((s) => s.currentUser);
  const clearSession = useAuthStore((s) => s.clearSession);
  const [signingOutTarget, setSigningOutTarget] = useState<string | null>(null);

  const isAdmin = isAdminRole(role);
  const Icon = isAdmin ? ShieldAlert : Store;
  const eyebrow = isAdmin ? "Super Admin Account" : "Vendor Account";
  const roleLabel = isAdmin ? "Super Admin" : "Vendor";
  const title = isAdmin
    ? "Super Admin accounts cannot shop on Marketplace"
    : "Vendor accounts cannot shop on Marketplace";
  const description = isAdmin
    ? "Your Super Admin account is reserved for platform administration, moderation, and operations. To browse or place orders as a customer, sign out and create a separate Marketplace account using a different email address."
    : "Your Vendor account is dedicated to managing your store, catalog, and fulfillment. To purchase items on Marketplace, sign out and sign up for a Customer account using a different email address.";
  const workspaceHref = isAdmin ? PATHS.admin.root : PATHS.vendor.analytics;
  const workspaceLabel = isAdmin
    ? "Go to Admin Panel"
    : "Go to Vendor Dashboard";

  const handleSignOutAndNavigate = async (targetPath: string) => {
    if (signingOutTarget) return;
    setSigningOutTarget(targetPath);
    try {
      await apiClient.post(API.auth.logout).catch(() => undefined);
    } finally {
      clearSession();
      clearPersistedCredentials();
      queryClient.clear();
      router.replace(targetPath);
    }
  };

  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className={styles.root}>
      <div aria-hidden="true" className={styles.glow} />
      <div className={styles.container}>
        <div className={styles.brandRow}>
          <span className={styles.brandTitle}>{LABELS.brandName}</span>
        </div>

        <Card className={styles.card}>
          <CardHeader className={styles.cardHeader}>
            <div className={styles.badgeRow}>
              <div className={styles.iconBox}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className={styles.eyebrow}>{eyebrow}</p>
            </div>
            <h1 className={styles.title}>{title}</h1>
          </CardHeader>

          <CardContent className={styles.cardContent}>
            <p className={styles.body}>{description}</p>

            {currentUser ? (
              <div className={styles.accountBox}>
                <div className={styles.accountIdentity}>
                  <p className={styles.accountName}>
                    {currentUser.name || roleLabel}
                  </p>
                  {currentUser.email ? (
                    <p className={styles.accountEmail}>{currentUser.email}</p>
                  ) : null}
                </div>
                <span className={styles.rolePill}>{roleLabel}</span>
              </div>
            ) : null}

            <div className={styles.actionsStack}>
              <Button asChild className={styles.primaryAction}>
                <Link href={workspaceHref}>
                  {workspaceLabel}
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>

              <div className={styles.dividerRow}>
                <span aria-hidden="true" className={styles.dividerLine} />
                <span className={styles.dividerText}>
                  Or switch to a customer account
                </span>
                <span aria-hidden="true" className={styles.dividerLine} />
              </div>

              <div className={styles.secondaryGrid}>
                <Button
                  type="button"
                  variant="outline"
                  className={styles.secondaryAction}
                  loading={signingOutTarget === PATHS.register}
                  disabled={Boolean(signingOutTarget)}
                  onClick={() => void handleSignOutAndNavigate(PATHS.register)}
                >
                  <UserPlus className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  Sign out &amp; register
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className={styles.secondaryAction}
                  loading={signingOutTarget === PATHS.login}
                  disabled={Boolean(signingOutTarget)}
                  onClick={() => void handleSignOutAndNavigate(PATHS.login)}
                >
                  <LogOut className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  Sign out &amp; sign in
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className={styles.footnote}>
          Customer accounts use a separate email address from Vendor and Admin
          accounts.
        </p>
      </div>
    </main>
  );
}
