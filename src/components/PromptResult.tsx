import { Copy, ExternalLink, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function PromptResult({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      toast.success("Prompt copiado");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Não foi possível copiar");
    }
  };

  return (
    <div className="glass-card mt-8 p-6">
      <div className="mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00d5ff]" /> Prompt gerado
      </div>
      <pre className="max-h-[380px] overflow-auto whitespace-pre-wrap rounded-2xl border border-border bg-[#08090c] p-5 text-[13px] leading-relaxed text-foreground/90">
{prompt}
      </pre>
      <div className="mt-5 flex flex-wrap gap-3">
        <button onClick={copy} className="btn-primary inline-flex items-center gap-2">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copiado" : "Copiar Prompt"}
        </button>
        <a
          href="https://chat.openai.com"
          target="_blank"
          rel="noreferrer"
          className="btn-ghost inline-flex items-center gap-2"
        >
          <ExternalLink className="h-4 w-4" /> Abrir ChatGPT
        </a>
        <a
          href="https://gemini.google.com"
          target="_blank"
          rel="noreferrer"
          className="btn-ghost inline-flex items-center gap-2"
        >
          <ExternalLink className="h-4 w-4" /> Abrir Gemini
        </a>
      </div>
    </div>
  );
}

export function ChoiceGrid<T extends string>({
  label,
  options,
  value,
  onChange,
  icons,
  images,
}: {
  label: string;
  options: readonly T[];
  value: T | null;
  onChange: (v: T) => void;
  icons?: Partial<Record<T, string>>;
  images?: Partial<Record<T, string>>;
}) {
  const hasImages = !!images;
  const hasIcons = !!icons;
  if (hasImages || hasIcons) {
    return (
      <div>
        <div className="mb-3 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
          {label}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {options.map((o) => {
            const active = value === o;
            const img = images?.[o];
            return (
              <button
                key={o}
                onClick={() => onChange(o)}
                className={`group flex flex-col items-center gap-2 rounded-2xl border p-3 transition-all ${
                  active
                    ? "border-[#00d5ff]/50 bg-[#00d5ff]/10 shadow-[0_0_24px_rgba(0,213,255,0.18)]"
                    : "border-border bg-white/[0.02] hover:border-[#00d5ff]/30"
                }`}
              >
                {img ? (
                  <div
                    className={`h-16 w-16 overflow-hidden rounded-xl ring-1 ${
                      active ? "ring-[#00d5ff]/60" : "ring-white/10"
                    }`}
                  >
                    <img src={img} alt={o} className="h-full w-full object-cover" />
                  </div>
                ) : (
                  <span className="text-3xl leading-none" aria-hidden>
                    {icons?.[o] ?? "•"}
                  </span>
                )}
                <span
                  className={`text-[12px] font-medium ${
                    active ? "text-[#00d5ff]" : "text-foreground/90"
                  }`}
                >
                  {o}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="mb-3 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = value === o;
          return (
            <button
              key={o}
              onClick={() => onChange(o)}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
                active
                  ? "border-[#00d5ff]/50 bg-[#00d5ff]/15 text-[#00d5ff] shadow-[0_0_20px_rgba(0,213,255,0.15)]"
                  : "border-border bg-white/[0.02] text-muted-foreground hover:border-[#00d5ff]/30 hover:text-foreground"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}
