import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function TemplateSelector() {
  const { template, setTemplate } = useContext(ThemeContext);

  const templates = [
    { id: "landing", name: "Landing Page" },
    { id: "dashboard", name: "Dashboard" },
    { id: "ecommerce", name: "E-commerce" },
  ];

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold mb-3">Tipo de página</h3>
      <div className="flex flex-col gap-2">
        {templates.map(t => (
          <button
            key={t.id}
            onClick={() => setTemplate(t.id)}
            className={`text-left px-3 py-2 rounded-md transition ${
              template === t.id ? "bg-blue-600 text-white" : "bg-gray-50 hover:bg-gray-100"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}
