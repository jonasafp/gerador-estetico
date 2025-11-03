import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ExportPanel() {
  const { exportTheme } = useContext(ThemeContext);

  return (
    <div className="flex gap-2">
      <button
        onClick={() => exportTheme("json")}
        className="px-3 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700"
      >
        💾 JSON
      </button>
      <button
        onClick={() => exportTheme("css")}
        className="px-3 py-2 rounded bg-sky-600 text-white hover:bg-sky-700"
      >
        🎨 CSS
      </button>
    </div>
  );
}
