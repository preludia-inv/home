import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { categories, demos } from "../../src/demos";

test("without JavaScript the brief cannot leak through native form submission", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByText("Ya tengo los detalles de mi evento").click();
  await expect(page.getByLabel("Nombres protagonistas")).toBeDisabled();
  await expect(
    page.getByRole("button", {
      name: "Preparar solicitud por WhatsApp",
      exact: true,
    }),
  ).toBeDisabled();
  await expect(page.locator(".no-script-note")).toBeVisible();
  await context.close();
});

async function fillBrief(page: Page) {
  await page.getByLabel("Tipo de evento").selectOption("Bodas");
  await page.getByLabel("Nombres protagonistas").fill("Laura & Andrés");
  await page.getByLabel("Fecha del evento", { exact: true }).fill("2099-10-18");
  await page.getByLabel("¿Cómo te contactamos?").fill("laura@example.com");
  await page
    .getByLabel("Cuéntanos cómo imaginas tu invitación")
    .fill("Una celebración campestre, oliva y beige, con muchas fotos.");
}

test("static HTML, metadata and assets work at the configured base path", async ({
  page,
  request,
  baseURL,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  const response = await request.get(baseURL!);
  const html = await response.text();
  expect(html).toContain("Todo gran momento");
  expect(html).toContain("<main");
  expect(html).toContain('Invitaciones desde $49.000 COP."');
  const prefix = info.project.name === "root" ? "/" : "/home/";
  expect(html).toContain(`src="${prefix}assets/`);
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "regalos digitales",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "es-CO");
  await expect(page.locator("#planes .price")).toHaveText([
    "$49.000 COP / evento",
    "$99.000 COP / evento",
  ]);
  await expect(page.getByLabel("Tu plan").locator("option")).toHaveText([
    "Quiero asesoría",
    "Esencial · $49.000 COP",
    "Premium · $99.000 COP",
  ]);
  await page.evaluate(() => document.fonts.ready);
  const assets = await page
    .locator("img")
    .evaluateAll((images) =>
      images.map((image) => (image as HTMLImageElement).src),
    );
  for (const asset of new Set(assets))
    expect((await request.get(asset)).status()).toBe(200);
  for (const file of [
    "favicon.svg",
    "social-card.png",
    "robots.txt",
    "sitemap.xml",
  ])
    expect(
      (
        await request.get(
          new URL(file, baseURL + (baseURL!.endsWith("/") ? "" : "/")).href,
        )
      ).status(),
    ).toBe(200);
  expect(errors).toEqual([]);
});

