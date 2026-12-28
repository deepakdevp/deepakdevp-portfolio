// The page background of each theme, used as the browser bar colour.
// Keep in step with `--bg` in styles/globals.scss.
export const themeColors = { light: "#f6f3ec", dark: "#11100e" } as const;

export type Theme = keyof typeof themeColors;
