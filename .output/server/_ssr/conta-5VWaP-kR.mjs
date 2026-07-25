import { a as __toESM } from "../_runtime.mjs";
import { r as signOut, t as getUser } from "./auth-DB_SS4Yf.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as useStore } from "./store-DShnD1FX.mjs";
import { g as Link, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { O as History, S as LogOut } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./AppLayout-DsAvmpN9.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conta-5VWaP-kR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AccountPage() {
	const { history } = useStore();
	useNavigate();
	const [user, setUser] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		async function loadUser() {
			const data = await getUser();
			console.log("USUÁRIO:", data);
			setUser(data);
		}
		loadUser();
	}, []);
	async function handleLogout() {
		await signOut();
		toast.success("Sessão encerrada");
		window.location.href = "/";
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Conta",
		title: "Seu perfil",
		description: "Gerencie sua conta e suas preferências na Ollflo Platform."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 md:grid-cols-[320px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card p-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-[#00d5ff] to-[#0088aa] text-3xl font-semibold text-[#001318] shadow-[0_0_40px_rgba(0,213,255,0.4)]",
					children: "O"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 text-lg font-semibold",
					children: "Membro Ollflo"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm text-neutral-400",
					children: user?.email ?? "Carregando..."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: handleLogout,
					className: "btn-ghost mt-6 inline-flex w-full items-center justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), "Sair"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "glass-card p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
							children: "Assinatura"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-lg font-semibold",
							children: "Ollflo Platform"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm text-neutral-400",
							children: "Escolha o plano ideal e desbloqueie o uso ilimitado das ferramentas."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/planos",
						className: "btn-primary shrink-0",
						children: "Ver planos"
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-card p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4" }), "Histórico recente"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/historico",
						className: "text-[12px] font-medium text-[#00d5ff] hover:underline",
						children: "Ver tudo"
					})]
				}), history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-neutral-400",
					children: "Nenhum projeto ainda."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-[#1a1a1a]",
					children: history.slice(0, 5).map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-medium",
							children: h.productName ?? h.type
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-neutral-500",
							children: [
								h.type,
								" ·",
								" ",
								new Date(h.date).toLocaleDateString("pt-BR")
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] text-emerald-300",
							children: h.status
						})]
					}, h.id))
				})]
			})]
		})]
	})] });
}
//#endregion
export { AccountPage as component };
