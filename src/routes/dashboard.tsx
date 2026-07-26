import { useEffect, useState } from "react";
import { getUser } from "../auth/auth";
import {
  createFileRoute,
  Link,
  useNavigate,
} from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Package,
  UserCircle2,
  ImageIcon,
  FileText,
  Clapperboard,
  ArrowRight,
  Sparkles,
  Play,
  Zap,
  Wand2,
  ShieldCheck,
  Rocket,
  Trophy,
  TrendingUp,
  Percent,
} from "lucide-react";
import { PRODUCTS } from "../data/products";

const HOME_BADGES = [
  { label: "Campeão", icon: Trophy, cls: "bg-amber-400/15 text-amber-300 ring-1 ring-amber-300/30" },
  { label: "Tendência", icon: TrendingUp, cls: "bg-[#00d5ff]/15 text-[#00d5ff] ring-1 ring-[#00d5ff]/30" },
  { label: "Alta Comissão", icon: Percent, cls: "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-300/30" },
  { label: "Campeão", icon: Trophy, cls: "bg-amber-400/15 text-amber-300 ring-1 ring-amber-300/30" },
  { label: "Tendência", icon: TrendingUp, cls: "bg-[#00d5ff]/15 text-[#00d5ff] ring-1 ring-[#00d5ff]/30" },
  { label: "Alta Comissão", icon: Percent, cls: "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-300/30" },
];

const pic = (s: string) => `https://picsum.photos/seed/ollflo-home-${s}/300/300`;

const SECTION_TILES: string[][] = [
  [],
  [
    "/images/home/avatar/av1.png",
    "/images/home/avatar/av2.png",
    "/images/home/avatar/av3.png",
    "/images/home/avatar/av4.png",
    "/images/home/avatar/av5.png",
    "/images/home/avatar/av6.png",
  ],
  [
    "/images/home/criativo/im1.png",
    "/images/home/criativo/im2.png",
    "/images/home/criativo/im3.png",
    "/images/home/criativo/im4.png",
    "/images/home/criativo/im5.png",
    "/images/home/criativo/im6.png",
  ],
  [
    "/images/home/roteiro/ro1.png",
    "/images/home/roteiro/ro2.png",
    "/images/home/roteiro/ro3.png",
    "/images/home/roteiro/ro4.png",
    "/images/home/roteiro/roteiro5.png",
    "/images/home/roteiro/ro6.png",
  ],
  [
    "/images/home/video/vd1.png",
    "/images/home/video/vd2.png",
    "/images/home/video/vd3.png",
    "/images/home/video/vd4.png",
    "/images/home/video/vd5.png",
    "/images/home/video/vd6.png",
  ],
];

const FEATURES = [
  {
    icon: Zap,
    title: "Fluxo em minutos",
    desc: "Do produto ao vídeo em poucos passos guiados.",
  },
  {
    icon: Wand2,
    title: "Prompts de estúdio",
    desc: "Detalhados e prontos para produção premium.",
  },
  {
    icon: ShieldCheck,
    title: "Sem lock-in",
    desc: "Use ChatGPT, Gemini, Grok ou o modelo que preferir.",
  },
  {
    icon: Rocket,
    title: "Uso ilimitado",
    desc: "Sem créditos, sem limites — conforme seu plano.",
  },
];

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

const SECTIONS = [
  {
    icon: Package,
    tag: "Produtos",
    title: "Encontre produtos vencedores",
    desc: "Um catálogo curado com preços, comissões e categorias, pronto para você começar a criar sem perder tempo pesquisando.",
    to: "/produtos",
  },
  {
    icon: UserCircle2,
    tag: "Avatares",
    title: "Crie avatares realistas com IA",
    desc: "Monte personagens únicos definindo pele, olhos, cabelo, expressão e ambiente. Gere um prompt pronto para ChatGPT ou Gemini.",
    to: "/criar-avatar",
  },
  {
    icon: ImageIcon,
    tag: "Imagens",
    title: "Gere fotos publicitárias premium",
    desc: "Una avatar e produto em uma única cena editorial com iluminação, ângulo e estilo definidos por você.",
    to: "/criar-criativo",
  },
  {
    icon: FileText,
    tag: "Roteiros",
    title: "Roteiros persuasivos em segundos",
    desc: "Estruturas prontas de hook, problema, solução, demonstração e CTA — pensadas para converter em vídeo curto.",
    to: "/criar-roteiro",
  },
  {
    icon: Clapperboard,
    tag: "Vídeos",
    title: "Prompts de movimento cinemáticos",
    desc: "Biblioteca de movimentos como Mirror Selfie, Luxury Mirror e mais. Copie o prompt e abra direto no Grok.",
    to: "/videos-movimento",
  },
];

