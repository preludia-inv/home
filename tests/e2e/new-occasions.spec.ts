import { test, expect, type Page } from "@playwright/test";

async function press(page: Page, ...labels: string[]) {
  for (const name of labels)
    await page.getByRole("button", { name }).first().click();
}

test("gifts are static, shareable pages with a separate order and a return link", async ({
  page,
  baseURL,
}, info) => {
  const failures: string[] = [];
  const sitemap = await (
    await page.request.get(new URL("sitemap.xml", baseURL!).href)
  ).text();
  page.on("pageerror", (err) => failures.push(err.message));
  await page.goto("./");
  await page.locator("#inicio a[href='#regalos']").click();
  const links = page.getByRole("link", { name: /^Abrir regalo:/ });
  await expect(links).toHaveCount(10);
  await expect(page.locator(".gift-price")).toContainText("$39.000 COP");
  for (const [i, id] of ["cajita", "faros", "ramo"].entries()) {
    const title = await links.nth(i).locator("h3").innerText();
    const path = new URL("regalos/" + id + "/", baseURL!).pathname;
    await expect(links.nth(i)).toHaveAttribute("href", path);
    await links.nth(i).click();
    await expect(page).toHaveURL(new URL(path, baseURL!).href);
    await expect(page).toHaveTitle(title + " · Regalo digital | Preludia");
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(new URL(canonical!).pathname).toBe(path);
    expect(sitemap).toContain("<loc>" + canonical + "</loc>");
    const image = await page
      .locator('meta[property="og:image"]')
      .getAttribute("content");
    expect(new URL(image!).pathname).toBe(
      new URL("images/social/" + id + ".jpg", baseURL!).pathname,
    );
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
    if (info.project.name === "root") {
      await page.getByText("Preparar mi idea de regalo").click();
      const copy = page.getByLabel("Mensaje del regalo");
      await expect(copy).toBeVisible();
      expect(await copy.inputValue()).toContain(title);
      await expect(page.locator('a[href^="https://wa.me/"]')).toHaveCount(0);
    } else {
      const url = new URL(
        (await page
          .getByRole("link", { name: "Pedir un regalo por WhatsApp" })
          .getAttribute("href"))!,
      );
      expect(url.origin).toBe("https://wa.me");
      expect(url.pathname).toBe("/573001234567");
      expect(url.searchParams.get("text")).toContain(title);
      expect(url.searchParams.get("text")).toContain("$39.000 COP");
    }
    await page.getByRole("link", { name: "Ver todos los regalos" }).click();
    await expect(page).toHaveURL(/#regalos$/);
  }
  expect(failures).toEqual([]);
  await page
    .locator(".event-ribbon")
    .getByRole("link", { name: "Reuniones" })
    .click();
  await expect(page.getByRole("button", { name: "Reuniones" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("link", { name: /^Abrir demo:/ })).toHaveCount(
    10,
  );
});

test("each gift reaches its own surprise and can be replayed", async ({
  page,
}, info) => {
  test.skip(!["pages-390", "pages-1440"].includes(info.project.name));
  await page.goto("./regalos/cajita/");
  await press(
    page,
    "Activar música",
    "Dar cuerda",
    "Dar cuerda",
    "Dar cuerda",
    "Detener la música",
    "Escuchar la canción completa",
    "Tocar Sol",
    "Volver al principio",
  );
  await expect(page.getByRole("button", { name: "Dar cuerda" })).toBeVisible();
  await page.goto("./regalos/faros/");
  await press(
    page,
    "Encender el faro",
    "Cruzar el canal",
    "Navegar hasta la costa",
    "Enviar un destello",
    "Enviar un destello",
    "Enviar un destello",
    "Volver al muelle",
  );
  await expect(
    page.getByRole("button", { name: "Encender el faro" }),
  ).toBeVisible();
  await page.goto("./regalos/ramo/");
  await press(page, "Dalia", "Margarita", "Amapola", "Caléndula", "Granate");
  const download = page.waitForEvent("download");
  await press(page, "Guardar tarjeta");
  expect((await download).suggestedFilename()).toMatch(/\.png$/);
  await press(page, "Hacer otro ramo");
  await expect(page.getByText("0 de 4 flores")).toBeVisible();
});

test("guest decisions reach the sample RSVP only while attending", async ({
  page,
}) => {
  await page.goto("./demos/mantel/");
  await press(page, "Limonada", "Torta");
  const message = page.locator(".guest-message");
  await expect(message).toContainText("limonada y torta");
  await press(page, "Torta");
  await expect(message).not.toContainText("torta");
  await page.getByText("No asistiré", { exact: true }).click();
  await expect(message).not.toContainText("limonada");
  await page.goto("./demos/tablero/");
  await press(page, "Lanzar el dado");
  const current = page.locator(".board-path [aria-current=step]");
  await expect(current).toHaveCount(1);
  const role = (await current.innerText()).replace(/^\d+\s*/, "").trim();
  expect(role).toBeTruthy();
  await expect(message).toContainText(role, { ignoreCase: true });
  await page.goto("./demos/brindis/");
  const glasses = page.locator(".azotea-coupe");
  const firstPour = await glasses.elementHandle();
  await press(page, "Maracuyá");
  await expect(glasses).toBeVisible();
  expect(await firstPour!.evaluate((el) => el.isConnected)).toBe(false);
  await press(page, "Jamaica", "Chocar las copas");
  await expect(message).toContainText(/jamaica/i);
  await press(page, "Brindar otra vez");
});

test("the model, graduation cap and watch respond to a complete sequence", async ({
  page,
}, info) => {
  test.skip(!["pages-390", "pages-1440"].includes(info.project.name));
  await page.goto("./demos/plano/");
  await press(
    page,
    "Levantar los muros",
    "Montar el estudio",
    "Encender las luces",
    "Volver al plano",
  );
  await expect(
    page.getByRole("button", { name: "Levantar los muros" }),
  ).toBeVisible();
  await page.goto("./demos/birrete/");
  const cap = page.locator(".rivera-stage button");
  await cap.focus();
  expect(
    await cap.evaluate((button) => {
      const style = getComputedStyle(button);
      const edge =
        button.getBoundingClientRect().bottom +
        parseFloat(style.outlineWidth) +
        parseFloat(style.outlineOffset);
      return button.nextElementSibling!.getBoundingClientRect().top - edge;
    }),
  ).toBeGreaterThan(0);
  await press(
    page,
    "Pasar la borla a la izquierda",
    "Volver a poner la borla",
    "Sellar mi diploma",
    "Retirar el sello",
  );
  await expect(
    page.getByRole("button", { name: "Sellar mi diploma" }),
  ).toBeVisible();
  await page.goto("./demos/reloj/");
  await press(
    page,
    "Abrir el reloj de bolsillo",
    "Siguiente década",
    "Cerrar la tapa",
  );
  await expect(
    page.getByRole("button", { name: "Abrir el reloj de bolsillo" }),
  ).toBeVisible();
});
