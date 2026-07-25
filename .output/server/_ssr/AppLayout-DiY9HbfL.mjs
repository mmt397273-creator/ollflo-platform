import { a as __toESM } from "../_runtime.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { I as require_jsx_runtime, L as require_react, g as Link, l as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Gem, D as Image, L as Clapperboard, M as FileText, R as CircleUserRound, a as User, n as X, u as Sparkles, w as LayoutDashboard, x as Menu, y as Package } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AppLayout-DiY9HbfL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		to: "/dashboard",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/produtos",
		label: "Produtos",
		icon: Package
	},
	{
		to: "/criar-avatar",
		label: "Criar Avatar",
		icon: CircleUserRound
	},
	{
		to: "/criar-criativo",
		label: "Criar Imagem",
		icon: Image
	},
	{
		to: "/criar-roteiro",
		label: "Criar Roteiro",
		icon: FileText
	},
	{
		to: "/criar-video",
		label: "Criar Vídeo",
		icon: Clapperboard
	},
	{
		to: "/planos",
		label: "Planos",
		icon: Gem
	},
	{
		to: "/conta",
		label: "Conta",
		icon: User
	}
];
function AppLayout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopNav, { pathname: useRouterState({ select: (s) => s.location.pathname }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "mx-auto max-w-7xl px-5 pb-24 pt-24 md:pt-28",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
function TopNav({ pathname }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "fixed inset-x-0 top-0 z-40 border-b border-[#1a1a1a] bg-[#050505]/75 backdrop-blur-xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/dashboard",
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#00d5ff] to-[#0088aa] shadow-[0_0_24px_rgba(0,213,255,0.5)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
							className: "h-4 w-4 text-[#001318]",
							strokeWidth: 2.5
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[15px] font-semibold tracking-tight",
						children: ["Ollflo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#00d5ff]",
							children: " Platform"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-0.5 rounded-full border border-[#222] bg-[#0a0a0a]/70 px-1.5 py-1 backdrop-blur lg:flex",
					children: NAV.map((n) => {
						const active = pathname === n.to || n.to !== "/" && pathname.startsWith(n.to);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: n.to,
							className: `relative rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors ${active ? "text-[#00d5ff]" : "text-neutral-400 hover:text-white"}`,
							children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								layoutId: "nav-pill",
								className: "absolute inset-0 rounded-full bg-[#00d5ff]/10 ring-1 ring-inset ring-[#00d5ff]/30",
								transition: {
									type: "spring",
									stiffness: 380,
									damping: 32
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative",
								children: n.label
							})]
						}, n.to);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setOpen((v) => !v),
					className: "grid h-10 w-10 place-items-center rounded-full border border-[#222] bg-[#0a0a0a] text-neutral-300 lg:hidden",
					"aria-label": "Menu",
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-4 w-4" })
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: {
				opacity: 0,
				y: -8
			},
			animate: {
				opacity: 1,
				y: 0
			},
			className: "border-t border-[#1a1a1a] bg-[#050505]/95 backdrop-blur-xl lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid max-w-7xl gap-1 px-5 py-4",
				children: NAV.map((n) => {
					const active = pathname === n.to || n.to !== "/" && pathname.startsWith(n.to);
					const Icon = n.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: n.to,
						onClick: () => setOpen(false),
						className: `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${active ? "bg-[#00d5ff]/10 text-[#00d5ff] ring-1 ring-[#00d5ff]/25" : "text-neutral-300 hover:bg-white/[0.03]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "h-4 w-4",
							strokeWidth: 1.6
						}), n.label]
					}, n.to);
				})
			})
		})]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-[#1a1a1a] bg-[#050505]/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-neutral-500 md:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-[#00d5ff] to-[#0088aa]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
							className: "h-3 w-3 text-[#001318]",
							strokeWidth: 2.5
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium text-neutral-300",
						children: "Ollflo Platform"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-neutral-600",
						children: ["© ", (/* @__PURE__ */ new Date()).getFullYear()]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/planos",
						className: "hover:text-neutral-300",
						children: "Planos"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/conta",
						className: "hover:text-neutral-300",
						children: "Conta"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hover:text-neutral-300",
						children: "Suporte"
					})
				]
			})]
		})
	});
}
function PageHeader({ eyebrow, title, description, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-10 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 inline-flex items-center gap-2 rounded-full border border-[#00d5ff]/25 bg-[#00d5ff]/5 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[#00d5ff] shadow-[0_0_8px_rgba(0,213,255,0.8)]" }), eyebrow]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-semibold tracking-tight text-gradient-cyan md:text-5xl",
					children: title
				}),
				description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-[15px] leading-relaxed text-neutral-400",
					children: description
				})
			]
		}), action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "shrink-0",
			children: action
		})]
	});
}
//#endregion
export { PageHeader as n, AppLayout as t };
