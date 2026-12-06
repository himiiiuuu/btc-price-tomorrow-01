import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin Price Tomorrow: one exact Binance BTC/USDT daily close for
// 00:00 UTC on 7 December 2026, plus one sentence of reasoning.
// The call: a modest bounce holds. BTC flushed to $40,833 on 5 December
// (a -26% week on quantum fears and liquidations, with two days of heavy
// spot ETF outflows), then held above $42,900 twice on 6 December and
// pushed to $44,587 intraday while the selling slowed. A close near
// $44,250 means the bounce sticks without pretending the downtrend is over.
const entry =
  "Bitcoin closes at $44,250 on 7 December 2026. " +
  "The flush to $40,833 on 5 December washed out leveraged longs, and buyers " +
  "have defended that low twice while ETF outflows slowed, so the bounce holds into the close.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
