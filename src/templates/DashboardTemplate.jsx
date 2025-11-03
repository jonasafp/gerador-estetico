export default function DashboardTemplate({ theme }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <aside className="md:col-span-1 p-4 rounded" style={{ background: theme.colors.primary, color: theme.colors.text }}>
        <h4 className="font-bold mb-3">Menu</h4>
        <ul className="space-y-2 text-sm">
          <li>🏠 Início</li>
          <li>📈 Relatórios</li>
          <li>⚙️ Configurações</li>
        </ul>
      </aside>

      <main className="md:col-span-3 bg-white rounded p-4 shadow-sm">
        <h3 className="text-lg font-semibold" style={{ color: theme.colors.primary }}>Painel</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          <div className="p-4 rounded bg-gray-50">📊 Card 1</div>
          <div className="p-4 rounded bg-gray-50">📉 Card 2</div>
          <div className="p-4 rounded bg-gray-50">💰 Card 3</div>
        </div>
      </main>
    </div>
  );
}
