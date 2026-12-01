type Identity =
  | {
      status?: string | null;
      hasPassword?: boolean;
      hasGoogleAccount?: boolean;
      emailVerified?: boolean;
      mustChangePassword?: boolean;
      inviteRevokedAt?: string | null;
    }
  | null
  | undefined;
/** A verified Google login completes setup without creating a local password. */
export function creationOnboardingStatus(user: Identity) {
  const needsSetup = user?.hasPassword === false && !user.hasGoogleAccount;
  const active = Boolean(user && user.status !== "BLOCKED");
  return {
    canResend: active && (needsSetup || user?.emailVerified === false),
    canRevoke: active && needsSetup && !user?.inviteRevokedAt,
    description: needsSetup
      ? user?.inviteRevokedAt
        ? "Pending password setup (invite revoked)"
        : "Pending password setup"
      : user?.emailVerified
        ? user.mustChangePassword
          ? "Email verified (must change password)"
          : "Email verified"
        : "Email not verified",
  };
}
