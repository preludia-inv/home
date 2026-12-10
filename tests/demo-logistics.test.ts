import { describe, expect, it } from "vitest";
import { demos } from "../src/demos";
import {
  buildDemoCalendar,
  demoLogistics,
  googleDemoCalendar,
} from "../src/lib/demo-logistics";

describe("fictional event logistics", () => {
  it("covers every demo and places each agenda item inside its venue's calendar slot", () => {
    for (const demo of demos) {
      const { sites, agenda, access } = demoLogistics(demo);
      expect(sites.length).toBeGreaterThanOrEqual(1);
      expect(access).not.toBe("");
      expect(agenda.length).toBeGreaterThanOrEqual(3);
      for (const [index, slot] of agenda.entries()) {
        expect(slot.date.getTime()).toBeGreaterThanOrEqual(
          slot.site.arrival.getTime(),
        );
        expect(slot.date.getTime()).toBeLessThan(slot.site.end.getTime());
        if (index > 0)
          expect(slot.date.getTime()).toBeGreaterThan(
            agenda[index - 1].date.getTime(),
          );
      }
    }
  });

  it.each(["cine", "marea", "runway", "mariposa"])(
    "provides distinct map destinations and calendar entries for both sites in %s",
    (id) => {
      const demo = demos.find((item) => item.id === id)!;
      const { sites } = demoLogistics(demo);
      expect(sites).toHaveLength(2);
      expect(sites[0].end.getTime()).toBeLessThan(sites[1].arrival.getTime());
      expect(new Set(sites.map((site) => site.mapUrl)).size).toBe(2);
      for (const site of sites) {
        const map = new URL(site.mapUrl);
        expect(map.origin).toBe("https://www.google.com");
        expect(map.pathname).toBe("/maps/search/");
        expect(map.searchParams.get("query")).toContain(site.name);
        const google = new URL(googleDemoCalendar(demo, site));
        expect(google.hostname).toBe("calendar.google.com");
        expect(google.searchParams.get("ctz")).toBe("America/Bogota");
        expect(google.searchParams.get("location")).toContain(site.name);
      }
      const calendar = buildDemoCalendar(
        demo,
        new Date("2026-12-10T14:00:00Z"),
      );
      expect(calendar.match(/BEGIN:VEVENT/g)).toHaveLength(2);
      expect(calendar.match(/DTSTAMP:20261210T140000Z/g)).toHaveLength(2);
      for (const site of sites)
        expect(calendar).toContain(`LOCATION:${site.name}`);
      expect(calendar.match(/UID:[^\r\n]+/g)).toHaveLength(2);
      expect(calendar).toContain(`UID:${id}-demo@preludia`);
      for (const line of calendar.split("\r\n")) {
        expect(Buffer.byteLength(line, "utf8")).toBeLessThanOrEqual(75);
      }
    },
  );
});
