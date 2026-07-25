import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Search, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "../components/AppLayout";
import { PRODUCTS, CATEGORIES } from "../data/products";
import { useStore } from "../lib/store";

export const Route = createFileRoute("/produtos")({
  component: ProductsPage,
});

function ProductsPage() {
  const { favorites, toggleFavorite, selectedProductId, setSelectedProductId } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("Todos");
  const [showFavs, setShowFavs] = useState(false);

  const filtered = PRODUCTS.filter(
    (p) =>
      (cat === "Todos" || p.category === cat) &&
      (!showFavs || favorites.includes(p.id)) &&
      p.name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div>
      <PageHeader
        eyebrow="Catálogo"
        title="Produtos vencedores"
        description="Selecione um produto para levá-lo por todo o fluxo de criação — avatar, imagem, roteiro e vídeo."
      />

      <div className="glass-card mb-8 flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar produtos…"
            className="h-11 w-full rounded-full border border-[#222] bg-white/[0.02] pl-11 pr-4 text-sm outline-none focus:border-[#00d5ff]/40"
          />
        </div>
        <button
          onClick={() => setShowFavs((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
            showFavs
              ? "border-[#00d5ff]/40 bg-[#00d5ff]/15 text-[#00d5ff]"
              : "border-[#222] bg-white/[0.02] text-neutral-400 hover:text-white"
          }`}
        >
          <Heart className="h-4 w-4" fill={showFavs ? "currentColor" : "none"} /> Favoritos
        </button>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const active = cat === c;
          return (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
                active
                  ? "border-[#00d5ff]/50 bg-[#00d5ff]/15 text-[#00d5ff]"
                  : "border-[#222] bg-white/[0.02] text-neutral-400 hover:text-white"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => {
          const isFav = favorites.includes(p.id);
          const isSel = selectedProductId === p.id;
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.2) }}
              className="glass-card hover-lift group overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <button
                  onClick={() => {
                    toggleFavorite(p.id);
                    toast.success(isFav ? "Removido dos favoritos" : "Adicionado aos favoritos");
                  }}
                  className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur-md transition-all ${
                    isFav
                      ? "bg-[#00d5ff]/25 text-[#00d5ff] ring-1 ring-[#00d5ff]/50"
                      : "bg-black/40 text-white/80 hover:text-white"
                  }`}
                >
                  <Heart className="h-4 w-4" fill={isFav ? "currentColor" : "none"} />
                </button>
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium backdrop-blur-md">
                  {p.category}
                </div>
              </div>
              <div className="p-5">
                <div className="line-clamp-1 text-[15px] font-semibold">{p.name}</div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-lg font-semibold text-white">{p.price}</span>
                  <span className="text-xs text-neutral-400">
                    Comissão <span className="font-semibold text-[#00d5ff]">{p.commission}</span>
                  </span>
                </div>
                <div className="mt-2">
                  {(() => {
                    const parse = (s: string) => parseFloat(s.replace(/[^\d,.-]/g, "").replace(",", "."));
                    const pct = Math.round((parse(p.commission) / parse(p.price)) * 100);
                    return (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-300/25">
                        {pct}% de comissão
                      </span>
                    );
                  })()}
                </div>
                <div className="mt-5 flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedProductId(p.id);
                      toast.success("Produto selecionado");
                    }}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${
                      isSel
                        ? "bg-[#00d5ff]/15 text-[#00d5ff] ring-1 ring-[#00d5ff]/40"
                        : "bg-white/[0.04] text-foreground hover:bg-[#00d5ff]/10"
                    }`}
                  >
                    {isSel ? (
                      <>
                        <Check className="h-4 w-4" /> Selecionado
                      </>
                    ) : (
                      "Selecionar"
                    )}
                  </button>
                  <Link
                    to="/criar-criativo"
                    onClick={() => setSelectedProductId(p.id)}
                    className="rounded-xl bg-gradient-to-b from-[#16e6ff] to-[#00b8dd] px-4 py-2.5 text-[13px] font-semibold text-[#001318] shadow-[0_8px_24px_-8px_rgba(0,213,255,0.5)] hover:shadow-[0_12px_40px_-8px_rgba(0,213,255,0.7)]"
                  >
                    Utilizar
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="glass-card grid place-items-center p-14 text-center text-sm text-neutral-400">
          Nenhum produto encontrado.
        </div>
      )}
    </div>
  );
}
