import { useEffect, useState } from "react";
import { DemoExperience } from "./DemoExperience";
import { DemoLocked } from "./DemoLocked";
import { DEMO_ACCESS_STORAGE_KEY, demoAllowed } from "./access";

function readStoredCode(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(DEMO_ACCESS_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStoredCode(code: string) {
  try {
    window.sessionStorage.setItem(DEMO_ACCESS_STORAGE_KEY, code);
  } catch {
    // Private mode can block storage. The URL code still opens this visit.
  }
}

/**
 * Renders the tour only after a valid code. The URL wins. With no code in the URL,
 * a code saved earlier in this tab can reopen the tour. An invalid URL code stays closed.
 */
export function DemoPage({ urlCode, codes }: { urlCode?: string; codes: readonly string[] }) {
  const [storedCode, setStoredCode] = useState<string | null>(null);

  useEffect(() => {
    if (urlCode && codes.includes(urlCode)) {
      writeStoredCode(urlCode);
      setStoredCode(urlCode);
      return;
    }
    if (!urlCode) setStoredCode(readStoredCode());
  }, [urlCode, codes]);

  if (!demoAllowed(urlCode, storedCode, codes)) return <DemoLocked />;
  return <DemoExperience />;
}
