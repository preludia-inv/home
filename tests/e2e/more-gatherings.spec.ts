import { expect, test, type Page } from "@playwright/test";

test.beforeEach(async ({ page }, info) => {
  test.skip(info.project.name !== "pages-390");
  await page.emulateMedia({ reducedMotion: "reduce" });
});

function action(page: Page, name: string | RegExp) {
  return page.getByRole("button", { name, exact: typeof name === "string" });
}

function reply(page: Page) {
  return page.getByRole("group", { name: "Mensaje de ejemplo" });
}

test("la fogata se aviva en tres pasos y puede encenderse de nuevo", async ({
  page,
}) => {
  await page.goto("./demos/fogata/");
  await page
    .getByRole("link", { name: /Nos vemos junto al fuego/ })
    .press("Enter");
  const fire = page.locator("#brasas");
  await expect(fire).toBeFocused();
  const stages = [
    "Ya prendió la leña",
    "Arrímate un poco",
    "Ahora sí, pide un deseo",
  ];
  for (const [index, title] of stages.entries()) {
    await action(page, "Avivar el fuego · " + (index + 1) + "/3").press(
      "Enter",
    );
    await expect(fire).toHaveAttribute("data-light", String(index + 1));
    await expect(fire.getByRole("heading")).toHaveText(title);
  }
  await action(page, "Volver a encender").click();
  await expect(fire).toHaveAttribute("data-light", "0");
  await expect(fire.getByRole("heading")).toHaveText("Que no se apague");
});

test("la salsa elegida sustituye el plato anterior en la confirmación", async ({
  page,
}) => {
  await page.goto("./demos/pasta/");
  const tomato = action(page, /^Tomate asado/);
  await tomato.click();
  await expect(tomato).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".sauce figcaption")).toContainText(
    "Plato 2 · Tomate asado",
  );
  await expect(reply(page)).toContainText("tomate asado");
  await action(page, /^Limón y mantequilla/).click();
  await expect(tomato).toHaveAttribute("aria-pressed", "false");
  await expect(reply(page)).not.toContainText("tomate asado");
  await expect(reply(page)).toContainText("limón y mantequilla");
  await page.getByRole("radio", { name: "No asistiré" }).check();
  await expect(reply(page)).not.toContainText("limón y mantequilla");
});

test("el patín recorre el ancho de la pista y regresa al punto de partida", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./demos/pista/");
  await action(page, /Dar una vuelta/).click();
  const travel = await page.locator(".lap-skate").evaluate(async (skate) => {
    const [animation] = skate.getAnimations();
    await animation.ready;
    animation.pause();
    const width = skate.parentElement!.getBoundingClientRect().width;
    const duration = Number(animation.effect!.getTiming().duration);
    const positions = Array.from({ length: 21 }, (_, i) => {
      animation.currentTime = (duration * i) / 20;
      return skate.getBoundingClientRect().x;
    });
    animation.finish();
    return {
      coverage: (Math.max(...positions) - Math.min(...positions)) / width,
      gap: Math.abs(positions[0] - positions[20]),
    };
  });
  expect(travel.coverage).toBeGreaterThan(0.7);
  expect(travel.gap).toBeLessThan(2);
});

test("el patín suma vueltas en el marcador y la respuesta", async ({
  page,
}) => {
  await page.goto("./demos/pista/");
  const counter = page.locator(".roller-sign strong");
  await expect(counter).toHaveText("00");
  await action(page, /Dar una vuelta/).click();
  await expect(counter).toHaveText("01");
  await expect(reply(page)).toContainText("di 1 vuelta.");
  await action(page, /Otra vuelta/).click();
  await action(page, /Otra vuelta/).click();
  await expect(counter).toHaveText("03");
  await expect(page.locator(".skate")).toContainText(
    "El pastel ya está listo.",
  );
  await expect(reply(page)).toContainText("di 3 vueltas.");
});

