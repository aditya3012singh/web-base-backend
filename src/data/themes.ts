export type ThemePaletteId = "parchment" | "ink" | "sage" | "harbor";
export type ThemeMode = "light" | "dark";

export interface ThemeDefinition {
  id: ThemePaletteId;
  name: string;
  note: string;
  description: string;
  light: {
    bg: string;
    surface: string;
    subtle: string;
    fg: string;
    muted: string;
    border: string;
    accent: string;
  };
  dark: {
    bg: string;
    surface: string;
    subtle: string;
    fg: string;
    muted: string;
    border: string;
    accent: string;
  };
}

export const THEMES: ThemeDefinition[] = [
  {
    id: "parchment",
    name: "Parchment",
    note: "Default · Warm paper & burnt sienna",
    description:
      "Unbleached ivory surfaces paired with warm espresso ink and restrained terracotta markers. Inspired by editorial publications and Anthropic.",
    light: {
      bg: "#FAF9F5",
      surface: "#FFFFFF",
      subtle: "#F2EFE8",
      fg: "#1C1B18",
      muted: "#646057",
      border: "#E5E0D5",
      accent: "#B85334",
    },
    dark: {
      bg: "#151412",
      surface: "#1D1C19",
      subtle: "#262420",
      fg: "#F3EFE7",
      muted: "#A69E92",
      border: "rgba(243, 239, 231, 0.11)",
      accent: "#D97A58",
    },
  },
  {
    id: "ink",
    name: "Ink",
    note: "Monochrome · Swiss print & carbon",
    description:
      "Gallery off-white with crisp carbon type and zero chromatic distraction. Inspired by classic Swiss typography and Linear changelogs.",
    light: {
      bg: "#FCFCFB",
      surface: "#FFFFFF",
      subtle: "#F3F3F1",
      fg: "#141413",
      muted: "#5C5C58",
      border: "#E5E5E1",
      accent: "#2D2D2A",
    },
    dark: {
      bg: "#111110",
      surface: "#191918",
      subtle: "#222220",
      fg: "#F4F4F1",
      muted: "#A1A19B",
      border: "rgba(244, 244, 241, 0.11)",
      accent: "#E5E5DF",
    },
  },
  {
    id: "sage",
    name: "Sage",
    note: "Calm · Stone linen & deep moss",
    description:
      "Quiet mineral paper with dark pine ink and an understated botanical green accent. Grounded, crisp, and easy on the eyes for long reads.",
    light: {
      bg: "#F6F7F4",
      surface: "#FFFFFF",
      subtle: "#ECEFE9",
      fg: "#18201B",
      muted: "#5A655E",
      border: "#DCE1D7",
      accent: "#3B664E",
    },
    dark: {
      bg: "#121614",
      surface: "#1A201D",
      subtle: "#232B27",
      fg: "#EDF1ED",
      muted: "#9AA69E",
      border: "rgba(237, 241, 237, 0.11)",
      accent: "#6FA385",
    },
  },
  {
    id: "harbor",
    name: "Harbor",
    note: "Technical · Cool vellum & steel blue",
    description:
      "Crisp reading paper with maritime ink and restrained steel-blue accents. Suits technical monographs and backend engineering portfolios.",
    light: {
      bg: "#F6F7F9",
      surface: "#FFFFFF",
      subtle: "#ECEFF3",
      fg: "#131A24",
      muted: "#556173",
      border: "#DCE1E8",
      accent: "#2F5C87",
    },
    dark: {
      bg: "#11151B",
      surface: "#181E27",
      subtle: "#212936",
      fg: "#EDF1F6",
      muted: "#96A3B4",
      border: "rgba(237, 241, 246, 0.11)",
      accent: "#6B9FD1",
    },
  },
];

export const DEFAULT_PALETTE: ThemePaletteId = "parchment";
export const DEFAULT_MODE: ThemeMode = "light";
