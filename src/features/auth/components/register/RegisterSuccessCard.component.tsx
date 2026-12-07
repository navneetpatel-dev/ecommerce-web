import Link from "next/link";
import { LABELS } from "@/shared/constants/labels";
import { AuthFormCard } from "../shell/AuthFormCard.component";
import { authFormsStyles } from "../../styles/shell/authForms.styles";

interface RegisterSuccessCardProps {
  loginHref: string;
  email: string | null;
}

/** "Check your email": shown once registration went through (no session is granted until the link is clicked). */
export function RegisterSuccessCard({
  loginHref,
  email,
}: RegisterSuccessCardProps) {
  return (
    <AuthFormCard
      title={LABELS.registrationSuccessTitle}
      description={LABELS.registrationSuccessNextSteps}
      footer={
        <Link href={loginHref} className={authFormsStyles.footerLink}>
          {LABELS.backToLogin}
        </Link>
      }
    >
      <div className={authFormsStyles.successBanner}>
        <p>{LABELS.registrationSuccessHint}</p>
        {email && (
          <p className={authFormsStyles.registeredEmailText}>{email}</p>
        )}
      </div>
    </AuthFormCard>
  );
}
