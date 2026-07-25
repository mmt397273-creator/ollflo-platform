import { a as __toESM } from "../_runtime.mjs";
import { I as require_jsx_runtime, L as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as Copy, N as ExternalLink, z as Check } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PromptResult-CIDz4td5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PromptResult({ prompt }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-card mt-8 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[#00d5ff]" }), " Prompt gerado"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "max-h-[380px] overflow-auto whitespace-pre-wrap rounded-2xl border border-border bg-[#08090c] p-5 text-[13px] leading-relaxed text-foreground/90",
				children: prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: copy,
						className: "btn-primary inline-flex items-center gap-2",
						children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), copied ? "Copiado" : "Copiar Prompt"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://chat.openai.com",
						target: "_blank",
						rel: "noreferrer",
						className: "btn-ghost inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4" }), " Abrir ChatGPT"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://gemini.google.com",
						target: "_blank",
						rel: "noreferrer",
						className: "btn-ghost inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4" }), " Abrir Gemini"]
					})
				]
			})
		]
	});
}
function ChoiceGrid({ label, options, value, onChange, icons, images }) {
	if (!!images || !!icons) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-3 text-[11px] font-medium uppercase tracking-widest text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
		children: options.map((o) => {
			const active = value === o;
			const img = images?.[o];
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => onChange(o),
				className: `group flex flex-col items-center gap-2 rounded-2xl border p-3 transition-all ${active ? "border-[#00d5ff]/50 bg-[#00d5ff]/10 shadow-[0_0_24px_rgba(0,213,255,0.18)]" : "border-border bg-white/[0.02] hover:border-[#00d5ff]/30"}`,
				children: [img ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `h-16 w-16 overflow-hidden rounded-xl ring-1 ${active ? "ring-[#00d5ff]/60" : "ring-white/10"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: img,
						alt: o,
						className: "h-full w-full object-cover"
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-3xl leading-none",
					"aria-hidden": true,
					children: icons?.[o] ?? "•"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `text-[12px] font-medium ${active ? "text-[#00d5ff]" : "text-foreground/90"}`,
					children: o
				})]
			}, o);
		})
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-3 text-[11px] font-medium uppercase tracking-widest text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2",
		children: options.map((o) => {
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => onChange(o),
				className: `rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${value === o ? "border-[#00d5ff]/50 bg-[#00d5ff]/15 text-[#00d5ff] shadow-[0_0_20px_rgba(0,213,255,0.15)]" : "border-border bg-white/[0.02] text-muted-foreground hover:border-[#00d5ff]/30 hover:text-foreground"}`,
				children: o
			}, o);
		})
	})] });
}
//#endregion
export { PromptResult as n, ChoiceGrid as t };
