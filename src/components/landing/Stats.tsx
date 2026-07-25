const stats = [
  { value: "13+", label: "Produtos curados" },
  { value: "4", label: "Ferramentas IA" },
  { value: "∞", label: "Criações ilimitadas" },
  { value: "24/7", label: "Acesso à plataforma" },
];

export function Stats() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-strong rounded-3xl p-8 sm:p-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold neon-text">
                {s.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
