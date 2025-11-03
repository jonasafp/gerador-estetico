export default function EcommerceTemplate({ theme }) {
  const products = [
    { id: 1, name: "Produto A", price: "R$ 129", img: "👜" },
    { id: 2, name: "Produto B", price: "R$ 199", img: "👟" },
    { id: 3, name: "Produto C", price: "R$ 249", img: "⌚" },
    { id: 4, name: "Produto D", price: "R$ 349", img: "🎧" },
  ];

  return (
    <div
      className="min-h-[600px] flex flex-col"
      style={{
        background: theme.colors.background,
        color: theme.colors.text,
      }}
    >
      {/* Header */}
      <header
        className="p-6 flex justify-between items-center"
        style={{ background: theme.colors.primary, color: theme.colors.background }}
      >
        <h1 className="text-xl font-bold">Loja {theme.name}</h1>
        <button
          className="px-4 py-2 rounded"
          style={{
            background: theme.colors.text,
            color: theme.colors.background,
          }}
        >
          🛒 Carrinho
        </button>
      </header>

      {/* Products */}
      <main className="flex-1 p-10 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="p-6 rounded-lg text-center shadow-sm"
            style={{
              background: theme.mode === "dark" ? "#ffffff10" : "#f9fafb",
              border: `1px solid ${theme.colors.secondary}33`,
            }}
          >
            <div className="text-5xl mb-3">{p.img}</div>
            <h3 className="font-semibold mb-2">{p.name}</h3>
            <p className="text-sm mb-4">{p.price}</p>
            <button
              className="px-4 py-2 rounded text-white"
              style={{ background: theme.colors.primary }}
            >
              Comprar
            </button>
          </div>
        ))}
      </main>

      {/* Footer */}
      <footer
        className="py-4 text-center"
        style={{
          background: theme.colors.primary,
          color: theme.colors.background,
        }}
      >
        © {new Date().getFullYear()} Loja {theme.name}. Todos os direitos reservados.
      </footer>
    </div>
  );
}
