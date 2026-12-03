"use client";

import Image from "next/image";
import { usePwa } from "./PwaProvider";
import { InstallIcon, IosInstallSteps } from "./InstallAppButton";

export default function InstallPromptBanner() {
  const {
    canInstall,
    isIOS,
    isStandalone,
    iosInstructionsOpen,
    bannerDismissed,
    dismissBanner,
    promptInstall,
  } = usePwa();

  if (isStandalone || bannerDismissed || (!canInstall && !isIOS)) {
    return null;
  }

  return (
    <aside
      aria-label="Install Print Circuit App"
      className="fixed bottom-6 left-4 z-40 max-w-[calc(100vw-6.5rem)] sm:left-6 sm:max-w-xs"
    >
      <div className="rounded-2xl border border-line bg-surface/95 p-3 shadow-lg backdrop-blur">
        <div className="flex items-center gap-3">
          <Image
            src="/icons/icon-192x192.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 rounded-xl border border-line bg-base p-1"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-xs font-semibold text-primary">
              Print Circuit App
            </p>
            <p className="truncate text-[11px] text-muted">
              Quick quotes &amp; catalogue access
            </p>
          </div>
          <button
            type="button"
            onClick={dismissBanner}
            aria-label="Dismiss install prompt"
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs text-muted transition-colors hover:bg-line hover:text-primary"
          >
            ✕
          </button>
        </div>

        <button
          type="button"
          onClick={promptInstall}
          className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-surface transition-colors hover:bg-magenta"
        >
          <InstallIcon className="h-3.5 w-3.5" />
          <span>{isIOS ? "Add to Home Screen" : "Install Print Circuit App"}</span>
        </button>

        {isIOS && iosInstructionsOpen && <IosInstallSteps tone="light" />}
      </div>
    </aside>
  );
}
