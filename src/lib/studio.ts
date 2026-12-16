import { config } from "../config";

// Match Studio's client links exactly. Never navigate to a user-supplied URL.
export function clientAccessUrl(input: string): string | null {
  const value = input.trim();
  const prefix = config.studioUrl + "#acceso=";
  const token = value.startsWith(prefix) ? value.slice(prefix.length) : value;
  return /^[A-Za-z0-9_-]{43}$/.test(token) ? prefix + token : null;
}
