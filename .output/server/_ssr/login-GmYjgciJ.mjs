import { a as __toESM } from "../_runtime.mjs";
import { n as signIn } from "./auth-DB_SS4Yf.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-GmYjgciJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const navigate = useNavigate();
	async function handleLogin(e) {
		e.preventDefault();
		const { data, error } = await signIn(email, password);
		console.log("LOGIN DATA:", data);
		if (error) {
			alert(error.message);
			return;
		}
		alert("Login realizado!");
		navigate({ to: "/dashboard" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-black",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mb-6 text-center text-3xl font-bold text-white",
					children: "Entrar"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleLogin,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "email",
							placeholder: "Seu e-mail",
							value: email,
							onChange: (e) => setEmail(e.target.value),
							className: "w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 text-white"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							placeholder: "Sua senha",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							className: "w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 text-white"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "w-full rounded-lg bg-cyan-500 p-3 font-bold text-black",
							children: "Entrar"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 text-center text-sm text-zinc-400",
					children: [
						"Não tem conta?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/cadastro",
							className: "text-cyan-400",
							children: "Criar agora"
						})
					]
				})
			]
		})
	});
}
//#endregion
export { LoginPage as component };
