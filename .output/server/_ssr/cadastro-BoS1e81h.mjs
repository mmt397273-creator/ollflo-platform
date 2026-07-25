import { a as __toESM } from "../_runtime.mjs";
import { i as signUp } from "./auth-DB_SS4Yf.mjs";
import { I as require_jsx_runtime, L as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cadastro-BoS1e81h.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CadastroPage() {
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	async function handleCadastro(e) {
		e.preventDefault();
		const { error } = await signUp(email, password);
		if (error) {
			alert(error.message);
			return;
		}
		alert("Conta criada com sucesso!");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-black",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mb-6 text-center text-3xl font-bold text-white",
				children: "Criar Conta"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleCadastro,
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
						children: "Criar Conta"
					})
				]
			})]
		})
	});
}
//#endregion
export { CadastroPage as component };
