import { ArrowRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 sm:p-16 text-center">
          <div className="absolute inset-0 radial-fade opacity-80 pointer-events-none" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-[#00D5FF]/30 blur-[100px] animate-pulse-glow pointer-events-none" />
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto">
              Comece a criar conteúdo profissional com{" "}
              <span className="neon-text">IA</span> hoje.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Transforme produtos em criativos, vídeos e campanhas prontas para vender.
            </p>
            <a
              href="#pricing"
              className="btn-neon btn-neon-hover group mt-8 inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm"
            >
              Começar agora
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
