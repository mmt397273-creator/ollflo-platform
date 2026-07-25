import { ArrowRight, Play, Sparkles } from "lucide-react";
import heroMockup from "../../assets/hero-mockup.png";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg opacity-70 pointer-events-none" />
      <div className="absolute inset-0 radial-fade pointer-events-none" />
      <div className="absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-[#00D5FF]/20 blur-[120px] animate-pulse-glow pointer-events-none" />
      <div className="absolute top-1/4 -right-40 h-96 w-96 rounded-full bg-[#00D5FF]/15 blur-[140px] animate-pulse-glow pointer-events-none" style={{ animationDelay: "1.5s" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground mb-6">
              <Sparkles size={14} className="text-[#00D5FF]" />
              <span>Novo · Powered by AI</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              O estúdio de criação com{" "}
              <span className="neon-text">IA</span>
              <br />
              para afiliados modernos.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              Crie avatares realistas, imagens publicitárias, roteiros persuasivos
              e vídeos profissionais usando inteligência artificial em poucos minutos.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#pricing"
                className="btn-neon btn-neon-hover group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm"
              >
                Começar agora
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#how"
                className="glass hover:bg-white/5 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm text-foreground transition-colors"
              >
                <Play size={14} className="text-[#00D5FF]" />
                Ver demonstração
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-xs text-muted-foreground">
              <div className="flex -space-x-2">
                {[0,1,2,3].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-gradient-to-br from-[#00D5FF]/60 to-purple-500/60" />
                ))}
              </div>
              <span>+2.500 criadores já usam Ollflo</span>
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#00D5FF]/30 to-transparent blur-3xl" />
            <div className="relative animate-float">
              <img
                src={heroMockup}
                alt="Interface Ollflo mostrando criação de vídeo vertical com avatar IA"
                width={1024}
                height={1280}
                className="w-full h-auto max-w-md mx-auto drop-shadow-[0_20px_60px_rgba(0,213,255,0.35)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
