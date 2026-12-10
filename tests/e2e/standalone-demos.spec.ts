import { expect, test } from "@playwright/test";
import { demos } from "../../src/demos";

test("ships a static page and a distinct social preview for every demo", async ({
  request,
  baseURL,
}, info) => {
  test.skip(!["root", "pages-390"].includes(info.project.name));
  const imageUrls = new Set<string>();
  const home = await (
    await request.get(new URL(".", baseURL).toString())
  ).text();
  const homeCanonical = canonicalUrl(home)!;

  for (const demo of demos) {
    const pageUrl = new URL(`demos/${demo.id}/`, baseURL);
    const response = await request.get(pageUrl.toString());
    expect(response.ok(), pageUrl.pathname).toBeTruthy();
    const html = await response.text();
    const escapedNames = escapeHtml(demo.names);
    const escapedTitle = escapeHtml(demo.title);

    expect(html).toContain(
      `<title>${escapedNames} · ${escapedTitle} | Preludia</title>`,
    );
    expect(html).toContain(
      `<main class="standalone-invitation" aria-label="${escapedTitle}">`,
    );
    expect(html).not.toContain("<!--prerender-->");

    const canonical = canonicalUrl(html);
    expect(canonical).toBe(new URL(`demos/${demo.id}/`, homeCanonical).href);
    expect(html).toContain(`property="og:url" content="${canonical}"`);
    const preview = html.match(
      /<meta property="og:description" content="([^"]+)"/,
    )?.[1];
    expect(preview).toContain(demo.date.slice(0, 4));
    expect(preview).toContain(escapeHtml(demo.venue));
    expect(html).toContain('property="og:image:width" content="1200"');
    expect(html).toContain('property="og:image:height" content="630"');

    const image = html.match(
      /<meta property="og:image" content="([^"]+)"/,
    )?.[1];
    expect(image).toMatch(new RegExp(`/images/social/${demo.id}\\.jpg$`));
    imageUrls.add(image!);
    const photo = await request.get(
      new URL(`images/social/${demo.id}.jpg`, baseURL).toString(),
    );
    expect(photo.headers()["content-type"] ?? "").toContain("image/jpeg");
    expect((await photo.body()).subarray(0, 3)).toEqual(
      Buffer.from([0xff, 0xd8, 0xff]),
    );
  }

  expect(imageUrls.size).toBe(demos.length);
});

function canonicalUrl(html: string) {
  return html.match(/<link rel="canonical" href="([^"]+)"\s*\/?\s*>/)?.[1];
}

test("Órbita opens with its own date, themed story, opt-in music and a safe confirmation", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "pages-390", "Mobile flagship journey.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("demos/orbita/");
  const hero = page.locator(".orbit-opening");
  await expect(hero.locator("time")).toContainText("20 de noviembre");
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
  await page.getByRole("button", { name: "Reproducir música" }).click();
  await page.getByRole("button", { name: "Pausar música" }).click();
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);

  await hero.getByRole("link", { name: /Explorar la constelación/ }).click();
  await expect(page.locator("#carta-astral")).toBeFocused();
  await page.getByRole("button", { name: "Sirio", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "El vals de los dos" }),
  ).toBeVisible();
  await page
    .locator(".orbit-story-portrait img")
    .evaluate((image: HTMLImageElement) => image.decode());

  await page.getByRole("link", { name: "Confirmar", exact: true }).click();
  const confirm = page.getByRole("region", { name: "Prueba la confirmación" });
  await expect(confirm).toBeFocused();
  await confirm.getByLabel("Nombre de ejemplo").fill("Diana");
  await confirm.getByLabel("Acompañantes").selectOption("2");
  await expect(confirm.getByLabel("Mensaje de ejemplo")).toContainText(
    "Soy Diana. Confirmo mi asistencia. Seremos 3 personas en total.",
  );
  await expect(confirm.locator('a[href^="https://wa.me/"]')).toHaveCount(0);
});

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
}

test("opens a wedding as its own invitation with working interaction and base-aware home links", async ({
  page,
  baseURL,
}) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto("demos/jardin/");
  await expect(
    page.locator("main").getByRole("heading", {
      name: "Un jardín para dos",
    }),
  ).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.getByRole("button", { name: /Lavanda/ }).click();
  await expect(page.getByText(/Habrá lavanda en las mesas/)).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Consultar por mi invitación/ }),
  ).toHaveAttribute("href", `${new URL(baseURL!).pathname}#solicitud`);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    await page.evaluate(() => window.innerWidth),
  );
  expect(errors).toEqual([]);
});
