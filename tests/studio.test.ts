import { describe, expect, it } from "vitest";
import { clientAccessUrl } from "../src/lib/studio";

const key = "Ab-_".repeat(10) + "503";
const link = "https://preludia-studio.pages.dev/#acceso=" + key;
const legacy =
  "https://preludia-studio.invitacionesweb.workers.dev/#acceso=" + key;

describe("Acceso de cliente a Studio", () => {
  it.each([
    key,
    link,
    legacy,
    legacy.replace("/#", "#"),
    link.replace("/#", "#"),
    "  " + key + "\n",
    "  " + link + " ",
  ])(
    "abre solo Studio en Pages con el código o el enlace actual o anterior",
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
    legacy.replace("acceso=", "equipo="),
    legacy.replace("acceso=", "host="),
    legacy.replace("https:", "http:"),
    legacy.replace("https://", "https://user@"),
    legacy.replace("/#", "/?pago=ok#"),
    legacy.replace("/#", "/otro/#"),
    legacy.replace("/#", ".example.org/#"),
    legacy + "&otra=1",
    "javascript:alert(1)",
    "#acceso=" + key,
    "https://example.org/#acceso=" + key,
  ])("bloquea entradas incorrectas y enlaces ajenos", (value) => {
    expect(clientAccessUrl(value)).toBeNull();
  });
});
