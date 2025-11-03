import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import predefinedThemes from "../data/predefinedThemes";

export default function ThemeSelector() {
  const { setPredefinedTheme, generateProceduralTheme } = useContext(ThemeContext);

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold mb-3">Temas</h3>

      <div className="grid grid-cols-2 gap-3">
        {predefinedThemes.map(t => (
          <button
            key={t.id}
            onClick={() => setPredefinedTheme(t.id)}
            className="rounded-md p-3 text-sm text-left transition border"
            style={{
              background: t.colors.background,
              color: t.colors.text,
              borderColor: t.colors.primary + "33"
            }}
          >
            <div className="font-semibold">{t.name}</div>
            <div className="text-xs opacity-80">{t.mode === "dark" ? "Dark" : "Light"}</div>
          </button>
        ))}
      </div>

      <div className="mt-3">
        <button
          onClick={generateProceduralTheme}
          className="w-full px-4 py-2 rounded-md bg-purple-600 text-white hover:bg-purple-700 transition"
        >
          🎲 Surpreenda-me
        </button>
      </div>
    </div>
  );
}
