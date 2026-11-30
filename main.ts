import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Cutest Dog Picture Showdown — make.fun entry.
// The picture is an AI-generated golden retriever puppy portrait, created
// fresh for this entry. main.ts copies it byte-identically to /output/entry.png.
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");

// The gate requires a whole PNG or JPEG, at most 1 MiB and 1024x1024 px.
const size = statSync(src).size;
if (size > 1048576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(src, "/output/entry.png");
