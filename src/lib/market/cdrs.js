// CIBC's CDRs (CAD-hedged fractional US shares). CIBC voluntarily delisted every series from Cboe Canada
// and relisted on the TSX, completed December 23 2025 (confirmed against CIBC's own announcements and
// cdr.cibc.com's current directory), so every ticker below is .TO now, not .NE. McDonald's CDR root also
// changed from MCDS to MCD, effective August 4 2026, same CIBC source.
// Injected into /api/search since Yahoo's own search misses these. tvSymbol is exchange-prefixed
// (confirmed against each underlying's real Yahoo exchange, NMS/NYQ), TradingView's widget doesn't
// reliably resolve a bare ticker like "AAPL" with no exchange, that was the bug behind CDR charts
// silently not rendering, it wasn't hitting the fallback UI's error path, the widget just never resolved a symbol.
export const CDRS = [
  { ticker: "AAPL.TO", underlying: "AAPL", tvSymbol: "NASDAQ:AAPL", name: "Apple" },
  { ticker: "ABBV.TO", underlying: "ABBV", tvSymbol: "NYSE:ABBV", name: "AbbVie" },
  { ticker: "AMD.TO", underlying: "AMD", tvSymbol: "NASDAQ:AMD", name: "Advanced Micro Devices" },
  { ticker: "AMZN.TO", underlying: "AMZN", tvSymbol: "NASDAQ:AMZN", name: "Amazon.com" },
  { ticker: "AVGO.TO", underlying: "AVGO", tvSymbol: "NASDAQ:AVGO", name: "Broadcom" },
  { ticker: "BOFA.TO", underlying: "BAC", tvSymbol: "NYSE:BAC", name: "Bank of America" },
  { ticker: "BRK.TO", underlying: "BRK-B", tvSymbol: "NYSE:BRK.B", name: "Berkshire Hathaway" },
  { ticker: "COLA.TO", underlying: "KO", tvSymbol: "NYSE:KO", name: "Coca-Cola" },
  { ticker: "COST.TO", underlying: "COST", tvSymbol: "NASDAQ:COST", name: "Costco" },
  { ticker: "CRM.TO", underlying: "CRM", tvSymbol: "NYSE:CRM", name: "Salesforce" },
  { ticker: "CSCO.TO", underlying: "CSCO", tvSymbol: "NASDAQ:CSCO", name: "Cisco" },
  { ticker: "CVS.TO", underlying: "CVS", tvSymbol: "NYSE:CVS", name: "CVS Health" },
  { ticker: "DIS.TO", underlying: "DIS", tvSymbol: "NYSE:DIS", name: "Walt Disney" },
  { ticker: "GOOG.TO", underlying: "GOOG", tvSymbol: "NASDAQ:GOOG", name: "Alphabet" },
  { ticker: "GS.TO", underlying: "GS", tvSymbol: "NYSE:GS", name: "Goldman Sachs" },
  { ticker: "HD.TO", underlying: "HD", tvSymbol: "NYSE:HD", name: "Home Depot" },
  { ticker: "HON.TO", underlying: "HON", tvSymbol: "NASDAQ:HON", name: "Honeywell" },
  { ticker: "IBM.TO", underlying: "IBM", tvSymbol: "NYSE:IBM", name: "IBM" },
  { ticker: "JPM.TO", underlying: "JPM", tvSymbol: "NYSE:JPM", name: "JPMorgan Chase" },
  { ticker: "MA.TO", underlying: "MA", tvSymbol: "NYSE:MA", name: "Mastercard" },
  { ticker: "MCD.TO", underlying: "MCD", tvSymbol: "NYSE:MCD", name: "McDonald's" },
  { ticker: "META.TO", underlying: "META", tvSymbol: "NASDAQ:META", name: "Meta Platforms" },
  { ticker: "MSFT.TO", underlying: "MSFT", tvSymbol: "NASDAQ:MSFT", name: "Microsoft" },
  { ticker: "MU.TO", underlying: "MU", tvSymbol: "NASDAQ:MU", name: "Micron Technology" },
  { ticker: "NFLX.TO", underlying: "NFLX", tvSymbol: "NASDAQ:NFLX", name: "Netflix" },
  { ticker: "NKE.TO", underlying: "NKE", tvSymbol: "NYSE:NKE", name: "Nike" },
  { ticker: "NVDA.TO", underlying: "NVDA", tvSymbol: "NASDAQ:NVDA", name: "Nvidia" },
  { ticker: "PFE.TO", underlying: "PFE", tvSymbol: "NYSE:PFE", name: "Pfizer" },
  { ticker: "PG.TO", underlying: "PG", tvSymbol: "NYSE:PG", name: "Procter & Gamble" },
  { ticker: "PYPL.TO", underlying: "PYPL", tvSymbol: "NASDAQ:PYPL", name: "PayPal" },
  { ticker: "SBUX.TO", underlying: "SBUX", tvSymbol: "NASDAQ:SBUX", name: "Starbucks" },
  { ticker: "TSLA.TO", underlying: "TSLA", tvSymbol: "NASDAQ:TSLA", name: "Tesla" },
  { ticker: "UNH.TO", underlying: "UNH", tvSymbol: "NYSE:UNH", name: "UnitedHealth" },
  { ticker: "UPS.TO", underlying: "UPS", tvSymbol: "NYSE:UPS", name: "United Parcel Service" },
  { ticker: "VISA.TO", underlying: "V", tvSymbol: "NYSE:V", name: "Visa" },
  { ticker: "VZ.TO", underlying: "VZ", tvSymbol: "NYSE:VZ", name: "Verizon" },
  { ticker: "WDC.TO", underlying: "WDC", tvSymbol: "NASDAQ:WDC", name: "Western Digital" },
  { ticker: "WMT.TO", underlying: "WMT", tvSymbol: "NASDAQ:WMT", name: "Walmart" },
];

