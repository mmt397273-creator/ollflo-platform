import { createFileRoute } from "@tanstack/react-router";
import { Copy, Sparkles, Film } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { PageHeader } from "../components/AppLayout";
import { VIDEO_PROMPTS } from "../data/videos";
import { useStore } from "../lib/store";

export const Route = createFileRoute("/videos-movimento")({
  component: VideosPage,
});

function VideosPage() {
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
        title="Biblioteca de movimentos"
        description="Prompts cinemáticos prontos para gerar vídeos de alta conversão. Copie e abra direto no Grok."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VIDEO_PROMPTS.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass-card group overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(0,213,255,0.35)]"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={v.image}
                alt={v.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest backdrop-blur-md">
                <Film className="h-3 w-3 text-[#00d5ff]" /> Movimento
              </div>
              <div className="absolute inset-x-4 bottom-4">
                <div className="text-[16px] font-semibold text-white">{v.name}</div>
              </div>
            </div>
            <div className="p-5">
              <p className="line-clamp-3 text-xs leading-relaxed text-neutral-400">
                {v.description}
              </p>
              <div className="mt-5 space-y-2">
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={`https://grok.com/?q=${encodeURIComponent(v.prompt)}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={() =>
                      addHistory({ type: "Vídeo", productName: v.name, status: "Concluído", prompt: v.prompt })
                    }
                    className="btn-primary inline-flex items-center justify-center gap-1.5 px-2 text-[12px]"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Grok
                  </a>
                  <a
                    href={`https://chatgpt.com/?q=${encodeURIComponent(v.prompt)}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={() =>
                      addHistory({ type: "Vídeo", productName: v.name, status: "Concluído", prompt: v.prompt })
                    }
                    className="btn-ghost inline-flex items-center justify-center gap-1.5 px-2 text-[12px]"
                  >
                    ChatGPT
                  </a>
                  <a
                    href={`https://gemini.google.com/app?q=${encodeURIComponent(v.prompt)}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={() =>
                      addHistory({ type: "Vídeo", productName: v.name, status: "Concluído", prompt: v.prompt })
                    }
                    className="btn-ghost inline-flex items-center justify-center gap-1.5 px-2 text-[12px]"
                  >
                    Gemini
                  </a>
                </div>
                <button
                  onClick={() => copy(v.name, v.prompt)}
                  className="btn-ghost inline-flex w-full items-center justify-center gap-2 text-[12px]"
                  aria-label="Copiar prompt"
                >
                  <Copy className="h-3.5 w-3.5" /> Copiar Prompt
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
