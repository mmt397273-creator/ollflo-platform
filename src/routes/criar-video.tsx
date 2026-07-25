import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ExternalLink, Copy, ArrowLeft, ClipboardCopy, Rocket, Image as ImageIcon, Send, Film } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "../components/AppLayout";
import { VIDEO_PROMPTS } from "../data/videos";
import { useStore } from "../lib/store";

export const Route = createFileRoute("/criar-video")({
  component: CreateVideoPage,
});

const STEPS = [
  { icon: ClipboardCopy, title: "Passo 1", desc: "Copie o roteiro criado." },
  { icon: ExternalLink, title: "Passo 2", desc: "Abra o Grok." },
  { icon: Send, title: "Passo 3", desc: "Cole o roteiro no Grok." },
  { icon: ImageIcon, title: "Passo 4", desc: "Envie também a imagem do avatar criada anteriormente." },
  { icon: Rocket, title: "Passo 5", desc: "O vídeo será gerado." },
];

function CreateVideoPage() {
  const { addHistory } = useStore();

  const copy = async (name: string, prompt: string) => {
    try {
      await navigator.clipboard.writeText(prompt);
      toast.success("Prompt copiado");
      addHistory({ type: "Vídeo", productName: name, status: "Concluído", prompt });
    } catch {
      toast.error("Não foi possível copiar");
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Criar Vídeo"
        title="Criar Vídeo"
        description="Seu vídeo será criado utilizando o Grok. Siga os passos abaixo."
      />

      <div className="glass-card p-6 md:p-10">
        <div className="grid gap-4 md:grid-cols-5">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="relative rounded-2xl border border-[#1a1a1a] bg-white/[0.02] p-5"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#00d5ff]/25 bg-[#00d5ff]/10">
                  <Icon className="h-5 w-5 text-[#00d5ff]" strokeWidth={1.6} />
                </div>
                <div className="mt-3 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
                  {s.title}
                </div>
                <div className="mt-1 text-sm text-neutral-300">{s.desc}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://grok.com"
            target="_blank"
            rel="noreferrer noopener"
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-[14px]"
          >
            <ExternalLink className="h-4 w-4" /> Abrir Grok
          </a>
          <Link to="/criar-criativo" className="btn-ghost inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Voltar para Criar Imagem
          </Link>
        </div>

        <div className="mt-6 rounded-xl border border-[#00d5ff]/25 bg-[#00d5ff]/5 px-4 py-3 text-sm text-[#9fe9ff]">
          O Grok será aberto em uma nova aba. Basta colar o prompt e anexar sua imagem.
        </div>
      </div>

      <div className="mt-10">
        <div className="mb-6 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00d5ff]" /> Prompts de movimento disponíveis
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_PROMPTS.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card hover-lift flex flex-col p-5"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-[#00d5ff]/25 bg-[#00d5ff]/10">
                <Film className="h-5 w-5 text-[#00d5ff]" strokeWidth={1.6} />
              </div>
              <div className="mt-3 text-[15px] font-semibold">{v.name}</div>
              <p className="mt-1 line-clamp-3 flex-1 text-xs leading-relaxed text-neutral-400">
                {v.description}
              </p>
              <button
                onClick={() => copy(v.name, v.prompt)}
                className="mt-4 btn-ghost inline-flex items-center justify-center gap-2 text-[12px]"
              >
                <Copy className="h-3.5 w-3.5" /> Copiar Prompt
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
