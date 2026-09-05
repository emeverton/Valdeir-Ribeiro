"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { persistAttributionBeforeLeave } from "@/lib/analytics/attribution";
import { trackOutboundClick, trackPurchaseClick, trackWhatsAppClick } from "@/lib/analytics/analytics";

type Intent = "purchase" | "whatsapp" | "social";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  intent: Intent;
  cta: string;
};

export function TrackedExternalLink({ intent, cta, href, onClick, children, ...rest }: Props) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    persistAttributionBeforeLeave();
    const page = typeof window !== "undefined" ? window.location.pathname : "/";
    if (intent === "purchase") trackPurchaseClick({ cta, href, page });
    else if (intent === "whatsapp") trackWhatsAppClick({ cta, href, page });
    else trackOutboundClick({ cta, href, page, destination: "instagram" });
    onClick?.(event);
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
