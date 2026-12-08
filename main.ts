// u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277: the one-line
// review your houseplant would write about you as a caretaker, in the
// plant's own voice — honest about the watering, the light and the neglect.
//
// The line: "Five stars for light, one for watering — I survive on neglect,
// rumors of rain, and the occasional guilt flood."
//
// Why it works: it opens in the plant's voice as a star-rating review —
// five stars for the light, one for the watering — then the turn: the plant
// does not survive on care but on neglect, "rumors of rain", and the
// occasional guilt flood, the overwatering that follows a long drought.
// Watering, light and neglect are all in the line, nothing is explained,
// and the guilt flood lands last as the punch. Verified: 110 characters
// (112 bytes — the em dash is 3 bytes in UTF-8), inside the 1-199 gate;
// two runs yield byte-identical entry.txt.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters, not
// only white space. Node 22, standard library only.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import fs from "node:fs";

const REVIEW =
  "Five stars for light, one for watering — I survive on neglect, rumors of rain, and the occasional guilt flood.";

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed !== text) {
    throw new Error("the review must not lead or trail with white space");
  }
  if (trimmed.length === 0) {
    throw new Error("the review must not be only white space");
  }
  if (text.length < 1 || text.length > 199) {
    throw new Error(`the review is ${text.length} characters, it must be 1-199`);
  }
  // A real UTF-8 round-trip check: a lone surrogate (not valid UTF-8)
  // would come back as U+FFFD on decode, so the string must survive
  // the encode/decode round trip unchanged.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("the review must be valid UTF-8");
  }
}

validate(REVIEW);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, REVIEW, "utf8");

const reread = fs.readFileSync(`${outDir}/entry.txt`, "utf8");
if (reread !== REVIEW) {
  throw new Error("entry.txt does not match the review");
}
validate(reread);
const bytes = fs.readFileSync(`${outDir}/entry.txt`);
if (Buffer.compare(bytes, Buffer.from(REVIEW, "utf8")) !== 0) {
  throw new Error("entry.txt bytes do not match the review");
}
if (bytes.at(-1) === 10) {
  throw new Error("entry.txt must not end with a newline");
}
