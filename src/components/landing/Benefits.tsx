import { Zap, Sparkles, Infinity as InfinityIcon, LayoutGrid } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const benefits = [
  { icon: Zap, title: "Criação rápida", desc: "Economize horas criando conteúdo." },
  { icon: Sparkles, title: "Prompts profissionais", desc: "Modelos prontos para resultados melhores." },
  { icon: InfinityIcon, title: "Sem limites", desc: "Crie conforme sua necessidade." },
  { icon: LayoutGrid, title: "Tudo em um lugar", desc: "Do produto ao vídeo dentro da mesma plataforma." },
];

export function Benefits() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Vantagens" title="Por que escolher Ollflo?" />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="glass rounded-2xl p-6 hover:border-[#00D5FF]/30 hover:-translate-y-1 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <b.icon size={24} className="text-[#00D5FF] mb-4" />
              <h3 className="font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
