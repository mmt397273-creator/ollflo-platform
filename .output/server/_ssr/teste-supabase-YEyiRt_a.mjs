import { t as supabase } from "./supabase-D5IcfJA8.mjs";
import { I as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/teste-supabase-YEyiRt_a.js
var import_jsx_runtime = require_jsx_runtime();
function TesteSupabase() {
	async function testar() {
		const { data, error } = await supabase.from("teste").select("*");
		console.log(data);
		console.log(error);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Teste Supabase" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: testar,
			className: "btn-primary",
			children: "Testar conexão"
		})]
	});
}
//#endregion
export { TesteSupabase as component };
