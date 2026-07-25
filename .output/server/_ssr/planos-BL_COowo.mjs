import { a as __toESM } from "../_runtime.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { I as require_jsx_runtime, L as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Tag, u as Sparkles, z as Check } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./AppLayout-DiY9HbfL.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/planos-BL_COowo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PLANS = [{
	id: "mensal",
	name: "Mensal",
	tagline: "Pagamento recorrente",
	base: 298,
	coupon: 149,
	suffix: "/mês",
	cta: "Assinar",
	features: [
		"Acesso completo ao catálogo de produtos",
		"Criação ilimitada de avatares",
		"Prompts de imagem ilimitados",
		"Roteiros ilimitados",
		"Biblioteca de movimentos premium",
		"Suporte por email"
	]
}, {
	id: "vitalicio",
	name: "Vitalício",
	tagline: "Pagamento único",
	base: 587,
	coupon: 243,
	cta: "Comprar Agora",
	features: [
		"Tudo do plano Mensal",
		"Acesso vitalício à Ollflo Platform",
		"Todas as ferramentas futuras incluídas",
		"Templates premium exclusivos",
		"Suporte prioritário",
		"Comunidade exclusiva de afiliados"
	],
	highlight: true
}];
function PlansPage() {
	const [code, setCode] = (0, import_react.useState)("");
	const [applied, setApplied] = (0, import_react.useState)(false);
	const apply = () => {
		if (code.trim().toUpperCase() === "LIVETTK") {
			setApplied(true);
			toast.success("Cupom LIVETTK aplicado");
		} else {
			setApplied(false);
			toast.error("Cupom inválido");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Planos",
			title: "Desbloqueie a Ollflo Platform",
			description: "Uso ilimitado, sem créditos, sem taxas escondidas. Escolha o plano ideal e comece hoje."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card mb-10 flex flex-wrap items-center gap-3 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-4 w-4" }), " Cupom"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: code,
					onChange: (e) => setCode(e.target.value),
					onKeyDown: (e) => e.key === "Enter" && apply(),
					placeholder: "Digite seu cupom",
					className: "h-11 min-w-0 flex-1 rounded-full border border-[#222] bg-white/[0.02] px-4 text-sm outline-none focus:border-[#00d5ff]/40"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: apply,
					className: "btn-primary",
					children: "Aplicar"
				}),
				applied && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						x: -10
					},
					animate: {
						opacity: 1,
						x: 0
					},
					className: "inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-[12px] font-medium text-emerald-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), " Cupom Aplicado"]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 md:grid-cols-2",
			children: PLANS.map((p) => {
				const price = applied ? p.coupon : p.base;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 12
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					className: `glass-card relative overflow-hidden p-8 md:p-10 ${p.highlight ? "ring-1 ring-[#00d5ff]/40" : ""}`,
					children: [
						p.highlight && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-[#00d5ff]/15 px-3 py-1 text-[11px] font-semibold text-[#00d5ff]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), " Mais popular"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-medium uppercase tracking-widest text-neutral-500",
							children: p.tagline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 text-3xl font-semibold",
							children: p.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex items-baseline gap-3",
							children: [
								applied && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-lg text-neutral-500 line-through",
									children: ["R$", p.base]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-5xl font-semibold text-gradient-cyan",
									children: ["R$", price]
								}),
								p.suffix && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-neutral-500",
									children: p.suffix
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 space-y-3",
							children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#00d5ff]/15 text-[#00d5ff]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										className: "h-3 w-3",
										strokeWidth: 3
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground/90",
									children: f
								})]
							}, f))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => toast.info("Checkout em breve"),
							className: "btn-primary mt-10 w-full text-center text-base",
							children: p.cta
						})
					]
				}, p.id);
			})
		})
	] });
}
//#endregion
export { PlansPage as component };
