"use client";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { useState } from "react";
import { useMobileVisualViewport } from "@/shared/hooks/ui/useMobileVisualViewport.hook";
import { useAuthBootstrap, ImpersonationBanner } from "@/features/auth";
import { LoginRequiredDialogContainer } from "@/shared/containers/dialogs/LoginRequiredDialogContainer.container";
import { ToastStackContainer } from "@/shared/containers/notifications/ToastStackContainer.container";
import { ExportJobsTrayContainer } from "@/shared/containers/exports/ExportJobsTrayContainer.container";
import { RouteScrollResetContainer } from "@/shared/containers/navigation/RouteScrollResetContainer.container";
import { BrowseUrlTrackerContainer } from "@/shared/containers/system/BrowseUrlTrackerContainer.container";
import { RoleSurfaceGuard } from "@/shared/components/system/RoleSurfaceGuard.component";
import { ThemePaletteProvider } from "@/shared/context/ThemePalette.context";
import { CommandPalette } from "@/shared/components/command-palette/CommandPalette.component";
import { ErrorReportingProvider } from "@/shared/providers/ErrorReportingProvider";
import { MotionPreferenceProvider } from "@/shared/providers/MotionPreferenceProvider";
import { createQueryPersister } from "@/shared/api/client/queryPersister";
import { handleSessionExpiry } from "@/shared/lib/session/handleSessionExpiry";
import { ServiceWorkerRegistration } from "@/shared/components/system/ServiceWorkerRegistration.component";

function AuthBootstrap() {
  useAuthBootstrap();
  return null;
}

const PERSISTED_QUERY_CACHE_MAX_AGE_MS = 24 * 60 * 60 * 1000;
const DEHYDRATED_QUERY_KEYS = ["products", "categories", "home", "settings"];

function shouldDehydrateQuery(query: {
  state: { status: string };
  queryKey: readonly unknown[];
}) {
  return (
    query.state.status === "success" &&
    DEHYDRATED_QUERY_KEYS.includes(String(query.queryKey[0]))
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  useMobileVisualViewport();
  const [queryClient] = useState(
    () =>
      new QueryClient({
        // A session that expired mid-visit is recovered in one place: the
        // caches, so every query and mutation is covered without each call
        // site remembering to branch on the auth-failure codes.
        queryCache: new QueryCache({ onError: handleSessionExpiry }),
        mutationCache: new MutationCache({ onError: handleSessionExpiry }),
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            gcTime: 5 * 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );
  const [persister] = useState(() => createQueryPersister());

  const persistOptions = {
    persister,
    maxAge: PERSISTED_QUERY_CACHE_MAX_AGE_MS,
    buster: QUERY_CACHE_BUSTER,
    dehydrateOptions: { shouldDehydrateQuery },
  };

  return (
    <QueryClientProvider client={queryClient}>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={persistOptions}
      >
        <MotionPreferenceProvider>
          <ThemePaletteProvider>
            <ErrorReportingProvider />
            <ServiceWorkerRegistration />
            <AuthBootstrap />
            <RouteScrollResetContainer />
            <BrowseUrlTrackerContainer />
            <LoginRequiredDialogContainer />
            <ToastStackContainer />
            <ExportJobsTrayContainer />
            <CommandPalette />
            <ImpersonationBanner />
            <RoleSurfaceGuard>{children}</RoleSurfaceGuard>
          </ThemePaletteProvider>
        </MotionPreferenceProvider>
      </PersistQueryClientProvider>
    </QueryClientProvider>
  );
}

/**
 * Bump when a persisted cache shape changes so stale entries are discarded
 * on restore instead of being rehydrated for up to maxAge (§11).
 */
const QUERY_CACHE_BUSTER = "v1";
