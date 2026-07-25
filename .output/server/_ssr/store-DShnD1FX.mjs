import { a as __toESM } from "../_runtime.mjs";
import { I as require_jsx_runtime, L as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-DShnD1FX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Ctx = (0, import_react.createContext)(null);
function useLS(key, initial) {
	const [v, setV] = (0, import_react.useState)(initial);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(key);
			if (raw) setV(JSON.parse(raw));
		} catch {}
	}, [key]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(key, JSON.stringify(v));
		} catch {}
	}, [key, v]);
	return [v, setV];
}
function StoreProvider({ children }) {
	const [favorites, setFavorites] = useLS("cai.favs", []);
	const [videoFavorites, setVideoFavorites] = useLS("cai.vfavs", []);
	const [selectedProductId, setSelectedProductId] = useLS("cai.product", null);
	const [avatar, setAvatar] = useLS("cai.avatar", null);
	const [history, setHistory] = useLS("cai.history", []);
	const [plan, setPlan] = useLS("cai.plan", "Free");
	const toggleFavorite = (id) => setFavorites((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]);
	const toggleVideoFavorite = (id) => setVideoFavorites((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]);
	const addHistory = (h) => {
		setHistory((prev) => [{
			id: crypto.randomUUID(),
			date: (/* @__PURE__ */ new Date()).toISOString(),
			...h
		}, ...prev].slice(0, 100));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value: {
			favorites,
			toggleFavorite,
			videoFavorites,
			toggleVideoFavorite,
			selectedProductId,
			setSelectedProductId,
			avatar,
			setAvatar,
			history,
			addHistory,
			plan,
			setPlan
		},
		children
	});
}
function useStore() {
	const c = (0, import_react.useContext)(Ctx);
	if (!c) throw new Error("useStore must be used inside StoreProvider");
	return c;
}
//#endregion
export { useStore as n, StoreProvider as t };
