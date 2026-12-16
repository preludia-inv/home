import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource-variable/manrope/wght.css";
import {
  familyPassUrl,
  parsePassFragment,
  parsePrivateLink,
  passOrigins,
} from "../links.mjs";
import "./style.css";

type Role = "host" | "family";
type View = "familias" | "entrada" | "album";
type Session = { role: Role; token: string; expires: number };
type EventDetails = { title: string; photoUploadsOpen: boolean };
type Family = {
  id: string;
  name: string;
  seats: number;
  table: string | null;
  response: number | null;
  checkedInAt: string | null;
};
type Photo = {
  id: string;
  status: "pending" | "approved";
  createdAt: string;
  own?: boolean;
};
type HostData = { event: EventDetails; families: Family[]; photos: Photo[] };
type GuestData = { event: EventDetails; family: Family; photos: Photo[] };
type FamilyFields = { name: string; seats: number; table: string };

const sessionKey = "preludia.premium.session";
const sessionAge = 4 * 60 * 60 * 1000;
const canPastePass = passOrigins(location.origin).length > 0;
const isPreview =
  !canPastePass && /\.(pages|workers)\.dev$/.test(location.hostname);
const tokenPattern = /^[A-Za-z0-9_-]{43}$/;
const maxFileBytes = 12 * 1024 * 1024;
const maxUploadBytes = 256 * 1024;
const supportedPhotos = new Set(["image/jpeg", "image/png", "image/webp"]);
const main = document.querySelector<HTMLElement>("main")!;
const notice = document.querySelector<HTMLElement>("#notice")!;
const logout = document.querySelector<HTMLButtonElement>("#logout")!;
let session: Session | null = null;
let expiryTimer: number | undefined;
let mediaAbort = new AbortController();
let view: View = "familias";
let filter = "";
let hostState: HostData | null = null;
let guestState: GuestData | null = null;
const issuedLinks = new Map<string, string>();
const mediaUrls = new Set<string>();

function node<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  text?: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function action(label: string, className = "button", callback?: () => void) {
  const button = node("button", className, label);
  button.type = "button";
  if (callback) button.addEventListener("click", callback);
  return button;
}

function setNotice(text: string) {
  notice.textContent = text;
}

function disposeMedia() {
  mediaAbort.abort();
  mediaAbort = new AbortController();
  mediaUrls.forEach((url) => URL.revokeObjectURL(url));
  mediaUrls.clear();
}

function replaceContent(...children: Node[]) {
  disposeMedia();
  main.replaceChildren(...children);
}

function readStoredSession(): Session | null {
  try {
    const raw: unknown = JSON.parse(
      sessionStorage.getItem(sessionKey) ?? "null",
    );
    if (typeof raw !== "object" || raw === null) return null;
    const { role, token, expires } = raw as Partial<Session>;
    if (
      (role === "host" || role === "family") &&
      typeof token === "string" &&
      tokenPattern.test(token) &&
      typeof expires === "number" &&
      expires > Date.now() &&
      expires <= Date.now() + sessionAge
    )
      return { role, token, expires };
  } catch {
    // The active page can still operate when storage is unavailable.
  }
  return null;
}

function updateSession(value: Session | null) {
  session = value;
  window.clearTimeout(expiryTimer);
  try {
    if (value) sessionStorage.setItem(sessionKey, JSON.stringify(value));
    else sessionStorage.removeItem(sessionKey);
  } catch {
    // Browser settings can block storage.
  }
  if (value) {
    expiryTimer = window.setTimeout(
      () => {
        closeSession("La sesión venció. Abre de nuevo tu enlace privado.");
      },
      Math.max(0, value.expires - Date.now()),
    );
  }
  logout.hidden = value === null;
}

function closeSession(message?: string) {
  updateSession(null);
  hostState = null;
  guestState = null;
  issuedLinks.clear();
  view = "familias";
  filter = "";
  renderEntry(message);
}

function passForm() {
  const form = node("form", "pass-form");
  form.autocomplete = "off";
  // No name: a native form submission can never serialize a pass into the URL.
  const input = node("input");
  input.type = "password";
  input.autocomplete = "off";
  input.placeholder = "Pega aquí el enlace completo";
  input.spellcheck = false;
  input.required = true;
  const error = feedback();
  error.id = "pass-error";
  error.dataset.error = "";
  input.setAttribute("aria-describedby", error.id);
  const submit = action("Abrir mi evento");
  submit.type = "submit";
  form.append(textField("Enlace privado", input), error, submit);
  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    error.textContent = "";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const pass = parsePrivateLink(input.value, location.origin);
    input.value = "";
    if (!pass) {
      error.textContent =
        "Revisa que hayas copiado el enlace completo de anfitrión o familia.";
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    void openPortal({ ...pass, expires: Date.now() + sessionAge });
  });
  return form;
}

