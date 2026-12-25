"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import {
  DEFAULT_MODE,
  DEFAULT_PALETTE,
  THEMES,
  ThemeMode,
  ThemePaletteId,
} from "@/data/themes";

interface ThemeContextValue {
  palette: ThemePaletteId;
  mode: ThemeMode;
  setPalette: (palette: ThemePaletteId) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  palette: DEFAULT_PALETTE,
  mode: DEFAULT_MODE,
  setPalette: () => {},
  setMode: () => {},
  toggleMode: () => {},
});

const STORAGE_PALETTE_KEY = "cbb-theme-palette";
const STORAGE_MODE_KEY = "cbb-theme-mode";
const VALID_PALETTES = new Set(THEMES.map((t) => t.id));

function readStoredPalette(): ThemePaletteId {
  if (typeof window === "undefined") return DEFAULT_PALETTE;
  const saved = window.localStorage.getItem(STORAGE_PALETTE_KEY) as ThemePaletteId | null;
  return saved && VALID_PALETTES.has(saved) ? saved : DEFAULT_PALETTE;
}

function readStoredMode(): ThemeMode {
  if (typeof window === "undefined") return DEFAULT_MODE;
  const saved = window.localStorage.getItem(STORAGE_MODE_KEY);
  return saved === "dark" || saved === "light" ? saved : DEFAULT_MODE;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [palette, setPaletteState] = useState<ThemePaletteId>(DEFAULT_PALETTE);
  const [mode, setModeState] = useState<ThemeMode>(DEFAULT_MODE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const initialPalette = readStoredPalette();
    const initialMode = readStoredMode();
    document.documentElement.setAttribute("data-theme", initialPalette);
    document.documentElement.setAttribute("data-mode", initialMode);
    queueMicrotask(() => {
      setPaletteState(initialPalette);
      setModeState(initialMode);
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.setAttribute("data-theme", palette);
    document.documentElement.setAttribute("data-mode", mode);
    window.localStorage.setItem(STORAGE_PALETTE_KEY, palette);
    window.localStorage.setItem(STORAGE_MODE_KEY, mode);
  }, [palette, mode, hydrated]);

  const setPalette = useCallback((next: ThemePaletteId) => {
    setPaletteState(next);
  }, []);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  return (
    <ThemeContext.Provider
      value={{ palette, mode, setPalette, setMode, toggleMode }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
