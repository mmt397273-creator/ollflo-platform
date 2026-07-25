import { Package, Wand2, Rocket } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    icon: Package,
    step: "01",
    title: "Escolha seu produto",
    desc: "Encontre produtos vencedores e organize sua estratégia.",
  },
  {
    icon: Wand2,
    step: "02",
    title: "Crie seus materiais com IA",
    desc: "Gere avatar, imagens, roteiros e ideias de vídeos automaticamente.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Publique e escale",
    desc: "Transforme seus criativos em conteúdo pronto para vender.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Como funciona"
          title="Do produto ao vídeo em poucos minutos."
        />

        <div className="mt-16 relative">
          {/* connecting line */}
          <div className="hidden md:block absolute top-16 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-[#00D5FF]/40 to-transparent" />

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {steps.map((s, i) => (
              <div
                key={s.step}
                className="glass rounded-2xl p-6 sm:p-8 relative group hover:border-[#00D5FF]/30 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="relative mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-[#00D5FF]/10 border border-[#00D5FF]/20 group-hover:shadow-glow transition-all">
                  <s.icon size={26} className="text-[#00D5FF]" />
                </div>
                <div className="absolute top-6 right-6 font-display text-4xl font-bold text-white/5">
                  {s.step}
                </div>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
