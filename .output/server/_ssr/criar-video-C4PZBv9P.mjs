import { t as motion } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as useStore } from "./store-DShnD1FX.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as Image, F as Copy, I as ClipboardCopy, N as ExternalLink, V as ArrowLeft, h as Rocket, j as Film, p as Send } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./AppLayout-DsAvmpN9.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as VIDEO_PROMPTS } from "./videos-B8X2ea77.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/criar-video-C4PZBv9P.js
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	{
		icon: ClipboardCopy,
		title: "Passo 1",
		desc: "Copie o roteiro criado."
	},
	{
		icon: ExternalLink,
		title: "Passo 2",
		desc: "Abra o Grok."
	},
	{
		icon: Send,
		title: "Passo 3",
		desc: "Cole o roteiro no Grok."
	},
	{
		icon: Image,
		title: "Passo 4",
		desc: "Envie também a imagem do avatar criada anteriormente."
	},
	{
		icon: Rocket,
		title: "Passo 5",
		desc: "O vídeo será gerado."
	}
];
function CreateVideoPage() {
	const { addHistory } = useStore();
	const copy = async (name, prompt) => {
		try {
			await navigator.clipboard.writeText(prompt);
			toast.success("Prompt copiado");
			addHistory({
				type: "Vídeo",
				productName: name,
				status: "Concluído",
				prompt
			});
		} catch {
			toast.error("Não foi possível copiar");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Criar Vídeo",
			title: "Criar Vídeo",
			description: "Seu vídeo será criado utilizando o Grok. Siga os passos abaixo."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card p-6 md:p-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 md:grid-cols-5",
					children: STEPS.map((s, i) => {
						const Icon = s.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 10
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: { delay: i * .06 },
							className: "relative rounded-2xl border border-[#1a1a1a] bg-white/[0.02] p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-11 w-11 place-items-center rounded-xl border border-[#00d5ff]/25 bg-[#00d5ff]/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "h-5 w-5 text-[#00d5ff]",
										strokeWidth: 1.6
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
									children: s.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-sm text-neutral-300",
									children: s.desc
								})
							]
						}, s.title);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://grok.com",
						target: "_blank",
						rel: "noreferrer noopener",
						className: "btn-primary inline-flex items-center gap-2 px-6 py-3 text-[14px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4" }), " Abrir Grok"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/criar-criativo",
						className: "btn-ghost inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar para Criar Imagem"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 rounded-xl border border-[#00d5ff]/25 bg-[#00d5ff]/5 px-4 py-3 text-sm text-[#9fe9ff]",
					children: "O Grok será aberto em uma nova aba. Basta colar o prompt e anexar sua imagem."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[#00d5ff]" }), " Prompts de movimento disponíveis"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: VIDEO_PROMPTS.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 10
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { delay: i * .05 },
					className: "glass-card hover-lift flex flex-col p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-10 w-10 place-items-center rounded-xl border border-[#00d5ff]/25 bg-[#00d5ff]/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, {
								className: "h-5 w-5 text-[#00d5ff]",
								strokeWidth: 1.6
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 text-[15px] font-semibold",
							children: v.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 line-clamp-3 flex-1 text-xs leading-relaxed text-neutral-400",
							children: v.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => copy(v.name, v.prompt),
							className: "mt-4 btn-ghost inline-flex items-center justify-center gap-2 text-[12px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), " Copiar Prompt"]
						})
					]
				}, v.id))
			})]
		})
	] });
}
//#endregion
export { CreateVideoPage as component };
