import { describe, expect, it } from "vitest";
import { getShopStatus } from "@/lib/shop-hours";

describe("Shop status in Pacific time", () => {
  it("is open from 9 AM until the final hour", () => {
    expect(getShopStatus(new Date("2026-12-21T09:00:00-08:00"))).toBe("open");
    expect(getShopStatus(new Date("2026-12-21T17:29:59-08:00"))).toBe("open");
  });
  it("is closing soon during the hour before 6:30 PM", () => {
    expect(getShopStatus(new Date("2026-12-21T17:30:00-08:00"))).toBe("closing-soon");
    expect(getShopStatus(new Date("2026-12-21T18:29:59-08:00"))).toBe("closing-soon");
  });
  it("is closed before 9 AM and at or after 6:30 PM", () => {
    for (const time of ["00:00:00", "08:59:59", "18:30:00", "23:59:59"]) {
      expect(getShopStatus(new Date(`2026-12-21T${time}-08:00`))).toBe("closed");
    }
  });
  it("uses the same hours on weekends and during daylight saving time", () => {
    expect(getShopStatus(new Date("2026-07-19T16:00:00Z"))).toBe("open");
    expect(getShopStatus(new Date("2026-07-20T00:30:00Z"))).toBe("closing-soon");
    expect(getShopStatus(new Date("2026-07-20T01:30:00Z"))).toBe("closed");
  });
});
