import { asset, config } from "../config";
import { gifts, giftPath, type Gift } from "../gifts";
import { giftPrice } from "../pricing";
import { whatsAppUrl } from "../lib/request";
import { Icon } from "./Icon";
import { useState } from "react";
import "./gift-showcase.css";

export function OrderGift({ gift }: { gift?: Gift }) {
  const message = [
    "¡Hola, Preludia! Quiero encargar un regalo digital de " +
      giftPrice +
      " COP.",
    gift && "Me inspiró «" + gift.title + "».",
    "Es para ___. Me gustaría entregarlo el ___. Mi idea es ___.",
  ]
    .filter(Boolean)
    .join("\n");
  const url = whatsAppUrl(config.whatsappNumber, message);
  if (!url)
    return (
      <details>
        <summary>Preparar mi idea de regalo</summary>
        <p>
          WhatsApp no está disponible. Puedes copiar este mensaje y guardarlo
          para después.
        </p>
        <textarea readOnly aria-label="Mensaje del regalo" value={message} />
      </details>
    );
  return (
    <a
      className="button button-dark"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="whatsapp" />
      Pedir un regalo por WhatsApp
    </a>
  );
}

const filters = {
  Todos: gifts.map((g) => g.id),
  "En pareja": ["lunas", "faros", "besos"],
  Familia: ["canela", "barrilete", "album", "ventanas", "cajita"],
  Amistad: ["ramo", "telefono"],
} satisfies Record<string, readonly Gift["id"][]>;
type Filter = keyof typeof filters;
export function GiftShowcase() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const ids: readonly string[] = filters[filter];
  return (
    <section id="regalos" className="gift-showcase section-spacing">
      <div className="section-shell">
        <div className="gift-lead">
          <div>
            <span className="eyebrow">REGALOS DIGITALES</span>
            <h2>
              Una sorpresa <em>en un enlace.</em>
            </h2>
          </div>
          <p>
            Una canción que cantaban en el carro, la receta de mamá o ese
            «llegué bien» de todas las noches. Prueba estos diez regalos de
            muestra e imagina el tuyo.
          </p>
        </div>
        <div
          className="gift-filters"
          role="group"
          aria-label="Para quién es el regalo"
        >
          {(Object.keys(filters) as Filter[]).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
          <a href="#precio-regalo">Desde {giftPrice} COP ↓</a>
        </div>
        <div className="gift-shelf">
          {gifts
            .filter((g) => ids.includes(g.id))
            .map((g) => (
              <a
                key={g.id}
                href={giftPath(g.id)}
                aria-label={"Abrir regalo: " + g.title}
              >
                <div className="gift-illustration">
                  <img
                    src={asset("images/gifts/" + g.id + ".webp")}
                    width={960}
                    height={720}
                    alt=""
                    loading="lazy"
                  />
                  <span>
                    <Icon name="arrow" />
                  </span>
                </div>
                <small>{g.type}</small>
                <h3>{g.title}</h3>
                <p>{g.description}</p>
              </a>
            ))}
        </div>
        <div id="precio-regalo" className="gift-price">
          <div>
            <strong>{giftPrice}</strong> COP por regalo
          </div>
          <p>
            Una historia breve con tu dedicatoria, una interacción a medida, una
            ronda de ajustes y un enlace para compartir. Cuando confirmemos el
            pago, podrás escribir tu dedicatoria y subir fotos en Preludia
            Studio.
          </p>
          <OrderGift />
        </div>
      </div>
    </section>
  );
}
