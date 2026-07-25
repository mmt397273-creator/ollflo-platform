import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as useStore } from "./store-DShnD1FX.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as Copy, N as ExternalLink, P as Download, T as Info, r as WandSparkles, y as Package } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./AppLayout-DsAvmpN9.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as ChoiceGrid } from "./PromptResult-CIDz4td5.mjs";
import { n as PRODUCTS } from "./products-Dpx7-EPs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/criar-criativo-Cl4gmgfG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ANGLE = [
	"Frontal",
	"3/4",
	"Perfil",
	"Contra-plongée"
];
var ENV = [
	"Estúdio branco",
	"Apartamento",
	"Rua",
	"Praia",
	"Escritório",
	"Natureza"
];
var LIGHT = [
	"Natural",
	"Estúdio",
	"Neon",
	"Golden hour",
	"Cinemática"
];
var STYLE = [
	"Minimalista",
	"Luxo",
	"Vibrante",
	"Cinemático",
	"Editorial"
];
var POSITION = [
	"Segurando o produto",
	"Usando o produto",
	"Ao lado do produto",
	"Apresentando o produto"
];
var FRAMING = [
	"Close-up",
	"Meio corpo",
	"Corpo inteiro",
	"Plano americano"
];
var ANGLE_IMG = {
	Frontal: "/images/criativo/angulo-frontal.png",
	"3/4": "/images/criativo/angulo-3-4.png",
	Perfil: "/images/criativo/angulo-perfil.png",
	"Contra-plongée": "/images/criativo/angulo-contra.png"
};
var ENV_IMG = {
	"Estúdio branco": "/images/criativo/estudio.png",
	Apartamento: "/images/criativo/apartamento.png",
	Rua: "/images/criativo/rua.png",
	Praia: "/images/criativo/praia.png",
	Escritório: "/images/criativo/escritorio.png",
	Natureza: "/images/criativo/natureza.png"
};
var LIGHT_IMG = {
	Natural: "/images/criativo/natural.png",
	Estúdio: "/images/criativo/estudio-luz.png",
	Neon: "/images/criativo/neon.png",
	"Golden hour": "/images/criativo/golden.png",
	Cinemática: "/images/criativo/cinematica.png"
};
var STYLE_IMG = {
	Minimalista: "/images/criativo/minimalista.png",
	Luxo: "/images/criativo/luxo.png",
	Vibrante: "/images/criativo/vibrante.png",
	Cinemático: "/images/criativo/cinematico.png",
	Editorial: "/images/criativo/editorial.png"
};
function CreateImagePage() {
	const { selectedProductId, addHistory } = useStore();
	const product = PRODUCTS.find((p) => p.id === selectedProductId);
	const [state, setState] = (0, import_react.useState)({});
	const [prompt, setPrompt] = (0, import_react.useState)(null);
	const set = (k) => (v) => setState((s) => ({
		...s,
		[k]: v
	}));
	const downloadProduct = async () => {
		if (!product) return;
		try {
			const blob = await (await fetch(product.image, { mode: "cors" })).blob();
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
		if ([
			"angle",
			"env",
			"light",
			"style",
			"position",
			"framing"
		].some((k) => !state[k])) return toast.error("Preencha todas as opções");
		const p = `Ultra-realistic commercial photograph that combines two reference images provided by the user: (1) the previously generated AI avatar image, and (2) the original product image of "${product.name}" (${product.category}). The avatar must appear in the scene ${state.position?.toLowerCase()}, preserving the exact identity, face, skin tone, eyes and hair from the avatar reference. The product must remain visually identical to the reference image — same design, colors, label, proportions and details. Framing: ${state.framing?.toLowerCase()}. Angle: ${state.angle?.toLowerCase()}. Environment: ${state.env?.toLowerCase()}. Lighting: ${state.light?.toLowerCase()} lighting. Overall aesthetic: ${state.style?.toLowerCase()} with intentional composition. Photo-real materials, accurate reflections, cinematic color grading, shallow depth of field, 85mm lens equivalent, sharp focus on the product and the eyes. Hyper-detailed 8K quality, ready for high-conversion advertising.`;
		setPrompt(p);
		addHistory({
			type: "Imagem",
			productId: product.id,
			productName: product.name,
			status: "Concluído",
			prompt: p
		});
		toast.success("Prompt gerado");
	};
	const copy = async (text) => {
		try {
			await navigator.clipboard.writeText(text);
			toast.success("Prompt copiado");
		} catch {
			toast.error("Não foi possível copiar");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Criar Imagem",
			title: "Una avatar e produto em uma cena",
			description: "Baixe a imagem do produto e gere um prompt profissional para combinar com o avatar criado."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card p-6 md:p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "h-4 w-4" }), " Produto selecionado"]
			}), product ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: product.image,
					alt: product.name,
					className: "h-72 w-full rounded-2xl object-cover ring-1 ring-white/10"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xl font-semibold",
						children: product.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 text-sm text-neutral-400",
						children: product.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid grid-cols-2 gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-white/[0.02] p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] uppercase tracking-widest text-neutral-500",
								children: "Valor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-semibold",
								children: product.price
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-white/[0.02] p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] uppercase tracking-widest text-neutral-500",
								children: "Comissão"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-semibold text-[#00d5ff]",
								children: product.commission
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: downloadProduct,
						className: "btn-primary mt-5 inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Baixar Imagem do Produto"]
					})
				] })]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid place-items-center rounded-xl border border-dashed border-[#222] py-10 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-neutral-400",
					children: "Nenhum produto selecionado"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/produtos",
					className: "btn-ghost mt-4 inline-flex text-[13px]",
					children: "Escolher produto"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card mt-8 p-6 md:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "h-4 w-4" }), " Criar Prompt Final"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-neutral-300",
					children: "Depois de criar seu avatar, baixe também a imagem do produto e utilize o prompt abaixo para que a IA combine os dois."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
							label: "Ângulo",
							options: ANGLE,
							value: state.angle,
							onChange: set("angle"),
							images: ANGLE_IMG
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
							label: "Ambiente",
							options: ENV,
							value: state.env,
							onChange: set("env"),
							images: ENV_IMG
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
							label: "Iluminação",
							options: LIGHT,
							value: state.light,
							onChange: set("light"),
							images: LIGHT_IMG
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
							label: "Estilo",
							options: STYLE,
							value: state.style,
							onChange: set("style"),
							images: STYLE_IMG
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
							label: "Posição",
							options: POSITION,
							value: state.position,
							onChange: set("position")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
							label: "Enquadramento",
							options: FRAMING,
							value: state.framing,
							onChange: set("framing")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: generate,
					className: "btn-primary mt-8 inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "h-4 w-4" }), " Gerar Prompt"]
				}),
				prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-6 max-h-[380px] overflow-auto whitespace-pre-wrap rounded-2xl border border-border bg-[#08090c] p-5 text-[13px] leading-relaxed text-foreground/90",
					children: prompt
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => copy(prompt),
							className: "btn-primary inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), " Copiar Prompt"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://gemini.google.com",
							target: "_blank",
							rel: "noreferrer",
							className: "btn-ghost inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4" }), " Abrir Gemini"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://chat.openai.com",
							target: "_blank",
							rel: "noreferrer",
							className: "btn-ghost inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4" }), " Abrir ChatGPT"]
						})
					]
				})] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card mt-8 p-6 md:p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4" }), " Como utilizar"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "space-y-2 text-sm leading-relaxed text-neutral-300",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"1. Crie seu avatar na página ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/criar-avatar",
							className: "text-[#00d5ff] hover:underline",
							children: "Criar Avatar"
						}),
						"."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "2. Baixe a imagem do produto nesta página." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"3. Clique em ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground font-medium",
							children: "Gerar Prompt"
						}),
						"."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "4. Copie o prompt gerado." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "5. Abra o Gemini ou o ChatGPT." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "6. Envie a imagem do avatar, a imagem do produto e o prompt." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "7. A IA irá gerar a imagem final combinando os dois." })
				]
			})]
		})
	] });
}
//#endregion
export { CreateImagePage as component };
