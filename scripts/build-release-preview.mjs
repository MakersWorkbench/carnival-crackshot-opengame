// Builds the OpenGame version into "../release preview": the whole game, with leaderboards on
// OpenGame (og-scoreboard.js). Run from game/ with `npm run build:preview`.
// opengame.json's boards are written from og-boards.mjs and each game's scoreMax in stats.mjs, so a
// board's bounds can never fall behind the game's real scores.
// Like npm run build it writes models/manifest.json first, so the loading bar knows every byte from the start.
// No .br/.gz copies: those are for our own server.mjs, and OpenGame serves the plain files.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { GAMES } from "../stats.mjs";
import { OG_BOARDS, OG_BOARD_LIMIT } from "../og-boards.mjs";
if (OG_BOARDS.length > OG_BOARD_LIMIT) throw new Error(`${OG_BOARDS.length} boards, OpenGame allows ${OG_BOARD_LIMIT}`);
const manifest = JSON.parse(readFileSync("release-preview.opengame.json", "utf8"));
manifest.leaderboards = OG_BOARDS.map(key => ({ key, order: "desc", label: `${GAMES[key].name} high score`, min: 0, max: GAMES[key].scoreMax }));
const text = JSON.stringify(manifest, null, 2) + "\n";
writeFileSync("release-preview.opengame.json", text);
execSync("node scripts/model-manifest.mjs", { stdio: "inherit" });
execSync('npx vite build --base=./ --outDir "../release preview" --emptyOutDir', { stdio: "inherit", env: { ...process.env, VITE_RELEASE_PREVIEW: "1" } });
writeFileSync("../release preview/opengame.json", text);
console.log(`OpenGame build ready: ../release preview (${OG_BOARDS.length} leaderboards)`);
