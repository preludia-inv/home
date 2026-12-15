import { useState } from "react";
import { Jump } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { Icon } from "./Icon";
import { CinemaTicket } from "./CinemaTicket";
import "./demo-guest-details.css";

const invitations: Record<string, string> = {
  pentagrama: "¿Te reservo una butaca?",
  foco: "¿Sales en la última foto?",
  sentencia: "¿Serás testigo de mi grado?",
  semilla: "¿Nos vemos en el jardín?",
  receta: "¿Para cuántas personas pongo la mesa?",
  codigo: "¿Te conectas a la celebración?",
  tinta: "¿Le pones tu firma?",
  cosmos: "¿Te guardo un lugar en la cúpula?",
  faro: "¿Te esperamos en la muralla?",
  hilo: "¿Bordamos tu nombre?",
  cafe: "¿Te guardamos un pocillo?",
  tango: "¿Vienes a la milonga?",
  tren: "¿Reservamos tu asiento?",
  cerezo: "¿Desayunas con nosotros?",
  vitrola: "¿Bailamos esa canción?",
  cometa: "¿Nos ayudas con el carrete?",
  fogata: "¿Te guardamos una taza?",
  pasta: "¿Cuántos puestos ponemos?",
  pista: "¿Vienes a rodar?",
  club: "¿Te aparto un sillón?",
  terraza: "¿Nos acompañas a la mesa?",
  karaoke: "¿Te apunto al escenario?",
  huerta: "¿Traes una maceta?",
  ruta: "¿Contamos contigo en la salida?",
  plano: "Te guardé una silla",
  birrete: "¿Me acompañas en la ceremonia?",
  reloj: "Cincuenta años y un baile contigo",
  brindis: "¿Sumamos tu copa al brindis?",
  mantel: "¿Cuántos lugares en el mantel?",
  tablero: "¿Te guardamos un puesto?",
  jardin: "¿Te guardamos un sitio bajo los árboles?",
  cine: "Tu entrada para el estreno",
  marea: "¿Vendrás a ver el atardecer?",
  correo: "¿Qué nos escribes?",
  cordillera: "Firma la bitácora",
  vinilo: "¿Bailas con nosotros?",
  archivo: "Una nota para la redacción",
  atelier: "Tu nombre en el menú",
  origami: "Una grulla con tu nombre",
  vitral: "¿Nos vemos a la luz del vitral?",
  orbita: "Enciende tu estrella",
  arcade: "Registra tu partida",
  runway: "Tu nombre en primera fila",
  mariposa: "¿Me acompañas a volar?",
  mixtape: "¿Te sumas a la pista?",
  manga: "Aparece en mi historia",
  aurora: "¿Compartimos un destello?",
  cereza: "¿Para cuántos el batido?",
  selva: "Registro de exploradores",
  glaseado: "¿Te guardo una porción?",
};

const timeZone = "America/Bogota";
// Some stories end with a small interactive object instead of an open form.
// The toolbar and the story's own RSVP links always bypass this extra step.
const keepsakes: Record<string, [string, string]> = {
  correo: ["De ti para Paula y Nico", "Escribir mi respuesta"],
  cordillera: ["Última parada", "Firmar el libro de ruta"],
  atelier: ["Reserva de mesa", "Confirmar mi lugar"],
  origami: ["Un último pliegue", "Escribir mi nombre"],
  mariposa: ["Para Emilia", "Preparar mi respuesta"],
  manga: ["Continuará…", "Escribir mi final"],
  mixtape: ["Pista extra", "Escribir mi respuesta"],
  aurora: ["Destello final", "Confirmar bajo las luces"],
  selva: ["Campamento", "Anotar mi llegada"],
  glaseado: ["Una porción para llevar", "Confirmar mi asistencia"],
};
const dateFormat = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeZone,
});

