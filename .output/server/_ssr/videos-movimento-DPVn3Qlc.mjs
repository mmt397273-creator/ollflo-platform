import { t as motion } from "../_libs/framer-motion.mjs";
import { I as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useStore } from "./store-DShnD1FX.mjs";
import { F as Copy, j as Film, u as Sparkles } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./AppLayout-DiY9HbfL.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as VIDEO_PROMPTS } from "./videos-B8X2ea77.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/videos-movimento-DPVn3Qlc.js
var import_jsx_runtime = require_jsx_runtime();
function VideosPage() {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Criar Vídeo",
		title: "Biblioteca de movimentos",
		description: "Prompts cinemáticos prontos para gerar vídeos de alta conversão. Copie e abra direto no Grok."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
		children: VIDEO_PROMPTS.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				y: 12
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: { delay: i * .04 },
			className: "glass-card group overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(0,213,255,0.35)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-[4/5] overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: v.image,
						alt: v.name,
						className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest backdrop-blur-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "h-3 w-3 text-[#00d5ff]" }), " Movimento"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-x-4 bottom-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[16px] font-semibold text-white",
							children: v.name
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "line-clamp-3 text-xs leading-relaxed text-neutral-400",
					children: v.description
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `https://grok.com/?q=${encodeURIComponent(v.prompt)}`,
								target: "_blank",
								rel: "noreferrer noopener",
								onClick: () => addHistory({
									type: "Vídeo",
									productName: v.name,
									status: "Concluído",
									prompt: v.prompt
								}),
								className: "btn-primary inline-flex items-center justify-center gap-1.5 px-2 text-[12px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), " Grok"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `https://chatgpt.com/?q=${encodeURIComponent(v.prompt)}`,
								target: "_blank",
								rel: "noreferrer noopener",
								onClick: () => addHistory({
									type: "Vídeo",
									productName: v.name,
									status: "Concluído",
									prompt: v.prompt
								}),
								className: "btn-ghost inline-flex items-center justify-center gap-1.5 px-2 text-[12px]",
								children: "ChatGPT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `https://gemini.google.com/app?q=${encodeURIComponent(v.prompt)}`,
								target: "_blank",
								rel: "noreferrer noopener",
								onClick: () => addHistory({
									type: "Vídeo",
									productName: v.name,
									status: "Concluído",
									prompt: v.prompt
								}),
								className: "btn-ghost inline-flex items-center justify-center gap-1.5 px-2 text-[12px]",
								children: "Gemini"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => copy(v.name, v.prompt),
						className: "btn-ghost inline-flex w-full items-center justify-center gap-2 text-[12px]",
						"aria-label": "Copiar prompt",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), " Copiar Prompt"]
					})]
				})]
			})]
		}, v.id))
	})] });
}
//#endregion
export { VideosPage as component };
