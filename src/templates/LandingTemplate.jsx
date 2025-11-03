export default function LandingTemplate({ theme }) {
  return (
    <div
      className="min-h-full flex flex-col"
      style={{
        background: theme.colors.background,
        color: theme.colors.text,
      }}
    >
      {/* HERO */}
      <section
        className="p-10 text-center text-white"
        style={{
          background: `linear-gradient(90deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
        }}
      >
        <h1 className="text-4xl font-bold mb-3">Crie algo incrível com {theme.name}</h1>
        <p className="max-w-2xl mx-auto text-white/90">
          Um design gerado com base no seu estilo. Experimente um novo visual único e harmônico.
        </p>
        <button
          className="mt-6 px-6 py-3 rounded-md font-semibold"
          style={{
            background: theme.colors.text,
            color: theme.colors.background,
          }}
        >
          Começar agora
        </button>
      </section>

      {/* FEATURES */}
      <section className="flex-1 py-16 px-8 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {["Design Responsivo", "Cores Dinâmicas", "Estilo Único"].map((feature, i) => (
          <div
            key={i}
            className="p-6 rounded-lg shadow-sm"
            style={{
              background: theme.mode === "dark" ? "#ffffff10" : "#f9fafb",
              border: `1px solid ${theme.colors.secondary}33`,
            }}
          >
            <h3
              className="font-semibold text-lg mb-2"
              style={{ color: theme.colors.primary }}
            >
              {feature}
            </h3>
            <p className="text-sm opacity-80">
              Criado automaticamente para se adaptar ao estilo que você escolher.
            </p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section
        className="py-10 text-center"
        style={{
          background: theme.colors.primary,
          color: theme.colors.background,
        }}
      >
        <h2 className="text-2xl font-bold mb-3">Gostou do estilo {theme.name}?</h2>
        <p>Baixe o tema ou gere outro instantaneamente.</p>
      </section>
    </div>
  );
}
