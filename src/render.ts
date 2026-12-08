import type { BtcCallThesis } from "./thesis.ts";

const priceFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const usd = (price: number): string => `$${priceFormat.format(price)}`;

export function renderBtcCall(thesis: BtcCallThesis): string {
  const bearish = thesis.direction === "bearish";
  const breakVerb = bearish ? "breaking" : "clearing";
  const breakNoun = bearish ? "support" : "resistance";
  const invalid = thesis.invalidation;
  return `BTC tomorrow: ${thesis.direction}, ${breakVerb} ${usd(thesis.breakPrice)} ${breakNoun} and closing the UTC day at ${usd(thesis.closeTarget)}. The key catalyst is the ${thesis.catalystTimeUtc} ${thesis.catalystEvent} ${thesis.catalystOutcome}, ${thesis.mechanism}; the call is dead on any ${invalid.candle} ${invalid.venue} spot close ${invalid.side} ${usd(invalid.price)}.`;
}
