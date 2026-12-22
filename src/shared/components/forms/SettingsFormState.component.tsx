import { FormPageSkeleton } from "@/shared/components/Skeletons.component";
import { settingsFormStyles } from "@/shared/styles/forms/settingsForm.styles";

export function SettingsFormState({
  loading,
  error,
}: {
  loading: boolean;
  error?: string | null;
}) {
  if (loading) return <FormPageSkeleton />;
  return (
    <p role="alert" className={settingsFormStyles.error}>
      {error}
    </p>
  );
}
