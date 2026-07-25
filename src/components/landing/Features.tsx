import { User, Image as ImageIcon, FileText, Video } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const features = [
  {
    icon: User,
    title: "Avatar IA",
    desc: "Crie personagens digitais realistas para representar sua marca.",
  },
  {
    icon: ImageIcon,
    title: "Criativos IA",
    desc: "Produza imagens publicitárias profissionais com aparência de agência.",
  },
  {
    icon: FileText,
    title: "Roteiros IA",
    desc: "Crie hooks, copies e roteiros persuasivos para vídeos curtos.",
  },
  {
    icon: Video,
    title: "Vídeos IA",
    desc: "Transforme imagens em vídeos com movimentos cinematográficos.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 radial-fade opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Recursos"
          title="Uma plataforma completa. Quatro superpoderes."
          subtitle="Tudo o que você precisa para transformar produtos em campanhas de alta performance."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group relative glass rounded-2xl p-6 overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#00D5FF]/10 via-transparent to-transparent pointer-events-none" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#00D5FF]/10 border border-[#00D5FF]/20 group-hover:shadow-glow transition-all mb-5">
                  <f.icon size={22} className="text-[#00D5FF]" />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
