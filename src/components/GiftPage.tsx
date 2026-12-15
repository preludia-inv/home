import { asset } from "../config";
import type { Gift } from "../gifts";
import { giftPrice } from "../pricing";
import { OrderGift } from "./GiftShowcase";
import { GiftExperience } from "./gifts";
export function GiftPage({ gift }: { gift: Gift }) {
  return (
    <main className="gift-page">
      <nav aria-label="Regalos de Preludia">
        <a href={asset("#regalos")}>← Preludia</a>
        <span>Regalo de muestra</span>
        <a href="#encargo">Pedir el mío ↓</a>
      </nav>
      <GiftExperience id={gift.id} />
      <footer id="encargo">
        <span className="eyebrow">REGALOS DIGITALES · {giftPrice} COP</span>
        <h2>¿A quién quieres sorprender?</h2>
        <p>
          Imaginamos una historia con tu dedicatoria y una interacción especial.
          Incluye una ronda de ajustes. Antes de empezar acordamos las fechas de
          entrega y publicación.
        </p>
        <OrderGift gift={gift} />
        <a className="underlined-link" href={asset("#regalos")}>
          Ver todos los regalos
        </a>
      </footer>
    </main>
  );
}
