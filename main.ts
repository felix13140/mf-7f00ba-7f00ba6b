import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Butter two slices of sourdough, fill with cheddar and Gruyere, cook covered on low heat 4 minutes a side until deep gold and stretchy, then rest 1 minute.\\n");
