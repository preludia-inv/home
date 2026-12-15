import type { ComponentType } from "react";
import type { anniversarySoundtracks } from "../../anniversaries";
import type { DemoProps } from "../demo-parts";
import { Silver } from "./Silver";
import { Stitch } from "./Stitch";
import { Coffee } from "./Coffee";
import { Tango } from "./Tango";
import { Express } from "./Express";
import { Bloom } from "./Bloom";
import { Radio } from "./Radio";
import { Kite } from "./Kite";

export const anniversaryRoutes = {
  faro: Silver,
  hilo: Stitch,
  cafe: Coffee,
  tango: Tango,
  tren: Express,
  cerezo: Bloom,
  vitrola: Radio,
  cometa: Kite,
} satisfies Record<
  keyof typeof anniversarySoundtracks,
  ComponentType<DemoProps>
>;
