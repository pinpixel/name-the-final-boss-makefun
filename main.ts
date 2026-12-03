import { mkdirSync, writeFileSync } from "node:fs";

// One short name for a video game's final boss: epic, memorable,
// and quietly terrifying because it is personal.
const line = "DEADLINE, First of His Name, Who Has Come to Collect";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
