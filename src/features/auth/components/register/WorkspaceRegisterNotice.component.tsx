import Link from "next/link";
import { AuthFormCard } from "../shell/AuthFormCard.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS, type RoleName } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { isAdminRole } from "@/shared/utils/roles/roles";
import { authFormsStyles } from "../../styles/shell/authForms.styles";

interface WorkspaceRegisterNoticeProps {
  role: RoleName;
  email: string;
  isPending: boolean;
  onSignOut: () => void;
}

export function WorkspaceRegisterNotice({
  role,
  email,
  isPending,
  onSignOut,
}: WorkspaceRegisterNoticeProps) {
  const isAdmin = isAdminRole(role);
  const roleLabel = isAdmin ? "Super Admin" : "Vendor";
  const dashboardHref = isAdmin ? PATHS.admin.root : PATHS.vendor.analytics;

  return (
    <AuthFormCard
      title={LABELS.createAccount}
      description="Sign out of your workspace account to register a customer account."
      footer={
        <p className={authFormsStyles.footerText}>
          <Link
            href={dashboardHref}
            className={authFormsStyles.footerLinkInline}
          >
            Return to {roleLabel} dashboard
          </Link>
        </p>
      }
    >
      <div className="space-y-4">
        <div className="rounded-md border border-brand/30 bg-brand-subtle/40 p-4 text-body-sm text-ink">
          You are currently signed in as{" "}
          <span className="font-semibold">{roleLabel}</span> (
          <span className="font-mono text-caption">{email}</span>). To shop on
          Marketplace, sign out and sign up with a different email address.
        </div>
        <Button
          type="button"
          className="w-full"
          size="lg"
          loading={isPending}
          onClick={onSignOut}
        >
          Sign out &amp; continue
        </Button>
      </div>
    </AuthFormCard>
  );
}
