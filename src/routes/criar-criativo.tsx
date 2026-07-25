import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Wand2, Package, Copy, ExternalLink, Download, Info } from "lucide-react";
import { PageHeader } from "../components/AppLayout";
import { ChoiceGrid } from "../components/PromptResult";
import { useStore } from "../lib/store";
import { PRODUCTS } from "../data/products";
import { toast } from "sonner";

export const Route = createFileRoute("/criar-criativo")({
  component: CreateImagePage,
});

const ANGLE = ["Frontal", "3/4", "Perfil", "Contra-plongée"] as const;
const ENV = ["Estúdio branco", "Apartamento", "Rua", "Praia", "Escritório", "Natureza"] as const;
const LIGHT = ["Natural", "Estúdio", "Neon", "Golden hour", "Cinemática"] as const;
const STYLE = ["Minimalista", "Luxo", "Vibrante", "Cinemático", "Editorial"] as const;
const POSITION = ["Segurando o produto", "Usando o produto", "Ao lado do produto", "Apresentando o produto"] as const;
const FRAMING = ["Close-up", "Meio corpo", "Corpo inteiro", "Plano americano"] as const;

const ANGLE_IMG = {
  Frontal: "/images/criativo/angulo-frontal.png",
  "3/4": "/images/criativo/angulo-3-4.png",
  Perfil: "/images/criativo/angulo-perfil.png",
  "Contra-plongée": "/images/criativo/angulo-contra.png",
};

const ENV_IMG = {
  "Estúdio branco": "/images/criativo/estudio.png",
  Apartamento: "/images/criativo/apartamento.png",
  Rua: "/images/criativo/rua.png",
  Praia: "/images/criativo/praia.png",
  Escritório: "/images/criativo/escritorio.png",
  Natureza: "/images/criativo/natureza.png",
};

const LIGHT_IMG = {
  Natural: "/images/criativo/natural.png",
  Estúdio: "/images/criativo/estudio-luz.png",
  Neon: "/images/criativo/neon.png",
  "Golden hour": "/images/criativo/golden.png",
  Cinemática: "/images/criativo/cinematica.png",
};

const STYLE_IMG = {
  Minimalista: "/images/criativo/minimalista.png",
  Luxo: "/images/criativo/luxo.png",
  Vibrante: "/images/criativo/vibrante.png",
  Cinemático: "/images/criativo/cinematico.png",
  Editorial: "/images/criativo/editorial.png",
};


