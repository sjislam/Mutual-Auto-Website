export type ShopStatus = "open" | "closing-soon" | "closed";

const SHOP_TIME_ZONE = "America/Los_Angeles";
const OPENS_AT = 9 * 60;
const CLOSES_AT = 18 * 60 + 30;
const CLOSING_SOON_WINDOW = 60;

export const shopHours = { days: "Monday – Sunday", hours: "9:00 AM – 6:30 PM" };

export const shopStatusLabels: Record<ShopStatus, string> = {
  open: "We are open!",
  "closing-soon": "We are closing soon",
  closed: "We are currently closed",
};

export function getShopStatus(now: Date): ShopStatus {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SHOP_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const read = (type: "hour" | "minute") =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  const minutes = read("hour") * 60 + read("minute");

  if (minutes < OPENS_AT || minutes >= CLOSES_AT) return "closed";
  if (minutes >= CLOSES_AT - CLOSING_SOON_WINDOW) return "closing-soon";
  return "open";
}
