import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("la ficha de Renata permite consultar el horario y ensayar una confirmación sin salir", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#demo-runway");
  const details = page.getByRole("region", { name: "Datos del evento" });
  await page.getByRole("link", { name: "Datos", exact: true }).press("Enter");
  await expect(details).toBeFocused();
  await expect(page.locator(".runway-issue-cover time")).toHaveText(
    await details.locator(".guest-datetime time").innerText(),
  );
  await expect(
    details.getByRole("listitem").filter({ hasText: "Alfombra de llegada" }),
  ).toContainText(/6:30/);
  await expect(
    details.getByRole("link", { name: "Abrir en Google Maps: Recepción" }),
  ).toHaveAttribute("href", /Museo%20de%20Arte%20Moderno/);
  await expect(
    details.getByRole("link", { name: "Abrir en Google Maps: Misa" }),
  ).toHaveAttribute("href", /Iglesia%20de%20San%20Diego/);
  await expect(
    details
      .getByRole("listitem")
      .filter({ hasText: "Misa de acción de gracias" }),
  ).toContainText(/5:00/);
  await expect(details.getByText("Fecha límite de confirmación")).toBeVisible();

  const download = page.waitForEvent("download");
  await details.getByRole("button", { name: "Añadir al calendario" }).click();
  const calendar = await download;
  expect(calendar.suggestedFilename()).toBe("preludia-demo-runway.ics");
  const contents = await readFile((await calendar.path())!, "utf8");
  expect(contents.match(/BEGIN:VEVENT/g)).toHaveLength(2);
  expect(contents).toContain("LOCATION:Iglesia de San Diego");
  expect(contents).toContain("LOCATION:Museo de Arte Moderno de Bogotá");

  const url = page.url();
  const confirmation = details.getByRole("region", {
    name: "Prueba la confirmación",
  });
  await confirmation.getByLabel("Nombre de ejemplo").fill("María Pérez");
  await confirmation.getByLabel("Acompañantes").selectOption("2");
  const message = confirmation.getByLabel("Mensaje de ejemplo");
  await expect(message).toContainText("Soy María Pérez");
  await expect(message).toContainText("3 personas en total");

  await confirmation.getByRole("radio", { name: "No asistiré" }).check();
  await expect(confirmation.getByLabel("Acompañantes")).toBeHidden();
  await expect(message).toContainText("No podré asistir");
  await expect(message).not.toContainText("3 personas");
  await expect(confirmation.locator('a[href^="https://wa.me/"]')).toHaveCount(
    0,
  );
  await expect(page).toHaveURL(url);
});
