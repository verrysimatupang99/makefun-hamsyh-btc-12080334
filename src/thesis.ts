import { BTC_RESEARCH_SNAPSHOT } from "./marketSnapshot.ts";

export interface BtcCallThesis {
  direction: "bearish" | "bullish";
  startPrice: number;
  closeTarget: number;
  closeTargetLabel: string;
  pathLevel: number;
  catalystTimeUtc: string;
  catalystEvent: string;
  catalystOutcome: string;
  expectationGap: string;
  macroTransmission: string;
  positioningFuel: string;
  invalidation: {
    price: number;
    venue: string;
    candle: string;
    side: "above" | "below";
  };
}

export const BTC_TOMORROW_THESIS: BtcCallThesis = {
  direction: "bullish",
  startPrice: BTC_RESEARCH_SNAPSHOT.spotReference,
  closeTarget: BTC_RESEARCH_SNAPSHOT.closeTarget,
  closeTargetLabel: BTC_RESEARCH_SNAPSHOT.closeTargetLabel,
  pathLevel: BTC_RESEARCH_SNAPSHOT.breakoutLevel,
  catalystTimeUtc: BTC_RESEARCH_SNAPSHOT.event.timeUtc,
  catalystEvent: BTC_RESEARCH_SNAPSHOT.event.name,
  catalystOutcome: `prints a ${BTC_RESEARCH_SNAPSHOT.event.medianDotPercent} 2027 median`,
  expectationGap: "one 2027 hike, not the two priced",
  macroTransmission: "cutting real yields",
  positioningFuel: `Monday's $${BTC_RESEARCH_SNAPSHOT.etfInflowUsdMillions}M ETF inflow and negative perp funding`,
  invalidation: {
    price: BTC_RESEARCH_SNAPSHOT.invalidationLevel,
    venue: "Binance",
    candle: "one-hour",
    side: "below",
  },
};
