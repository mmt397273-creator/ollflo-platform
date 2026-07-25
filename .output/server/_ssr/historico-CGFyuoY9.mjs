import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as useStore } from "./store-DShnD1FX.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as Copy, u as Sparkles } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./AppLayout-DsAvmpN9.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/historico-CGFyuoY9.js
var import_jsx_runtime = require_jsx_runtime();
function HistoryPage() {
	const { history } = useStore();
	const copy = async (t) => {
		try {
			await navigator.clipboard.writeText(t);
			toast.success("Copiado");
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Histórico",
		title: "Seus projetos",
		description: "Todos os prompts, roteiros e criativos que você gerou."
	}), history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass-card grid place-items-center p-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid h-14 w-14 place-items-center rounded-2xl bg-[#00d5ff]/10 ring-1 ring-[#00d5ff]/25",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6 text-[#00d5ff]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-md text-sm text-muted-foreground",
				children: "Você ainda não gerou nenhum projeto. Comece escolhendo um produto e criando seu primeiro criativo."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/produtos",
				className: "btn-primary mt-6 inline-flex",
				children: "Explorar produtos"
			})
		]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 md:grid-cols-2",
		children: history.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card hover-lift p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex items-center gap-1.5 rounded-full border border-[#00d5ff]/25 bg-[#00d5ff]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#00d5ff]",
						children: h.type
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: new Date(h.date).toLocaleDateString("pt-BR", {
							day: "2-digit",
							month: "short",
							year: "numeric"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 text-[15px] font-semibold",
					children: h.productName ?? "Projeto"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground",
					children: h.prompt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-emerald-400" }),
							" ",
							h.status
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => copy(h.prompt),
						className: "inline-flex items-center gap-1.5 rounded-full border border-border bg-white/[0.02] px-3 py-1.5 text-[12px] font-medium hover:border-[#00d5ff]/30 hover:text-[#00d5ff]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), " Copiar"]
					})]
				})
			]
		}, h.id))
	})] });
}
//#endregion
export { HistoryPage as component };
