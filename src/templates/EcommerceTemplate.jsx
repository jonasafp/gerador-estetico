export default function EcommerceTemplate({ theme }) {
  const products = [
    { id: 1, name: "Produto A", price: "R$99" },
    { id: 2, name: "Produto B", price: "R$129" },
    { id: 3, name: "Produto C", price: "R$189" },
  ];

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold" style={{ color: theme.colors.primary }}>Loja</h3>
        <div className="text-sm text-gray-600">Mostrando 3 produtos</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="rounded p-4 bg-white shadow-sm text-center" style={{ border: `2px solid ${theme.colors.primary}` }}>
            <div className="h-28 mb-3 rounded" style={{ background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})` }} />
            <div className="font-bold">{p.name}</div>
            <div className="text-gray-700 mb-3">{p.price}</div>
            <button className="px-4 py-2 rounded text-white" style={{ background: theme.colors.primary }}>Comprar</button>
          </div>
        ))}
      </div>
    </div>
  );
}