function renderEntry(message?: string) {
  const entry = node("section", "entry-card");
  entry.append(
    node("span", "entry-star", "✦"),
    node("h1", "", "Tu evento en Preludia"),
    node(
      "p",
      "",
      message ??
        (canPastePass
          ? "Pega el enlace de anfitrión o el pase de tu familia. También puedes usar el que recibiste antes del cambio de dirección."
          : "Abre el enlace privado que recibiste para acceder a tu evento."),
    ),
  );
  entry.firstElementChild?.setAttribute("aria-hidden", "true");
  if (canPastePass) entry.append(passForm());
  replaceContent(entry);
  document.title = "Preludia · Acceso privado";
}

async function request(path: string, options: RequestInit = {}) {
  const active = session;
  if (!active || active.expires <= Date.now()) {
    closeSession("La sesión venció. Abre de nuevo tu enlace privado.");
    throw new Error("Tu sesión venció.");
  }
  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${active.token}`);
  const response = await fetch(path, {
    ...options,
    headers,
    cache: "no-store",
    credentials: "same-origin",
    redirect: "error",
  });
  if (active !== session) throw new Error("La sesión cambió.");
  if (response.status === 401) {
    closeSession("El enlace venció o se reemplazó. Pide un enlace vigente.");
    throw new Error("El enlace privado ya no es válido.");
  }
  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(
      error?.error ?? "No se pudo completar la operación. Intenta de nuevo.",
    );
  }
  return response;
}

async function data<T>(
  path: string,
  method = "GET",
  body?: object,
  operationKey?: string,
): Promise<T> {
  const active = session;
  const headers = new Headers();
  if (body !== undefined) headers.set("Content-Type", "application/json");
  if (operationKey) headers.set("Idempotency-Key", operationKey);
  const response = await request(path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = (await response.json()) as T;
  if (active !== session) throw new Error("La sesión cambió.");
  return result;
}

function feedback() {
  const message = node("p", "message");
  message.setAttribute("aria-live", "polite");
  return message;
}

async function perform(
  button: HTMLButtonElement,
  message: HTMLElement,
  operation: () => Promise<void>,
) {
  const active = session;
  button.disabled = true;
  message.textContent = "";
  message.removeAttribute("data-error");
  try {
    await operation();
  } catch (error) {
    if (active !== session) return;
    message.dataset.error = "";
    message.textContent =
      error instanceof TypeError
        ? "Revisa la conexión e intenta de nuevo."
        : error instanceof Error
          ? error.message
          : "Intenta de nuevo.";
  } finally {
    button.disabled = false;
  }
}

function hero(role: Role, event: EventDetails, family?: Family) {
  const top = node("section", "portal-hero");
  const heading = node("h1", "", event.title);
  heading.id = "event-title";
  top.setAttribute("aria-labelledby", heading.id);
  top.append(
    node(
      "p",
      "eyebrow",
      role === "host" ? "Panel de anfitriones" : "Invitación familiar",
    ),
    heading,
  );
  if (family) top.append(node("p", "family-greeting", `Hola, ${family.name}.`));
  return top;
}

function heading(title: string, lead?: string) {
  const header = node("header", "section-heading");
  header.append(node("h2", "", title));
  if (lead) header.append(node("p", "", lead));
  return header;
}

function stats(entries: [string, string | number][]) {
  const summary = node("dl", "stat-grid");
  for (const [label, count] of entries) {
    const tile = node("div", "stat");
    tile.append(node("dt", "", label), node("dd", "", String(count)));
    summary.append(tile);
  }
  return summary;
}

function textField(label: string, input: HTMLInputElement | HTMLSelectElement) {
  const wrapper = node("label", "field");
  wrapper.append(node("span", "", label), input);
  return wrapper;
}

function textInput(name: string, value = "", maxLength = 100) {
  const input = node("input");
  input.name = name;
  input.maxLength = maxLength;
  input.value = value;
  input.autocomplete = "off";
  return input;
}

function formFields(family?: Family) {
  const name = textInput("name", family?.name, 80);
  name.required = true;
  const seats = textInput("seats", String(family?.seats ?? 2));
  seats.type = "number";
  seats.inputMode = "numeric";
  seats.min = "1";
  seats.max = "30";
  seats.required = true;
  seats.readOnly = Boolean(family?.checkedInAt);
  const table = textInput("table", family?.table ?? "", 50);
  const fields = node("div", "family-fields");
  fields.append(
    textField("Nombre de la familia", name),
    textField("Cupos", seats),
    textField("Mesa asignada", table),
  );
  return {
    fields,
    get: (): FamilyFields => ({
      name: name.value.trim(),
      seats: seats.valueAsNumber,
      table: table.value.trim(),
    }),
  };
}

function responseLabel(family: Family) {
  if (family.response === null) return "Pendiente";
  if (family.response === 0) return "No asistirá";
  return family.response === 1
    ? "1 persona confirmada"
    : `${family.response} personas confirmadas`;
}

function responseBadge(family: Family) {
  const badge = node("span", "badge", responseLabel(family));
  badge.dataset.tone =
    family.response === null ? "pending" : family.response ? "good" : "neutral";
  return badge;
}

function localDate(value: string) {
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Bogota",
  }).format(new Date(value));
}

function linkBox(familyId: string) {
  const url = issuedLinks.get(familyId);
  if (!url) return null;
  const box = node("div", "link-box");
  const note = node(
    "p",
    "",
    "Comparte este enlace solo con la familia asignada.",
  );
  const input = textInput("family-link", url);
  input.readOnly = true;
  input.spellcheck = false;
  input.addEventListener("focus", () => input.select());
  const copy = action("Copiar enlace", "button secondary");
  const message = feedback();
  copy.addEventListener(
    "click",
    () =>
      void perform(copy, message, async () => {
        try {
          await navigator.clipboard.writeText(url);
          message.textContent = "Enlace copiado.";
        } catch {
          input.focus();
          input.select();
          message.textContent =
            "Copia el enlace seleccionado con tu teclado o menú.";
        }
      }),
  );
  box.append(note, textField("Enlace privado", input), copy, message);
  return box;
}

function updateFamily(next: Family) {
  if (!hostState) return;
  hostState.families = hostState.families.map((family) =>
    family.id === next.id ? next : family,
  );
}

function hostFamilies(state: HostData) {
  const panel = node("section", "surface");
  panel.append(
    heading(
      "Familias y mesas",
      "Asigna los cupos y comparte un enlace privado con cada familia.",
    ),
  );
  const form = node("form", "create-form");
  const input = formFields();
  const create = action("Crear familia");
  create.type = "submit";
  const message = feedback();
  let lastAttempt: { payload: string; key: string } | undefined;
  form.append(input.fields, create, message);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void perform(create, message, async () => {
      const fields = input.get();
      const payload = JSON.stringify(fields);
      if (lastAttempt?.payload !== payload)
        lastAttempt = { payload, key: crypto.randomUUID() };
      const result = await data<{ family: Family; token: string }>(
        "/api/host/families",
        "POST",
        fields,
        lastAttempt.key,
      );
      if (hostState)
        hostState.families = [...hostState.families, result.family];
      issuedLinks.set(result.family.id, familyPassUrl(location, result.token));
      renderHost(result.family.id);
      setNotice("Familia creada. Su enlace privado está listo para copiar.");
    });
  });
  panel.append(form);
  const list = node("div", "family-list");
  if (!state.families.length)
    list.append(
      node("p", "empty-state", "Todavía no hay familias registradas."),
    );
  for (const family of state.families) list.append(editFamilyCard(family));
  panel.append(list);
  return panel;
}

function editFamilyCard(family: Family) {
  const details = node("details", "family-card");
  details.id = `family-${family.id}`;
  details.open = issuedLinks.has(family.id);
  const title = node("summary", "family-summary");
  title.append(
    node("span", "family-name", family.name),
    node(
      "span",
      "family-meta",
      `${family.seats} ${family.seats === 1 ? "cupo" : "cupos"} · ${family.table || "Mesa por asignar"}`,
    ),
    responseBadge(family),
  );
  const form = node("form", "edit-family-form");
  const input = formFields(family);
  const save = action("Guardar cambios", "button secondary");
  save.type = "submit";
  const message = feedback();
  form.append(input.fields, save, message);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void perform(save, message, async () => {
      const result = await data<{ family: Family }>(
        `/api/host/families/${encodeURIComponent(family.id)}`,
        "PATCH",
        input.get(),
      );
      updateFamily(result.family);
      renderHost(family.id);
      setNotice("Cambios guardados.");
    });
  });
  const links = node("div", "management");
  const issued = linkBox(family.id);
  if (issued) links.append(issued);
  const renew = action("Generar un enlace nuevo", "button secondary");
  const confirm = node("div", "inline-confirm");
  confirm.hidden = true;
  const replace = action("Reemplazar enlace", "button danger");
  const cancel = action("Cancelar", "quiet-button", () => {
    confirm.hidden = true;
    renew.focus();
  });
  const renewMessage = feedback();
  let rotationKey: string | undefined;
  confirm.append(
    node("p", "", "El enlace anterior de esta familia dejará de funcionar."),
    replace,
    cancel,
    renewMessage,
  );
  renew.addEventListener("click", () => {
    rotationKey = undefined;
    confirm.hidden = false;
    replace.focus();
  });
  replace.addEventListener(
    "click",
    () =>
      void perform(replace, renewMessage, async () => {
        const result = await data<{ token: string }>(
          `/api/host/families/${encodeURIComponent(family.id)}/rotate`,
          "POST",
          undefined,
          (rotationKey ??= crypto.randomUUID()),
        );
        issuedLinks.set(family.id, familyPassUrl(location, result.token));
        renderHost(family.id);
        setNotice("El enlace anterior quedó reemplazado.");
      }),
  );
  links.append(renew, confirm);
  details.append(title, form, links);
  return details;
}

function withoutAccents(value: string) {
  return value
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function hostCheckIn(state: HostData) {
  const panel = node("section", "surface");
  panel.append(
    heading(
      "Control de entrada",
      "Busca por nombre y registra la llegada del grupo en la puerta.",
    ),
  );
  const search = textInput("search", filter);
  search.type = "search";
  search.placeholder = "Buscar familia";
  const results = node("div", "check-list");
  const count = node("p", "subtle");
  count.setAttribute("aria-live", "polite");
  function refresh() {
    const matches = state.families.filter(({ name }) =>
      withoutAccents(name).includes(withoutAccents(filter.trim())),
    );
    count.textContent = `${matches.length} ${matches.length === 1 ? "familia encontrada" : "familias encontradas"}`;
    results.replaceChildren(...matches.map(checkInCard));
    if (!matches.length)
      results.append(
        node("p", "empty-state", "No encontramos familias con esa búsqueda."),
      );
  }
  search.addEventListener("input", () => {
    filter = search.value;
    refresh();
  });
  panel.append(textField("Buscar por nombre", search), count, results);
  refresh();
  return panel;
}

function checkInCard(family: Family) {
  const card = node("article", "check-card");
  card.id = `family-${family.id}`;
  card.tabIndex = -1;
  const copy = node("div");
  copy.append(node("h3", "family-name", family.name), responseBadge(family));
  if (family.table) copy.append(node("p", "subtle", family.table));
  card.append(copy);
  if (family.checkedInAt) {
    card.append(
      node(
        "p",
        "arrival-label",
        `Ingreso registrado · ${localDate(family.checkedInAt)}`,
      ),
    );
  } else if (family.response && family.response > 0) {
    const check = action("Registrar ingreso", "button secondary");
    const controls = node("div", "check-actions");
    const message = feedback();
    const confirm = node("div", "inline-confirm");
    confirm.hidden = true;
    const save = action("Confirmar ingreso");
    const cancel = action("Cancelar", "quiet-button", () => {
      confirm.hidden = true;
      check.focus();
    });
    confirm.append(
      node("p", "", `¿Registrar el ingreso de ${family.name}?`),
      save,
      cancel,
    );
    check.addEventListener("click", () => {
      confirm.hidden = false;
      save.focus();
    });
    save.addEventListener(
      "click",
      () =>
        void perform(save, message, async () => {
          const result = await data<{ family: Family }>(
            `/api/host/families/${encodeURIComponent(family.id)}/check-in`,
            "POST",
          );
          updateFamily(result.family);
          renderHost(family.id);
          setNotice("Ingreso registrado.");
        }),
    );
    controls.append(check, confirm, message);
    card.append(controls);
  } else {
    card.append(
      node(
        "p",
        "subtle",
        "Se requiere una confirmación para registrar el ingreso.",
      ),
    );
  }
  return card;
}

function photoCard(photo: Photo, isHost: boolean, afterRemove?: () => void) {
  const card = node("figure", "photo-card");
  card.id = `photo-${photo.id}`;
  card.tabIndex = -1;
  const frame = node("div", "photo-frame");
  const image = node("img");
  image.alt = "Foto compartida en el evento";
  image.decoding = "async";
  image.hidden = true;
  const placeholder = node("span", "photo-placeholder", "Cargando foto…");
  frame.append(image, placeholder);
  const signal = mediaAbort.signal;
  async function loadImage() {
    try {
      const response = await request(
        `/api/photos/${encodeURIComponent(photo.id)}`,
        { signal },
      );
      const blob = await response.blob();
      if (signal.aborted) return;
      image.src = URL.createObjectURL(blob);
      mediaUrls.add(image.src);
      await image.decode();
      if (signal.aborted) return;
      image.hidden = false;
      placeholder.hidden = true;
    } catch {
      if (!signal.aborted)
        placeholder.textContent = "La foto no está disponible.";
    }
  }
  if (!isHost && photo.status === "pending") {
    placeholder.textContent = "Visible cuando el anfitrión la apruebe.";
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        void loadImage();
      },
      { rootMargin: "220px" },
    );
    observer.observe(frame);
    signal.addEventListener("abort", () => observer.disconnect(), {
      once: true,
    });
  } else {
    void loadImage();
  }
  const caption = node("figcaption", "photo-caption");
  const time = node("time", "", localDate(photo.createdAt));
  time.dateTime = photo.createdAt;
  const badge = node(
    "span",
    "badge",
    photo.status === "pending" ? "En revisión" : "Aprobada",
  );
  badge.dataset.tone = photo.status === "pending" ? "pending" : "good";
  caption.append(badge, time);
  if (isHost) {
    const controls = node("div", "photo-actions");
    const message = feedback();
    const path = `/api/host/photos/${encodeURIComponent(photo.id)}`;
    if (photo.status === "pending") {
      const approve = action("Aprobar foto", "button secondary");
      approve.addEventListener(
        "click",
        () =>
          void perform(approve, message, async () => {
            await data(path, "PATCH", { approved: true });
            photo.status = "approved";
            renderHost(card.id);
            setNotice("Foto aprobada y visible en el álbum.");
          }),
      );
      controls.append(approve);
    }
    const remove = action("Eliminar foto", "quiet-button");
    const confirm = node("div", "inline-confirm");
    confirm.hidden = true;
    const yes = action("Eliminar definitivamente", "button danger");
    const cancel = action("Cancelar", "quiet-button", () => {
      confirm.hidden = true;
      remove.focus();
    });
    confirm.append(
      node("p", "", "Esta foto se quitará del álbum."),
      yes,
      cancel,
    );
    remove.addEventListener("click", () => {
      confirm.hidden = false;
      yes.focus();
    });
    yes.addEventListener(
      "click",
      () =>
        void perform(yes, message, async () => {
          await request(path, { method: "DELETE" });
          afterRemove?.();
          renderHost("album-heading");
          setNotice("Foto eliminada.");
        }),
    );
    controls.append(remove, confirm, message);
    caption.append(controls);
  }
  card.append(frame, caption);
  return card;
}

function photoGrid(photos: Photo[], isHost: boolean, empty: string) {
  if (!photos.length) return node("p", "empty-state", empty);
  const grid = node("div", "photo-grid");
  for (const photo of photos) {
    grid.append(
      photoCard(photo, isHost, () => {
        if (hostState)
          hostState.photos = hostState.photos.filter(
            ({ id }) => id !== photo.id,
          );
      }),
    );
  }
  return grid;
}

function hostAlbum(state: HostData) {
  const panel = node("section", "surface");
  const title = heading(
    "Álbum privado",
    "Las fotos que envían los invitados quedan ocultas hasta que las apruebes.",
  );
  title.firstElementChild!.id = "album-heading";
  (title.firstElementChild as HTMLElement).tabIndex = -1;
  const status = node(
    "p",
    "subtle",
    state.event.photoUploadsOpen
      ? "Los invitados pueden subir fotos."
      : "Las subidas de fotos están cerradas.",
  );
  const toggle = action(
    state.event.photoUploadsOpen ? "Cerrar las subidas" : "Abrir las subidas",
    "button secondary",
  );
  const message = feedback();
  toggle.addEventListener(
    "click",
    () =>
      void perform(toggle, message, async () => {
        const photoUploadsOpen = !state.event.photoUploadsOpen;
        await data("/api/host", "PATCH", { photoUploadsOpen });
        state.event.photoUploadsOpen = photoUploadsOpen;
        renderHost("album-heading");
        setNotice(photoUploadsOpen ? "Subidas abiertas." : "Subidas cerradas.");
      }),
  );
  const moderation = node("div", "album-controls");
  moderation.append(status, toggle, message);
  const order = state.photos
    .slice()
    .sort(
      (a, b) =>
        (a.status === "pending" ? 0 : 1) - (b.status === "pending" ? 0 : 1) ||
        b.createdAt.localeCompare(a.createdAt),
    );
  panel.append(
    title,
    moderation,
    photoGrid(order, true, "Todavía no hay fotos para revisar."),
  );
  return panel;
}

const sections: { id: View; label: string }[] = [
  { id: "familias", label: "Familias y mesas" },
  { id: "entrada", label: "Control de entrada" },
  { id: "album", label: "Álbum privado" },
];

function renderHost(focusId?: string) {
  if (!hostState) return;
  disposeMedia();
  const state = hostState;
  document.title = "Preludia · Panel de anfitriones";
  const summary = stats([
    ["Familias", state.families.length],
    [
      "Cupos asignados",
      state.families.reduce((total, family) => total + family.seats, 0),
    ],
    [
      "Personas confirmadas",
      state.families.reduce(
        (total, family) => total + (family.response ?? 0),
        0,
      ),
    ],
    [
      "Familias pendientes",
      state.families.filter((family) => family.response === null).length,
    ],
    [
      "Familias que no asisten",
      state.families.filter((family) => family.response === 0).length,
    ],
    [
      "Ingresos registrados",
      state.families.filter((family) => family.checkedInAt).length,
    ],
  ]);
  const controls = node("div", "portal-controls");
  const nav = node("nav", "section-nav");
  nav.setAttribute("aria-label", "Secciones del panel");
  for (const { id, label } of sections) {
    const button = action(label, "section-button", () => {
      view = id;
      renderHost(`view-${id}`);
    });
    button.id = `view-${id}`;
    if (view === id) button.setAttribute("aria-current", "true");
    nav.append(button);
  }
  const refresh = action("Actualizar", "quiet-button");
  refresh.id = "refresh";
  const note = feedback();
  refresh.addEventListener(
    "click",
    () =>
      void perform(refresh, note, async () => {
        hostState = await data<HostData>("/api/host");
        renderHost("refresh");
        setNotice("Panel actualizado.");
      }),
  );
  controls.append(nav, refresh, note);
  const panel =
    view === "familias"
      ? hostFamilies(state)
      : view === "entrada"
        ? hostCheckIn(state)
        : hostAlbum(state);
  main.replaceChildren(hero("host", state.event), summary, controls, panel);
  if (focusId) {
    const exact = document.getElementById(focusId);
    const target = exact ?? document.getElementById(`family-${focusId}`);
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.querySelector("summary")?.focus();
    } else target?.focus();
  }
}

function guestRsvp(state: GuestData) {
  const { family } = state;
  const panel = node("section", "surface response-surface");
  panel.append(
    heading(
      "Confirmación de asistencia",
      "Indica cuántas personas de tu familia asistirán, incluyéndote.",
    ),
  );
  const form = node("form", "guest-form");
  const select = node("select");
  select.name = "count";
  select.required = true;
  const placeholder = node("option", "", "Seleccionar respuesta");
  placeholder.value = "";
  placeholder.disabled = true;
  select.append(placeholder);
  for (let count = 0; count <= family.seats; count += 1) {
    const text =
      count === 0
        ? "No asistiremos"
        : count === 1
          ? "1 persona"
          : `${count} personas`;
    const option = node("option", "", text);
    option.value = String(count);
    select.append(option);
  }
  select.value = family.response === null ? "" : String(family.response);
  const message = feedback();
  const save = action("Guardar respuesta");
  save.type = "submit";
  if (family.checkedInAt) {
    select.disabled = true;
    save.hidden = true;
  }
  const summary = node("p", "response-summary");
  function display(family: Family) {
    const parts = [responseLabel(family)];
    if (family.checkedInAt) parts.push("Ingreso registrado");
    summary.textContent = parts.join(" · ");
  }
  display(family);
  form.append(textField("¿Cuántas personas asistirán?", select), save, message);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void perform(save, message, async () => {
      const count = Number(select.value);
      if (
        !select.value ||
        !Number.isInteger(count) ||
        count < 0 ||
        count > state.family.seats
      ) {
        throw new Error("Elige una cantidad dentro de tus cupos asignados.");
      }
      const result = await data<{ family: Family }>("/api/guest/rsvp", "PUT", {
        count,
      });
      state.family = result.family;
      select.value = String(result.family.response);
      display(result.family);
      message.textContent = "Tu respuesta quedó guardada.";
    });
  });
  panel.append(summary, form);
  if (family.checkedInAt)
    panel.append(
      node(
        "p",
        "subtle",
        "El anfitrión ya registró tu ingreso y la respuesta quedó cerrada.",
      ),
    );
  return panel;
}

async function compressPhoto(file: File) {
  if (!supportedPhotos.has(file.type) || file.size > maxFileBytes) {
    throw new Error("Elige una foto JPG, PNG o WebP de hasta 12 MB.");
  }
  const dimensions = await imageDimensions(file);
  if (!dimensions) {
    throw new Error("No pudimos leer la foto. Usa un archivo JPG, PNG o WebP.");
  }
  const [width, height] = dimensions;
  if (
    !width ||
    !height ||
    width * height > 32_000_000 ||
    Math.max(width, height) > 9_000
  ) {
    throw new Error(
      "La foto tiene una resolución muy alta. Redúcela o elige otra.",
    );
  }
  let photo: ImageBitmap;
  try {
    photo = await createImageBitmap(file);
  } catch {
    throw new Error(
      "No pudimos abrir la foto. Prueba con un archivo JPG, PNG o WebP.",
    );
  }
  const canvas = document.createElement("canvas");
  try {
    if (
      photo.width * photo.height > 32_000_000 ||
      Math.max(photo.width, photo.height) > 9_000
    ) {
      throw new Error(
        "La foto tiene una resolución muy alta. Redúcela o elige otra.",
      );
    }
    const context = canvas.getContext("2d", { alpha: false });
    if (!context)
      throw new Error("Este navegador no permite preparar la foto.");
    for (const [side, quality] of [
      [1440, 0.78],
      [1200, 0.67],
      [960, 0.54],
      [720, 0.46],
    ]) {
      const scale = Math.min(1, side / Math.max(photo.width, photo.height));
      canvas.width = Math.max(1, Math.round(photo.width * scale));
      canvas.height = Math.max(1, Math.round(photo.height * scale));
      context.drawImage(photo, 0, 0, canvas.width, canvas.height);
      const encoded = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/webp", quality),
      );
      if (encoded?.type === "image/webp" && encoded.size <= maxUploadBytes)
        return withoutColorProfile(encoded);
    }
    throw new Error(
      "No pudimos preparar esta foto para el álbum. Elige una imagen más pequeña.",
    );
  } finally {
    photo.close();
    canvas.width = 0;
    canvas.height = 0;
  }
}

async function withoutColorProfile(image: Blob) {
  const bytes = new Uint8Array(await image.arrayBuffer());
  const view = new DataView(bytes.buffer);
  const extended = view.byteLength >= 38 && view.getUint32(12) === 0x56503858;
  if (!extended || (bytes[20] & 0x20) === 0) return image;

  // A canvas uses sRGB here. Chromium may still append an ICCP chunk.
  const header = bytes.slice(0, 12);
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let size = header.length;
  for (let offset = 12; offset + 8 <= bytes.length;) {
    const type = view.getUint32(offset);
    const length = view.getUint32(offset + 4, true);
    const end = offset + 8 + length + (length % 2);
    if (end > bytes.length) return image;
    if (type !== 0x49434350) {
      const chunk = bytes.slice(offset, end);
      if (type === 0x56503858) chunk[8] &= ~0x20;
      chunks.push(chunk);
      size += chunk.length;
    }
    if (end === bytes.length) {
      new DataView(header.buffer).setUint32(4, size - 8, true);
      return new Blob([header, ...chunks], { type: image.type });
    }
    offset = end;
  }
  return image;
}

async function imageDimensions(file: File): Promise<[number, number] | null> {
  const headerLength = file.type === "image/jpeg" ? file.size : 32;
  const data = new DataView(await file.slice(0, headerLength).arrayBuffer());
  const length = data.byteLength;
  if (file.type === "image/png") {
    if (
      length < 24 ||
      data.getUint32(0) !== 0x89504e47 ||
      data.getUint32(4) !== 0x0d0a1a0a ||
      data.getUint32(12) !== 0x49484452
    )
      return null;
    return [data.getUint32(16), data.getUint32(20)];
  }
  if (file.type === "image/webp") {
    if (
      length < 30 ||
      data.getUint32(0) !== 0x52494646 ||
      data.getUint32(8) !== 0x57454250
    )
      return null;
    const chunk = data.getUint32(12);
    if (chunk === 0x56503858) {
      const width = data.getUint32(23, true) & 0xffffff;
      const height = data.getUint32(26, true) & 0xffffff;
      return [width + 1, height + 1];
    }
    if (chunk === 0x5650384c && data.getUint8(20) === 0x2f) {
      const size = data.getUint32(21, true);
      return [(size & 0x3fff) + 1, ((size >>> 14) & 0x3fff) + 1];
    }
    if (
      chunk === 0x56503820 &&
      data.getUint8(23) === 0x9d &&
      data.getUint16(24) === 0x012a
    ) {
      return [
        data.getUint16(26, true) & 0x3fff,
        data.getUint16(28, true) & 0x3fff,
      ];
    }
    return null;
  }
  if (length < 4 || data.getUint16(0) !== 0xffd8) return null;
  const frames = new Set([
    0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce,
    0xcf,
  ]);
  for (let offset = 2; offset + 3 < length;) {
    if (data.getUint8(offset++) !== 0xff) return null;
    const marker = data.getUint8(offset++);
    if (marker === 0xff) {
      offset -= 1;
      continue;
    }
    if (marker === 0xda || marker === 0xd9) return null;
    const segmentSize = data.getUint16(offset);
    if (segmentSize < 2 || offset + segmentSize > length) return null;
    if (frames.has(marker) && segmentSize >= 8) {
      return [data.getUint16(offset + 5), data.getUint16(offset + 3)];
    }
    offset += segmentSize;
  }
  return null;
}

function guestAlbum(state: GuestData) {
  const panel = node("section", "surface");
  const title = heading(
    "Álbum privado",
    "Solo las familias con acceso al evento pueden ver las fotos aprobadas.",
  );
  title.firstElementChild!.id = "album-heading";
  (title.firstElementChild as HTMLElement).tabIndex = -1;
  panel.append(title);
  if (state.event.photoUploadsOpen) {
    const form = node("form", "upload-form");
    const input = node("input");
    input.name = "photo";
    input.type = "file";
    input.accept = "image/jpeg,image/png,image/webp";
    input.required = true;
    const consent = node("input");
    consent.name = "consent";
    consent.type = "checkbox";
    consent.required = true;
    const permission = node("label", "checkbox-field");
    permission.append(
      consent,
      node(
        "span",
        "",
        "Tengo permiso de las personas que aparecen en esta foto para compartirla con los invitados. Si aparece un menor de edad, tengo autorización de su representante legal.",
      ),
    );
    const upload = action("Enviar foto para revisión");
    upload.type = "submit";
    const message = feedback();
    form.append(
      textField("Seleccionar una foto", input),
      permission,
      upload,
      message,
    );
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      void perform(upload, message, async () => {
        const file = input.files?.[0];
        if (!file || !consent.checked)
          throw new Error(
            "Selecciona una foto y confirma que puedes compartirla.",
          );
        const active = session;
        const photo = await compressPhoto(file);
        if (active !== session) return;
        const response = await request("/api/guest/photos", {
          method: "POST",
          headers: { "Content-Type": "image/webp" },
          body: photo,
        });
        const result = (await response.json()) as { photo: Photo };
        state.photos = [
          { ...result.photo, own: true },
          ...state.photos.filter(({ id }) => id !== result.photo.id),
        ];
        renderGuest("album-heading");
        setNotice(
          result.photo.status === "approved"
            ? "Esta foto ya estaba aprobada en el álbum."
            : "Foto enviada y pendiente de aprobación.",
        );
      });
    });
    panel.append(form);
  } else {
    panel.append(
      node("p", "subtle", "El álbum está cerrado para nuevas fotos."),
    );
  }
  panel.append(
    photoGrid(state.photos, false, "Todavía no hay fotos en el álbum."),
  );
  return panel;
}

function renderGuest(focusId?: string) {
  if (!guestState) return;
  disposeMedia();
  const state = guestState;
  document.title = "Preludia · Invitación familiar";
  const controls = node("div", "guest-controls");
  const links = node("nav", "guest-links");
  links.setAttribute("aria-label", "Secciones de la invitación");
  for (const [id, label] of [
    ["rsvp-heading", "Confirmación"],
    ["album-heading", "Álbum"],
  ]) {
    const link = node("a", "quiet-button", label);
    link.href = `#${id}`;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.getElementById(id)?.focus();
    });
    links.append(link);
  }
  const refresh = action("Actualizar invitación", "quiet-button");
  refresh.id = "refresh-guest";
  const message = feedback();
  refresh.addEventListener(
    "click",
    () =>
      void perform(refresh, message, async () => {
        guestState = await data<GuestData>("/api/guest");
        renderGuest(refresh.id);
        setNotice("La invitación y el álbum están actualizados.");
      }),
  );
  controls.append(links, refresh, message);
  const rsvp = guestRsvp(state);
  const rsvpHeading = rsvp.querySelector("h2")!;
  rsvpHeading.id = "rsvp-heading";
  rsvpHeading.tabIndex = -1;
  main.replaceChildren(
    hero("family", state.event, state.family),
    stats([
      ["Cupos asignados", state.family.seats],
      ["Tu mesa", state.family.table || "Por asignar"],
    ]),
    controls,
    rsvp,
    guestAlbum(state),
  );
  if (focusId) document.getElementById(focusId)?.focus();
}

