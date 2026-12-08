export interface BtcCallThesis {
  direction: "bearish" | "bullish";
  breakPrice: number;
  closeTarget: number;
  catalystTimeUtc: string;
  catalystEvent: string;
  catalystOutcome: string;
  mechanism: string;
  invalidation: {
    price: number;
    venue: string;
    candle: string;
    side: "above" | "below";
  };
}

export const BTC_TOMORROW_THESIS: BtcCallThesis = {
  direction: "bearish",
  breakPrice: 46020,
  closeTarget: 43650,
  catalystTimeUtc: "19:00 UTC",
  catalystEvent: "FOMC dot plot",
  catalystOutcome: "printing an end-2027 median above 4.6%, one hike more than priced",
  mechanism: "lifting the two-year Treasury yield and forcing Binance's 61%-long top traders to unwind",
  invalidation: {
    price: 48820,
    venue: "Binance BTC/USDT",
    candle: "one-hour",
    side: "above",
  },
};
