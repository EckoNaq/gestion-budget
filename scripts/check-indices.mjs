/* node scripts/check-indices.mjs : aucun saut impossible dans indices.js, et les règles qui
   l'empêchent tiennent. Sans réseau ni dépendance. Sort en 1 au moindre échec. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { adjustSplits, mergeMonths, findJump } from "./serie-indices.mjs";

/* La série nasdaq telle qu'elle a été publiée : division 60 pour 1 le 23 novembre 2026. */
const broken = { "2026-08": 289.55, "2026-09": 308.85, "2026-10": 292.45, "2026-11": 4.7445 };
const fixed = { "2026-08": 4.8258, "2026-09": 5.1475, "2026-10": 4.8742, "2026-11": 4.7445 };
const split = [{ month: "2026-11", ratio: 60 }];
assert.ok(findJump(broken), "l'ancienne série doit être refusée");
assert.deepEqual(adjustSplits(broken, split), fixed);
assert.deepEqual(adjustSplits(fixed, split), fixed, "un historique déjà réajusté ne se divise pas deux fois");
assert.deepEqual(adjustSplits({ ...broken, "2026-10": 4.8742 }, split), fixed, "rupture un mois avant la division");
assert.deepEqual(adjustSplits({ "2026-09": 308.85, "2026-10": 292.45 }, split), { "2026-09": 308.85, "2026-10": 292.45 }, "division du mois en cours, rien de réajusté");
assert.deepEqual(adjustSplits({ "2026-09": 308.85, "2026-10": 4.8742 }, split), { "2026-09": 5.1475, "2026-10": 4.8742 }, "division du mois en cours, dernier mois réajusté");
assert.deepEqual(mergeMonths({ "2026-09": 300, "2026-10": 240 }, { "2026-10": 4, "2026-11": 5 }), { "2026-09": 5, "2026-10": 4, "2026-11": 5 }, "un mois que la source ne sert plus suit l'échelle");

const { window } = { window: {} };
new Function("window", readFileSync(new URL("../indices.js", import.meta.url), "utf8"))(window);
const series = Object.entries(window.INDICES.series);
assert.equal(series.length, 5);
for (const [id, s] of series) assert.equal(findJump(s.months), null, id);
console.log("indices.js : " + series.length + " séries, aucun saut impossible");
