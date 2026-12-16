import { describe, expect, it } from "vitest";
import { clientAccessUrl } from "../src/lib/studio";
import { config } from "../src/config";

const key = "Ab-_".repeat(10) + "503";
const link = config.studioUrl + "#acceso=" + key;

describe("Acceso de cliente a Studio", () => {
  it.each([key, link, "  " + key + "\n", "  " + link + " "])(
    "acepta código y enlace completo sin cambiar mayúsculas ni caracteres",
    (value) => expect(clientAccessUrl(value)).toBe(link),
  );
  it.each([
    "",
    "123456",
    key.slice(1),
    key + "0",
    key + "/",
    key.slice(2) + " =",
    link.replace("https:", "http:"),
    link.replace("https://", "https://user@"),
    link.replace("/#", "/otro/#"),
    link.replace("/#", "/?pago=ok#"),
    link.replace("/#", ".example.org/#"),
    link + "&otra=1",
    link.replace("acceso=", "host="),
    link.replace("acceso=", "equipo="),
    "javascript:alert(1)",
    "#acceso=" + key,
    "https://example.org/#acceso=" + key,
  ])("bloquea entradas incorrectas y enlaces ajenos", (value) => {
    expect(clientAccessUrl(value)).toBeNull();
  });
});
