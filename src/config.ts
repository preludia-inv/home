import { premiumPortalUrl } from "../premium/links.mjs";
import { normalizeWhatsAppNumber } from "./lib/request";

export const config = {
  whatsappNumber: normalizeWhatsAppNumber(
    import.meta.env.VITE_WHATSAPP_NUMBER || "573136071110",
  ),
  premiumPortalUrl: premiumPortalUrl(import.meta.env.VITE_PREMIUM_PORTAL_URL),
  // This fixed origin is the only recipient of a customer's private access code.
  studioUrl: "https://preludia-studio.pages.dev/",
  // Accepted only when parsing links issued before moving to Pages.
  legacyStudioUrl: "https://preludia-studio.invitacionesweb.workers.dev/",
} as const;

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
