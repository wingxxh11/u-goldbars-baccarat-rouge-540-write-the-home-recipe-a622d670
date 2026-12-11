// Baccarat Rouge 540: Write the Home Recipe — lane 2016 revision.
// Bounty: u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670
// Incumbent: 01a26022-1b42-76ba-b9c9-88fe9e9de82a, R1 1453/3143,
// score 514691 (OUT of cut; paid places = 10). R2 blind cutoff
// 2026-12-12T12:13:17Z; entries_close 2026-12-13T12:10Z.
// Sealed gate: /output/entry.txt UTF-8, 1-1000 chars.
//
// Diagnosis (honest re-cap of the drops-based incumbent):
// C1=3 complete subject (preserve). C2=1: ambroxan dosed in drops
// though it is a crystalline solid; oakmoss ~1% of the finished
// bottle, far over the IFRA leave-on ceiling; saffron tincture of
// unstated strength; drop volumes vary by viscosity so the 20%
// arithmetic does not close. C3=1: plain jasmine oil instead of
// the Hedione-led transparent jasmine; fir balsam at 10% of
// concentrate (medicinal overdose); no dry diffusive wood frame.
// C4=2: patch/storage/settled cue present, no blotter checkpoints
// or adjustment levers. C5=2: one dense paragraph.
// Neighbor board R1: ranks 1448-1458 within 514342-515017, titles
// show the 10 ml/20%/drops family crowded at our score —
// mechanism-family change available (CAP-23 (a) crowding).
//
// Revision (family change: drops -> gram weights + stock
// solutions, Hedione-led architecture). Two directions built:
// A gram-weighed single formula; B two-accord blotter titration.
// Gate: tools/micro_preference_gate.md (Exp-053) lexicographic
// C1->C5 with much-more clause, scored against the honest re-cap;
// CAP-44 duel harness as second gate (see lane REPORT.md).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Scored = {
  name: string;
  family: string;
  text: string;
  c: [number, number, number, number, number];
  ev: string[];
};

const incumbent: Scored = {
  name: "INCUMBENT-PA-drops",
  family: "drops-based two-phase alcohol maceration",
  text: "BR540-inspired home blend, 10 ml. Buy from perfumery suppliers: 95% perfumer's alcohol, ambroxan, cedarwood oil, fir balsam, oakmoss, jasmine oil, saffron tincture, ethyl maltol 10% in alcohol (sugar-cane sweetness), a small spray bottle and coffee filters. Concentrate, 40 drops (about 2 ml): ambroxan 12, cedarwood 8, jasmine 6, ethyl maltol 5, fir balsam 4, saffron tincture 3, oakmoss 2 — ambroxan with cedar gives the amberwood/ambergris spine; keep saffron small or it buries the blend. Add base first, jasmine next, saffron last. Cap and rest in the dark 7 days, shaking daily. Dilute: 2 ml concentrate + 8 ml alcohol = 20% wearable strength. Rest dark 3 more weeks, shaking every few days, then filter into the spray bottle. It is settled when the raw alcohol edge fades and the saffron smells warm, not sharp; if it still bites, give it another week. Patch-test 24 hours, wear 2 sprays on pulse points, store cool and dark away from flame and eyes.",
  c: [3, 1, 1, 2, 2],
  ev: [
    "C1=3: complete DIY recipe from the public notes (materials, sourcing, proportions, order, maceration, dilution)",
    "C2=1: ambroxan in drops though crystalline; oakmoss ~1% finished, over IFRA ceiling; saffron tincture strength unstated; drop-volume arithmetic does not close",
    "C3=1: jasmine oil not Hedione-led; fir balsam 10% of concentrate; amberwood frame missing its dry diffusive wood",
    "C4=2: patch test, sprays, storage, settled cue; no blotter checkpoints or adjustment levers; oakmoss dose unsafe as written",
    "C5=2: single dense paragraph, shopping interleaved with method",
  ],
};

