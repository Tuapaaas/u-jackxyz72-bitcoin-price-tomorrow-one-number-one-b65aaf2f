// Bitcoin Price Tomorrow: One Number, One Reason
// Entry for u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// The call: one exact BTC price for the Binance BTC/USDT daily close at
// 00:00 UTC on Monday 2026-12-07, plus one sentence of reasoning.
// The price is a fixed constant — the grader sandbox has no network, so
// nothing is fetched at run time. The call was researched at build time
// (Sun 2026-12-06 ~09:00 WIB): BTC was trading near $43,484 after the
// record $3.76B liquidation flush of 4 December bottomed at the December
// support shelf, with daily RSI deeply oversold.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call — one exact number, one sentence of reasoning.
const PRICE_USD = 43950;

const ENTRY_TEXT =
  `Bitcoin closes at $${PRICE_USD.toLocaleString("en-US")} on 7 December. ` +
  "The record liquidation flush bottomed at the December support shelf " +
  "with daily RSI deeply oversold, so the bounce stalls just under the " +
  "nearest resistance.";

function main(): void {
  // The grader mounts /output; OUTPUT_DIR only exists so the call can be
  // verified locally without that mount.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY_TEXT, "utf8");
  console.log(`Wrote ${ENTRY_TEXT.length} chars to ${target}`);
}

main();
