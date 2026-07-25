import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    q: "Preciso saber editar vídeos?",
    a: "Não. A Ollflo foi criada para simplificar todo o processo.",
  },
  {
    q: "Posso usar minhas próprias ferramentas de IA?",
    a: "Sim. A plataforma gera estruturas e prompts profissionais.",
  },
  {
    q: "Existe limite de criação?",
    a: "Depende do plano escolhido.",
  },
  {
    q: "É para iniciantes?",
    a: "Sim. Foi criada para facilitar para qualquer nível.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Dúvidas frequentes." />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`glass rounded-2xl overflow-hidden transition-all ${
                  isOpen ? "border-[#00D5FF]/30" : ""
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-medium">{f.q}</span>
                  {isOpen ? (
                    <Minus size={18} className="text-[#00D5FF] shrink-0" />
                  ) : (
                    <Plus size={18} className="text-muted-foreground shrink-0" />
                  )}
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
