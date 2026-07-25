import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Wand2 } from "lucide-react";
import { PageHeader } from "../components/AppLayout";
import { ChoiceGrid, PromptResult } from "../components/PromptResult";
import { useStore } from "../lib/store";
import { toast } from "sonner";

export const Route = createFileRoute("/criar-avatar")({
  component: CreateAvatarPage,
});

const SEX = ["Homem", "Mulher"] as const;
const SKIN = ["Branco", "Pardo", "Negro", "Asiático"] as const;
const EYES = ["Azul", "Verde", "Castanho", "Mel", "Preto"] as const;
const HAIR_COLOR = ["Preto", "Castanho", "Loiro", "Ruivo", "Grisalho"] as const;
const HAIR_LENGTH = ["Curto", "Médio", "Longo"] as const;
const HAIR_STYLE = ["Liso", "Ondulado", "Cacheado", "Crespo"] as const;
const AGE = ["Jovem", "Adulto"] as const;
const EXPRESSION = ["Sorrindo", "Sério", "Confiante", "Natural", "Elegante"] as const;
const OUTFIT = ["Casual", "Social", "Luxo", "Academia", "Vestido", "Praia"] as const;

const pic = (s: string) => `https://picsum.photos/seed/ollflo-${s}/240/240`;

const SEX_IMG = { 
  Homem: "/images/avatars/homem.png",
  Mulher: "/images/avatars/mulher.png"
};
const SKIN_IMG = {
  Branco: "/images/avatars/pele-branca.png",
  Pardo: "/images/avatars/pele-parda.png",
  Negro: "/images/avatars/pele-negra.png",
  "Asiático": "/images/avatars/pele-asiatica.png",
};
const EYES_IMG = {
  Azul: "/images/avatars/olhos-azul.png",
  Verde: "/images/avatars/olhos-verde.png",
  Castanho: "/images/avatars/olhos-castanho.png",
  Mel: "/images/avatars/olhos-mel.png",
  Preto: "/images/avatars/olhos-preto.png",
};
const HAIRCOLOR_IMG = {
  Preto: "/images/avatars/cabelo-preto.png",
  Castanho: "/images/avatars/cabelo-castanho.png",
  Loiro: "/images/avatars/cabelo-loiro.png",
  Ruivo: "/images/avatars/cabelo-ruivo.png",
  Grisalho: "/images/avatars/cabelo-grisalho.png",
};
const AGE_IMG = {
  Jovem: "/images/avatars/idade-jovem.png",
  Adulto: "/images/avatars/idade-adulto.png",
};
const EXPRESSION_IMG = {
  Sorrindo: "/images/avatars/expressao-sorrindo.png",
  Sério: "/images/avatars/expressao-serio.png",
  Confiante: "/images/avatars/expressao-confiante.png",
  Natural: "/images/avatars/expressao-natural.png",
  Elegante: "/images/avatars/expressao-elegante.png",
};
const OUTFIT_IMG = {
  Casual: "/images/avatars/roupa-casual.png",
  Social: "/images/avatars/roupa-social.png",
  Luxo: "/images/avatars/roupa-luxo.png",
  Academia: "/images/avatars/roupa-academia.png",
  Vestido: "/images/avatars/roupa-vestido.png",
  Praia: "/images/avatars/roupa-praia.png",
};

function CreateAvatarPage() {
  const { setAvatar, addHistory } = useStore();
  const [state, setState] = useState<Record<string, string | null>>({});
  const [prompt, setPrompt] = useState<string | null>(null);

  const set = (k: string) => (v: string) => setState((s) => ({ ...s, [k]: v }));

  const generate = () => {
    const required = ["sex", "skin", "eyes", "hairColor", "hairLength", "hairStyle", "age", "expression", "outfit"];
    if (required.some((k) => !state[k])) {
      toast.error("Preencha todas as opções");
      return;
    }
    const p = `Ultra-realistic photograph of a ${state.age?.toLowerCase()} ${state.sex?.toLowerCase()} with ${state.skin?.toLowerCase()} skin tone, ${state.eyes?.toLowerCase()} eyes, and ${state.hairLength?.toLowerCase()} ${state.hairStyle?.toLowerCase()} ${state.hairColor?.toLowerCase()} hair. Expression: ${state.expression?.toLowerCase()}. Wearing ${state.outfit?.toLowerCase()} outfit styled with attention to detail. Cinematic studio lighting with softbox key light and subtle rim light, shallow depth of field, 85mm lens equivalent, photo-real skin texture with natural pores, sharp focus on eyes. Editorial color grading, hyper-detailed, 8K quality — designed to be used as a consistent AI avatar for commercial content.`;
    setPrompt(p);
    const avatar = {
      sex: state.sex!,
      age: state.age!,
      skin: state.skin!,
      eyes: state.eyes!,
      hairColor: state.hairColor!,
      hairLength: state.hairLength!,
      hairType: state.hairStyle!,
      expression: state.expression!,
      outfit: state.outfit!,
      framing: "Meio corpo",
      environment: "Estúdio",
      prompt: p,
    };
    setAvatar(avatar);
    addHistory({ type: "Avatar", productName: `Avatar ${avatar.sex}`, status: "Concluído", prompt: p });
    toast.success("Avatar criado");
  };

  return (
    <div>
      <PageHeader
        eyebrow="Criar Avatar"
        title="Monte seu avatar com IA"
        description="Defina o personagem que vai estrelar seus criativos. O prompt gerado é ideal para ChatGPT ou Gemini."
      />
      <div className="glass-card space-y-8 p-6 md:p-10">
        <ChoiceGrid label="Sexo" options={SEX} value={state.sex as any} onChange={set("sex")} images={SEX_IMG} />
        <ChoiceGrid label="Cor da pele" options={SKIN} value={state.skin as any} onChange={set("skin")} images={SKIN_IMG} />
        <ChoiceGrid label="Cor dos olhos" options={EYES} value={state.eyes as any} onChange={set("eyes")} images={EYES_IMG} />
        <ChoiceGrid label="Cor do cabelo" options={HAIR_COLOR} value={state.hairColor as any} onChange={set("hairColor")} images={HAIRCOLOR_IMG} />
        <ChoiceGrid label="Comprimento" options={HAIR_LENGTH} value={state.hairLength as any} onChange={set("hairLength")} />
        <ChoiceGrid label="Estilo do cabelo" options={HAIR_STYLE} value={state.hairStyle as any} onChange={set("hairStyle")} />
        <ChoiceGrid label="Idade" options={AGE} value={state.age as any} onChange={set("age")} images={AGE_IMG} />
        <ChoiceGrid label="Expressão" options={EXPRESSION} value={state.expression as any} onChange={set("expression")} images={EXPRESSION_IMG} />
        <ChoiceGrid label="Roupa" options={OUTFIT} value={state.outfit as any} onChange={set("outfit")} images={OUTFIT_IMG} />
        <div>
          <button onClick={generate} className="btn-primary inline-flex items-center gap-2">
            <Wand2 className="h-4 w-4" /> Gerar Prompt
          </button>
        </div>
      </div>
      {prompt && <PromptResult prompt={prompt} />}
    </div>
  );
}
