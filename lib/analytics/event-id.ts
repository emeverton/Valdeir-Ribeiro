function randomId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
}

export function createEventId(kind: "lead" | "purchase" | "contact" | "view"): string {
  return `${kind}_${randomId()}`;
}
