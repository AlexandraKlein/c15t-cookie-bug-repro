"use client";

import { ClientSideOptionsProvider } from "@c15t/nextjs/client";
import { useConsentManager } from "@c15t/nextjs";
import type { ReactNode } from "react";
import { useEffect } from "react";

function ConsentDebugger() {
  const { consents, consentInfo, showPopup } = useConsentManager();

  useEffect(() => {
    console.log("[c15t Debug] Consent state:", {
      consents,
      consentInfo,
      showPopup,
      cookie: document.cookie,
      localStorage: localStorage.getItem("c15t-consent"),
    });
  }, [consents, consentInfo, showPopup]);

  return (
    <div className="fixed bottom-4 left-4 bg-black text-white p-4 rounded text-xs max-w-md z-50">
      <h3 className="font-bold mb-2">Consent Debug</h3>
      <pre className="overflow-auto max-h-60">
        {JSON.stringify({ consents, consentInfo, showPopup }, null, 2)}
      </pre>
    </div>
  );
}

export function ConsentManagerClient({ children }: { children: ReactNode }) {
  return (
    <ClientSideOptionsProvider scripts={[]}>
      <ConsentDebugger />
      {children}
    </ClientSideOptionsProvider>
  );
}

export default ConsentManagerClient;
