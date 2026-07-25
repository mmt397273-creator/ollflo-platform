import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as useStore } from "./store-DShnD1FX.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { R as CircleUserRound, r as WandSparkles, y as Package } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./AppLayout-DsAvmpN9.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as PromptResult, t as ChoiceGrid } from "./PromptResult-CIDz4td5.mjs";
import { n as PRODUCTS } from "./products-Dpx7-EPs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/criar-roteiro-CGA_nF06.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TONE = [
	"Storytelling",
	"Persuasivo",
	"Review",
	"Educativo",
	"Urgência",
	"Emocional",
	"Conversa"
];
var NARRATOR = ["Homem", "Mulher"];
var DURATION = [
	"30s",
	"45s",
	"60s"
];
function CreateScriptPage() {
	const { selectedProductId, avatar, addHistory } = useStore();
	const product = PRODUCTS.find((p) => p.id === selectedProductId);
	const [tone, setTone] = (0, import_react.useState)(null);
	const [narrator, setNarrator] = (0, import_react.useState)(null);
	const [duration, setDuration] = (0, import_react.useState)(null);
	const [prompt, setPrompt] = (0, import_react.useState)(null);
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
		addHistory({
			type: "Roteiro",
			productId: product.id,
			productName: product.name,
			status: "Concluído",
			prompt: p
		});
		toast.success("Roteiro gerado");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Criar Roteiro",
			title: "Roteiros persuasivos em segundos",
			description: "Roteiros com direção de cena, prontos para gravação em 30, 45 ou 60 segundos."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card mb-8 grid gap-5 p-5 md:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-neutral-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-3.5 w-3.5" }), " Produto selecionado"]
				}), product ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: product.image,
						alt: product.name,
						className: "h-20 w-20 rounded-xl object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "truncate text-lg font-semibold",
							children: product.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-neutral-400",
							children: [
								product.category,
								" · ",
								product.price,
								" · Comissão ",
								product.commission
							]
						})]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/produtos",
					className: "btn-ghost inline-flex",
					children: "Escolher produto"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-neutral-500",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUserRound, { className: "h-3.5 w-3.5" }), " Avatar"]
			}), avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-14 w-14 place-items-center rounded-xl bg-[#00d5ff]/10 ring-1 ring-[#00d5ff]/25",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUserRound, {
						className: "h-7 w-7 text-[#00d5ff]",
						strokeWidth: 1.5
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-semibold",
						children: [
							avatar.sex,
							" · ",
							avatar.age
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-neutral-400",
						children: avatar.skin
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/criar-avatar",
				className: "btn-ghost inline-flex text-[13px]",
				children: "Criar avatar"
			})] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card space-y-8 p-6 md:p-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Tom",
					options: TONE,
					value: tone,
					onChange: setTone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Narrador",
					options: NARRATOR,
					value: narrator,
					onChange: setNarrator
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Duração",
					options: DURATION,
					value: duration,
					onChange: setDuration
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: generate,
					className: "btn-primary inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "h-4 w-4" }), " Gerar Roteiro"]
				})
			]
		}),
		prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptResult, { prompt })
	] });
}
//#endregion
export { CreateScriptPage as component };
