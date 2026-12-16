import { config } from "../config";

const destination = config.studioUrl + "#acceso=";
const acceptedPrefixes = [config.studioUrl, config.legacyStudioUrl].flatMap(
  (url) => [url + "#acceso=", new URL(url).origin + "#acceso="],
);

// Match Studio's client links exactly. Never navigate to a user-supplied URL.
export function clientAccessUrl(input: string): string | null {
  const value = input.trim();
  const prefix = acceptedPrefixes.find((start) => value.startsWith(start));
  const token = prefix ? value.slice(prefix.length) : value;
  return /^[A-Za-z0-9_-]{43}$/.test(token) ? destination + token : null;
}