async function openPortal(value: Session) {
  updateSession(value);
  const loading = node("p", "entry-card", "Abriendo tu evento…");
  loading.setAttribute("role", "status");
  replaceContent(loading);
  try {
    if (value.role === "host") {
      hostState = await data<HostData>("/api/host");
      renderHost();
    } else {
      guestState = await data<GuestData>("/api/guest");
      renderGuest();
    }
  } catch (error) {
    if (value !== session) return;
    const failure = node("section", "entry-card");
    const message =
      error instanceof TypeError
        ? "Revisa tu conexión e intenta nuevamente."
        : error instanceof Error
          ? error.message
          : "Intenta nuevamente.";
    failure.append(
      node("h1", "", "No pudimos abrir tu evento"),
      node("p", "", message),
      action("Reintentar", "button", () => void openPortal(value)),
    );
    replaceContent(failure);
  }
}

function sessionFromLink() {
  if (isPreview) {
    if (location.hash) history.replaceState(null, "", location.pathname);
    closeSession("El acceso privado está desactivado en esta vista previa.");
    return true;
  }
  if (!/^#(host|family)(?:=|$)/.test(location.hash)) return false;
  const pass = parsePassFragment(location.hash);
  history.replaceState(null, "", `${location.pathname}${location.search}`);
  closeSession();
  if (!pass) {
    renderEntry(
      "El enlace privado no tiene el formato correcto. Usa el enlace completo que recibiste.",
    );
    return true;
  }
  void openPortal({ ...pass, expires: Date.now() + sessionAge });
  return true;
}

logout.addEventListener("click", () => {
  closeSession(
    "Cerraste la sesión. Para volver a entrar, abre tu enlace privado.",
  );
  main.focus();
});
window.addEventListener("hashchange", sessionFromLink);
if (!sessionFromLink()) {
  const saved = readStoredSession();
  if (saved) void openPortal(saved);
  else closeSession();
}
