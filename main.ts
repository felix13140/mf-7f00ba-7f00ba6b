import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
const line =
  "Butter two slices of sourdough, fill with cheddar, cook on low heat until gold, then rest.";
writeFileSync("/output/entry.txt", line + "\n");
