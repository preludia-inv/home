import { expect, test } from "@playwright/test";
import { demos } from "../../src/demos";

test("cada historia tiene un solo recorrido, fotos sin ampliar y acceso directo a los tres destinos", async ({
  page,
}, info) => {
  test.skip(
    info.project.name !== "pages-390" && info.project.name !== "pages-1440",
  );
  test.setTimeout(100_000);
  const layouts = new Set<string>();
  const albums = new Set<string>();
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const { id } of demos) {
    await page.goto(`demos/${id}/`);
    const route = page.locator(".demo-route");
    await expect(route.locator(".guest-confirmation")).toHaveCount(1);
    await expect(route.locator(".demo-album")).toHaveCount(1);
    await expect(page.locator(".premium-demo")).toBeHidden();
    // Compare DOM order without names, class names, photos or copy.
    layouts.add(
      await route.evaluate((el) =>
        [
          ...el.querySelectorAll(
            "article,aside,section,header,footer,nav,figure,details,ol,dl,blockquote,form,fieldset",
          ),
        ]
          .filter((node) => !node.closest(".demo-album,.guest-confirmation"))
          .map((node) => node.parentElement!.tagName + "." + node.tagName)
          .join("/"),
      ),
    );
    albums.add(
      await route.locator(".demo-album").evaluate((el) =>
        [...el.querySelectorAll("div,button,header,figure,span,img")]
          .filter((node) => !node.closest("dialog"))
          .map((node) => node.parentElement!.tagName + "." + node.tagName)
          .join("/"),
      ),
    );
    for (const link of await page.locator(".experience-tools a").all()) {
      await link.press("Enter");
      const target = page.locator((await link.getAttribute("href"))!);
      await expect(target, id).toBeFocused();
      await expect(target, id).toBeInViewport();
    }
    const violations = await route
      .locator("img")
      .evaluateAll(async (nodes: HTMLImageElement[]) => {
        const visible = nodes.filter((img) => img.offsetWidth > 0);
        await Promise.all(
          visible.map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
        return visible
          .filter((img) => {
            const fit = getComputedStyle(img).objectFit;
            const ratio = img.naturalWidth / img.naturalHeight;
            const distorted =
              Math.abs(img.offsetHeight * ratio - img.offsetWidth) > 3;
            return (
              img.offsetWidth > img.naturalWidth + 2 ||
              img.offsetHeight > img.naturalHeight + 2 ||
              (fit !== "contain" && distorted)
            );
          })
          .map((img) => img.getAttribute("src"));
      });
    expect(violations, id).toEqual([]);
  }
  expect(layouts.size).toBe(demos.length);
  expect(albums.size).toBe(demos.length);
});

test("el álbum se despliega, cambia de cara o revela una toma según la historia", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "pages-390");
  for (const [id, selector] of [
    ["origami", ".fold-photos"],
    ["mixtape", ".cassette-prints button:not(.album-print)"],
    ["cereza", ".develop-film"],
  ]) {
    await page.goto(`demos/${id}/`);
    const controls = page.locator(".demo-album");
    // The reverse of the cassette and the inside of the folds remain mounted.
    const photos = controls.locator(".album-print img:not([inert] img)");
    const sequence = () =>
      photos.evaluateAll((imgs) => imgs.map((img) => img.getAttribute("src")));
    const initial = await sequence();
    const trigger = controls.locator(selector);
    await trigger.press("Enter");
    await expect(trigger).toBeFocused();
    expect(await sequence(), id).not.toEqual(initial);
    await trigger.press("Enter");
    expect(await sequence(), id).toEqual(initial);
  }
});

test("desde el portafolio se puede volver del visor y del pase con Escape", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "pages-320");
  await page.goto("./#demo-correo");
  const modal = page.locator(".demo-modal");
  const close = await modal.locator(".modal-close").boundingBox();
  const share = await modal
    .getByRole("button", { name: "Copiar enlace" })
    .boundingBox();
  expect(share!.x + share!.width).toBeLessThanOrEqual(close!.x);
  await modal.locator(".album-print").first().press("Enter");
  const viewer = modal.locator(".photo-viewer");
  const before = await viewer.locator("img").getAttribute("src");
  await page.keyboard.press("ArrowRight");
  await expect(viewer.locator("img")).not.toHaveAttribute("src", before!);
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(modal).toBeVisible();
  await modal
    .getByRole("link", { name: "Confirmar", exact: true })
    .press("Enter");
  await modal
    .getByRole("link", { name: /Probar el pase familiar/ })
    .press("Enter");
  await expect(modal.locator(".premium-demo")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(modal.locator(".premium-demo")).toBeHidden();
  await expect(modal).toBeVisible();
});
