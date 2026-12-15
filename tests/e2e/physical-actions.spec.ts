import { expect, test, type Locator } from "@playwright/test";

// Sample the actual browser animation rather than waiting an arbitrary number
// of milliseconds. This works even when a CI worker is busy painting the page.
async function atHalfTurn(target: Locator, property: string) {
  return target.evaluate(async (el, property) => {
    const motion = el
      .getAnimations({ subtree: true })
      .filter(
        (effect) =>
          effect instanceof CSSTransition &&
          effect.transitionProperty === property,
      );
    for (const effect of motion) {
      effect.pause();
      effect.currentTime = Number(effect.effect!.getTiming().duration) / 2;
    }
    const matrices = motion.map((effect) => {
      const face = (effect.effect as KeyframeEffect).target!;
      const matrix = new DOMMatrix(getComputedStyle(face).transform);
      return [matrix.m22, matrix.m23];
    });
    motion.forEach((effect) => effect.finish());
    return matrices;
  }, property);
}

test("las dos mitades del papel se articulan juntas y se pueden volver a plegar", async ({
  page,
}, info) => {
  test.skip(!["pages-390", "pages-1440"].includes(info.project.name));
  await page.goto("demos/origami/");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const joints = page.locator(".crane-joint");
  const unfold = page.getByRole("button", { name: "Desdoblar", exact: true });
  const close = page.getByRole("button", { name: "Plegar", exact: true });
  for (const i of [0, 1]) {
    const joint = joints.nth(i);
    await expect(joint).toBeHidden();
    await unfold.press("Enter");
    const matrices = await atHalfTurn(joint, "transform");
    expect(matrices).toHaveLength(2);
    // The upper plane turns 45° while the second turns -90° relative to it.
    expect(matrices[0][1]).toBeCloseTo(Math.SQRT1_2, 2);
    expect(matrices[1][1]).toBeCloseTo(-1, 2);
    await expect(joint).toBeVisible();
    await expect(page.locator(".crane-front h3")).toBeVisible();
  }
  await expect(close).toBeFocused();
  for (const i of [1, 0]) {
    await close.press("Enter");
    await expect(joints.nth(i)).toBeHidden();
  }
  await expect(unfold).toBeFocused();
});

test("el talón se desprende y el boleto de muestra refleja la respuesta", async ({
  page,
}, info) => {
  test.skip(info.project.name === "root");
  await page.goto("demos/cine/");
  const ticket = page.locator(".cine-admission");
  const stub = ticket.locator(".cine-stub");
  await expect(stub).toHaveCSS("opacity", "1");
  await ticket.locator("summary").press("Enter");
  await expect(ticket).toHaveAttribute("open", "");
  await expect(stub).toHaveCSS("opacity", "0");
  await expect(ticket.locator(".cine-mark")).toHaveCSS("opacity", "1");
  await ticket.getByRole("textbox").fill("Nora Ríos");
  await ticket.getByRole("combobox").selectOption("2");
  await expect(ticket.locator(".cine-patron")).toHaveText(
    "Nora Ríos3 personas",
  );
  await ticket.getByText("No asistiré", { exact: true }).click();
  await expect(ticket.locator(".cine-patron")).toContainText("No asistiré");
  await ticket.locator("summary").press("Enter");
  await expect(stub).toHaveCSS("opacity", "1");
  await expect(ticket.getByRole("textbox")).toBeHidden();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Reservar mi entrada" }).click();
  await expect(ticket.getByRole("textbox")).toHaveValue("Nora Ríos");
  await expect(stub).toHaveCSS("animation-name", "none");
  await expect(stub).toHaveCSS("opacity", "0");
});