function CreateImagePage() {
  const { selectedProductId, addHistory } = useStore();
  const product = PRODUCTS.find((p) => p.id === selectedProductId);
  const [state, setState] = useState<Record<string, string | null>>({});
  const [prompt, setPrompt] = useState<string | null>(null);

  const set = (k: string) => (v: string) => setState((s) => ({ ...s, [k]: v }));

  const downloadProduct = async () => {
    if (!product) return;
    try {
      const res = await fetch(product.image, { mode: "cors" });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${product.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success("Imagem baixada");
    } catch {
      window.open(product.image, "_blank");
      toast.message("Abrindo imagem em nova aba");
    }
  };

  const generate = () => {
    if (!product) return toast.error("Selecione um produto primeiro");
    const req = ["angle", "env", "light", "style", "position", "framing"];
    if (req.some((k) => !state[k])) return toast.error("Preencha todas as opções");

    const p = `Ultra-realistic commercial photograph that combines two reference images provided by the user: (1) the previously generated AI avatar image, and (2) the original product image of "${product.name}" (${product.category}). The avatar must appear in the scene ${state.position?.toLowerCase()}, preserving the exact identity, face, skin tone, eyes and hair from the avatar reference. The product must remain visually identical to the reference image — same design, colors, label, proportions and details. Framing: ${state.framing?.toLowerCase()}. Angle: ${state.angle?.toLowerCase()}. Environment: ${state.env?.toLowerCase()}. Lighting: ${state.light?.toLowerCase()} lighting. Overall aesthetic: ${state.style?.toLowerCase()} with intentional composition. Photo-real materials, accurate reflections, cinematic color grading, shallow depth of field, 85mm lens equivalent, sharp focus on the product and the eyes. Hyper-detailed 8K quality, ready for high-conversion advertising.`;
    setPrompt(p);
    addHistory({ type: "Imagem", productId: product.id, productName: product.name, status: "Concluído", prompt: p });
    toast.success("Prompt gerado");
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Prompt copiado");
    } catch {
      toast.error("Não foi possível copiar");
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Criar Imagem"
        title="Una avatar e produto em uma cena"
        description="Baixe a imagem do produto e gere um prompt profissional para combinar com o avatar criado."
      />

      <div className="glass-card p-6 md:p-8">
        <div className="mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
          <Package className="h-4 w-4" /> Produto selecionado
        </div>
        {product ? (
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
            <img
              src={product.image}
              alt={product.name}
              className="h-72 w-full rounded-2xl object-cover ring-1 ring-white/10"
            />
            <div>
              <div className="text-xl font-semibold">{product.name}</div>
              <div className="mt-1 text-sm text-neutral-400">{product.category}</div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-border bg-white/[0.02] p-3">
                  <div className="text-[11px] uppercase tracking-widest text-neutral-500">Valor</div>
                  <div className="mt-1 font-semibold">{product.price}</div>
                </div>
                <div className="rounded-xl border border-border bg-white/[0.02] p-3">
                  <div className="text-[11px] uppercase tracking-widest text-neutral-500">Comissão</div>
                  <div className="mt-1 font-semibold text-[#00d5ff]">{product.commission}</div>
                </div>
              </div>
              <button onClick={downloadProduct} className="btn-primary mt-5 inline-flex items-center gap-2">
                <Download className="h-4 w-4" /> Baixar Imagem do Produto
              </button>
            </div>
          </div>
        ) : (
          <div className="grid place-items-center rounded-xl border border-dashed border-[#222] py-10 text-center">
            <p className="text-sm text-neutral-400">Nenhum produto selecionado</p>
            <Link to="/produtos" className="btn-ghost mt-4 inline-flex text-[13px]">
              Escolher produto
            </Link>
          </div>
        )}
      </div>

      <div className="glass-card mt-8 p-6 md:p-8">
        <div className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
          <Wand2 className="h-4 w-4" /> Criar Prompt Final
        </div>
        <p className="text-sm leading-relaxed text-neutral-300">
          Depois de criar seu avatar, baixe também a imagem do produto e utilize o prompt abaixo para
          que a IA combine os dois.
        </p>

        <div className="mt-8 space-y-8">
          <ChoiceGrid label="Ângulo" options={ANGLE} value={state.angle as any} onChange={set("angle")} images={ANGLE_IMG} />
          <ChoiceGrid label="Ambiente" options={ENV} value={state.env as any} onChange={set("env")} images={ENV_IMG} />
          <ChoiceGrid label="Iluminação" options={LIGHT} value={state.light as any} onChange={set("light")} images={LIGHT_IMG} />
          <ChoiceGrid label="Estilo" options={STYLE} value={state.style as any} onChange={set("style")} images={STYLE_IMG} />
          <ChoiceGrid label="Posição" options={POSITION} value={state.position as any} onChange={set("position")} />
          <ChoiceGrid label="Enquadramento" options={FRAMING} value={state.framing as any} onChange={set("framing")} />
        </div>

        <button onClick={generate} className="btn-primary mt-8 inline-flex items-center gap-2">
          <Wand2 className="h-4 w-4" /> Gerar Prompt
        </button>

        {prompt && (
          <>
            <pre className="mt-6 max-h-[380px] overflow-auto whitespace-pre-wrap rounded-2xl border border-border bg-[#08090c] p-5 text-[13px] leading-relaxed text-foreground/90">
{prompt}
            </pre>
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => copy(prompt)} className="btn-primary inline-flex items-center gap-2">
                <Copy className="h-4 w-4" /> Copiar Prompt
              </button>
              <a href="https://gemini.google.com" target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center gap-2">
                <ExternalLink className="h-4 w-4" /> Abrir Gemini
              </a>
              <a href="https://chat.openai.com" target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center gap-2">
                <ExternalLink className="h-4 w-4" /> Abrir ChatGPT
              </a>
            </div>
          </>
        )}
      </div>

      <div className="glass-card mt-8 p-6 md:p-8">
        <div className="mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
          <Info className="h-4 w-4" /> Como utilizar
        </div>
        <ol className="space-y-2 text-sm leading-relaxed text-neutral-300">
          <li>1. Crie seu avatar na página <Link to="/criar-avatar" className="text-[#00d5ff] hover:underline">Criar Avatar</Link>.</li>
          <li>2. Baixe a imagem do produto nesta página.</li>
          <li>3. Clique em <span className="text-foreground font-medium">Gerar Prompt</span>.</li>
          <li>4. Copie o prompt gerado.</li>
          <li>5. Abra o Gemini ou o ChatGPT.</li>
          <li>6. Envie a imagem do avatar, a imagem do produto e o prompt.</li>
          <li>7. A IA irá gerar a imagem final combinando os dois.</li>
        </ol>
      </div>
    </div>
  );
}
