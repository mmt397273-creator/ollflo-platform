const columns = [
  {
    title: "Produto",
    links: ["Recursos", "Planos", "Novidades", "Roadmap"],
  },
  {
    title: "Suporte",
    links: ["Central de ajuda", "Contato", "Status"],
  },
  {
    title: "Legal",
    links: ["Termos", "Privacidade", "Cookies"],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#00D5FF] to-[#4be3ff] text-black font-black">
                O
              </span>
              <span className="font-display text-xl font-bold">Ollflo Platform</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              O estúdio de criação com IA para afiliados, criadores e vendedores digitais.
            </p>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <div className="text-sm font-semibold mb-4">{c.title}</div>
              <ul className="space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-[#00D5FF] transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Ollflo Platform. Todos os direitos reservados.</div>
          <div>Feito com IA · São Paulo, Brasil</div>
        </div>
      </div>
    </footer>
  );
}