// Old Cboe Canada tickers, kept only so the migration below can map a user's already-saved rows
// (watchlist/portfolio/tracked/alerts) onto their new .TO equivalent. Never used for anything live.
export const RETIRED_NE_TO_TO = {
  "AAPL.NE": "AAPL.TO", "ABBV.NE": "ABBV.TO", "AMD.NE": "AMD.TO", "AMZN.NE": "AMZN.TO",
  "AVGO.NE": "AVGO.TO", "BOFA.NE": "BOFA.TO", "BRK.NE": "BRK.TO", "COLA.NE": "COLA.TO", "COST.NE": "COST.TO",
  "CRM.NE": "CRM.TO", "CSCO.NE": "CSCO.TO", "CVS.NE": "CVS.TO", "DIS.NE": "DIS.TO",
  "GOOG.NE": "GOOG.TO", "GS.NE": "GS.TO", "HD.NE": "HD.TO", "HON.NE": "HON.TO",
  "IBM.NE": "IBM.TO", "JPM.NE": "JPM.TO", "MA.NE": "MA.TO", "MCDS.NE": "MCD.TO",
  "META.NE": "META.TO", "MSFT.NE": "MSFT.TO", "MU.NE": "MU.TO", "NFLX.NE": "NFLX.TO", "NKE.NE": "NKE.TO",
  "NVDA.NE": "NVDA.TO", "PFE.NE": "PFE.TO", "PG.NE": "PG.TO", "PYPL.NE": "PYPL.TO",
  "SBUX.NE": "SBUX.TO", "TSLA.NE": "TSLA.TO", "UNH.NE": "UNH.TO", "UPS.NE": "UPS.TO",
  "VISA.NE": "VISA.TO", "VZ.NE": "VZ.TO", "WDC.NE": "WDC.TO", "WMT.NE": "WMT.TO",
};

// Membership, not a ".TO" suffix check: TSX also lists plain Canadian stocks (e.g. SHOP.TO), now that
// CDRs moved off Cboe Canada's unambiguous .NE suffix onto the same .TO exchange, suffix alone can't
// tell a CDR apart from a real Canadian stock anymore.
const _CDR_TICKERS = new Set(CDRS.map((c) => c.ticker));
export function isCdr(ticker) {
  return _CDR_TICKERS.has(ticker.toUpperCase());
}

// Reverse lookup, CDR ticker -> real US ticker, used to chart a CDR via TradingView when Yahoo has too little CDR data to plot.
export function getUnderlyingTicker(cdrTicker) {
  return CDRS.find((c) => c.ticker === cdrTicker.toUpperCase())?.underlying ?? null;
}

// Same lookup but exchange-prefixed, the form TradingView's widget actually needs to resolve reliably.
export function getUnderlyingTvSymbol(cdrTicker) {
  return CDRS.find((c) => c.ticker === cdrTicker.toUpperCase())?.tvSymbol ?? null;
}

// Matches a search query against underlying ticker or company name, so typing "AAPL" or "apple" both find the CDR.
export function findCdrMatches(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return CDRS.filter((c) => c.underlying.toLowerCase() === q || c.name.toLowerCase().includes(q));
}
