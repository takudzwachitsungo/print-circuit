"use client";

import { buttonClass } from "@/components/ui/ButtonLink";

export default function ReloadButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className={buttonClass("primary")}
    >
      Try again
    </button>
  );
}
