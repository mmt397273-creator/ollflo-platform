import { a as __toESM } from "../_runtime.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as useStore } from "./store-DShnD1FX.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { k as Heart, m as Search, z as Check } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./AppLayout-DsAvmpN9.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as PRODUCTS, t as CATEGORIES } from "./products-Dpx7-EPs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produtos-B6QfXanp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductsPage() {
	const { favorites, toggleFavorite, selectedProductId, setSelectedProductId } = useStore();
	const [q, setQ] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)("Todos");
	const [showFavs, setShowFavs] = (0, import_react.useState)(false);
	const filtered = PRODUCTS.filter((p) => (cat === "Todos" || p.category === cat) && (!showFavs || favorites.includes(p.id)) && p.name.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Catálogo",
			title: "Produtos vencedores",
			description: "Selecione um produto para levá-lo por todo o fluxo de criação — avatar, imagem, roteiro e vídeo."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card mb-8 flex flex-wrap items-center gap-3 p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Buscar produtos…",
					className: "h-11 w-full rounded-full border border-[#222] bg-white/[0.02] pl-11 pr-4 text-sm outline-none focus:border-[#00d5ff]/40"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setShowFavs((v) => !v),
				className: `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${showFavs ? "border-[#00d5ff]/40 bg-[#00d5ff]/15 text-[#00d5ff]" : "border-[#222] bg-white/[0.02] text-neutral-400 hover:text-white"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
					className: "h-4 w-4",
					fill: showFavs ? "currentColor" : "none"
				}), " Favoritos"]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-8 flex flex-wrap gap-2",
			children: CATEGORIES.map((c) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setCat(c),
					className: `rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${cat === c ? "border-[#00d5ff]/50 bg-[#00d5ff]/15 text-[#00d5ff]" : "border-[#222] bg-white/[0.02] text-neutral-400 hover:text-white"}`,
					children: c
				}, c);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: filtered.map((p, i) => {
				const isFav = favorites.includes(p.id);
				const isSel = selectedProductId === p.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 12
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { delay: Math.min(i * .03, .2) },
					className: "glass-card hover-lift group overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[4/3] overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: p.image,
								alt: p.name,
								className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									toggleFavorite(p.id);
									toast.success(isFav ? "Removido dos favoritos" : "Adicionado aos favoritos");
								},
								className: `absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur-md transition-all ${isFav ? "bg-[#00d5ff]/25 text-[#00d5ff] ring-1 ring-[#00d5ff]/50" : "bg-black/40 text-white/80 hover:text-white"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
									className: "h-4 w-4",
									fill: isFav ? "currentColor" : "none"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium backdrop-blur-md",
								children: p.category
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "line-clamp-1 text-[15px] font-semibold",
								children: p.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex items-baseline justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-lg font-semibold text-white",
									children: p.price
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-neutral-400",
									children: ["Comissão ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-[#00d5ff]",
										children: p.commission
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2",
								children: (() => {
									const parse = (s) => parseFloat(s.replace(/[^\d,.-]/g, "").replace(",", "."));
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-300/25",
										children: [Math.round(parse(p.commission) / parse(p.price) * 100), "% de comissão"]
									});
								})()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setSelectedProductId(p.id);
										toast.success("Produto selecionado");
									},
									className: `inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${isSel ? "bg-[#00d5ff]/15 text-[#00d5ff] ring-1 ring-[#00d5ff]/40" : "bg-white/[0.04] text-foreground hover:bg-[#00d5ff]/10"}`,
									children: isSel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), " Selecionado"] }) : "Selecionar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/criar-criativo",
									onClick: () => setSelectedProductId(p.id),
									className: "rounded-xl bg-gradient-to-b from-[#16e6ff] to-[#00b8dd] px-4 py-2.5 text-[13px] font-semibold text-[#001318] shadow-[0_8px_24px_-8px_rgba(0,213,255,0.5)] hover:shadow-[0_12px_40px_-8px_rgba(0,213,255,0.7)]",
									children: "Utilizar"
								})]
							})
						]
					})]
				}, p.id);
			})
		}),
		filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "glass-card grid place-items-center p-14 text-center text-sm text-neutral-400",
			children: "Nenhum produto encontrado."
		})
	] });
}
//#endregion
export { ProductsPage as component };
