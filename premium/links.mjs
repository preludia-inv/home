export const premiumPortal = "https://preludia-premium.pages.dev/";
const legacyOrigin = "https://preludia-premium.invitacionesweb.workers.dev";
const productionOrigins = [new URL(premiumPortal).origin, legacyOrigin];

export function passOrigins(currentOrigin) {
  if (productionOrigins.includes(currentOrigin)) return productionOrigins;
  // Local tests may use only the simulator that issued the pass.
  return /^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/.test(
    currentOrigin,
  )
    ? [currentOrigin]
    : [];
}

export function parsePassFragment(fragment) {
  const match = /^#(host|family)=([A-Za-z0-9_-]{43})$/.exec(fragment);
  return match ? { role: match[1], token: match[2] } : null;
}

export function parsePrivateLink(value, currentOrigin) {
  const raw = value.trim();
  const hash = raw.indexOf("#");
  if (hash < 0) return null;
  // Check the exact address before parsing the fragment. URL normalization
  // would accept extraneous path segments, whitespace or empty credentials.
  const origin = raw.slice(0, hash).replace(/\/$/, "");
  if (!passOrigins(currentOrigin).includes(origin)) return null;
  return parsePassFragment(raw.slice(hash));
}

// Existing links still open the original portal, but it must issue Pages passes too.
function canonicalPortal(url) {
  return productionOrigins.includes(url.origin) ? premiumPortal : url.href;
}

export function premiumPortalUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      /[?#]/.test(url.href)
    )
      return null;
    return canonicalPortal(url);
  } catch {
    return null;
  }
}

export function familyPassUrl(location, token) {
  const portal = new URL(location.origin + location.pathname);
  return `${canonicalPortal(portal)}#family=${token}`;
}
