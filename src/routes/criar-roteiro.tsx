import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Wand2, UserCircle2, Package } from "lucide-react";
import { PageHeader } from "../components/AppLayout";
import { ChoiceGrid, PromptResult } from "../components/PromptResult";
import { useStore } from "../lib/store";
import { PRODUCTS } from "../data/products";
import { toast } from "sonner";

export const Route = createFileRoute("/criar-roteiro")({
  component: CreateScriptPage,
});

const TONE = ["Storytelling", "Persuasivo", "Review", "Educativo", "Urgência", "Emocional", "Conversa"] as const;
const NARRATOR = ["Homem", "Mulher"] as const;
const DURATION = ["30s", "45s", "60s"] as const;

function CreateScriptPage() {
  const { selectedProductId, avatar, addHistory } = useStore();
  const product = PRODUCTS.find((p) => p.id === selectedProductId);
  const [tone, setTone] = useState<(typeof TONE)[number] | null>(null);
  const [narrator, setNarrator] = useState<(typeof NARRATOR)[number] | null>(null);
  const [duration, setDuration] = useState<(typeof DURATION)[number] | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);

  const generate = () => {
    if (!product) return toast.error("Selecione um produto primeiro");
    if (!tone || !narrator || !duration) return toast.error("Complete todas as opções");
    const p = `Crie um roteiro de vídeo publicitário de ${duration} para o produto "${product.name}" (categoria: ${product.category}). Tom: ${tone.toLowerCase()}. Narrador: ${narrator.toLowerCase()}. Estrutura obrigatória:

1) HOOK (0-3s) — abertura que interrompe o scroll e cria curiosidade imediata.
2) PROBLEMA (3-10s) — apresente a dor real do público-alvo em uma frase visual.
3) SOLUÇÃO (10-25s) — introduza o produto de forma natural, mostrando um benefício tangível e prova.
4) DEMONSTRAÇÃO (25-45s) — descreva 2 a 3 cenas curtas de uso do produto, com direções de câmera claras.
5) CTA FINAL — encerre com chamada de ação urgente, persuasiva e específica.

Regras: linguagem coloquial e direta em português brasileiro, frases curtas, ritmo acelerado. Evite adjetivos genéricos. Inclua marcações [CENA], [ON-CAM], [B-ROLL] e [LEGENDA] ao longo do roteiro. Retorne o roteiro completo, formatado, pronto para gravação.`;
    setPrompt(p);
    addHistory({ type: "Roteiro", productId: product.id, productName: product.name, status: "Concluído", prompt: p });
    toast.success("Roteiro gerado");
  };

  return (
    <div>
      <PageHeader
        eyebrow="Criar Roteiro"
        title="Roteiros persuasivos em segundos"
        description="Roteiros com direção de cena, prontos para gravação em 30, 45 ou 60 segundos."
      />

      <div className="glass-card mb-8 grid gap-5 p-5 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-neutral-500">
            <Package className="h-3.5 w-3.5" /> Produto selecionado
          </div>
          {product ? (
            <div className="flex items-center gap-4">
              <img src={product.image} alt={product.name} className="h-20 w-20 rounded-xl object-cover" />
              <div className="min-w-0">
                <div className="truncate text-lg font-semibold">{product.name}</div>
                <div className="text-xs text-neutral-400">
                  {product.category} · {product.price} · Comissão {product.commission}
                </div>
              </div>
            </div>
          ) : (
            <Link to="/produtos" className="btn-ghost inline-flex">Escolher produto</Link>
          )}
        </div>
        <div>
          <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-neutral-500">
            <UserCircle2 className="h-3.5 w-3.5" /> Avatar
          </div>
          {avatar ? (
            <div className="flex items-center gap-3">
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-[#00d5ff]/10 ring-1 ring-[#00d5ff]/25">
                <UserCircle2 className="h-7 w-7 text-[#00d5ff]" strokeWidth={1.5} />
              </div>
              <div className="text-sm">
                <div className="font-semibold">{avatar.sex} · {avatar.age}</div>
                <div className="text-xs text-neutral-400">{avatar.skin}</div>
              </div>
            </div>
          ) : (
            <Link to="/criar-avatar" className="btn-ghost inline-flex text-[13px]">Criar avatar</Link>
          )}
        </div>
      </div>

      <div className="glass-card space-y-8 p-6 md:p-10">
        <ChoiceGrid label="Tom" options={TONE} value={tone} onChange={setTone} />
        <ChoiceGrid label="Narrador" options={NARRATOR} value={narrator} onChange={setNarrator} />
        <ChoiceGrid label="Duração" options={DURATION} value={duration} onChange={setDuration} />
        <button onClick={generate} className="btn-primary inline-flex items-center gap-2">
          <Wand2 className="h-4 w-4" /> Gerar Roteiro
        </button>
      </div>

      {prompt && <PromptResult prompt={prompt} />}
    </div>
  );
}
