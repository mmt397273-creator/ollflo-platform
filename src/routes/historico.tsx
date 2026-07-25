import { createFileRoute, Link } from "@tanstack/react-router";
import { Copy, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "../components/AppLayout";
import { useStore } from "../lib/store";

export const Route = createFileRoute("/historico")({
  component: HistoryPage,
});

function HistoryPage() {
  const { history } = useStore();

  const copy = async (t: string) => {
    try {
      await navigator.clipboard.writeText(t);
      toast.success("Copiado");
    } catch {}
  };

  return (
    <div>
      <PageHeader
        eyebrow="Histórico"
        title="Seus projetos"
        description="Todos os prompts, roteiros e criativos que você gerou."
      />

      {history.length === 0 ? (
        <div className="glass-card grid place-items-center p-16 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#00d5ff]/10 ring-1 ring-[#00d5ff]/25">
            <Sparkles className="h-6 w-6 text-[#00d5ff]" />
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Você ainda não gerou nenhum projeto. Comece escolhendo um produto e criando seu primeiro criativo.
          </p>
          <Link to="/produtos" className="btn-primary mt-6 inline-flex">Explorar produtos</Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {history.map((h) => (
            <div key={h.id} className="glass-card hover-lift p-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00d5ff]/25 bg-[#00d5ff]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#00d5ff]">
                  {h.type}
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(h.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })}
                </span>
              </div>
              <div className="mt-4 text-[15px] font-semibold">{h.productName ?? "Projeto"}</div>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                {h.prompt}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {h.status}
                </span>
                <button
                  onClick={() => copy(h.prompt)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/[0.02] px-3 py-1.5 text-[12px] font-medium hover:border-[#00d5ff]/30 hover:text-[#00d5ff]"
                >
                  <Copy className="h-3.5 w-3.5" /> Copiar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
