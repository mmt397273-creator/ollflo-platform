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
    const p = `RAW unedited DSLR photograph of a real human.

CHARACTER (must NEVER change):

• ${state.age?.toLowerCase()} ${state.sex?.toLowerCase()}
• ${state.skin?.toLowerCase()} skin tone
• ${state.eyes?.toLowerCase()} eyes
• ${state.hairLength?.toLowerCase()} ${state.hairStyle?.toLowerCase()} ${state.hairColor?.toLowerCase()} hair
• Wearing ${state.outfit?.toLowerCase()} clothing
• Facial expression: ${state.expression?.toLowerCase()}

IMPORTANT:

This must be the SAME person every time.

Never change:

- facial structure
- eye color
- nose
- mouth
- hairstyle
- hair color
- age
- skin tone
- body proportions

Generate exactly the same identity in future generations.

PHOTO STYLE:

RAW Canon EOS R5 photograph.

Canon RF 85mm f/1.2L lens.

ISO 100.

Natural daylight.

Professional photographer.

Luxury fashion campaign.

85mm RF Lens

f/1.8

Golden hour natural sunlight.

Warm sunlight coming through a large window.

Soft warm ambient light.

Natural light bouncing across the face.

Subtle warm orange tones.

Canon color science.

Luxury editorial fashion photography.

High-end commercial campaign.

Magazine cover quality.

No flash.

Warm cinematic color grading.

Kodak Portra 400 color palette.

Rich natural colors.

Balanced contrast.

Deep blacks.

Soft highlights.

True-to-life white balance.

No cold tones.

No washed-out colors.

Photorealistic human skin.

Visible skin pores.

Natural skin translucency.

Healthy skin complexion.

Subtle skin redness around cheeks and nose.

Tiny freckles if natural.

Micro skin imperfections.

Realistic blood circulation under the skin.

Natural facial texture.

Authentic skin color variation.

Natural facial asymmetry

Individual hair strands

Natural eyebrows

Natural eyelashes

Natural lips

Natural teeth

Realistic eyes with authentic reflections

Natural skin texture

Soft realistic shadows

Shallow depth of field

Soft blurred premium interior background.

Warm ambient lighting.

Natural background bokeh.

Luxury lifestyle atmosphere.

High-end residential environment.

Warm reflected light.

Sharp focus on the eyes

No beauty filter

No glamour retouch

No oversmoothing

No plastic skin

No AI look

No CGI

No illustration

No digital art

No painting

No anime

No cartoon

No 3D render

Looks like it was photographed by a professional photographer.

No AI generated appearance.

No synthetic face.

No overprocessed skin.

Natural imperfections preserved.

Human identity consistency.

Premium luxury photography.

Looks exactly like a real professional photograph.

Impossible to distinguish from a real human.

Commercial advertising quality.

8K.
`;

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
