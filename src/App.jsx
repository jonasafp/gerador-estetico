import Navbar from "./components/Navbar";
import TemplateSelector from "./components/TemplateSelector";
import ThemeSelector from "./components/ThemeSelector";
import RandomButton from "./components/RandomButton";
import ExportPanel from "./components/ExportPanel";
import PreviewRenderer from "./components/PreviewRenderer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />

      {/* Área principal */}
      <main className="flex flex-1 flex-col md:flex-row max-w-7xl mx-auto w-full p-6 gap-8">
        {/* Painel lateral esquerdo (configurações) */}
        <aside className="md:w-1/3 lg:w-1/4 bg-white rounded-xl shadow-sm p-5 flex flex-col gap-6">
          <TemplateSelector />
          <ThemeSelector />
          <div className="flex gap-3 mt-auto">
            <RandomButton />
            <ExportPanel />
          </div>
        </aside>

        {/* Área de preview à direita */}
        <section className="flex-1 bg-white rounded-xl shadow-md p-6 overflow-auto">
          <PreviewRenderer />
        </section>
      </main>

      <footer className="text-center py-6 text-gray-500">
        © {new Date().getFullYear()} — Gerador de Estéticas Procedural
      </footer>
    </div>
  );
}
