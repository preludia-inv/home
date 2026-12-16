import { lazy, Suspense, useEffect, useState } from "react";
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
import { StudioAccess } from "./components/StudioAccess";
import { demoPagePath } from "./lib/demo-pages";

const InvitationDemo = import.meta.env.SSR
  ? null
  : lazy(async () => ({
      default: (await import("./components/InvitationDemo")).InvitationDemo,
    }));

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
        <div className="header-actions">
          <a
            className="studio-link"
            href="#studio"
            onClick={() => setMenuOpen(false)}
          >
            <Icon name="lock" /> Preludia Studio
          </a>
          <a className="header-cta" href="#solicitud">
            Crear mi invitación <Icon name="arrow" />
          </a>
        </div>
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
            <a href="#studio">Entrar a Preludia Studio</a>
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
              <span className="eyebrow">CÓMO FUNCIONA</span>
              <h2>
                De tu primera idea
                <br />
                <em>al enlace final.</em>
              </h2>
            </div>
            <a href="#studio" className="underlined-link">
              Ya tengo mi acceso <Icon name="arrow" />
            </a>
          </div>
          <div className="steps">
            {[
              {
                title: "Hablemos por WhatsApp",
                text: "Elige una invitación o un regalo digital. Acordamos contigo el precio, la fecha de entrega y cómo pagar.",
                icon: "whatsapp",
              },
              {
                title: "Entra a Preludia Studio",
                text: "Al confirmar tu pago, activamos el enlace privado que recibes por WhatsApp. Cuéntanos tu historia, sube tus fotos y aclara los últimos detalles en el chat.",
                icon: "sparkle",
              },
              {
                title: "Revisa y comparte",
                text: "Explora el diseño en privado y reúne tus ajustes en Studio. Cuando apruebes la versión que te gusta, la publicamos y recibes el enlace final para compartir.",
                icon: "link",
              },
            ].map((step, index) => (
              <article className="step" key={step.title}>
                <div className="step-top">
                  <span>0{index + 1}</span>
                  <Icon name={step.icon as "sparkle" | "whatsapp" | "link"} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <StudioAccess />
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
                    confirma desde su pase privado. En Studio puedes probar
                    hasta 40 cambios rápidos en los detalles editables de tu
                    diseño. Las interacciones nuevas pasan al equipo para
                    revisar su alcance.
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
                  Consulta la disponibilidad del piloto para tu fecha. Con tu
                  enlace de anfitrión puedes ver las respuestas en Studio y
                  abrir el panel completo. Prueba la demo con datos ficticios.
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
            <a href="#studio">
              <Icon name="lock" /> Preludia Studio
            </a>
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

      {preview && InvitationDemo && (
        <Modal
          key={preview.id}
          title={`Invitación demo: ${preview.title}`}
          onClose={closeDemo}
          className="demo-modal"
        >
          <Suspense fallback={<p role="status">Abriendo invitación…</p>}>
            <InvitationDemo demo={preview} onStart={closeDemo} />
          </Suspense>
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
                ? "Esta página no almacena tu solicitud ni tu código de acceso. Tú decides si envías el mensaje preparado en WhatsApp. Preludia Studio guarda tus respuestas y las fotos que autorices para el diseño hasta la limpieza diaria posterior al vencimiento de tu proyecto. Los datos de asistencia de Premium tienen una vigencia independiente. Conserva tus enlaces privados y comparte solo el enlace final con tus invitados."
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

export default App;