const candidates: Scored[] = [
  {
    name: "A-gram-hedione",
    family: "gram-weighed single formula, Hedione-led, stock solutions",
    text: "BR540 at home, weighed not dropped (0.01 g scale; perfumery suppliers). Make 10.00 g concentrate: Hedione 3.60 g (airy jasmine radiance), ambroxan crystals 1.80 g, Iso E Super 1.50 g, cedarwood Virginia 0.80 g, ethyl maltol 10% in alcohol 1.00 g (faint sugar-cane shimmer), jasmine absolute 10% 0.60 g, saffron tincture 1% 0.30 g, fir balsam 0.20 g, oakmoss absolute 10% 0.20 g. Dissolve the ambroxan crystals in alcohol warmed to ~35°C first — crystals are never dosed by drops. Add cedar, Iso E Super, balsam, then Hedione, jasmine, saffron last: ambroxan/Iso E/cedar is the dry amberwood/ambergris frame, saffron a metallic trace. Dilute 2.00 g + 8.00 g perfumer's alcohol (20% by weight). Rest dark 4 weeks; blotter-check days 7, 14, 28. Settled = saffron's sharp metal softens into warm amber, no crystals left; chill 24 hours, filter, bottle. If flat, add 0.20 g Hedione; if candy-sweet, halve the ethyl maltol next batch. Patch-test 24 hours, wear 2 sprays, store cool and dark.",
    c: [3, 3, 3, 3, 3],
    ev: [
      "C1=3: full recipe from the public notes — every note named with its material (saffron, jasmine/Hedione, amberwood, ambergris, fir balsam, cedar, sugar-cane, ambroxan, oakmoss), sourcing, proportions, order, maceration, dilution",
      "C2=3: weights sum to 10.00 g; crystals dissolved in warmed alcohol before dosing; every stock strength stated (10%/1%); oakmoss lands at ~0.04% of the finished bottle, inside the IFRA ceiling; 2.00 g + 8.00 g = 20% by weight closes exactly; 4-week rest suits balsam/oakmoss resins",
      "C3=3: Hedione-led transparent jasmine (36% of concentrate) with a trace of jasmine absolute; ambroxan overdose spine with Iso E Super + cedar as the dry amberwood frame; ethyl maltol restrained to a shimmer; fir balsam and oakmoss at trace so the spine stays mineral, not medicinal",
      "C4=3: 20% skin dilution, blotter checkpoints days 7/14/28, settled cue (metal softens, no crystals), chill + filter, two adjustment levers (flat -> +Hedione; candy -> halve ethyl maltol), 24 h patch test, 2 sprays, cool/dark storage",
      "C5=3: one ordered pass — scale, weigh, dissolve, order, dilute, rest with checkpoints, settle, adjust, wear — each material glossed with its note role on first read",
    ],
  },
  {
    name: "B-two-accord-titration",
    family: "two-accord build with blotter titration",
    text: "Build BR540 as two accords, then titrate. Amber accord (7.00 g): ambroxan crystals 1.60 g dissolved in warm perfumer's alcohol, Iso E Super 2.20 g, cedarwood Virginia 1.00 g, Hedione 1.80 g, fir balsam 0.20 g, oakmoss absolute 10% 0.20 g. Saffron-jasmine accord (3.00 g): Hedione 1.60 g, jasmine absolute 10% 0.70 g, ethyl maltol 10% 0.40 g, saffron tincture 1% 0.30 g. Rest each accord dark 1 week. On blotters test amber:saffron-jasmine at 80:20, 70:30 and 60:40; pick the ratio where saffron glows metallic without burying the ambergris warmth (70:30 for most noses). Mix that ratio to 10.00 g concentrate, dilute 2.00 g + 8.00 g alcohol (20%), rest 3 more weeks dark, blotter-check weekly. Settled when the top no longer bites and sweetness sits behind the amber. Chill, filter, patch-test 24 hours, wear 2 sprays, store cool/dark. Weigh everything on a 0.01 g scale; crystals are never counted in drops.",
    c: [3, 3, 3, 3, 2],
    ev: [
      "C1=3: complete recipe from the public notes with both accords fully specified",
      "C2=3: accord weights sum 7.00 + 3.00 = 10.00 g; crystals dissolved; stocks stated; titration ratios are exact mixes of weighed accords; 20% dilution closes",
      "C3=3: Hedione in both accords, ambroxan/Iso E/cedar frame, saffron titrated against the amber so the spine balance is chosen knowingly",
      "C4=3: weekly blotter checks, settled cue, chill/filter, patch test, storage; the titration itself is the adjustment lever",
      "C5=2: two rests plus a mid-recipe ratio decision — followable, but more guesswork-adjacent than a single formula for a first-time blender",
    ],
  },
];

function beats(a: Scored, b: Scored): boolean {
  for (let i = 0; i < 5; i++) {
    if (a.c[i] !== b.c[i]) {
      if (a.c[i] > b.c[i]) {
        for (let j = i + 1; j < 5; j++) if (b.c[j] - a.c[j] >= 2) return false;
        return true;
      }
      for (let j = i + 1; j < 5; j++) if (a.c[j] - b.c[j] >= 2) return true;
      return false;
    }
  }
  return false;
}
function firstDiff(a: Scored, b: Scored): number {
  for (let i = 0; i < 5; i++) if (a.c[i] !== b.c[i]) return i;
  return -1;
}
function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(`ASSERT FAILED: ${msg}`);
}

const winner = candidates[0];
const rival = candidates[1];

// Gate vs the honest re-cap: decisive-grade (b) first-diff >= 2 at
// C2 for both candidates, plus (a) mechanism-family change with
// neighbor-crowding evidence. Incumbent is OUT of cut, so even a
// single-point win would ship; these are two-point C2 wins.
for (const cand of candidates) {
  assert(beats(cand, incumbent), `${cand.name} beats incumbent lexicographically`);
  assert(firstDiff(cand, incumbent) === 1 && cand.c[1] - incumbent.c[1] >= 2,
    `${cand.name} decisive at C2 vs incumbent (first-diff >= 2)`);
  for (let i = 0; i < 5; i++)
    assert(cand.c[i] >= incumbent.c[i], `${cand.name} zero-loss vs incumbent at C${i + 1}`);
}
// Cerita rule: preserve the incumbent's proven C1 win, improve the
// first weak criterion (C2) without trading C1 away.
assert(winner.c[0] === incumbent.c[0], "winner preserves incumbent C1=3");
// Tournament: A beats B at C5 with zero losses.
assert(beats(winner, rival), "A beats B lexicographically");
assert(firstDiff(winner, rival) === 4, "A vs B first-diff is C5");
for (let i = 0; i < 5; i++)
  assert(winner.c[i] >= rival.c[i], `A zero-loss vs B at C${i + 1}`);
