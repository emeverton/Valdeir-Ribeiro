"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { captureAttributionFromLocation } from "@/lib/analytics/attribution";
import { isDev } from "@/lib/analytics/config";
import { trackPageView, trackViewContent } from "@/lib/analytics/analytics";

export function AnalyticsProvider() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const viewed = useRef(false);

  useEffect(() => {
    const stored = captureAttributionFromLocation();
    trackPageView(pathname);
    if (!viewed.current) {
      viewed.current = true;
      trackViewContent();
    }
    if (isDev() && stored) {
      (window as Window & { __qcspAttribution?: typeof stored }).__qcspAttribution = stored;
    }
  }, [pathname, searchParams]);

  return null;
}
