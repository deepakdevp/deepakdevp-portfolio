module.exports = {
  "*.{js,jsx,ts,tsx,mjs}": [
    "biome format --write --no-errors-on-unmatched",
    "biome lint --write --no-errors-on-unmatched",
  ],
  "*.{ts,tsx}": () => "tsc --noEmit",
  "*.{css,scss,sass}": ["biome format --write --no-errors-on-unmatched"],
  "*.{json,md,yml,yaml}": ["biome format --write --no-errors-on-unmatched"],
};