function DashboardPage() {
  const navigate = useNavigate();
  
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
  async function checkUser() {
    const currentUser = await getUser();

    if (!currentUser) {
      navigate({ to: "/login" });
      return;
    }

    setUser(currentUser);
  }

  checkUser();
}, [navigate]);

  return (
    <div className="space-y-28">

      {user && (
        <div className="text-white mb-5">
          Logado como: {user.email}
        </div>
      )}

      <Hero />
      <Sections />
      <FeatureGrid />
      <CTA />

    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-[#1a1a1a] bg-gradient-to-b from-[#0a0a0a] via-[#080808] to-[#050505] p-8 md:p-14">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#00d5ff]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#00d5ff]/10 blur-[100px]" />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="min-w-0"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00d5ff]/30 bg-[#00d5ff]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00d5ff] shadow-[0_0_8px_rgba(0,213,255,0.9)]" />
            Ollflo Platform
          </div>
          <h1 className="text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl lg:text-[64px]">
            O estúdio de criação{" "}
            <span className="text-gradient-cyan">com IA</span> para afiliados modernos.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-400 md:text-[17px]">
            Encontre produtos vencedores, gere avatares, imagens e roteiros de nível profissional
            e transforme cada peça em um vídeo pronto para converter.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
  <Link to="/login" className="btn-primary inline-flex items-center gap-2">
    Entrar <ArrowRight className="h-4 w-4" />
  </Link>

  <Link to="/cadastro" className="btn-ghost inline-flex items-center gap-2">
    Criar Conta
  </Link>
</div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#1a1a1a] pt-6 text-left">
            {[
              { k: "13+", v: "Produtos curados" },
              { k: "5", v: "Movimentos premium" },
              { k: "∞", v: "Uso ilimitado" },
            ].map((s) => (
              <div key={s.v}>
                <div className="text-2xl font-semibold text-white md:text-3xl">{s.k}</div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-neutral-500">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[280px]"
        >
          <div className="absolute -inset-6 rounded-[48px] bg-gradient-to-br from-[#00d5ff]/30 via-[#00d5ff]/5 to-transparent blur-2xl" />
          <div className="relative aspect-[9/16] overflow-hidden rounded-[36px] border border-[#00d5ff]/30 bg-[#080808] shadow-[0_40px_120px_-40px_rgba(0,213,255,0.6)]">
            <VideoMockup />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function VideoMockup() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(0,213,255,0.35), transparent 55%), radial-gradient(circle at 70% 80%, rgba(125,211,252,0.25), transparent 55%), linear-gradient(180deg, #0b1420, #050a12)",
        }}
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-x-6 h-32 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md"
          initial={{ y: 480, opacity: 0 }}
          animate={{ y: -160, opacity: [0, 1, 1, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: i * 2, ease: "easeInOut" }}
          style={{ top: 60 }}
        />
      ))}
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="grid h-16 w-16 place-items-center rounded-full bg-[#00d5ff] text-[#001318] shadow-[0_0_60px_rgba(0,213,255,0.8)]"
        >
          <Play className="h-6 w-6" fill="currentColor" />
        </motion.div>
      </div>
      <div className="absolute inset-x-0 bottom-0 space-y-2 bg-gradient-to-t from-black/80 to-transparent p-5">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-white/90 backdrop-blur">
          Live preview
        </div>
        <div className="text-[13px] font-semibold text-white">Ollflo Platform</div>
        <div className="text-[11px] text-white/70">Mirror Selfie · 9:16</div>
      </div>
    </div>
  );
}

