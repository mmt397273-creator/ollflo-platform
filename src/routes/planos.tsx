import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Sparkles, Tag } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { PageHeader } from "../components/AppLayout";

export const Route = createFileRoute("/planos")({
  component: PlansPage,
});

type Plan = {
  id: string;
  name: string;
  tagline: string;
  base: number;
  coupon: number;
  cta: string;
  suffix?: string;
  features: string[];
  highlight?: boolean;
};

const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    tagline: "Pagamento recorrente",
    base: 298,
    coupon: 149,
    suffix: "/mês",
    cta: "Assinar",
    features: [
      "Acesso completo ao catálogo de produtos",
      "Criação ilimitada de avatares",
      "Prompts de imagem ilimitados",
      "Roteiros ilimitados",
      "Biblioteca de movimentos premium",
      "Suporte por email",
    ],
  },
  {
    id: "vitalicio",
    name: "Vitalício",
    tagline: "Pagamento único",
    base: 587,
    coupon: 243,
    cta: "Comprar Agora",
    features: [
      "Tudo do plano Mensal",
      "Acesso vitalício à Ollflo Platform",
      "Todas as ferramentas futuras incluídas",
      "Templates premium exclusivos",
      "Suporte prioritário",
      "Comunidade exclusiva de afiliados",
    ],
    highlight: true,
  },
];

function PlansPage() {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);

  const apply = () => {
    if (code.trim().toUpperCase() === "LIVETTK") {
      setApplied(true);
      toast.success("Cupom LIVETTK aplicado");
    } else {
      setApplied(false);
      toast.error("Cupom inválido");
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Planos"
        title="Desbloqueie a Ollflo Platform"
        description="Uso ilimitado, sem créditos, sem taxas escondidas. Escolha o plano ideal e comece hoje."
      />

      <div className="glass-card mb-10 flex flex-wrap items-center gap-3 p-5">
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
          <Tag className="h-4 w-4" /> Cupom
        </div>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && apply()}
          placeholder="Digite seu cupom"
          className="h-11 min-w-0 flex-1 rounded-full border border-[#222] bg-white/[0.02] px-4 text-sm outline-none focus:border-[#00d5ff]/40"
        />
        <button onClick={apply} className="btn-primary">Aplicar</button>
        {applied && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-[12px] font-medium text-emerald-300"
          >
            <Check className="h-3.5 w-3.5" /> Cupom Aplicado
          </motion.div>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PLANS.map((p) => {
          const price = applied ? p.coupon : p.base;
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`glass-card relative overflow-hidden p-8 md:p-10 ${
                p.highlight ? "ring-1 ring-[#00d5ff]/40" : ""
              }`}
            >
              {p.highlight && (
                <div className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-[#00d5ff]/15 px-3 py-1 text-[11px] font-semibold text-[#00d5ff]">
                  <Sparkles className="h-3 w-3" /> Mais popular
                </div>
              )}
              <div className="text-[11px] font-medium uppercase tracking-widest text-neutral-500">
                {p.tagline}
              </div>
              <div className="mt-2 text-3xl font-semibold">{p.name}</div>
              <div className="mt-8 flex items-baseline gap-3">
                {applied && (
                  <span className="text-lg text-neutral-500 line-through">R${p.base}</span>
                )}
                <span className="text-5xl font-semibold text-gradient-cyan">R${price}</span>
                {p.suffix && <span className="text-sm text-neutral-500">{p.suffix}</span>}
              </div>
              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <div className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#00d5ff]/15 text-[#00d5ff]">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </div>
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => toast.info("Checkout em breve")}
                className="btn-primary mt-10 w-full text-center text-base"
              >
                {p.cta}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
