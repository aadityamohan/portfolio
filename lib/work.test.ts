// Run: npm test
import assert from "node:assert/strict";
import { barcode, evidence, keypad, ringUp, splitBill } from "./work.ts";

for (const key of Object.values(keypad).flat())
  assert(evidence.some((e) => e.uses.includes(key)), `${key} is on the keypad with no work behind it`);

for (const total of [0, 1, 100, 1201]) for (let n = 1; n <= 8; n++)
  assert.equal(splitBill(total, n).reduce((a, b) => a + b, 0), total);

assert.deepEqual(ringUp([]), []);
assert.equal(ringUp(["Fastify", "Prisma", "React"])[0].name, "Kredsure");
assert.equal(barcode("A").width, 15 * 3 + 2);
console.log("ok");
