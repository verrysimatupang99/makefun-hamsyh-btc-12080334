import type { BtcCallThesis } from "./thesis.ts";

const priceFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const usd = (price: number): string => `$${priceFormat.format(price)}`;

export function renderBtcCall(thesis: BtcCallThesis): string {
  const trigger = thesis.direction === "bullish" ? "a short squeeze" : "a long unwind";
  const invalid = thesis.invalidation;
  return `Tomorrow, 9 Dec, BTC climbs from ${usd(thesis.startPrice)} to a ${usd(thesis.closeTarget)} close at ${thesis.closeTargetLabel}: the ${thesis.catalystTimeUtc} ${thesis.catalystEvent} ${thesis.catalystOutcome} (${thesis.expectationGap}), ${thesis.macroTransmission}; ${thesis.positioningFuel} turn a break of ${usd(thesis.pathLevel)} into ${trigger}. Invalidation: any ${invalid.candle} ${invalid.venue} close ${invalid.side} ${usd(invalid.price)}.`;
}
