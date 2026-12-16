import { useRef, useState, type FormEvent } from "react";
import { asset, config } from "../config";
import { clientAccessUrl } from "../lib/studio";
import { whatsAppUrl } from "../lib/request";
import { Icon } from "./Icon";
import "./studio-access.css";

const help = whatsAppUrl(
  config.whatsappNumber,
  "¡Hola, Preludia! Necesito ayuda para recuperar mi enlace privado de Studio.",
);

export function StudioAccess() {
  const field = useRef<HTMLInputElement>(null);
  const [invalid, setInvalid] = useState(false);

  function access(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = field.current;
    if (!input) return;
    const destination = clientAccessUrl(input.value);
    if (!destination) {
      setInvalid(true);
      input.focus();
      input.select();
      return;
    }
    input.value = "";
    setInvalid(false);
    window.location.assign(destination);
  }

  return (
    <section
      id="studio"
      className="studio-access"
      aria-labelledby="studio-title"
    >
      <div className="studio-cover" aria-hidden="true">
        <img
          src={asset("images/preludia-studio.webp")}
          width="1122"
          height="1402"
          alt=""
          loading="lazy"
        />
        <span>
          Preludia <em>Studio</em>
        </span>
      </div>
      <div className="studio-body">
        <span className="eyebrow">
          <Icon name="lock" /> ACCESO DE CLIENTES
        </span>
        <h3 id="studio-title">
          Entra a <em>Preludia Studio</em>
        </h3>
        <p id="studio-tip">
          Abre el enlace privado que te enviamos por WhatsApp o pégalo aquí.
          También puedes usar tu código de acceso.
        </p>
        <form onSubmit={access} autoComplete="off" action={config.studioUrl}>
          <label htmlFor="studio-code">Enlace o código de acceso</label>
          <input
            ref={field}
            id="studio-code"
            type="password"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            enterKeyHint="go"
            placeholder="Pega tu acceso privado"
            aria-invalid={invalid}
            aria-describedby={invalid ? "studio-error" : "studio-tip"}
            onInput={() => setInvalid(false)}
          />
          {invalid && (
            <p id="studio-error" role="alert">
              Revisa el enlace o código de cliente. Los pases de invitados y los
              enlaces de anfitrión se abren en el portal Premium.
            </p>
          )}
          <button type="submit" className="button button-dark">
            Abrir mi proyecto <Icon name="arrow" />
          </button>
        </form>
        <div className="studio-help">
          <a href={config.studioUrl} rel="noreferrer">
            Ir a Studio
          </a>
          {help ? (
            <a href={help} target="_blank" rel="noopener noreferrer">
              ¿Perdiste tu enlace?
            </a>
          ) : (
            <a href="#preguntas">Ayuda con el acceso</a>
          )}
        </div>
      </div>
    </section>
  );
}
