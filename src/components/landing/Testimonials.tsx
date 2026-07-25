import { Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const testimonials = [
  {
    quote: "Minha produção de conteúdo ficou muito mais rápida.",
    name: "Rafael Costa",
    role: "Afiliado Top 1%",
    initials: "RC",
  },
  {
    quote: "Consigo criar criativos profissionais sem depender de designer.",
    name: "Marina Alves",
    role: "Criadora de conteúdo",
    initials: "MA",
  },
  {
    quote: "Minha rotina de afiliado mudou completamente.",
    name: "Lucas Ferreira",
    role: "Infoprodutor",
    initials: "LF",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Depoimentos" title="Criadores que já escalam com Ollflo." />
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="glass rounded-2xl p-6 hover:border-[#00D5FF]/30 transition-all animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex gap-1 text-[#00D5FF] mb-4">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-base leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#00D5FF]/50 to-purple-500/50 font-semibold text-sm">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
