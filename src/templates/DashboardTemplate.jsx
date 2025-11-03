export default function DashboardTemplate({ theme }) {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-5 min-h-[600px]"
      style={{
        background: theme.colors.background,
        color: theme.colors.text,
      }}
    >
      {/* Sidebar */}
      <aside
        className="md:col-span-1 p-5 flex flex-col gap-4"
        style={{ background: theme.colors.primary }}
      >
        <h2 className="text-xl font-bold mb-3 text-white">Painel</h2>
        <nav className="space-y-2 text-white/90 text-sm">
          <a href="#">🏠 Início</a>
          <a href="#">📈 Relatórios</a>
          <a href="#">⚙️ Configurações</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="md:col-span-4 p-8">
        <h1
          className="text-2xl font-semibold mb-6"
          style={{ color: theme.colors.primary }}
        >
          Visão Geral
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {["Vendas", "Usuários", "Conversões"].map((label, i) => (
            <div
              key={i}
              className="p-6 rounded-lg shadow-sm text-center"
              style={{
                background: theme.mode === "dark" ? "#ffffff10" : "#f9fafb",
                border: `1px solid ${theme.colors.secondary}55`,
              }}
            >
              <h3 className="text-sm mb-2">{label}</h3>
              <p
                className="text-2xl font-bold"
                style={{ color: theme.colors.primary }}
              >
                {Math.floor(Math.random() * 1000)}+
              </p>
            </div>
          ))}
        </div>

        {/* Chart Placeholder */}
        <div
          className="h-64 rounded-lg flex items-center justify-center text-sm"
          style={{
            background: `linear-gradient(135deg, ${theme.colors.primary}22, ${theme.colors.secondary}22)`,
          }}
        >
          [ 📊 Gráfico de desempenho (placeholder) ]
        </div>
      </main>
    </div>
  );
}