test("no horizontal overflow, readable form and responsive navigation", async ({
  page,
}, info) => {
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  if ((page.viewportSize()?.width ?? 1440) <= 650) {
    await page.getByRole("button", { name: "Abrir menú" }).click();
    await page
      .getByRole("navigation", { name: "Navegación móvil" })
      .getByRole("link", { name: "Planes", exact: true })
      .click();
    await expect(
      page.getByRole("navigation", { name: "Navegación móvil" }),
    ).toHaveCount(0);
    await expect(page).toHaveURL(/#planes$/);
  }
  await page.getByRole("link", { name: "Elegir Premium", exact: true }).click();
  await page.getByText("Ya tengo los detalles de mi evento").click();
  await expect(page.getByLabel("Tu plan")).toHaveValue("Premium");
  const section = page.locator("#solicitud");
  if (info.project.name === "root") {
    await section
      .getByRole("button", { name: "Consultar por WhatsApp" })
      .click();
    await expect(page.getByRole("dialog")).toContainText(
      "preparando nuestro canal",
    );
    await page.keyboard.press("Escape");
  } else {
    const contact = new URL(
      (await section
        .getByRole("link", { name: "Consultar por WhatsApp" })
        .getAttribute("href"))!,
    );
    expect(contact.origin).toBe("https://wa.me");
    expect(contact.searchParams.get("text")).toContain("plan Premium");
  }
  await expect(page).toHaveURL(/#solicitud$/);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.goto("./");
  if (["pages-390", "pages-1440"].includes(info.project.name))
    await page.screenshot({
      path: `test-results/${info.project.name}.png`,
      fullPage: true,
      animations: "disabled",
    });
});

test("complete portfolio demos, accessible dialog focus and grouped plan details", async ({
  page,
}) => {
  await page.goto("./");
  await expect(page.getByRole("link", { name: /^Abrir demo:/ })).toHaveCount(
    10,
  );
  await page.getByRole("button", { name: "15 años", exact: true }).click();
  await expect(page.getByRole("link", { name: /^Abrir demo:/ })).toHaveCount(
    10,
  );
  const trigger = page.getByRole("link", {
    name: "Abrir demo: Órbita de Valentina",
    exact: true,
  });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/#demo-orbita$/);
  await dialog.getByRole("button", { name: "Sirio", exact: true }).click();
  await expect(
    dialog.getByRole("heading", { name: "Itinerario" }),
  ).toBeVisible();
  await expect(dialog.locator(".orbit-telescope")).toContainText(
    "Coordenadas de Sirio",
  );
  await dialog.getByRole("button", { name: "Vega", exact: true }).click();
  await expect(
    dialog.getByRole("link", { name: "Ver ubicación de ejemplo" }),
  ).toHaveAttribute("href", /google\.com\/maps/);
  await dialog
    .getByRole("link", { name: "Confirmar asistencia" })
    .last()
    .click();
  await expect(
    dialog.getByRole("region", { name: "Prueba la confirmación" }),
  ).toBeFocused();
  await dialog.getByRole("radio", { name: "No asistiré" }).check();
  await expect(dialog.getByLabel("Mensaje de ejemplo")).toContainText(
    "No podré asistir",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page
    .getByText("Ver todo lo que incluye", { exact: true })
    .first()
    .click();
  await expect(
    page.getByText(/confirmación abre un mensaje de WhatsApp/),
  ).toBeVisible();
  await page
    .getByText("¿Qué es una ronda de ajustes?", { exact: true })
    .click();
  await expect(
    page.getByText(/Las ediciones rápidas del chat Premium tienen su propio límite de 40 cambios/),
  ).toBeVisible();
});

test("validates brief and prepares WhatsApp without claiming delivery", async ({
  page,
}, info) => {
  await page.addInitScript(() => {
    window.open = (url) => {
      (window as unknown as { openedUrl: string }).openedUrl = String(url);
      return null;
    };
  });
  await page.goto("./");
  await page.getByText("Ya tengo los detalles de mi evento").click();
  await page
    .getByRole("button", {
      name: "Preparar solicitud por WhatsApp",
      exact: true,
    })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await fillBrief(page);
  await page.getByLabel("Fecha del evento", { exact: true }).fill("2020-01-01");
  await page
    .getByRole("button", {
      name: "Preparar solicitud por WhatsApp",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("fecha futura");
  await page.getByLabel("Fecha del evento", { exact: true }).fill("2099-10-18");
  await page.getByLabel("Tu plan").selectOption("Premium");
  await page
    .getByRole("button", {
      name: "Preparar solicitud por WhatsApp",
      exact: true,
    })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Tu solicitud", exact: true }),
  ).toHaveValue(/Nombres: Laura & Andrés/);
  if (info.project.name === "root") {
    await expect(page.getByRole("dialog")).toContainText(
      "Tu solicitud no se ha enviado",
    );
    await expect(
      page.getByRole("link", { name: "Abrir WhatsApp" }),
    ).toHaveCount(0);
    expect(await page.evaluate(() => "openedUrl" in window)).toBe(false);
    return;
  }
  const url = new URL(
    await page.evaluate(
      () => (window as unknown as { openedUrl: string }).openedUrl,
    ),
  );
  expect(url.host).toBe("wa.me");
  expect(url.pathname).toBe("/573001234567");
  expect(url.searchParams.get("text")).toContain("Plan: Premium");
  expect(url.searchParams.get("text")).toContain("Fecha: 18/10/2099");
  expect(url.searchParams.get("text")).toContain("oliva y beige");
  await expect(
    page.getByRole("link", { name: "Abrir WhatsApp" }),
  ).toHaveAttribute("href", url.href);
  await expect(page.getByRole("dialog")).toContainText("pulsa enviar allí");
  await page.keyboard.press("Escape");
  await expect(page.getByLabel("Nombres protagonistas")).toHaveValue(
    "Laura & Andrés",
  );
});

async function catalogLinks(page: Page) {
  const all: { href: string; label: string }[] = [];
  for (const name of categories) {
    await page.getByRole("button", { name, exact: true }).click();
    const cards = page.getByRole("link", { name: /^Abrir demo:/ });
    await expect(cards).toHaveCount(
      demos.filter((item) => item.type === name).length,
    );
    all.push(
      ...(await cards.evaluateAll((items) =>
        items.map((item) => ({
          href: item.getAttribute("href")!,
          label: item.getAttribute("aria-label")!,
        })),
      )),
    );
  }
  return all;
}

test("all catalog links open the correct demo from a fresh URL", async ({
  page,
}, info) => {
  test.skip(
    !["pages-390", "pages-1440"].includes(info.project.name),
    "The full catalog is covered at phone and desktop sizes.",
  );
  await page.goto("./");
  test.setTimeout(100_000);
  const all = await catalogLinks(page);
  expect(new Set(all.map(({ href }) => href)).size).toBe(demos.length);
  const interactionPaths = new Set<string>();
  for (const { href, label } of all) {
    const id = href!.split("/").filter(Boolean).at(-1);
    await page.goto(`./#demo-${id}`);
    const dialog = page.getByRole("dialog", {
      name: label!.replace("Abrir demo:", "Invitación demo:"),
    });
    await expect(dialog).toBeVisible();
    const experience = dialog.locator(".demo-route");
    await expect(experience.getByRole("heading", { level: 2 })).toHaveText(
      label!.replace("Abrir demo: ", ""),
    );
    const signature = await experience
      .locator("button:not(.guest-confirmation button), a[href^='#'], summary")
      .evaluateAll((controls) =>
        controls
          .slice(0, 6)
          .map((control) => control.textContent?.trim())
          .join("|"),
      );
    expect(signature).toBeTruthy();
    interactionPaths.add(signature);
    expect(
      await dialog.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      ),
      `The demo ${href} fits the viewport`,
    ).toBe(true);
  }
  expect(interactionPaths.size).toBe(demos.length);
});

test("the arcade, comic and cake respond to guest input", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "pages-390", "Tested at phone width.");
  await page.goto("./#demo-arcade");
  const dialog = page.getByRole("dialog");
  for (const name of ["▲ Arriba", "◆ Centro", "● Abajo"]) {
    await dialog.getByRole("button", { name }).click();
  }
  await expect(dialog.getByText("¡Nivel quince desbloqueado!")).toBeVisible();
  await dialog.getByRole("button", { name: /Abrir pase desbloqueado/ }).click();
  await dialog.getByRole("button", { name: "Me uno a la partida" }).click();
  await expect(
    dialog.getByText("Ejemplo de respuesta: asistiré."),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Datos de la fiesta" }).click();
  await expect(
    dialog.getByRole("heading", { name: "Itinerario" }),
  ).toBeVisible();
  await page.goto("./#demo-manga");
  await dialog.getByRole("button", { name: "Viñeta 2" }).click();
  await expect(dialog.getByText(/La heroína la vence/)).toBeVisible();
  await page.goto("./#demo-glaseado");
  for (const layer of ["bizcocho", "relleno", "glaseado"]) {
    await dialog.getByRole("button", { name: `Añadir ${layer}` }).click();
  }
  await expect(dialog.getByText("¡La torta está lista!")).toBeVisible();
  await expect(
    dialog.getByRole("button", { name: "Sí, quiero una porción" }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Volver a empezar" }).click();
  await expect(
    dialog.getByRole("button", { name: "Sí, quiero una porción" }),
  ).toHaveCount(0);
});

test("cinema, letters and origami use the theme to reach event information and RSVP", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "pages-390", "Tested at phone width.");
  const dialog = page.getByRole("dialog");
  await page.goto("./#demo-cine");
  await dialog.getByRole("button", { name: "Estreno", exact: true }).click();
  await expect(
    dialog.getByRole("heading", { name: "Itinerario" }),
  ).toBeVisible();
  const download = page.waitForEvent("download");
  await dialog
    .getByRole("button", { name: "Guardar fecha de ejemplo" })
    .click();
  expect((await download).suggestedFilename()).toBe("preludia-demo-cine.ics");
  await dialog.getByRole("button", { name: /Pasar a la taquilla/ }).click();
  await expect(
    dialog.getByRole("button", { name: "Reservar mi entrada" }),
  ).toBeVisible();
  await page.goto("./#demo-correo");
  await dialog.getByRole("button", { name: "Romper el sello" }).click();
  await dialog.locator("summary").filter({ hasText: "De Paula" }).click();
  await expect(dialog.getByText(/todavía guardo la carta/)).toBeVisible();
  await page.goto("./#demo-origami");
  const next = dialog.getByRole("button", { name: "Desdoblar", exact: true });
  await next.click();
  await expect(
    dialog.getByRole("group", { name: "Cuenta regresiva" }),
  ).toBeVisible();
  await next.click();
  await expect(
    dialog.getByRole("button", { name: "Dejo mi grulla" }),
  ).toBeVisible();
});

test("every demo has a distinct local portrait and scene, and the album loads both", async ({
  page,
  request,
}, info) => {
  test.skip(
    info.project.name !== "pages-390",
    "The album and assets are checked at phone width.",
  );
  await page.goto("./");
  const ids = (await catalogLinks(page)).map(({ href }) =>
    href.split("/").filter(Boolean).at(-1),
  );
  expect(ids).toHaveLength(demos.length);
  const urls = ids.flatMap((id) =>
    ["", "-detail", "-thumb"].map(
      (suffix) => `images/portraits/${id}${suffix}.webp`,
    ),
  );
  const outcomes = await Promise.all(
    urls.map(async (url) => [url, (await request.get(url)).status()]),
  );
  expect(outcomes.filter(([, status]) => status !== 200)).toEqual([]);

  await page.goto("./#demo-jardin");
  const dialog = page.getByRole("dialog");
  const box = await dialog.boundingBox();
  expect(box?.width).toBe(page.viewportSize()?.width);
  await dialog.getByRole("link", { name: "Álbum", exact: true }).click();
  const gallery = dialog.getByRole("region", {
    name: "Álbum de la invitación",
  });
  const portrait = gallery.getByRole("img", { name: "Retrato de la pareja" });
  await expect(portrait).toHaveJSProperty("complete", true);
  expect(
    await portrait.evaluate((img) => (img as HTMLImageElement).naturalWidth),
  ).toBeGreaterThan(0);
  await gallery.getByRole("button", { name: "Ambiente", exact: true }).click();
  const scene = gallery.getByRole("img", {
    name: "Dirección visual de esta invitación",
  });
  await expect(scene).toHaveJSProperty("complete", true);
  expect(
    await scene.evaluate((img) => (img as HTMLImageElement).naturalWidth),
  ).toBeGreaterThan(0);
});

test("Premium portal, fallback and privacy are keyboard accessible", async ({
  page,
}, info) => {
  await page.goto("./");
  if (info.project.name === "root") {
    await page.getByRole("button", { name: "Acceso anfitriones" }).click();
    await expect(page.getByRole("dialog")).toContainText(
      "usa el acceso privado que recibiste",
    );
    await page.keyboard.press("Escape");
  } else {
    const portal = page.getByRole("link", { name: "Acceso anfitriones" });
    await expect(portal).toHaveAttribute(
      "href",
      "https://preludia-premium.pages.dev/",
    );
    await expect(portal).toHaveAttribute("rel", "noopener noreferrer");
  }
  await page.getByRole("button", { name: "Privacidad", exact: true }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "no almacena tu solicitud",
  );
  await page.getByRole("button", { name: "Cerrar ventana" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Privacidad", exact: true }),
  ).toBeFocused();
});
