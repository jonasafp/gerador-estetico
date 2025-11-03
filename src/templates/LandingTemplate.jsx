export default function LandingTemplate({ theme }) {
  return (
    <div className="space-y-6">
      <div
        className="rounded-lg p-6"
        style={{
          background: `linear-gradient(90deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
          borderRadius: theme.borderRadius
        }}
      >
        <h2 className="text-2xl font-bold text-white">Título principal</h2>
        <p className="text-white/90 mt-2">Subtítulo de impacto que resume a proposta.</p>
        <button className="mt-4 px-4 py-2 rounded" style={{ background: theme.colors.text, color: theme.colors.background }}>
          Chamar atenção
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white/90 rounded shadow-sm">🔧 Recurso 1</div>
        <div className="p-4 bg-white/90 rounded shadow-sm">🚀 Recurso 2</div>
        <div className="p-4 bg-white/90 rounded shadow-sm">💡 Recurso 3</div>
      </div>
    </div>
  );
}
