import Navbar from "./components/Navbar";
import TemplateSelector from "./components/TemplateSelector";
import ThemeSelector from "./components/ThemeSelector";
import PreviewRenderer from "./components/PreviewRenderer";
import RandomButton from "./components/RandomButton";
import ExportPanel from "./components/ExportPanel";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />
      <main className="flex-1 px-6 py-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="md:w-80 space-y-6">
            <TemplateSelector />
            <ThemeSelector />
            <div className="flex gap-3">
              <RandomButton />
              <ExportPanel />
            </div>
          </aside>

          <section className="flex-1">
            <PreviewRenderer />
          </section>
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500">
        © {new Date().getFullYear()} — Gerador de Estéticas Procedural
      </footer>
    </div>
  );
}
