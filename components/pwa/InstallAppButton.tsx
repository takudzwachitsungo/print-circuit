"use client";

import { usePwa } from "./PwaProvider";

export function InstallIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function ShareSquareIcon({ className = "inline h-3.5 w-3.5 align-[-2px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M12 3v12" />
      <path d="m8 7 4-4 4 4" />
      <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
    </svg>
  );
}

export function IosInstallSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  const box =
    tone === "dark"
      ? "mt-3 rounded-xl border border-surface/15 bg-surface/10 p-3 text-xs leading-relaxed text-surface/85"
      : "mt-3 rounded-xl border border-line bg-surface p-3 text-xs leading-relaxed text-primary";

  return (
    <div className={box}>
      <p className="font-semibold">Install on iPhone / iPad:</p>
      <ol className="mt-1.5 list-decimal space-y-1 pl-4">
        <li>
          Tap the <strong>Share</strong> icon <ShareSquareIcon /> in Safari&rsquo;s toolbar.
        </li>
        <li>
          Scroll down and choose <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.
        </li>
      </ol>
    </div>
  );
}

export default function InstallAppButton({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const {
    canInstall,
    isIOS,
    isStandalone,
    iosInstructionsOpen,
    promptInstall,
  } = usePwa();

  if (isStandalone || (!canInstall && !isIOS)) {
    return null;
  }

  const btnStyle =
    tone === "dark"
      ? "inline-flex items-center gap-2 rounded-full border border-surface/25 bg-surface/10 px-4 py-2 text-xs font-semibold text-surface transition-colors hover:border-magenta hover:bg-magenta"
      : "inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:border-magenta hover:text-magenta";

  return (
    <div className={className}>
      <button
        type="button"
        onClick={promptInstall}
        className={btnStyle}
      >
        <InstallIcon className="h-4 w-4 shrink-0" />
        <span>Install Print Circuit App</span>
      </button>
      {isIOS && iosInstructionsOpen && <IosInstallSteps tone={tone} />}
    </div>
  );
}
