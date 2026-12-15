import { useEffect, useState } from "react";
import { config } from "./config";
import {
  essentialFeatures,
  faqs,
  premiumFeatures,
  premiumPortalFeatures,
} from "./data";
import { categories, demos } from "./demos";
import { planPrices } from "./pricing";
import type { Demo, DemoCategory } from "./demos";
import type { Plan } from "./lib/request";
import { whatsAppUrl } from "./lib/request";
import { DemoArt } from "./components/DemoArt";
import { Portfolio } from "./components/Portfolio";
import { GiftShowcase } from "./components/GiftShowcase";
import { Icon } from "./components/Icon";
import { Modal } from "./components/Modal";
import { RequestForm } from "./components/RequestForm";
import { InvitationDemo } from "./components/InvitationDemo";
import { demoPagePath } from "./lib/demo-pages";

function WhatsAppLink({
  className = "",
  text = "Hablemos por WhatsApp",
  onUnavailable,
  message = "¡Hola, Preludia! Quiero consultar por una invitación. Tipo de evento: ___. Fecha aproximada: ___.",
}: {
  className?: string;
  text?: string;
  onUnavailable: () => void;
  message?: string;
}) {
  const whatsapp = whatsAppUrl(config.whatsappNumber, message);
  return whatsapp ? (
    <a
      className={className}
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="whatsapp" />
      {text}
    </a>
  ) : (
    <button className={className} onClick={onUnavailable}>
      <Icon name="whatsapp" />
      {text}
    </button>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<DemoCategory>("Bodas");
  const [selectedPlan, setSelectedPlan] = useState<Plan>("Quiero asesoría");
  const [demoHash, setDemoHash] = useState("");
  const [notice, setNotice] = useState<
    "whatsapp" | "premium" | "privacy" | null
  >(null);
  const preview = demos.find((demo) => demoHash === `#demo-${demo.id}`);
  useEffect(() => {
    const sync = () => setDemoHash(window.location.hash);
    window.addEventListener("hashchange", sync);
    sync();
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function openDemo(demo: Demo) {
    const hash = `#demo-${demo.id}`;
    window.history.pushState(null, "", hash);
    setDemoHash(hash);
  }

  function closeDemo() {
    window.history.replaceState(null, "", "#inspiracion");
    setDemoHash("");
  }

  function choosePlan(plan: Plan) {
    setSelectedPlan(plan);
  }

  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Preludia, inicio">
          Preludia<span className="wordmark-star">✳</span>
          <span className="wordmark-dot">.</span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#inspiracion">Invitaciones</a>
          <a href="#regalos">Regalos digitales</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#planes">Planes</a>
        </nav>
        <a className="header-cta" href="#solicitud">
          Crear mi invitación <Icon name="arrow" />
        </a>
        <button
          className="icon-button mobile-menu-button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        {menuOpen && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Navegación móvil"
            onClick={() => setMenuOpen(false)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setMenuOpen(false);
            }}
          >
            <a href="#esencia">Nuestra esencia</a>
            <a href="#inspiracion">Invitaciones</a>
            <a href="#regalos">Regalos digitales</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#planes">Planes</a>
            <a href="#solicitud">Crear mi invitación</a>
          </nav>
        )}
      </header>

      <main id="contenido">
        <section id="inicio" className="hero section-shell">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="little-line" /> DISEÑO PERSONALIZADO
            </span>
            <h1>
              Invitaciones web
              <br />y <em>regalos digitales.</em>
              <span className="title-sparkle" aria-hidden="true">
                ✳
              </span>
            </h1>
            <p>
              Diseñamos desde cero para bodas, quince años, grados, aniversarios
              y reuniones. ¿Es para una sola persona?{" "}
              <a href="#regalos" className="underlined-link">
                Explora los regalos
              </a>
              .
            </p>
            <div className="hero-actions">
              <WhatsAppLink
                onUnavailable={() => setNotice("whatsapp")}
                className="button button-dark"
                text="Consultar por WhatsApp"
                message="¡Hola, Preludia! Quiero saber más sobre sus invitaciones y regalos digitales. Mi idea es…"
              />
              <a href="#inspiracion" className="text-link">
                Ver invitaciones <Icon name="arrow" />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="tiny-star" aria-hidden="true">
                ✧
              </span>{" "}
              Todo gran momento tiene un comienzo.
            </div>
          </div>
          <div className="hero-art">
            <div className="art-orbit" aria-hidden="true" />
            <span className="art-caption">
              UNA VENTANA A LO QUE VAS A CELEBRAR
            </span>
            <div className="hero-small-card hero-small-birthday">
              <DemoArt demo={demos[2]} />
            </div>
            <div className="hero-small-card hero-small-fifteen">
              <DemoArt demo={demos[10]} />
            </div>
            <div className="hero-main-card">
              <div className="browser-dots" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>un momento para recordar</span>
                <Icon name="link" />
              </div>
              <DemoArt demo={demos[0]} eager />
            </div>
            <div className="handwritten-note">
              El comienzo de algo bonito <span aria-hidden="true">⤴</span>
            </div>
            <span className="art-star" aria-hidden="true">
              ✳
            </span>
            <div className="custom-stamp">
              <Icon name="sparkle" />
              <span>
                Diseñada para ti.
                <br />
                <strong>Compartida con amor.</strong>
              </span>
            </div>
          </div>
        </section>

        <div className="event-ribbon" aria-label="Celebraciones que diseñamos">
          {categories.map((event) => (
            <span key={event}>
              <a href="#inspiracion" onClick={() => setCategory(event)}>
                {event}
              </a>
              <i aria-hidden="true">✧</i>
            </span>
          ))}
        </div>

        <section id="esencia" className="essence section-shell section-spacing">
          <div>
            <span className="eyebrow">LA ESENCIA DE Preludia</span>
            <h2>
              Tu historia tiene su propia forma.
              <br />
              Tu enlace <em>también.</em>
            </h2>
          </div>
          <div className="essence-copy">
            <p>
              Hay celebraciones que se sienten desde antes de llegar. Desde el
              primer mensaje, la primera imagen, la primera emoción.
            </p>
            <p>
              Diseñamos sin una plantilla visual rígida. Escuchamos tu idea y le
              damos forma: colores, fotografías, música y detalles que hablan de
              ti. Con libertad para crear algo que se sienta tuyo.
            </p>
            <a href="#inspiracion" className="underlined-link">
              Descubre lo que podemos imaginar <Icon name="arrow" />
            </a>
          </div>
        </section>

        <Portfolio
          onOpen={openDemo}
          category={category}
          onCategory={setCategory}
        />

        <GiftShowcase />

        <section
          id="como-funciona"
          className="how section-shell section-spacing"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow">DE UNA IDEA A UN GRAN COMIENZO</span>
              <h2>
                Así de sencillo.
                <br />
                <em>Así de especial.</em>
              </h2>
            </div>
            <a href="#solicitud" className="underlined-link">
              Empecemos con tu idea <Icon name="arrow" />
            </a>
          </div>
          <div className="steps">
            {[
              {
                title: "Cuéntanos tu idea",
                text: "Cuéntanos qué vas a celebrar, a quién quieres sorprender y qué detalle no puede faltar.",
                icon: "sparkle",
              },
              {
                title: "Le damos forma",
                text: "Damos vida a una experiencia pensada para ti. La revisamos contigo y afinamos los detalles.",
                icon: "check",
              },
              {
                title: "Comparte la emoción",
                text: "Recibe el enlace listo para enviarlo a tus invitados o a quien va a abrir tu regalo.",
                icon: "link",
              },
            ].map((step, index) => (
              <article className="step" key={step.title}>
                <div className="step-top">
                  <span>0{index + 1}</span>
                  <Icon name={step.icon as "sparkle" | "check" | "link"} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="planes" className="plans-section section-spacing">
          <div className="section-shell">
            <div className="center-heading">
              <span className="eyebrow">ELIGE CÓMO QUIERES COMENZAR</span>
              <h2>
                Un detalle especial.
                <br />
                <em>Un plan para ti.</em>
              </h2>
              <p>
                Dos planes para invitaciones. Si buscas un detalle para alguien,
                consulta los{" "}
                <a className="underlined-link" href="#regalos">
                  regalos digitales
                </a>
                .
              </p>
            </div>
            <div className="plans-grid">
              <article className="plan-card">
                <span className="eyebrow">LO ESENCIAL, HECHO ESPECIAL</span>
                <h3>Esencial</h3>
                <p className="plan-description">
                  Una invitación web personalizada,
                  <br />
                  moderna y completa.
                </p>
                <div className="price">
                  {planPrices.Esencial} <span>COP / evento</span>
                </div>
                <a
                  href="#solicitud"
                  className="button button-outline"
                  onClick={() => choosePlan("Esencial")}
                >
                  Elegir Esencial <Icon name="arrow" />
                </a>
                <ul>
                  {essentialFeatures.map((feature) => (
                    <li key={feature}>
                      <Icon name="check" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <details className="plan-details">
                  <summary>
                    Ver todo lo que incluye <Icon name="plus" />
                  </summary>
                  <p>
                    Un enlace general para tu evento. Podemos incluir
                    itinerario, vestuario y regalos. La confirmación abre un
                    mensaje de WhatsApp dirigido al anfitrión.
                  </p>
                </details>
              </article>
              <article className="plan-card premium-card">
                <span className="premium-tag">
                  <Icon name="sparkle" /> UNA EXPERIENCIA MÁS COMPLETA
                </span>
                <span className="eyebrow">PARA IR UN POCO MÁS ALLÁ</span>
                <h3>Premium</h3>
                <p className="plan-description">
                  Una experiencia creativa a medida, con un detalle interactivo
                  inspirado en tu celebración.
                </p>
                <div className="price">
                  {planPrices.Premium} <span>COP / evento</span>
                </div>
                <a
                  href="#solicitud"
                  className="button button-light"
                  onClick={() => choosePlan("Premium")}
                >
                  Elegir Premium <Icon name="arrow" />
                </a>
                <ul>
                  {premiumFeatures.map((feature) => (
                    <li key={feature}>
                      <Icon name="check" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <details className="plan-details">
                  <summary>
                    Ver todo lo que incluye <Icon name="plus" />
                  </summary>
                  <p>
                    A partir de tus fotos y tu historia diseñamos una
                    experiencia con una interacción principal, como una
                    constelación para explorar o una galería por capítulos.
                    También cuidamos la portada que aparece al compartir el
                    enlace. Si activamos el portal para tu evento, cada familia
                    confirma desde su pase privado.
                  </p>
                  <a href={demoPagePath("orbita")}>
                    Ver Órbita de Valentina <Icon name="arrow" />
                  </a>
                </details>
              </article>
            </div>
            <aside
              className="plan-roadmap"
              aria-label="Portal privado de Premium"
            >
              <div>
                <h3>Portal privado de Premium</h3>
                <p>
                  Consulta la disponibilidad del piloto para tu fecha. En el
                  portafolio puedes ensayar el pase familiar y el panel con
                  datos ficticios.
                </p>
              </div>
              <ul>
                {premiumPortalFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a
                href={`${demoPagePath("cine")}#premium-cine`}
                className="button button-outline"
              >
                Probar pase familiar y panel <Icon name="arrow" />
              </a>
            </aside>
            <p className="plan-footnote">
              Una ronda de ajustes puede incluir varios cambios agrupados.{" "}
              <a href="#preguntas">
                Resolvemos tus dudas <Icon name="arrow" />
              </a>
            </p>
          </div>
        </section>

        <section
          id="solicitud"
          className="request-section section-shell section-spacing"
        >
          <div className="request-copy">
            <span className="eyebrow">AQUÍ EMPIEZA TU HISTORIA</span>
            <h2>
              Cuéntanos qué
              <br />
              <em>vamos a celebrar.</em>
            </h2>
            <p>
              No necesitas tenerlo todo definido. Una fecha, una idea o una
              emoción son un buen lugar para empezar.
            </p>
            <div className="request-divider" />
            <span className="request-star" aria-hidden="true">
              ✳
            </span>
            <h3>
              Las mejores ideas comienzan
              <br />
              con una conversación.
            </h3>
            <p>Escríbenos con el tipo de evento y la fecha aproximada.</p>
            <WhatsAppLink
              onUnavailable={() => setNotice("whatsapp")}
              className="button button-dark"
              text="Consultar por WhatsApp"
              message={
                selectedPlan === "Quiero asesoría"
                  ? undefined
                  : `¡Hola, Preludia! Quiero consultar por el plan ${selectedPlan}. Tipo de evento: ___. Fecha aproximada: ___.`
              }
            />
            <div className="request-reassurance">
              <Icon name="check" />
              <span>
                Una solicitud sin compromiso.
                <br />
                Acordamos los detalles contigo antes de empezar.
              </span>
            </div>
          </div>
          <details className="request-optional">
            <summary>
              Ya tengo los detalles de mi evento <Icon name="plus" />
            </summary>
            <RequestForm
              selectedPlan={selectedPlan}
              setSelectedPlan={setSelectedPlan}
            />
          </details>
        </section>

        <section
          id="preguntas"
          className="faq-section section-shell section-spacing"
        >
          <div>
            <span className="eyebrow">POR SI TE LO ESTABAS PREGUNTANDO</span>
            <h2>
              Pequeñas dudas,
              <br />
              <em>respuestas claras.</em>
            </h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <Icon name="plus" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="closing">
          <span className="closing-star" aria-hidden="true">
            ✳
          </span>
          <span className="eyebrow">QUE LA EMOCIÓN EMPIECE ANTES</span>
          <h2>
            Lo que viene es especial.
            <br />
            <em>Hagamos que se sienta desde ahora.</em>
          </h2>
          <a href="#solicitud" className="button button-dark">
            Crear mi invitación <Icon name="arrow" />
          </a>
        </section>
      </main>
      <footer className="footer section-shell">
        <div className="footer-top">
          <div>
            <a className="wordmark" href="#inicio">
              Preludia<span className="wordmark-dot">.</span>
            </a>
            <p>Todo gran momento tiene un comienzo.</p>
          </div>
          <div className="footer-links">
            <a href="#inspiracion">Invitaciones</a>
            <a href="#regalos">Regalos digitales</a>
            <a href="#planes">Nuestros planes</a>
            <WhatsAppLink
              onUnavailable={() => setNotice("whatsapp")}
              text="Contacto"
            />
            {config.premiumPortalUrl ? (
              <a
                href={config.premiumPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Acceso anfitriones <Icon name="arrow" />
              </a>
            ) : (
              <button onClick={() => setNotice("premium")}>
                Acceso anfitriones <Icon name="arrow" />
              </button>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Preludia · Hecho para celebrar.</span>
          <span>Diseñado con intención. Compartido con emoción.</span>
          <button onClick={() => setNotice("privacy")}>Privacidad</button>
        </div>
      </footer>

      {preview && (
        <Modal
          key={preview.id}
          title={`Invitación demo: ${preview.title}`}
          onClose={closeDemo}
          className="demo-modal"
        >
          <InvitationDemo demo={preview} onStart={closeDemo} />
        </Modal>
      )}
      {notice && (
        <Modal
          title={
            notice === "premium"
              ? "Acceso anfitriones"
              : notice === "privacy"
                ? "Tu privacidad"
                : "Hablemos de tu celebración"
          }
          onClose={() => setNotice(null)}
        >
          <span className="eyebrow">Preludia</span>
          <h2>
            {notice === "premium" ? (
              <>
                Tu celebración,
                <br />
                <em>en tus manos.</em>
              </>
            ) : notice === "privacy" ? (
              <>
                Tu idea.
                <br />
                <em>Tu privacidad.</em>
              </>
            ) : (
              <>
                Un comienzo
                <br />
                <em>para conversar.</em>
              </>
            )}
          </h2>
          <p>
            {notice === "premium"
              ? "Para abrir el panel, usa el acceso privado que recibiste al activar tu evento. Si te interesa Premium, cuéntanos sobre tu celebración y revisamos disponibilidad."
              : notice === "privacy"
                ? "Este sitio no almacena tu solicitud ni utiliza cookies de seguimiento. El formulario prepara un mensaje en tu navegador: solo se comparte cuando decides enviarlo en WhatsApp. Las fotografías se coordinan después por ese canal. WhatsApp y el proveedor de alojamiento aplican sus propias políticas de privacidad."
                : "Estamos preparando nuestro canal de WhatsApp. Mientras tanto, puedes completar el formulario y copiar tu idea para conservarla. Ninguna solicitud se enviará hasta que el canal esté disponible."}
          </p>
          {notice !== "privacy" && (
            <a
              href="#solicitud"
              className="button button-dark"
              onClick={() => setNotice(null)}
            >
              Preparar mi idea <Icon name="arrow" />
            </a>
          )}
        </Modal>
      )}
    </>
  );
}

export function StandaloneInvitation({ demoId }: { demoId: string }) {
  const demo = demos.find(({ id }) => id === demoId);

  if (!demo) return <App />;

  return (
    <main className="standalone-invitation" aria-label={demo.title}>
      <InvitationDemo demo={demo} standalone />
    </main>
  );
}

export default App;
