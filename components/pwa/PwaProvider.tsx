"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

interface PwaContextValue {
  canInstall: boolean;
  isIOS: boolean;
  isStandalone: boolean;
  iosInstructionsOpen: boolean;
  bannerDismissed: boolean;
  setIosInstructionsOpen: (open: boolean) => void;
  dismissBanner: () => void;
  promptInstall: () => Promise<void>;
}

const DISMISS_KEY = "pc-pwa-install-dismissed";
const noop = async () => {};
const subscribeNoop = () => () => {};

const PwaContext = createContext<PwaContextValue>({
  canInstall: false,
  isIOS: false,
  isStandalone: false,
  iosInstructionsOpen: false,
  bannerDismissed: false,
  setIosInstructionsOpen: () => {},
  dismissBanner: () => {},
  promptInstall: noop,
});

function detectIOSDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const isLegacyIOS =
    /iPad|iPhone|iPod/.test(ua) &&
    !(window as unknown as { MSStream?: unknown }).MSStream;
  const isIPadOS =
    navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return isLegacyIOS || isIPadOS;
}

function checkStandaloneMode(): boolean {
  if (typeof window === "undefined") return false;
  const mq = window.matchMedia?.("(display-mode: standalone)").matches;
  const navStandalone = (navigator as unknown as { standalone?: boolean })
    .standalone;
  return Boolean(mq || navStandalone);
}

function subscribeStandalone(callback: () => void): () => void {
  const mq = window.matchMedia?.("(display-mode: standalone)");
  mq?.addEventListener?.("change", callback);
  window.addEventListener("appinstalled", callback);
  return () => {
    mq?.removeEventListener?.("change", callback);
    window.removeEventListener("appinstalled", callback);
  };
}

function getDismissedSnapshot(): boolean {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export function PwaProvider({ children }: { children: ReactNode }) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [iosInstructionsOpen, setIosInstructionsOpen] = useState(false);
  const [dismissedLocal, setDismissedLocal] = useState(false);

  const isIOS = useSyncExternalStore(subscribeNoop, detectIOSDevice, () => false);
  const isStandalone = useSyncExternalStore(
    subscribeStandalone,
    checkStandaloneMode,
    () => false,
  );
  const dismissedStored = useSyncExternalStore(
    subscribeNoop,
    getDismissedSnapshot,
    () => true,
  );
  const bannerDismissed = dismissedLocal || dismissedStored;

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setIosInstructionsOpen(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/service-worker.js", { scope: "/", updateViaCache: "none" })
        .catch((err) => {
          console.warn("[pwa] service worker registration failed:", err);
        });
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  const dismissBanner = useCallback(() => {
    setDismissedLocal(true);
    setIosInstructionsOpen(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore storage blocks */
    }
  }, []);

  const promptInstall = useCallback(async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setDeferredPrompt(null);
      }
      return;
    }
    if (isIOS) {
      setIosInstructionsOpen((open) => !open);
    }
  }, [deferredPrompt, isIOS]);

  const value = useMemo<PwaContextValue>(
    () => ({
      canInstall: Boolean(deferredPrompt),
      isIOS,
      isStandalone,
      iosInstructionsOpen,
      bannerDismissed,
      setIosInstructionsOpen,
      dismissBanner,
      promptInstall,
    }),
    [
      deferredPrompt,
      isIOS,
      isStandalone,
      iosInstructionsOpen,
      bannerDismissed,
      dismissBanner,
      promptInstall,
    ],
  );

  return <PwaContext.Provider value={value}>{children}</PwaContext.Provider>;
}

export function usePwa() {
  return useContext(PwaContext);
}
