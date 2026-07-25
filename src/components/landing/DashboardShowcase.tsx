import { LayoutGrid, User, Image as ImageIcon, FileText, Video, History, Settings, Package, Search, Plus } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const menu = [
  { icon: Package, label: "Produtos" },
  { icon: User, label: "Avatar IA" },
  { icon: ImageIcon, label: "Criativos" },
  { icon: FileText, label: "Roteiros" },
  { icon: Video, label: "Vídeos" },
  { icon: History, label: "Histórico" },
  { icon: Settings, label: "Conta" },
];

const projects = [
  { title: "Campanha Verão 2026", tag: "Vídeo", color: "from-[#00D5FF]/30 to-purple-500/20" },
  { title: "Avatar Marina", tag: "Avatar IA", color: "from-pink-500/20 to-[#00D5FF]/20" },
  { title: "Criativo Whey Pro", tag: "Imagem", color: "from-amber-500/20 to-[#00D5FF]/20" },
  { title: "Roteiro TikTok #12", tag: "Roteiro", color: "from-emerald-500/20 to-[#00D5FF]/20" },
  { title: "Anúncio Meta Ads", tag: "Imagem", color: "from-[#00D5FF]/30 to-blue-500/20" },
  { title: "Vídeo cinematográfico", tag: "Vídeo", color: "from-fuchsia-500/20 to-[#00D5FF]/20" },
];

export function DashboardShowcase() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Interface"
          title="Um estúdio pensado para criadores."
          subtitle="Fluxo intuitivo, atalhos rápidos e todos os seus projetos organizados em um só lugar."
        />

        <div className="mt-14 relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#00D5FF]/20 via-transparent to-purple-500/10 blur-2xl" />
          <div className="relative glass-strong rounded-3xl overflow-hidden shadow-glow-lg">
            {/* window bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-amber-400/70" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
              <div className="ml-4 text-xs text-muted-foreground">app.ollflo.com</div>
            </div>

            <div className="grid md:grid-cols-[220px_1fr] min-h-[520px]">
              {/* Sidebar */}
              <aside className="hidden md:block border-r border-white/5 p-4">
                <div className="flex items-center gap-2 mb-6 px-2">
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-[#00D5FF] to-[#4be3ff] text-black font-black text-sm">
                    O
                  </span>
                  <span className="font-display font-bold">Ollflo</span>
                </div>
                <nav className="space-y-1">
                  {menu.map((m, i) => (
                    <div
                      key={m.label}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                        i === 0
                          ? "bg-[#00D5FF]/10 text-[#00D5FF] border border-[#00D5FF]/20"
                          : "text-muted-foreground hover:bg-white/5"
                      }`}
                    >
                      <m.icon size={16} />
                      {m.label}
                    </div>
                  ))}
                </nav>
              </aside>

              {/* Main */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold">
                      Seu estúdio de criação com IA
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Continue de onde parou ou crie algo novo.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div className="glass rounded-lg px-3 py-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <Search size={14} />
                      Buscar
                    </div>
                    <div className="btn-neon rounded-lg px-3 py-2 text-sm flex items-center gap-2">
                      <Plus size={14} /> Novo projeto
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {projects.map((p) => (
                    <div key={p.title} className="glass rounded-xl overflow-hidden group hover:border-[#00D5FF]/30 transition-all">
                      <div className={`h-24 bg-gradient-to-br ${p.color} relative`}>
                        <div className="absolute inset-0 grid-bg opacity-40" />
                      </div>
                      <div className="p-4">
                        <div className="text-xs text-[#00D5FF] mb-1">{p.tag}</div>
                        <div className="text-sm font-medium">{p.title}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
