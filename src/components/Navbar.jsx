export default function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-gradient-to-tr from-pink-500 to-yellow-400 flex items-center justify-center text-white font-bold">GE</div>
          <div>
            <h1 className="text-lg font-semibold">Gerador de Estéticas</h1>
            <p className="text-xs text-gray-500">Procedural themes • Landing / Dashboard / E-commerce</p>
          </div>
        </div>
        <nav className="text-sm text-gray-600">
          <a href="#" className="px-3 hover:text-gray-900">Sobre</a>
          <a href="#" className="px-3 hover:text-gray-900">Contato</a>
        </nav>
      </div>
    </header>
  );
}
