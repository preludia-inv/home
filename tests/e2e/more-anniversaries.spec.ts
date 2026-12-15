import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, id: string) {
  await page.goto(`demos/${id}/`);
  await expect(
    page.locator(".experience-" + id + " .route-clock"),
  ).toBeVisible();
}
function click(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true }).click();
}

test.skip(
  () => test.info().project.name !== "pages-390",
  "Aniversarios en Pages móvil.",
);

test("mover el sol o bordar una flor deja un recuerdo distinto en la confirmación", async ({
  page,
}) => {
  await open(page, "faro");
  const sun = page.getByRole("slider", { name: /Desliza el sol/ });
  await sun.press("End");
  await expect(sun).toHaveAttribute("aria-valuetext", "Plata");
  await expect(page.locator(".silver-beam")).toHaveAttribute(
    "opacity",
    /^[^0]|^0\.[0-9]+/,
  );
  await expect(page.locator(".guest-message")).toContainText("color plata");
  await click(page, "Oro");
  await expect(page.locator(".silver-beam")).toHaveAttribute("opacity", "0");
  await open(page, "hilo");
  await click(page, "Salvia");
  await click(page, "Bordar la flor");
  await expect(page.locator(".hoop-thread")).toHaveCount(24);
  await expect(page.locator(".guest-message")).toContainText("tono salvia");
  await click(page, "Deshacer las puntadas");
  await expect(page.locator(".hoop-thread")).toHaveCount(0);
  await expect(page.locator(".guest-message")).not.toContainText("salvia");
});

test("el molino y la cafetera siguen el pedido, el telón y la pareja de tango se mueven por separado", async ({
  page,
}) => {
  await open(page, "cafe");
  await click(page, "Con canela");
  await click(page, "Moler los granos");
  await expect(page.locator(".fonda-cup")).toHaveAttribute("data-step", "1");
  await click(page, "Servir el café");
  await expect(page.locator(".fonda-steam")).toHaveCount(3);
  await expect(page.locator(".guest-message")).toContainText("Con canela");
  await page.getByRole("radio", { name: "No asistiré" }).check();
  await expect(page.locator(".guest-message")).not.toContainText("canela");
  await click(page, "Preparar otra taza");
  await expect(page.locator(".fonda-cup")).toHaveAttribute("data-step", "0");
  await open(page, "tango");
  await click(page, "Abrir el telón");
  await expect(page.locator(".tango-proscenium")).toHaveAttribute(
    "data-open",
    "true",
  );
  await click(page, "Siguiente paso");
  await click(page, "Siguiente paso");
  await expect(page.locator(".tango-steps")).toHaveAttribute("data-step", "2");
  await expect(page.locator(".tango-dance").getByRole("status")).toContainText(
    "El abrazo",
  );
  await click(page, "Cerrar el telón");
  await expect(page.locator(".tango-proscenium")).toHaveAttribute(
    "data-open",
    "false",
  );
});

test("se puede perforar el boleto y viajar, o hacer florecer doce meses y pedir un pétalo", async ({
  page,
}) => {
  await open(page, "tren");
  await click(page, "Perforar boleto");
  await expect(page.locator(".express-pass")).toHaveAttribute(
    "data-checked",
    "true",
  );
  await click(page, "Poner el tren en marcha");
  await expect(page.locator("#express-trip [aria-current=step]")).toHaveText(
    "La Sabana",
  );
  await click(page, "Llegar a Bogotá");
  await expect(page.locator("#express-trip [aria-current=step]")).toHaveText(
    "Bogotá",
  );
  await click(page, "Regresar a Usaquén");
  await expect(page.locator("#express-trip [aria-current=step]")).toHaveText(
    "Usaquén",
  );
  await open(page, "cerezo");
  await click(page, "Abrir el primer brote");
  await expect(page.locator(".april-bloom")).toHaveCount(4);
  await click(page, "Abrir cuatro flores más");
  await click(page, "Completar el ramo");
  await expect(page.locator(".april-bloom")).toHaveCount(12);
  await click(page, "Pedir un pétalo para mi carta");
  await expect(page.locator(".guest-message")).toContainText("un pétalo");
  await click(page, "Volver a los brotes");
  await expect(page.locator(".april-bloom")).toHaveCount(0);
});

test("cambiar la sintonía detiene el audio y la cinta de la cometa viaja con el mensaje", async ({
  page,
}) => {
  await open(page, "vitrola");
  await click(page, "Emisora anterior");
  await expect(page.locator("#patio-fm h3")).toContainText("88.5");
  await click(page, "Escuchar sintonía");
  await expect(page.locator(".patio-box")).toHaveAttribute(
    "data-playing",
    "true",
  );
  await click(page, "Emisora siguiente");
  await expect(page.locator(".patio-box")).toHaveAttribute(
    "data-playing",
    "false",
  );
  await page.getByLabel("Tu pedido para la pista").fill("La esquina");
  await expect(page.locator(".guest-message")).toContainText("La esquina");
  await open(page, "cometa");
  await click(page, "Azul");
  await click(page, "Soltar hilo");
  await expect(page.getByRole("slider")).toHaveValue("40");
  await page.getByRole("slider").press("End");
  await expect(
    page.getByRole("button", { name: "Soltar hilo" }),
  ).toBeDisabled();
  await expect(page.locator(".guest-message")).toContainText("color azul");
  await click(page, "Recoger hilo");
  await expect(page.getByRole("slider")).toHaveValue("70");
});
