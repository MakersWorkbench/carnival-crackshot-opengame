// The OpenGame build's leaderboards: one per booth, within OpenGame's limit of 24.
// These booths keep scores only on the player's own scorecard there (the arcade cabinets never had boards).
// scripts/build-release-preview.mjs writes opengame.json from this list, with each game's own scoreMax.
import { GAME_IDS } from "./stats.mjs";
export const OG_UNBOARDED = ["milk", "fish", "axemarks", "luckyducks", "bingo", "dunk"];
export const OG_BOARDS = GAME_IDS.filter(id => !OG_UNBOARDED.includes(id));
export const OG_BOARD_LIMIT = 24;
