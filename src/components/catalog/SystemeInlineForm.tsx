"use client";

import { useEffect, useRef } from "react";

const SYSTEME_FORM_SCRIPT_ID = "form-script-tag-26564079";
const SYSTEME_FORM_SCRIPT_SRC =
  "https://mohibulhaquebarbhuiya.systeme.io/public/remote/page/478482356944aebff2c14ea9985fe200c33bc54b.js";

/**
 * Mounts the Systeme.io inline form script inside a local container so the
 * embedded form renders inline in the Free AI Marketing Workflows section
 * on both initial page loads and client-side Next.js navigations.
 */
export function SystemeInlineForm() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    container.innerHTML = "";

    const script = document.createElement("script");
    script.id = SYSTEME_FORM_SCRIPT_ID;
    script.src = SYSTEME_FORM_SCRIPT_SRC;
    script.async = true;
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <div className="rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[var(--shadow-sm)] sm:p-8">
      <div ref={containerRef} />
    </div>
  );
}
