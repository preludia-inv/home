import { expect, test, type Page } from "@playwright/test";

test.beforeEach(async ({ page }, info) => {
  test.skip(info.project.name !== "pages-390");
  await page.emulateMedia({ reducedMotion: "reduce" });
});

function button(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true });
}

async function play(page: Page, id: string, ...steps: string[]) {
  await page.goto("./demos/" + id + "/");
  for (const name of steps) await button(page, name).press("Enter");
}

test("el recital escribe y reproduce una frase de ocho notas", async ({
  page,
}) => {
  await play(
    page,
    "pentagrama",
    "Tocar Sol",
    "Tocar Re",
    "Tocar La",
    "Tocar Re",
    "Tocar Sol",
    "Tocar Do",
    "Tocar Re",
    "Tocar Sol",
  );
  const score = page.locator(".suite-score");
  await expect(score.getByRole("status")).toHaveText(
    "Sol · Re · La · Re · Sol · Do · Re · Sol",
  );
  await expect(button(page, "Tocar Sol")).toBeDisabled();
  await button(page, "▶ Escuchar mi frase").press("Enter");
  await button(page, "Borrar notas").press("Enter");
  await expect(button(page, "Tocar Sol")).toBeEnabled();
  await expect(score.locator(".suite-note")).toHaveCount(0);
});

test("el revelado se conserva para cada copia del rollo", async ({ page }) => {
  await play(page, "foco", "Toma 2", "Sumergir en revelador");
  const lab = page.locator(".iso-lab");
  await expect(lab.getByRole("status")).toContainText("Manos quietas");
  await button(page, "Toma 1").press("Enter");
  await expect(button(page, "Sumergir en revelador")).toBeVisible();
  await button(page, "Toma 2").press("Enter");
  await expect(button(page, "Volver al negativo")).toBeVisible();
  await expect(lab.getByRole("img")).toHaveAttribute(
    "src",
    /foco-story-1\.webp$/,
  );
});

test("la balanza se inclina según el platillo elegido", async ({ page }) => {
  await play(page, "sentencia", "Escuchar");
  const beam = page.locator(".lex-balance svg > g");
  await expect(beam).toHaveAttribute("style", /rotate\(-12deg\)/);
  await button(page, "Defender").press("Enter");
  await expect(beam).toHaveAttribute("style", /rotate\(0deg\)/);
  await expect(page.locator(".lex-balance blockquote")).toContainText(
    "Saber a quién llamar",
  );
  await button(page, "Escuchar").press("Enter");
  await expect(beam).toHaveAttribute("style", /rotate\(12deg\)/);
});

test("la semilla desarrolla raíces, tallo y flor y vuelve a empezar", async ({
  page,
}) => {
  await play(
    page,
    "semilla",
    "Regar la semilla",
    "Dar luz al tallo",
    "Abrir la flor",
  );
  const flower = page.locator(".sprout-flower");
  await expect(flower).toHaveAttribute("data-bloom", "true");
  await button(page, "Volver a sembrar").press("Enter");
  await expect(flower).toHaveAttribute("data-bloom", "false");
  await expect(page.locator(".sprout-path[data-grown=true]")).toHaveCount(0);
});

test("el plato elegido se refleja solo si el invitado asiste", async ({
  page,
}) => {
  await play(
    page,
    "receta",
    "II · Arroz de setas",
    "Levantar la campana",
    "Elegir este plato",
  );
  const message = page.locator(".guest-message");
  await expect(message).toContainText("arroz de setas");
  await page.getByRole("radio", { name: "No asistiré" }).check();
  await expect(message).not.toContainText("arroz de setas");
  await button(page, "III · Trucha con limón").press("Enter");
  await expect(page.locator(".citrus-cover")).toHaveAttribute(
    "data-lifted",
    "false",
  );
});

test("las tres conexiones en cualquier orden prenden el aviso", async ({
  page,
}) => {
  await play(page, "codigo", "Pista C", "Pista A", "Pista B");
  const panel = page.locator(".circuit-panel");
  await expect(panel).toHaveAttribute("data-live", "true");
  await expect(panel.getByRole("status")).toContainText("¡Me gradúo!");
  await button(page, "Pista C").press("Enter");
  await expect(panel).toHaveAttribute("data-live", "false");
});

test("la serigrafía permite guardar la obra y cambiar la segunda tinta", async ({
  page,
}) => {
  await play(page, "tinta", "Cobalto", "Estampar el sol", "Imprimir el gato");
  const download = page.waitForEvent("download");
  await button(page, "Guardar estampa ↓").press("Enter");
  const file = await download;
  expect(file.suggestedFilename()).toBe("Estampa-de-Valentina.svg");
  expect(await file.failure()).toBeNull();
  await button(page, "Jade").press("Enter");
  await expect(button(page, "Guardar estampa ↓")).toHaveCount(0);
  await expect(button(page, "Imprimir el gato")).toBeVisible();
});

test("el prisma permite girar con teclado y con los destinos de color", async ({
  page,
}) => {
  await play(page, "cosmos", "Rojo");
  const angle = page.getByRole("slider", { name: "Giro del prisma" });
  await expect(angle).toHaveValue("18");
  await angle.press("End");
  await expect(button(page, "Azul")).toHaveAttribute("aria-pressed", "true");
  await button(page, "Dorado").press("Enter");
  await expect(angle).toHaveValue("42");
  await expect(page.locator(".refr-lab blockquote")).toContainText(
    "Una estrella cercana",
  );
});
