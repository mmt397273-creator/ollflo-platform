import { Check, Sparkles } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const monthlyFeatures = [
  "Acesso à Ollflo Platform",
  "Ferramentas de IA para criação",
  "Criação de avatares",
  "Geração de criativos",
  "Roteiros inteligentes",
  "Biblioteca de prompts",
  "Atualizações da plataforma",
];

const lifetimeFeatures = [
  "Tudo do plano mensal",
  "Acesso vitalício",
  "Todas as atualizações futuras",
  "Sem mensalidade",
  "Use enquanto a plataforma existir",
  "Melhor custo-benefício",
];

const comparisonItems = [
  { feature: "Acesso à plataforma", monthly: true, lifetime: true },
  { feature: "Ferramentas de IA", monthly: true, lifetime: true },
  { feature: "Criação de avatares", monthly: true, lifetime: true },
  { feature: "Geração de criativos", monthly: true, lifetime: true },
  { feature: "Roteiros inteligentes", monthly: true, lifetime: true },
  { feature: "Atualizações futuras", monthly: "Limitadas", lifetime: true },
  { feature: "Pagamento único", monthly: false, lifetime: true },
  { feature: "Sem mensalidade", monthly: false, lifetime: true },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 radial-fade opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Planos"
          title="Escolha como você quer evoluir com a Ollflo."
          subtitle="Tenha acesso às ferramentas de inteligência artificial para criar produtos, imagens, roteiros e vídeos profissionais."
        />

        <div className="mt-16 grid md:grid-cols-12 gap-6 items-stretch">
          {/* Acesso Mensal */}
          <div
            className="md:col-span-5 rounded-3xl p-8 glass hover:border-[#00D5FF]/30 transition-all duration-300 hover:-translate-y-1 animate-fade-up"
          >
            <div className="text-sm text-muted-foreground font-medium">Acesso Mensal</div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="font-display text-4xl sm:text-5xl font-bold">R$149</span>
              <span className="text-sm text-muted-foreground">/mês</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Para criadores que querem começar e ter acesso completo à plataforma.
            </p>

            <ul className="mt-8 space-y-3">
              {monthlyFeatures.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <Check size={18} className="text-[#00D5FF] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="mt-8 block text-center rounded-xl px-5 py-3 text-sm font-medium glass hover:bg-white/10 transition-all"
            >
              Começar agora
            </a>
          </div>

          {/* Acesso Vitalício — Destaque */}
          <div
            className="md:col-span-7 relative rounded-3xl p-8 sm:p-10 glass-strong neon-border animate-fade-up flex flex-col"
            style={{ animationDelay: "0.15s" }}
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 btn-neon rounded-full px-4 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5">
              <Sparkles size={12} />
              Mais escolhido
            </div>

            <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(0,213,255,0.18),transparent_70%)] pointer-events-none" />

            <div className="relative">
              <div className="text-sm text-[#00D5FF] font-semibold">Acesso Vitalício</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-5xl sm:text-6xl font-bold">R$499</span>
                <span className="text-sm text-muted-foreground">pagamento único</span>
              </div>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                Tenha acesso permanente à Ollflo Platform pagando uma única vez.
              </p>

              <ul className="mt-8 space-y-3">
                {lifetimeFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm sm:text-base">
                    <Check size={18} className="text-[#00D5FF] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="mt-8 block text-center rounded-xl px-6 py-4 text-sm sm:text-base font-semibold btn-neon btn-neon-hover"
              >
                Garantir acesso vitalício
              </a>
            </div>
          </div>
        </div>

        {/* Comparação simples */}
        <div className="mt-16 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.25s" }}>
          <div className="rounded-2xl overflow-hidden glass border border-white/10">
            <div className="grid grid-cols-3 gap-4 px-6 py-4 border-b border-white/10 bg-white/[0.03]">
              <div className="text-sm font-medium text-muted-foreground">Recursos</div>
              <div className="text-center text-sm font-semibold text-[#00D5FF]">Mensal</div>
              <div className="text-center text-sm font-semibold text-[#00D5FF]">Vitalício</div>
            </div>
            {comparisonItems.map((item) => (
              <div
                key={item.feature}
                className="grid grid-cols-3 gap-4 px-6 py-3.5 border-b border-white/[0.04] last:border-b-0 items-center"
              >
                <div className="text-sm text-foreground">{item.feature}</div>
                <div className="text-center">
                  {item.monthly === true ? (
                    <Check size={18} className="mx-auto text-[#00D5FF]" />
                  ) : item.monthly === false ? (
                    <span className="text-sm text-muted-foreground">—</span>
                  ) : (
                    <span className="text-xs text-muted-foreground">{item.monthly}</span>
                  )}
                </div>
                <div className="text-center">
                  {item.lifetime === true ? (
                    <Check size={18} className="mx-auto text-[#00D5FF]" />
                  ) : (
                    <span className="text-sm text-muted-foreground">—</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
