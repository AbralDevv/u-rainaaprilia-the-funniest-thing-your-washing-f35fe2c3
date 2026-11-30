import { mkdirSync, writeFileSync } from "node:fs";
const setup: string = "Forty minutes in my drum and your receipt for two candlelit dinners is now lint.";
const punch: string = "Your shirt is spotless, Gary. Your alibi is pulp.";
const line: string = setup + " " + punch;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