function Sections() {
  return (
    <div className="space-y-24">
      {SECTIONS.map((s, i) => {
        const reverse = i % 2 === 1;
        const Icon = s.icon;
        return (
          <motion.section
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className={`grid items-center gap-10 lg:grid-cols-2 ${reverse ? "lg:[direction:rtl]" : ""}`}
          >
            <div className="lg:[direction:ltr]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00d5ff]/25 bg-[#00d5ff]/5 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
                {s.tag}
              </div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                {s.title}
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-neutral-400">
                {s.desc}
              </p>
              <Link
                to={s.to}
                className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#00d5ff] hover:underline"
              >
                Explorar <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="lg:[direction:ltr]">
              <div className="glass-card group relative overflow-hidden p-8">
                <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#00d5ff]/10 blur-3xl transition-opacity group-hover:opacity-100" />
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-[#00d5ff]/25 bg-[#00d5ff]/10">
                  <Icon className="h-7 w-7 text-[#00d5ff]" strokeWidth={1.5} />
                </div>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {i === 0
                    ? PRODUCTS.slice(0, 6).map((p, k) => {
                        const badge = HOME_BADGES[k];
                        const BIcon = badge.icon;
                        return (
                          <Link
                            key={p.id}
                            to="/produtos"
                            className="group/card relative aspect-square overflow-hidden rounded-xl border border-[#1a1a1a] bg-[#0a0a0a]"
                          >
                            <img
                              src={p.image}
                              alt={p.name}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                            <div
                              className={`absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider backdrop-blur-md ${badge.cls}`}
                            >
                              <BIcon className="h-2.5 w-2.5" />
                              {badge.label}
                            </div>
                            <div className="absolute inset-x-1.5 bottom-1.5">
                              <div className="line-clamp-1 text-[10px] font-semibold text-white">
                                {p.name}
                              </div>
                              <div className="text-[9px] text-white/60">{p.category}</div>
                            </div>
                          </Link>
                        );
                      })
                    : SECTION_TILES[i]?.map((src, k) => (
                        <div
                          key={k}
                          className="group/tile relative aspect-square overflow-hidden rounded-xl border border-[#1a1a1a] bg-[#0a0a0a]"
                        >
                          <img
                            src={src}
                            alt=""
                            className="h-full w-full object-cover transition-transform duration-500 group-hover/tile:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        </div>
                      ))}
                </div>
              </div>
            </div>
          </motion.section>
        );
      })}
    </div>
  );
}

function FeatureGrid() {
  return (
    <section>
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#00d5ff]/25 bg-[#00d5ff]/5 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
          Por que Ollflo
        </div>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
          Feito para criadores que querem escalar.
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass-card hover-lift p-6"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#00d5ff]/25 bg-[#00d5ff]/10">
                <Icon className="h-5 w-5 text-[#00d5ff]" strokeWidth={1.6} />
              </div>
              <div className="mt-4 text-[15px] font-semibold">{f.title}</div>
              <div className="mt-1 text-sm text-neutral-400">{f.desc}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden rounded-[28px] border border-[#1a1a1a] bg-gradient-to-br from-[#0a0f14] via-[#080808] to-[#050505] p-10 text-center md:p-16">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d5ff]/15 blur-[120px]" />
      </div>
      <div className="relative">
        <Sparkles className="mx-auto h-8 w-8 text-[#00d5ff]" />
        <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
          Pronto para criar em <span className="text-gradient-cyan">nível estúdio?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-neutral-400">
          Escolha um plano, encontre um produto e comece a gerar criativos profissionais agora.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/planos" className="btn-primary inline-flex items-center gap-2">
            Ver Planos <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/produtos" className="btn-ghost inline-flex items-center gap-2">
            Explorar Produtos
          </Link>
        </div>
      </div>
    </section>
  );
}