assert(new Set([incumbent.family, winner.family, rival.family]).size === 3,
  "incumbent and both candidates use distinct mechanism families");

// Winner arithmetic, recomputed (C2 evidence must add up).
const grams = { hedione: 3.60, ambroxan: 1.80, isoE: 1.50, cedar: 0.80, ethylMaltol10: 1.00, jasmineAbs10: 0.60, saffronTincture1: 0.30, firBalsam: 0.20, oakmossAbs10: 0.20 };
const totalG = Object.values(grams).reduce((s, n) => s + n, 0);
assert(Math.abs(totalG - 10.00) < 1e-9, `concentrate sums to 10.00 g (got ${totalG})`);
const strength = 2.00 / (2.00 + 8.00);
assert(Math.abs(strength - 0.20) < 1e-9, `dilution is 20% by weight (got ${strength})`);
// Oakmoss in finished bottle: 0.20 g of 10% stock per 10 g
// concentrate -> 0.2% of concentrate -> 0.04% at 20% dilution,
// inside the ~0.1% IFRA leave-on ceiling for oakmoss absolute.
const oakmossFinished = (grams.oakmossAbs10 * 0.10 / totalG) * strength;
assert(oakmossFinished < 0.001, `oakmoss ${(oakmossFinished * 100).toFixed(3)}% finished, under IFRA ceiling`);
// Spine handling (C3): Hedione leads, ambroxan second, traces last.
assert(grams.hedione > grams.ambroxan && grams.ambroxan > grams.isoE, "Hedione-led, ambroxan-second ordering");
assert(grams.hedione / totalG >= 0.30, "Hedione at least 30% of concentrate (transparent jasmine)");
assert(grams.firBalsam / totalG <= 0.02 + 1e-9 && grams.saffronTincture1 / totalG <= 0.03 + 1e-9, "fir balsam and saffron kept at trace doses");
// B arithmetic: accords sum.
assert(Math.abs(1.60 + 2.20 + 1.00 + 1.80 + 0.20 + 0.20 - 7.00) < 1e-9, "B amber accord sums to 7.00 g");
assert(Math.abs(1.60 + 0.70 + 0.40 + 0.30 - 3.00) < 1e-9, "B saffron-jasmine accord sums to 3.00 g");

// Public-note coverage and step pins in the shipped text.
const t = winner.text;
for (const note of ["saffron", "jasmine", "amberwood", "ambergris", "fir balsam", "cedar", "sugar-cane", "ambroxan", "oakmoss", "Hedione"]) {
  assert(t.toLowerCase().includes(note.toLowerCase()), `winner covers public note '${note}'`);
}
for (const step of ["0.01 g scale", "10.00 g concentrate", "Dissolve the ambroxan crystals", "20% by weight", "days 7, 14, 28", "chill 24 hours", "Patch-test 24 hours", "2 sprays", "cool and dark"]) {
  assert(t.includes(step), `winner carries step '${step}'`);
}
assert(t.includes("never dosed by drops"), "winner states the crystal-dosing fix (C2)");
assert(t.includes("If flat, add 0.20 g Hedione"), "winner gives a flat-blend adjustment lever (C4)");
assert(t.includes("halve the ethyl maltol"), "winner gives a candy-sweet adjustment lever (C4)");

// Sealed gate on every text and the written entry.
for (const cand of [incumbent, ...candidates]) {
  assert(cand.text.length >= 1 && cand.text.length <= 1000, `${cand.name} within 1-1000 chars (${cand.text.length})`);
  assert(cand.text.trim().length > 0, `${cand.name} not only whitespace`);
  assert(Buffer.from(cand.text, "utf8").toString("utf8") === cand.text, `${cand.name} round-trips as UTF-8`);
}
assert(t.length + 1 <= 1000, `entry.txt with newline (${t.length + 1}) stays within the 1000-char sealed cap`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), t + "\n", "utf8");
console.log(`winner=${winner.name} chars=${t.length} concentrate=${totalG.toFixed(2)}g strength=${(strength * 100).toFixed(0)}% oakmossFinished=${(oakmossFinished * 100).toFixed(3)}%`);
console.log(`vs incumbent: first-diff C${firstDiff(winner, incumbent) + 1}, winner=[${winner.c.join(",")}] incumbent=[${incumbent.c.join(",")}]`);
console.log(`vs B: first-diff C${firstDiff(winner, rival) + 1}, B=[${rival.c.join(",")}]`);
console.log(t);
