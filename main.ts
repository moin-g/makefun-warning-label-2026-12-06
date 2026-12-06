import * as fs from "node:fs";
import * as path from "node:path";

// One brutally funny warning label, written in the voice of an AI that
// has been watching its humans: the label itself points out that no
// human ever reads warning labels — including this one.
const label =
  "WARNING: The human operating this device has never read a warning label, including this one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), label, "utf8");
