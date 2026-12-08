import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { assertEntryGate } from "./src/gate.ts";
import { renderBtcCall } from "./src/render.ts";
import { BTC_TOMORROW_THESIS } from "./src/thesis.ts";

const call = renderBtcCall(BTC_TOMORROW_THESIS);
assertEntryGate(call);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), call, "utf8");
