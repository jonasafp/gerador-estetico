import React, { createContext, useState, useCallback } from "react";
import predefinedThemes from "../data/predefinedThemes";
import { generateTheme as generateProcedural } from "../utils/generateTheme";

export const ThemeContext = createContext();

function safeId() {
  try {
    return crypto.randomUUID();
  } catch {
    return String(Math.floor(Math.random() * 1e9));
  }
}

export const ThemeProvider = ({ children }) => {
  // initial: first predefined theme (clean) as default
  const initial = predefinedThemes.find(t => t.id === "clean") || predefinedThemes[0];

  const [theme, setTheme] = useState({
    ...initial,
    id: safeId(),
    mode: initial.mode || "light",
  });

  const [template, setTemplate] = useState("landing"); // landing | dashboard | ecommerce

  // apply a predefined theme (by id)
  const setPredefinedTheme = useCallback((themeId) => {
    const found = predefinedThemes.find(t => t.id === themeId);
    if (!found) return;
    setTheme(prev => ({ ...found, id: safeId(), mode: prev.mode || found.mode || "light" }));
  }, []);

  // generate fully procedural (unique)
  const generateProceduralTheme = useCallback(() => {
    const generated = generateProcedural(); // returns object with colors, typography...
    setTheme({ ...generated, id: safeId() });
  }, []);

  // toggle light/dark (re-generate tonal adjustments)
  const toggleMode = useCallback(() => {
    const newMode = theme.mode === "dark" ? "light" : "dark";
    // If current theme came from predefined, try to respect palette but adjust tone:
    // We'll call generateProcedural to get an adjusted theme using newMode,
    // but keep palette name if available.
    const procedural = generateProcedural(newMode);
    setTheme(prev => ({ ...procedural, id: safeId(), paletteSource: prev.paletteSource || prev.name }));
  }, [theme, generateProcedural]);

  // export theme as json or css
  const exportTheme = useCallback((format = "json") => {
    if (format === "json") {
      const blob = new Blob([JSON.stringify(theme, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tema_${theme.name || "gerado"}.json`;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }

    // css
    const css = `
:root {
  --color-primary: ${theme.colors.primary};
  --color-secondary: ${theme.colors.secondary};
  --color-accent: ${theme.colors.accent || theme.colors.primary};
  --color-background: ${theme.colors.background};
  --color-text: ${theme.colors.text};
  --font-family: ${theme.typography.fontFamily};
  --radius: ${theme.borderRadius || "8px"};
}
`;
    const blob = new Blob([css], { type: "text/css" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tema_${theme.name || "gerado"}.css`;
    a.click();
    URL.revokeObjectURL(url);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        template,
        setTemplate,
        setPredefinedTheme,
        generateProceduralTheme,
        toggleMode,
        exportTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
