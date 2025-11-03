import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function RandomButton() {
  const { generateProceduralTheme } = useContext(ThemeContext);
  return (
    <button
      onClick={generateProceduralTheme}
      className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition"
    >
      🎲 Gerar Tema
    </button>
  );
}
