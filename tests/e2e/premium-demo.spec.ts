import { expect, test } from "@playwright/test";
import { demos } from "../../src/demos";

test("each published demo offers its own narrative photos and optional soundtrack", async ({
  request,
  baseURL,
}, info) => {
  test.skip(info.project.name !== "pages-390");
  const base = baseURL!;
  for (const { id } of demos) {
    const page = await request.get(new URL(`demos/${id}/`, base).href);
    expect(page.ok(), id).toBeTruthy();
    const html = await page.text();
    expect(html).toContain(`id="premium-${id}"`);
    expect(html).toContain(`audio/${id}.mp3`);
    for (const file of [
      `audio/${id}.mp3`,
      `images/portraits/${id}-story-1.webp`,
      `images/portraits/${id}-story-2.webp`,
    ]) {
      expect(
        (await request.get(new URL(file, base).href)).ok(),
        file,
      ).toBeTruthy();
    }
  }
});

test("the sample family pass respects capacity and updates the host view only while open", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "pages-390");
  await page.goto("demos/cine/#premium-cine");
  const preview = page.getByRole("region", {
    name: "Pase familiar y panel de anfitriones",
  });
  await expect(
    preview.getByText(/Ensaya el portal de Premium con familias ficticias/),
  ).toBeVisible();
  await preview.getByLabel("Familia de ejemplo").selectOption("1");
  await expect(
    preview.getByLabel("Cuántas personas asistirán").locator("option"),
  ).toHaveCount(3);
  await preview.getByLabel("Cuántas personas asistirán").selectOption("2");
  await preview
    .getByRole("button", { name: "Aplicar respuesta de prueba" })
    .click();
  await preview.getByRole("button", { name: "Panel de anfitriones" }).click();
  const row = preview
    .getByRole("listitem")
    .filter({ hasText: "Familia Beltrán" });
  await expect(row.getByText("2 personas", { exact: true })).toBeVisible();
  await row
    .getByRole("button", { name: "Simular ingreso de Familia Beltrán" })
    .click();
  await expect(
    row.getByRole("button", {
      name: "Entrada de Familia Beltrán registrada en la demo",
    }),
  ).toBeDisabled();
  await preview.getByRole("button", { name: "Pase de invitado" }).click();
  await preview.getByLabel("Cuántas personas asistirán").selectOption("0");
  await preview
    .getByRole("button", { name: "Aplicar respuesta de prueba" })
    .click();
  await preview.getByRole("button", { name: "Panel de anfitriones" }).click();
  await expect(row.getByText("No asiste", { exact: true })).toBeVisible();
  await expect(row.getByRole("button")).toHaveCount(0);
  await page.reload();
  await preview.getByRole("button", { name: "Panel de anfitriones" }).click();
  await expect(row.getByText("Pendiente", { exact: true })).toBeVisible();
});

test("the Premium plan links to the simulation and describes its availability", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "pages-390");
  await page.goto("./#planes");
  const planned = page.getByRole("complementary", {
    name: "Portal privado de Premium",
  });
  await expect(
    planned.getByText(/Consulta la disponibilidad del piloto para tu fecha/),
  ).toBeVisible();
  await planned
    .getByRole("link", { name: "Probar pase familiar y panel" })
    .click();
  await expect(page).toHaveURL(/\/demos\/cine\/#premium-cine$/);
  await expect(
    page.getByRole("region", { name: "Pase familiar y panel de anfitriones" }),
  ).toBeInViewport();
});
