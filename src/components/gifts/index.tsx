import { Carousel, MusicBox } from "./MusicBox";
import { Crossing, Seascape } from "./Crossing";
import { Bouquet, Florist } from "./Florist";
import "./gifts.css";

type GiftProps = { id: "cajita" | "faros" | "ramo" };

export function GiftExperience({ id }: GiftProps) {
  switch (id) {
    case "cajita":
      return <MusicBox />;
    case "faros":
      return <Crossing />;
    case "ramo":
      return <Florist />;
  }
}

// Souvenir illustrations are also self-contained SVGs for the social previews.
export function GiftArt({ id }: GiftProps) {
  switch (id) {
    case "cajita":
      return <Carousel turns={3} />;
    case "faros":
      return <Seascape stop={3} />;
    case "ramo":
      return <Bouquet picked={[0, 1, 2, 3]} ribbon={0} />;
  }
}