export function DemoConfirmation({
  demo,
  attending: controlledAttendance,
  onAttendanceChange,
  detail,
}: DemoProps & {
  attending?: boolean;
  onAttendanceChange?: (value: boolean) => void;
  detail?: string;
}) {
  const deadline = new Date(Date.parse(demo.date) - 14 * 86_400_000);
  const [name, setName] = useState("Camila Gómez");
  const [localAttendance, setLocalAttendance] = useState(true);
  const attending = controlledAttendance ?? localAttendance;
  function setAttending(value: boolean) {
    setLocalAttendance(value);
    onAttendanceChange?.(value);
  }
  const [companions, setCompanions] = useState(0);
  const total = companions + 1;
  const message = attending
    ? `Confirmo mi asistencia. Seremos ${total} ${total === 1 ? "persona en total" : "personas en total"}.`
    : "Gracias por la invitación. No podré asistir.";
  const messageId = `rsvp-message-${demo.id}`;
  const keepsake = keepsakes[demo.id];
  const fields = (
    <>
      <h3>{invitations[demo.id]}</h3>
      <p className="guest-deadline">
        <strong>Fecha límite de confirmación</strong>
        <time dateTime={deadline.toISOString()}>
          {dateFormat.format(deadline)}
        </time>
      </p>
      <div className="guest-reply-inputs">
        <label>
          Nombre de ejemplo
          <input
            value={name}
            maxLength={60}
            autoComplete="off"
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <fieldset>
          <legend>¿Asistirás?</legend>
          <div className="guest-reply-choices">
            <label>
              <input
                name={`guest-attendance-${demo.id}`}
                type="radio"
                checked={attending}
                onChange={() => setAttending(true)}
              />
              Asistiré
            </label>
            <label>
              <input
                name={`guest-attendance-${demo.id}`}
                type="radio"
                checked={!attending}
                onChange={() => setAttending(false)}
              />
              No asistiré
            </label>
          </div>
        </fieldset>
        {attending && (
          <label>
            Acompañantes
            <select
              value={companions}
              onChange={(event) => setCompanions(Number(event.target.value))}
            >
              <option value={0}>Sin acompañantes</option>
              <option value={1}>1 acompañante</option>
              <option value={2}>2 acompañantes</option>
              <option value={3}>3 acompañantes</option>
              <option value={4}>4 acompañantes</option>
              <option value={5}>5 acompañantes</option>
            </select>
          </label>
        )}
      </div>
      <div
        key={attending ? total : 0}
        className="guest-message"
        role="group"
        aria-labelledby={messageId}
      >
        <span id={messageId}>
          <Icon name="whatsapp" /> Mensaje de ejemplo
        </span>
        <p>
          Hola, {demo.names}. Soy {name.trim() || "Invitado de ejemplo"}.{" "}
          {message}
          {attending && detail ? " " + detail : ""}
        </p>
      </div>
      <p className="guest-form-note">
        Esta es una prueba. Tu respuesta se queda aquí.
      </p>
      <div className="guest-premium-link">
        <Jump to={`premium-${demo.id}`}>
          Probar el pase familiar de Premium
        </Jump>
      </div>
    </>
  );
  return (
    <section
      className={
        keepsake ? "guest-confirmation with-keepsake" : "guest-confirmation"
      }
      aria-label="Prueba la confirmación"
      id={`rsvp-${demo.id}`}
      tabIndex={-1}
      onFocus={(event) => {
        if (event.target !== event.currentTarget) return;
        const reply = event.currentTarget.querySelector("details");
        if (reply) reply.open = true;
      }}
    >
      {demo.id === "cine" ? (
        <CinemaTicket demo={demo} name={name} total={attending ? total : 0}>
          {fields}
        </CinemaTicket>
      ) : keepsake ? (
        <details>
          <summary>
            <span>{keepsake[0]}</span>
            <strong>{keepsake[1]}</strong>
            <span aria-hidden="true">＋</span>
          </summary>
          <div className="reply-paper">{fields}</div>
        </details>
      ) : (
        fields
      )}
    </section>
  );
}
