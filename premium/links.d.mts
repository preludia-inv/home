export const premiumPortal: string;
type Pass = { role: "host" | "family"; token: string };
export function passOrigins(currentOrigin: string): readonly string[];
export function parsePassFragment(fragment: string): Pass | null;
export function parsePrivateLink(
  value: string,
  currentOrigin: string,
): Pass | null;
export function premiumPortalUrl(value: string | undefined): string | null;
export function familyPassUrl(location: Location, token: string): string;