test("el estante cambia la pregunta y conserva solo el último tema", async ({
  page,
}) => {
  await page.goto("./demos/club/");
  const shelf = page.getByRole("group", { name: "Estante" });
  await expect(reply(page)).not.toContainText("Propongo hablar");
  const question = page.locator("#paginas blockquote");
  for (const [genre, line] of [
    ["Novela", "¿Qué final cambiarías?"],
    ["Cartas", "¿Qué frase subrayaste?"],
    ["Poesía", "¿A quién le habrías escrito?"],
  ]) {
    await shelf.getByRole("button", { name: genre }).press("Enter");
    await expect(shelf.getByRole("button", { pressed: true })).toHaveText(
      genre,
    );
    await expect(question).toContainText(line);
    await expect(reply(page)).toContainText(line);
  }
  await expect(reply(page)).not.toContainText("¿Qué final cambiarías?");
});

test("la parrilla permite combinar y retirar porciones del pedido", async ({
  page,
}) => {
  await page.goto("./demos/terraza/");
  const pineapple = action(page, "Piña a la parrilla");
  const arepa = action(page, "Arepa de queso");
  await pineapple.click();
  await arepa.click();
  await expect(reply(page)).toContainText(
    "piña a la parrilla y arepa de queso",
  );
  await pineapple.click();
  await expect(pineapple).toHaveAttribute("aria-pressed", "false");
  await expect(reply(page)).toContainText("Me anoto a arepa de queso.");
  await expect(reply(page)).not.toContainText("piña");
  await arepa.click();
  await expect(reply(page)).not.toContainText("Me anoto a");
});

test("cambiar de estilo reinicia el ensayo de karaoke y actualiza la canción", async ({
  page,
}) => {
  await page.goto("./demos/karaoke/");
  const panel = page.locator(".sing-panel");
  await action(page, "Rock de carretera").click();
  await action(page, "Ensayar a capela").click();
  await expect(panel).toHaveAttribute("data-play", "true");
  await expect(panel.locator(".sing-lyrics")).toContainText(
    "nos sigue la ciudad",
  );
  await expect(reply(page)).toContainText("Abro con rock de carretera.");
  await action(page, "Salsa para dos").click();
  await expect(panel).toHaveAttribute("data-play", "false");
  await expect(panel.locator(".sing-lyrics")).toContainText(
    "hoy bailo contigo",
  );
  await expect(reply(page)).toContainText("Abro con salsa para dos.");
  await action(page, "Ensayar a capela").click();
  await action(page, "Reiniciar letra").click();
  await expect(panel).toHaveAttribute("data-play", "false");
});

test("solo la planta en la maceta queda reservada para el trueque", async ({
  page,
}) => {
  await page.goto("./demos/huerta/");
  const plant = action(page, "Plantar en mi maceta");
  await action(page, "Monstera").click();
  await expect(reply(page)).not.toContainText("adoptar");
  await plant.click();
  await expect(page.locator(".green-cut")).toHaveAttribute("data-pot", "true");
  await expect(page.getByText(/Busca un rincón luminoso/)).toBeVisible();
  await expect(reply(page)).toContainText("adoptar monstera");
  await action(page, "Cactus").click();
  await expect(reply(page)).not.toContainText("adoptar");
  await plant.click();
  await expect(reply(page)).toContainText("adoptar cactus");
  await action(page, "Devolver al vivero").click();
  await expect(page.locator(".green-cut")).toHaveAttribute("data-pot", "false");
  await expect(reply(page)).not.toContainText("adoptar");
});

test("el control de la ruta y sus paradas mantienen el mismo kilómetro", async ({
  page,
}) => {
  await page.goto("./demos/ruta/");
  const marker = page.getByRole("slider", { name: "Kilómetro de la ruta" });
  const stop = page.locator("#cuentakm figcaption");
  await action(page, "Siguiente parada").click();
  await expect(marker).toHaveValue("5");
  await expect(stop).toContainText("Pausa para fotos");
  await marker.press("ArrowLeft");
  await expect(stop).toContainText("KM 4 · Rodamos en grupo");
  await action(page, "Siguiente parada").click();
  await action(page, "Siguiente parada").click();
  await expect(marker).toHaveValue("12");
  await expect(stop).toContainText("Café y huevos con arepa");
  await action(page, "Volver a la salida").click();
  await expect(marker).toHaveValue("0");
  await expect(stop).toContainText("KM 0 · Rodamos en grupo");
});
