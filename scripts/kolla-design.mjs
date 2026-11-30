// Kontroll: används bara klasser som redan fanns i designversionen (5ad16ad)?
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
const BAS = "5ad16ad";
const SIDOR = ["src/app/page.tsx", "src/app/agenter/bokforing/page.tsx", "src/app/sakerhet/page.tsx", "src/app/priser/page.tsx", "src/app/om-oss/page.tsx"];
const gammalSrc = execSync(`git grep -h -e . ${BAS} -- src`, { maxBuffer: 64 * 1024 * 1024 }).toString();
const klasser = (t) => [...t.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\})/g)].flatMap((m) => (m[1] ?? m[2]).split(/\s+/)).filter((k) => k && !k.includes("$"));
const kanda = new Set(klasser(gammalSrc));
let fel = 0;
for (const sida of SIDOR) {
  const ny = readFileSync(sida, "utf8");
  const nya = [...new Set(klasser(ny).filter((k) => !kanda.has(k)))];
  console.log(`\n${sida}\n  rader: ${ny.split("\n").length}  reveal: ${(ny.match(/reveal/g) ?? []).length}`);
  if (nya.length) { fel++; console.log(`  NYA KLASSER: ${nya.join(" ")}`); } else console.log("  OK");
}
console.log(fel ? `\nFEL: ${fel} sida(or) använder ny styling.` : "\nOK: bara designversionens klasser.");
process.exit(fel ? 1 : 0);
