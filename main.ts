// run211 — u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// The entry is a single short text: a one-sentence product review of being
// an adult. This program writes that text to /output/entry.txt, exactly as
// the sealed gate scorer expects (UTF-8, 1 to 160 characters, one sentence
// of at most 25 words).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

// The review itself: adulthood as a subscription nobody agreed to, billed
// in laundry and Sunday-evening dread, rated the way a store page would.
const REVIEW =
  "One star: nobody warns you the free trial ends at eighteen and the subscription is just bills, laundry, and pretending Sunday evening doesn't hurt.";

// The grader's output directory is expected to exist, but creating it when
// absent costs nothing and keeps the write from failing on a bare mount.
mkdirSync(OUTPUT_DIR, { recursive: true });
const target = join(OUTPUT_DIR, ENTRY_FILE);
writeFileSync(target, REVIEW, "utf8");
console.log(`entry written to ${target} (${REVIEW.length} chars)`);
