import { test, expect } from "@playwright/test";

test("the gift filters show the right stories and keep the price shortcut", async ({
  page,
  baseURL,
}, info) => {
  test.skip(info.project.name !== "pages-390");
  await page.goto("./#regalos");
  const section = page.locator("#regalos");
  const controls = section.getByRole("group", {
    name: "Para quién es el regalo",
  });
  const cards = section.getByRole("link", { name: /^Abrir regalo:/ });
  const groups = {
    "En pareja": ["faros", "lunas", "besos"],
    Familia: ["cajita", "canela", "barrilete", "album", "ventanas"],
    Amistad: ["ramo", "telefono"],
  };
  const all = Object.values(groups).flat();
  await expect(controls.getByRole("button", { name: "Todos" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(cards).toHaveCount(all.length);
  for (const [name, ids] of Object.entries({ ...groups, Todos: all })) {
    const button = controls.getByRole("button", { name, exact: true });
    await button.click();
    await expect(controls.getByRole("button", { pressed: true })).toHaveCount(
      1,
    );
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(ids.length);
    const paths = await cards.evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")).sort(),
    );
    expect(paths).toEqual(
      ids.map((id) => new URL("regalos/" + id + "/", baseURL!).pathname).sort(),
    );
    await expect(
      controls.getByRole("link", { name: /Desde \$39\.000 COP/ }),
    ).toHaveAttribute("href", "#precio-regalo");
  }
});

test("the tune and the dedication react to personal choices", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "pages-390");
  const hit = (name: string) =>
    page.getByRole("button", { name }).first().click();
  await page.goto("./regalos/cajita/");
  for (const name of [
    "Dar cuerda",
    "Dar cuerda",
    "Dar cuerda",
    "Tocar Re",
    "Tocar Sol",
    "Tocar La",
    "Oír nuestro final",
  ])
    await hit(name);
  await expect(page.locator(".calliope-coda")).toContainText("Re · Sol · La");
  await hit("Borrar mis notas");
  await expect(page.locator(".calliope-coda")).toHaveCount(0);
  await page.goto("./regalos/ramo/");
  for (const name of ["Dalia", "Amapola", "Caléndula", "Margarita", "Granate"])
    await hit(name);
  await expect(page.locator(".florist-card")).toContainText(
    "mantel de cuadros",
  );
  await hit("Azul");
  await expect(page.locator(".florist-card")).toContainText("vuelve a llover");
  await hit("Oliva");
  await expect(page.locator(".florist-card")).toContainText(
    "cuidar esta amistad",
  );
});

const tours = [
  {
    id: "lunas",
    steps: [
      "Siguiente luna",
      "Siguiente luna",
      "Siguiente luna",
      "Siguiente luna",
      "Siguiente luna",
      "Juntar a los conejitos",
    ],
    note: "Una cita en la azotea",
    reset: "Volver al primer mes",
  },
  {
    id: "canela",
    steps: [
      "Partir la pastilla",
      "Servir la leche",
      "Batir la espuma",
      "Batir la espuma",
      "Batir la espuma",
      "Destapar la sorpresa",
    ],
    note: "Vale por doce domingos",
    reset: "Preparar otro chocolate",
  },
  {
    id: "telefono",
    steps: [
      "Necesito un abrazo",
      "Me quiero reír",
      "Tengo una buena noticia",
      "Mensaje secreto",
    ],
    note: "Este sábado",
    reset: "Colgar y volver a marcar",
  },
  {
    id: "barrilete",
    steps: [
      "Mango",
      "Morada",
      "Lanzar la cometa",
      "Soltar más hilo",
      "Alcanzar la nube",
    ],
    note: "Un secreto a dos voces",
    reset: "Armar otra cometa",
  },
  {
    id: "besos",
    steps: ["Mejilla", "Frente", "Nariz", "Recibir mi sorpresa"],
    note: "¡Entrega a domicilio!",
    reset: "Volver a sellar el sobre",
  },
  {
    id: "album",
    steps: [
      ...[1, 2, 1, 6, 7, 4, 3, 5, 2, 8].map((i) => "Ficha " + i),
      "Abrir el secreto de hermanas",
    ],
    note: "El pacto sigue en pie",
    reset: "Volver a jugar",
  },
  {
    id: "ventanas",
    steps: [
      "Ventana de Isa",
      "Ventana de Lola",
      "Ventana de Max",
      "Ventana de Teo",
      "Encender las luces",
      "Escuchar serenata",
      "Detener serenata",
    ],
    note: "Hoy te cantamos nosotros",
    reset: "Cerrar las ventanas",
  },
];

for (const { id, steps, note, reset } of tours) {
  test(
    "gift " + id + " reveals a personal message and can start again",
    async ({ page }, info) => {
      test.skip(info.project.name !== "pages-390");
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto("./regalos/" + id + "/");
      const card = page.locator(".keepsake");
      const button = (name: string) => card.getByRole("button", { name });
      await expect(card.locator("h1")).toHaveCount(1);
      await expect(card).not.toContainText(note);
      if (id === "barrilete")
        await expect(button("Lanzar la cometa")).toBeDisabled();
      for (const label of steps) await button(label).click();
      await expect(card).toContainText(note);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      ).toBeLessThanOrEqual(0);
      await button(reset).press("Enter");
      await expect(card).not.toContainText(note);
      await expect(button(steps[0])).toBeEnabled();
      expect(errors).toEqual([]);
    },
  );
}
