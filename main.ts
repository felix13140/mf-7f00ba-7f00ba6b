import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
const line =
  "Butter two slices of sourdough, fill with cheddar and Gruyere, cook covered on low heat 4 minutes a side until deep gold and stretchy, then rest 1 minute.";
writeFileSync("/output/entry.txt", line + "\n");
