import { test, expect, type Route } from "@playwright/test";
const config = {
  studioUrl: "https://preludia-studio.pages.dev/",
  legacyStudioUrl: "https://preludia-studio.invitacionesweb.workers.dev/",
};

const token = "zX-4_".repeat(8) + "0Ab";
const destination = config.studioUrl + "#acceso=" + token;

test("acceso visible y privado desde la cabecera, con enlace o código", async ({
  page,
}, info) => {
  const outbound: string[] = [];
  const leaks: string[] = [];
  page.on("request", (request) => {
    if (
      (
        request.url() +
        request.postData() +
        JSON.stringify(request.headers())
      ).includes(token)
    )
      leaks.push("código enviado");
  });
  const mockStudio = (route: Route) => {
    outbound.push(route.request().url());
    return route.fulfill({
      contentType: "text/html",
      body: "<main>Studio de prueba</main>",
    });
  };
  await page.route(config.studioUrl + "**", mockStudio);
  await page.route(config.legacyStudioUrl + "**", mockStudio);
  await page.goto("./");
  const entry = page.locator("header .studio-link");
  await expect(entry).toBeVisible();
  await entry.click();
  await expect(page).toHaveURL(/#studio$/);
  const block = page.locator("#studio");
  await expect(
    block.getByRole("link", { name: "Ir a Studio" }),
  ).toHaveAttribute("href", config.studioUrl);
  const field = block.getByLabel("Enlace o código de acceso");
  await expect(field).toHaveAttribute("type", "password");
  await expect(field).not.toHaveAttribute("name", /.+/);
  await field.fill(destination.replace("acceso=", "equipo="));
  await field.press("Enter");
  await expect(block.getByRole("alert")).toBeVisible();
  await expect(field).toBeFocused();
  await expect(page).toHaveURL(/#studio$/);
  expect(outbound).toEqual([]);
  const help = block.getByRole("link", { name: "¿Perdiste tu enlace?" });
  if (info.project.name === "root") {
    await expect(
      block.getByRole("link", { name: "Ayuda con el acceso" }),
    ).toHaveAttribute("href", "#preguntas");
  } else {
    await expect(help).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\/573001234567\?/,
    );
    expect(await help.getAttribute("href")).not.toContain(token);
  }
  const input =
    info.project.name === "root"
      ? config.legacyStudioUrl + "#acceso=" + token
      : page.viewportSize()?.width === 320
        ? destination
        : token;
  await field.fill(input);
  await expect(block.getByRole("alert")).toHaveCount(0);
  expect(
    await page.evaluate(() => JSON.stringify([localStorage, sessionStorage])),
  ).not.toContain(token);
  await field.press("Enter");
  await expect(page).toHaveURL(destination);
  await expect(page.getByRole("main")).toHaveText("Studio de prueba");
  expect(outbound).toEqual([config.studioUrl]);
  expect(leaks).toEqual([]);
});

test("Cómo funciona distingue el pago, el acceso privado y la entrega", async ({
  page,
}) => {
  await page.goto("./#como-funciona");
  await expect(page.locator("#como-funciona .step")).toHaveCount(3);
  await expect(page.locator("#como-funciona")).toContainText(
    "Al confirmar tu pago",
  );
  await expect(page.locator("#como-funciona")).toContainText("el enlace final");
  await expect(page.locator("#como-funciona")).toContainText("Cuando apruebes");
  await expect(page.locator(".premium-card")).toContainText("40 cambios rápidos");
  await expect(page.locator("footer a[href='#studio']")).toBeVisible();
  await page.getByRole("link", { name: "Ya tengo mi acceso" }).click();
  await expect(page.locator("#studio img")).toHaveJSProperty("complete", true);
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  if ((page.viewportSize()?.width ?? 1440) <= 650) {
    await page.getByRole("button", { name: "Abrir menú" }).click();
    await page.getByRole("link", { name: "Entrar a Preludia Studio" }).click();
    await expect(page.locator("#mobile-nav")).toHaveCount(0);
  }
});
