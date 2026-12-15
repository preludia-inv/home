import { Carousel, MusicBox } from "./MusicBox";
import { Crossing, Seascape } from "./Crossing";
import { Bouquet, Florist } from "./Florist";
import "./gifts.css";
import { Moonlit, Moons } from "./Moons";
import { Cup, Chocolate } from "./Chocolate";
import { Dial, Hotline } from "./Hotline";
import { Flight, Kite } from "./Kite";
import { Kisses, Postcat } from "./Kisses";
import { AlbumCover, Twins } from "./Twins";
import { Windows, House } from "./Windows";
import type { Gift } from "../../gifts";

type GiftProps = { id: Gift["id"] };

export function GiftExperience({ id }: GiftProps) {
  switch (id) {
    case "cajita":
      return <MusicBox />;
    case "faros":
      return <Crossing />;
    case "ramo":
      return <Florist />;
    case "lunas":
      return <Moons />;
    case "canela":
      return <Chocolate />;
    case "telefono":
      return <Hotline />;
    case "barrilete":
      return <Kite />;
    case "besos":
      return <Kisses />;
    case "album":
      return <Twins />;
    case "ventanas":
      return <Windows />;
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
    case "lunas":
      return <Moonlit />;
    case "canela":
      return <Cup />;
    case "telefono":
      return <Dial />;
    case "barrilete":
      return <Flight />;
    case "besos":
      return <Postcat />;
    case "album":
      return <AlbumCover />;
    case "ventanas":
      return <House />;
  }
}
