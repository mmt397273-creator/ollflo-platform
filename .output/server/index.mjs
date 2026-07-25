globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/logo.png": {
		"type": "image/png",
		"etag": "\"115ba-tUQGMtuBx3w+RYSz00PgQeMfTec\"",
		"mtime": "2026-07-25T01:04:57.253Z",
		"size": 71098,
		"path": "../public/logo.png"
	},
	"/android-chrome-192x192.png/android-chrome-192x192.png": {
		"type": "image/png",
		"etag": "\"11679-xjqbnmRTnsqNjkj6y8cAdiGUU1M\"",
		"mtime": "2026-07-25T01:20:04.515Z",
		"size": 71289,
		"path": "../public/android-chrome-192x192.png/android-chrome-192x192.png"
	},
	"/assets/auth-B9qDe7fX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"168-bwuM6HJ5NdKgDTSBq56HZnZqVkM\"",
		"mtime": "2026-07-25T18:11:50.235Z",
		"size": 360,
		"path": "../public/assets/auth-B9qDe7fX.js"
	},
	"/assets/cadastro-MmAXqR_c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c0-/fEeqYt4LeIy9Ln/9IP08bmV7SI\"",
		"mtime": "2026-07-25T18:11:50.237Z",
		"size": 1216,
		"path": "../public/assets/cadastro-MmAXqR_c.js"
	},
	"/favicon-transparent.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"21462-2lkfdVg9q/XogPKnsFy2NigmbRs\"",
		"mtime": "2026-07-25T01:55:24.575Z",
		"size": 136290,
		"path": "../public/favicon-transparent.ico"
	},
	"/assets/check-CAbYOGx3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"71-Vj+pD3YNwRL4rXq6P8M+Qgqmx34\"",
		"mtime": "2026-07-25T18:11:50.237Z",
		"size": 113,
		"path": "../public/assets/check-CAbYOGx3.js"
	},
	"/assets/criar-avatar-nn4q-Jou.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"116c-CjaTnuVc3JLMhaf4HVcJ/mcnGms\"",
		"mtime": "2026-07-25T18:11:50.238Z",
		"size": 4460,
		"path": "../public/assets/criar-avatar-nn4q-Jou.js"
	},
	"/assets/conta-B_8ig7hQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc3-X9b3mDxeso9eQo3yBVJh1jfflAI\"",
		"mtime": "2026-07-25T18:11:50.237Z",
		"size": 3267,
		"path": "../public/assets/conta-B_8ig7hQ.js"
	},
	"/assets/copy-G9HUb5Bd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e1-+tTKRyzbtW+JdOCW5hcigA1kksM\"",
		"mtime": "2026-07-25T18:11:50.238Z",
		"size": 225,
		"path": "../public/assets/copy-G9HUb5Bd.js"
	},
	"/assets/criar-criativo-CK8mDghf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22f2-432FBN9jGUjy0KinSrPQ+XQNae4\"",
		"mtime": "2026-07-25T18:11:50.240Z",
		"size": 8946,
		"path": "../public/assets/criar-criativo-CK8mDghf.js"
	},
	"/assets/criar-roteiro-DDhcf5WV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fe5-hZl/IRS5WqQk4IMmfU5l5mjdBu4\"",
		"mtime": "2026-07-25T18:11:50.241Z",
		"size": 4069,
		"path": "../public/assets/criar-roteiro-DDhcf5WV.js"
	},
	"/assets/criar-video-BwE5bnhO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1060-fsMch1MPjePzg4nebJVxqMZmYhY\"",
		"mtime": "2026-07-25T18:11:50.243Z",
		"size": 4192,
		"path": "../public/assets/criar-video-BwE5bnhO.js"
	},
	"/android-chrome-512x512.png/android-chrome-512x512.png": {
		"type": "image/png",
		"etag": "\"117b6-Tuhd0gWujp0LwOolV+Zb0kiAijI\"",
		"mtime": "2026-07-25T01:25:10.141Z",
		"size": 71606,
		"path": "../public/android-chrome-512x512.png/android-chrome-512x512.png"
	},
	"/assets/dashboard-BXvOEKKC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3775-sZxAc3+oxQtPejsINbqnp1NhmPw\"",
		"mtime": "2026-07-25T18:11:50.243Z",
		"size": 14197,
		"path": "../public/assets/dashboard-BXvOEKKC.js"
	},
	"/assets/external-link-hjet1T09.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f0-wrsIF8cfhoLz3lxrYogrIEvRlpQ\"",
		"mtime": "2026-07-25T18:11:50.243Z",
		"size": 240,
		"path": "../public/assets/external-link-hjet1T09.js"
	},
	"/assets/history-BGQfwihW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e2-GaKrL4GqVjA3deqokxnZsY8yjpo\"",
		"mtime": "2026-07-25T18:11:50.243Z",
		"size": 226,
		"path": "../public/assets/history-BGQfwihW.js"
	},
	"/apple-touch-icon.png/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"11710-AVWhuX+uT7FlyGZoEEKm0OejaUE\"",
		"mtime": "2026-07-25T01:23:18.819Z",
		"size": 71440,
		"path": "../public/apple-touch-icon.png/apple-touch-icon.png"
	},
	"/assets/historico-ClRPclf-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"995-3RTgZNMexDCbX2ZEAjPmeQAuBzM\"",
		"mtime": "2026-07-25T18:11:50.243Z",
		"size": 2453,
		"path": "../public/assets/historico-ClRPclf-.js"
	},
	"/assets/login-C9Xuph_g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5b1-Qr3C/uTvzudHDsVe0aFNc8jdPWI\"",
		"mtime": "2026-07-25T18:11:50.246Z",
		"size": 1457,
		"path": "../public/assets/login-C9Xuph_g.js"
	},
	"/assets/products-wqMObLJZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d1-fnLpw4fQVDKLBmxwAmmgG79/6gE\"",
		"mtime": "2026-07-25T18:11:50.248Z",
		"size": 1745,
		"path": "../public/assets/products-wqMObLJZ.js"
	},
	"/assets/produtos-COq0gMLQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1466-WGdwDkqx6m4K8+Dp2RNU6i4D1/s\"",
		"mtime": "2026-07-25T18:11:50.248Z",
		"size": 5222,
		"path": "../public/assets/produtos-COq0gMLQ.js"
	},
	"/assets/planos-CFH4qxJ9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fda-0ZO9Ea91vjq8CuG9SbpbzJReZ8w\"",
		"mtime": "2026-07-25T18:11:50.248Z",
		"size": 4058,
		"path": "../public/assets/planos-CFH4qxJ9.js"
	},
	"/favicon-16x16.png/favicon-16x16.png": {
		"type": "image/png",
		"etag": "\"1153c-QWPXsyLRWgsnzJjTe4XFWbEVZqI\"",
		"mtime": "2026-07-25T01:13:21.652Z",
		"size": 70972,
		"path": "../public/favicon-16x16.png/favicon-16x16.png"
	},
	"/assets/index-Chm4CBdT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7ac3a-oipJjRmNa1VFONMXM89z4GdfYqc\"",
		"mtime": "2026-07-25T18:11:50.233Z",
		"size": 502842,
		"path": "../public/assets/index-Chm4CBdT.js"
	},
	"/assets/hero-mockup-BXqNUzqP.png": {
		"type": "image/png",
		"etag": "\"9790d-V5BrodiXkoRkHfG1Q2Jp1oHiTFA\"",
		"mtime": "2026-07-25T18:11:50.259Z",
		"size": 620813,
		"path": "../public/assets/hero-mockup-BXqNUzqP.png"
	},
	"/assets/PromptResult-Bz_csDsq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c9d-t744WgpsWgf1EQLwU0xHUOg4M0E\"",
		"mtime": "2026-07-25T18:11:50.233Z",
		"size": 3229,
		"path": "../public/assets/PromptResult-Bz_csDsq.js"
	},
	"/assets/rocket-Bz_R60Ef.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b9-y6oWzAz5Hm6PSHd/Mzw2q7mnGsA\"",
		"mtime": "2026-07-25T18:11:50.248Z",
		"size": 441,
		"path": "../public/assets/rocket-Bz_R60Ef.js"
	},
	"/assets/search-CJVDY8DU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a3-WLkgEsZ4XrfRUKT18hY+DYLNSNU\"",
		"mtime": "2026-07-25T18:11:50.253Z",
		"size": 163,
		"path": "../public/assets/search-CJVDY8DU.js"
	},
	"/assets/react-Od-laFSK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"209c-bKsuzvfV0XeNcw487SQwNkAhbYI\"",
		"mtime": "2026-07-25T18:11:50.248Z",
		"size": 8348,
		"path": "../public/assets/react-Od-laFSK.js"
	},
	"/assets/sparkles-W-ZigeLG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e3-Jahq7DbD7nFHhn1a6EDCXlIThq8\"",
		"mtime": "2026-07-25T18:11:50.254Z",
		"size": 483,
		"path": "../public/assets/sparkles-W-ZigeLG.js"
	},
	"/assets/routes-CRvcggv7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"705e-OqAvt9dJ76apMQxtPGyjmrMXCoc\"",
		"mtime": "2026-07-25T18:11:50.248Z",
		"size": 28766,
		"path": "../public/assets/routes-CRvcggv7.js"
	},
	"/assets/styles-CR2mwsN7.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1b396-JKg8rdgIg+bQOueeYqzPBXSfmH4\"",
		"mtime": "2026-07-25T18:11:50.259Z",
		"size": 111510,
		"path": "../public/assets/styles-CR2mwsN7.css"
	},
	"/assets/videos-DMBQ7eDJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b4d-6+c7TxbxuMS8LqEExzuT4TyzBSU\"",
		"mtime": "2026-07-25T18:11:50.255Z",
		"size": 2893,
		"path": "../public/assets/videos-DMBQ7eDJ.js"
	},
	"/assets/teste-supabase-BTtiZdWh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"198-XhRKzh9BO04j1Pv5KTzqIy3BDXE\"",
		"mtime": "2026-07-25T18:11:50.255Z",
		"size": 408,
		"path": "../public/assets/teste-supabase-BTtiZdWh.js"
	},
	"/assets/wand-sparkles-r_3GvJ9B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f6-1H1j/AYAzH+m4tniesEVeMAhrws\"",
		"mtime": "2026-07-25T18:11:50.255Z",
		"size": 502,
		"path": "../public/assets/wand-sparkles-r_3GvJ9B.js"
	},
	"/assets/videos-movimento-xTm2mKRg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cbc-ofDsfn25abYcKC40/Bhzvc5qU68\"",
		"mtime": "2026-07-25T18:11:50.255Z",
		"size": 3260,
		"path": "../public/assets/videos-movimento-xTm2mKRg.js"
	},
	"/assets/zap-iBNA_5my.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ea-cXZlLDXzQ86KygS4mUjmq9mooLw\"",
		"mtime": "2026-07-25T18:11:50.259Z",
		"size": 490,
		"path": "../public/assets/zap-iBNA_5my.js"
	},
	"/assets/supabase-4hDWeKaE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32005-K29pepsY+4BXgCHqfZUvgTXl/Gc\"",
		"mtime": "2026-07-25T18:11:50.254Z",
		"size": 204805,
		"path": "../public/assets/supabase-4hDWeKaE.js"
	},
	"/favicon-32x32.png/favicon-32x32.png": {
		"type": "image/png",
		"etag": "\"11628-6i8YS7Gmo0/EZTivfCNDRYyoAjo\"",
		"mtime": "2026-07-25T01:17:24.097Z",
		"size": 71208,
		"path": "../public/favicon-32x32.png/favicon-32x32.png"
	},
	"/og-image.png/og-image.png": {
		"type": "image/png",
		"etag": "\"136755-lOx0o/ij3lKPchnGaYY9oqGYrnk\"",
		"mtime": "2026-07-25T01:26:17.013Z",
		"size": 1271637,
		"path": "../public/og-image.png/og-image.png"
	},
	"/images/avatars/expressao-confiante.png": {
		"type": "image/png",
		"etag": "\"168ca9-KaO6mLsggIQeIfV3anV05h9j/k8\"",
		"mtime": "2026-07-18T16:56:42.070Z",
		"size": 1477801,
		"path": "../public/images/avatars/expressao-confiante.png"
	},
	"/images/avatars/expressao-elegante.png": {
		"type": "image/png",
		"etag": "\"138d5c-3Q30CPa7GvRXgQErVumCMVjH5dc\"",
		"mtime": "2026-07-18T16:56:55.318Z",
		"size": 1281372,
		"path": "../public/images/avatars/expressao-elegante.png"
	},
	"/images/avatars/expressao-natural.png": {
		"type": "image/png",
		"etag": "\"16240f-/XZJENviY3c6+Zo5UA7m/2sf0+0\"",
		"mtime": "2026-07-18T16:56:18.771Z",
		"size": 1451023,
		"path": "../public/images/avatars/expressao-natural.png"
	},
	"/images/avatars/expressao-sorrindo.png": {
		"type": "image/png",
		"etag": "\"16448e-qzjY6t7GM3kSY5qTT3UkE4OBaaE\"",
		"mtime": "2026-07-18T16:56:28.468Z",
		"size": 1459342,
		"path": "../public/images/avatars/expressao-sorrindo.png"
	},
	"/images/avatars/expressao-serio.png": {
		"type": "image/png",
		"etag": "\"160911-2SupaWzS/eRl1MKaqQ9aBKUhu3Q\"",
		"mtime": "2026-07-18T16:56:35.562Z",
		"size": 1444113,
		"path": "../public/images/avatars/expressao-serio.png"
	},
	"/images/avatars/cabelo-castanho.png": {
		"type": "image/png",
		"etag": "\"2a5e16-HuaTV0UZ2elWYWlS1nY9NiQ/fdI\"",
		"mtime": "2026-07-18T16:38:16.460Z",
		"size": 2776598,
		"path": "../public/images/avatars/cabelo-castanho.png"
	},
	"/images/avatars/cabelo-preto.png": {
		"type": "image/png",
		"etag": "\"2c6236-O5WjQgBLYAle0EF2c6VOlGkXPrg\"",
		"mtime": "2026-07-18T16:38:09.415Z",
		"size": 2908726,
		"path": "../public/images/avatars/cabelo-preto.png"
	},
	"/images/avatars/cabelo-grisalho.png": {
		"type": "image/png",
		"etag": "\"2885e5-7Ub5q+P3Cu8Fg+21kSQE5vROFhA\"",
		"mtime": "2026-07-18T16:38:40.407Z",
		"size": 2655717,
		"path": "../public/images/avatars/cabelo-grisalho.png"
	},
	"/images/avatars/idade-adulto.png": {
		"type": "image/png",
		"etag": "\"16a3c7-/U7Ma6SuBoZUSFJRHQbqStF3mjQ\"",
		"mtime": "2026-07-18T16:47:19.416Z",
		"size": 1483719,
		"path": "../public/images/avatars/idade-adulto.png"
	},
	"/images/avatars/idade-jovem.png": {
		"type": "image/png",
		"etag": "\"16240f-/XZJENviY3c6+Zo5UA7m/2sf0+0\"",
		"mtime": "2026-07-18T16:47:11.994Z",
		"size": 1451023,
		"path": "../public/images/avatars/idade-jovem.png"
	},
	"/images/avatars/cabelo-ruivo.png": {
		"type": "image/png",
		"etag": "\"26e25a-dakN6JrSkBoy8z/jx5DbYa7mGMI\"",
		"mtime": "2026-07-18T16:38:31.497Z",
		"size": 2548314,
		"path": "../public/images/avatars/cabelo-ruivo.png"
	},
	"/images/avatars/pele-negra.png": {
		"type": "image/png",
		"etag": "\"128e4e-Td/HtX4ZuCA7DCOAa19E2LNbfSY\"",
		"mtime": "2026-07-18T15:59:29.237Z",
		"size": 1216078,
		"path": "../public/images/avatars/pele-negra.png"
	},
	"/images/avatars/pele-branca.png": {
		"type": "image/png",
		"etag": "\"1075c7-WhH0L0jTWaKuh3ZbmSkKZIS69r0\"",
		"mtime": "2026-07-18T15:55:52.417Z",
		"size": 1078727,
		"path": "../public/images/avatars/pele-branca.png"
	},
	"/images/avatars/pele-asiatica.png": {
		"type": "image/png",
		"etag": "\"118ac0-are7Rtp1kHFTiORuLYvbRAV//VY\"",
		"mtime": "2026-07-18T15:59:38.151Z",
		"size": 1149632,
		"path": "../public/images/avatars/pele-asiatica.png"
	},
	"/images/avatars/pele-parda.png": {
		"type": "image/png",
		"etag": "\"125e5f-wCpHrk6523qdyWEOrx7oVuQ32Lk\"",
		"mtime": "2026-07-18T15:59:25.361Z",
		"size": 1203807,
		"path": "../public/images/avatars/pele-parda.png"
	},
	"/images/avatars/cabelo-loiro.png": {
		"type": "image/png",
		"etag": "\"282bd0-E0iw/AUzbDdA69+JZZFtvq2tb10\"",
		"mtime": "2026-07-18T16:38:24.125Z",
		"size": 2632656,
		"path": "../public/images/avatars/cabelo-loiro.png"
	},
	"/images/avatars/olhos-azul.png": {
		"type": "image/png",
		"etag": "\"1a0dc0-nTwaItmI1W1fbTk30ZwcQBHR3qA\"",
		"mtime": "2026-07-18T16:22:05.658Z",
		"size": 1707456,
		"path": "../public/images/avatars/olhos-azul.png"
	},
	"/images/avatars/homem.png": {
		"type": "image/png",
		"etag": "\"1b843b-1zeOdUl2UmNKsfai/yGljUxzGgM\"",
		"mtime": "2026-07-18T15:48:15.920Z",
		"size": 1803323,
		"path": "../public/images/avatars/homem.png"
	},
	"/images/avatars/olhos-mel.png": {
		"type": "image/png",
		"etag": "\"1b062c-W/j/xamXX+uGuKCFVOyY16+mVD8\"",
		"mtime": "2026-07-18T16:26:53.733Z",
		"size": 1771052,
		"path": "../public/images/avatars/olhos-mel.png"
	},
	"/images/avatars/olhos-preto.png": {
		"type": "image/png",
		"etag": "\"1c369f-9dM86+0WUXi1aJJlQ7Gu7UyBulY\"",
		"mtime": "2026-07-18T16:27:39.889Z",
		"size": 1848991,
		"path": "../public/images/avatars/olhos-preto.png"
	},
	"/images/avatars/olhos-verde.png": {
		"type": "image/png",
		"etag": "\"1a8892-UzPYXKrl6xrFdbxnGjKGi53J7bQ\"",
		"mtime": "2026-07-18T16:26:39.615Z",
		"size": 1738898,
		"path": "../public/images/avatars/olhos-verde.png"
	},
	"/images/avatars/mulher.png": {
		"type": "image/png",
		"etag": "\"1e7339-BCD95k9PM12xmWXUo2v2Li2amDc\"",
		"mtime": "2026-07-18T15:48:19.654Z",
		"size": 1995577,
		"path": "../public/images/avatars/mulher.png"
	},
	"/images/avatars/olhos-castanho.png": {
		"type": "image/png",
		"etag": "\"1ab318-kORFo+6tyilbYf7W6goyy0ufGeM\"",
		"mtime": "2026-07-18T16:26:44.140Z",
		"size": 1749784,
		"path": "../public/images/avatars/olhos-castanho.png"
	},
	"/images/avatars/roupa-academia.png": {
		"type": "image/png",
		"etag": "\"1c60b7-R+YcGX4KAZLIFQyNNq4eQ9J2vl0\"",
		"mtime": "2026-07-18T17:30:05.205Z",
		"size": 1859767,
		"path": "../public/images/avatars/roupa-academia.png"
	},
	"/images/avatars/roupa-casual.png": {
		"type": "image/png",
		"etag": "\"153f3b-iz+bvTOwESUbyAyvmf5RZJTIf2g\"",
		"mtime": "2026-07-18T17:29:47.126Z",
		"size": 1392443,
		"path": "../public/images/avatars/roupa-casual.png"
	},
	"/images/avatars/roupa-social.png": {
		"type": "image/png",
		"etag": "\"15dd27-b6dPI+gN3Sv2MPWg5V/u5wpza5U\"",
		"mtime": "2026-07-18T17:29:49.775Z",
		"size": 1432871,
		"path": "../public/images/avatars/roupa-social.png"
	},
	"/images/avatars/roupa-luxo.png": {
		"type": "image/png",
		"etag": "\"1ce34c-irgoQB9kvR6Loj9deVmq5rYMEwQ\"",
		"mtime": "2026-07-18T17:29:56.258Z",
		"size": 1893196,
		"path": "../public/images/avatars/roupa-luxo.png"
	},
	"/images/avatars/roupa-praia.png": {
		"type": "image/png",
		"etag": "\"197d5b-NO/SvdZRExiBZOxWqGK+vinphZ0\"",
		"mtime": "2026-07-18T17:30:30.320Z",
		"size": 1670491,
		"path": "../public/images/avatars/roupa-praia.png"
	},
	"/images/avatars/roupa-vestido.png": {
		"type": "image/png",
		"etag": "\"1cdcb6-Ov2ISQJyHv3vW+m7bVoWl0Yh7gM\"",
		"mtime": "2026-07-18T17:30:12.067Z",
		"size": 1891510,
		"path": "../public/images/avatars/roupa-vestido.png"
	},
	"/images/criativo/angulo-3-4.png": {
		"type": "image/png",
		"etag": "\"17a520-OpG8iQTyigm8ohg3dx8yMH12+UE\"",
		"mtime": "2026-07-18T17:56:20.692Z",
		"size": 1549600,
		"path": "../public/images/criativo/angulo-3-4.png"
	},
	"/images/criativo/angulo-perfil.png": {
		"type": "image/png",
		"etag": "\"125d83-C/nXMLq50fUqyX/TXf4k1C0EcDU\"",
		"mtime": "2026-07-18T17:56:24.736Z",
		"size": 1203587,
		"path": "../public/images/criativo/angulo-perfil.png"
	},
	"/images/criativo/angulo-frontal.png": {
		"type": "image/png",
		"etag": "\"156dc0-dwofCFPZN/Fk1Dh1HEbVRD56s3g\"",
		"mtime": "2026-07-18T17:56:31.278Z",
		"size": 1404352,
		"path": "../public/images/criativo/angulo-frontal.png"
	},
	"/images/criativo/cinematica.png": {
		"type": "image/png",
		"etag": "\"16ff88-8hrhWq3rdyQxH6kaTgjBvLxNTxw\"",
		"mtime": "2026-07-18T20:25:45.575Z",
		"size": 1507208,
		"path": "../public/images/criativo/cinematica.png"
	},
	"/images/criativo/estudio-luz.png": {
		"type": "image/png",
		"etag": "\"10e439-8CPcDBE5rxpk/yaOajTtvWL7tDo\"",
		"mtime": "2026-07-18T20:19:01.602Z",
		"size": 1107001,
		"path": "../public/images/criativo/estudio-luz.png"
	},
	"/images/criativo/estudio.png": {
		"type": "image/png",
		"etag": "\"144e27-a/M9n+DywEvMkaHC2xcFkBeJCeI\"",
		"mtime": "2026-07-18T19:50:39.299Z",
		"size": 1330727,
		"path": "../public/images/criativo/estudio.png"
	},
	"/images/criativo/angulo-contra.png": {
		"type": "image/png",
		"etag": "\"194246-Mx4YSpEYjAjl+iCdAvCUDpr0B1Q\"",
		"mtime": "2026-07-18T17:56:14.330Z",
		"size": 1655366,
		"path": "../public/images/criativo/angulo-contra.png"
	},
	"/images/criativo/natural.png": {
		"type": "image/png",
		"etag": "\"11045a-OXpBe4RSh1tf8yorBBzmbASZRqo\"",
		"mtime": "2026-07-18T20:18:53.681Z",
		"size": 1115226,
		"path": "../public/images/criativo/natural.png"
	},
	"/images/criativo/minimalista.png": {
		"type": "image/png",
		"etag": "\"16935b-YkD3g3S6aR+v0wZvpj+S7313974\"",
		"mtime": "2026-07-18T20:37:21.511Z",
		"size": 1479515,
		"path": "../public/images/criativo/minimalista.png"
	},
	"/images/criativo/neon.png": {
		"type": "image/png",
		"etag": "\"172aa9-Si8C30hFc+gakqJqiAxNx7qchoE\"",
		"mtime": "2026-07-18T20:19:09.504Z",
		"size": 1518249,
		"path": "../public/images/criativo/neon.png"
	},
	"/images/criativo/apartamento.png": {
		"type": "image/png",
		"etag": "\"24701b-RBSWZQxT32RVU6cPgsI4bUrEcEs\"",
		"mtime": "2026-07-18T19:46:32.750Z",
		"size": 2387995,
		"path": "../public/images/criativo/apartamento.png"
	},
	"/images/criativo/golden.png": {
		"type": "image/png",
		"etag": "\"1a44b0-1R7FY/HKoMOBIlIFRB8mOh+QfAM\"",
		"mtime": "2026-07-18T20:18:01.891Z",
		"size": 1721520,
		"path": "../public/images/criativo/golden.png"
	},
	"/images/criativo/luxo.png": {
		"type": "image/png",
		"etag": "\"1d2522-sFjrk7jMm18UxjvjoZLrBdl1qCY\"",
		"mtime": "2026-07-18T20:37:27.787Z",
		"size": 1910050,
		"path": "../public/images/criativo/luxo.png"
	},
	"/images/criativo/cinematico.png": {
		"type": "image/png",
		"etag": "\"235188-JL4ABOY+ctOWR/R+Te0a9V8qWyc\"",
		"mtime": "2026-07-18T20:37:41.862Z",
		"size": 2314632,
		"path": "../public/images/criativo/cinematico.png"
	},
	"/images/criativo/escritorio.png": {
		"type": "image/png",
		"etag": "\"23967f-BZumn/thzTCWIdQ2PwN9PcLszFc\"",
		"mtime": "2026-07-18T19:46:50.734Z",
		"size": 2332287,
		"path": "../public/images/criativo/escritorio.png"
	},
	"/images/criativo/editorial.png": {
		"type": "image/png",
		"etag": "\"2510c6-C0Uzo0utvcb3Xz2APKnmnC+5xVk\"",
		"mtime": "2026-07-18T20:37:47.929Z",
		"size": 2429126,
		"path": "../public/images/criativo/editorial.png"
	},
	"/images/criativo/praia.png": {
		"type": "image/png",
		"etag": "\"243c3e-XYI+rwau1RzoqQrh9i/zJda+AsY\"",
		"mtime": "2026-07-18T19:46:43.259Z",
		"size": 2374718,
		"path": "../public/images/criativo/praia.png"
	},
	"/images/products/p1.png": {
		"type": "image/png",
		"etag": "\"1eeac6-mt2VkryimvhGT02PNmHuVL/xSCk\"",
		"mtime": "2026-07-18T08:24:31.607Z",
		"size": 2026182,
		"path": "../public/images/products/p1.png"
	},
	"/images/products/p11.png": {
		"type": "image/png",
		"etag": "\"143e4d-a3bz69KRyzSywvNWxmDbrq2KHJw\"",
		"mtime": "2026-07-18T08:19:57.360Z",
		"size": 1326669,
		"path": "../public/images/products/p11.png"
	},
	"/images/products/p10.png": {
		"type": "image/png",
		"etag": "\"155439-rDzwszW+EavNfYfCLPnlXYyrOr8\"",
		"mtime": "2026-07-18T08:19:52.089Z",
		"size": 1397817,
		"path": "../public/images/products/p10.png"
	},
	"/images/criativo/vibrante.png": {
		"type": "image/png",
		"etag": "\"239871-UR0sM9yOt2mmEighZmh/A0Y0a0M\"",
		"mtime": "2026-07-18T20:37:33.981Z",
		"size": 2332785,
		"path": "../public/images/criativo/vibrante.png"
	},
	"/images/criativo/natureza.png": {
		"type": "image/png",
		"etag": "\"2c1f15-BkpDxryq0aFIywqmoUylBg4YkqY\"",
		"mtime": "2026-07-18T19:46:57.927Z",
		"size": 2891541,
		"path": "../public/images/criativo/natureza.png"
	},
	"/images/criativo/rua.png": {
		"type": "image/png",
		"etag": "\"2a5e5b-en20U2AXLLj72lVlYYaUC7BMzpw\"",
		"mtime": "2026-07-18T19:46:36.554Z",
		"size": 2776667,
		"path": "../public/images/criativo/rua.png"
	},
	"/images/products/p12.png": {
		"type": "image/png",
		"etag": "\"19b4ee-y52KekJOUeriuSP675k4XFC6qdk\"",
		"mtime": "2026-07-18T08:20:05.915Z",
		"size": 1684718,
		"path": "../public/images/products/p12.png"
	},
	"/images/products/p2.png": {
		"type": "image/png",
		"etag": "\"1442c4-i5mvo/PjjQ0riwblZ2wiuyaE2aY\"",
		"mtime": "2026-07-18T07:59:15.890Z",
		"size": 1327812,
		"path": "../public/images/products/p2.png"
	},
	"/images/products/p6.png": {
		"type": "image/png",
		"etag": "\"e8c49-m2zOe77kneRiObQo3Bx0TBoePY8\"",
		"mtime": "2026-07-18T08:19:16.063Z",
		"size": 953417,
		"path": "../public/images/products/p6.png"
	},
	"/images/products/p13.png": {
		"type": "image/png",
		"etag": "\"1d4b77-QLdJTbSjjVKGU1JOOTHP4qHiTxA\"",
		"mtime": "2026-07-18T08:30:29.924Z",
		"size": 1919863,
		"path": "../public/images/products/p13.png"
	},
	"/images/products/p8.png": {
		"type": "image/png",
		"etag": "\"d50b2-WxHe4algpZdmB2falfdRia8kOi0\"",
		"mtime": "2026-07-18T08:19:35.000Z",
		"size": 872626,
		"path": "../public/images/products/p8.png"
	},
	"/images/products/p3.png": {
		"type": "image/png",
		"etag": "\"178528-ayY0KqQy50DMptojMChdfADfv1E\"",
		"mtime": "2026-07-18T08:00:45.936Z",
		"size": 1541416,
		"path": "../public/images/products/p3.png"
	},
	"/images/products/p4.png": {
		"type": "image/png",
		"etag": "\"156863-iNBVPPs2MPQ19BcfMUIm5F3Gueg\"",
		"mtime": "2026-07-18T08:01:43.866Z",
		"size": 1402979,
		"path": "../public/images/products/p4.png"
	},
	"/images/products/p7.png": {
		"type": "image/png",
		"etag": "\"12fae2-idaB4JElDZ1K2ncrPDMJ9xra9e8\"",
		"mtime": "2026-07-18T08:19:24.567Z",
		"size": 1243874,
		"path": "../public/images/products/p7.png"
	},
	"/images/products/p5.png": {
		"type": "image/png",
		"etag": "\"192922-BZ7ajWr0zc5AJQ6eeR9MLjf0cUM\"",
		"mtime": "2026-07-18T08:03:43.361Z",
		"size": 1648930,
		"path": "../public/images/products/p5.png"
	},
	"/images/home/video/vd4.png": {
		"type": "image/png",
		"etag": "\"174d3f-TIinmX14gTdclHobV3phSJBkseU\"",
		"mtime": "2026-07-18T21:20:52.142Z",
		"size": 1527103,
		"path": "../public/images/home/video/vd4.png"
	},
	"/images/home/video/vd5.png": {
		"type": "image/png",
		"etag": "\"15dd27-b6dPI+gN3Sv2MPWg5V/u5wpza5U\"",
		"mtime": "2026-07-18T21:21:00.759Z",
		"size": 1432871,
		"path": "../public/images/home/video/vd5.png"
	},
	"/images/products/p9.png": {
		"type": "image/png",
		"etag": "\"19050d-ZjOoEjHF8U+SkpoPDDKjYIFGu0A\"",
		"mtime": "2026-07-18T08:19:44.000Z",
		"size": 1639693,
		"path": "../public/images/products/p9.png"
	},
	"/images/home/video/vd1.png": {
		"type": "image/png",
		"etag": "\"1e14aa-fP4pEzX8L0XznRIRSV9xWizvKpk\"",
		"mtime": "2026-07-18T21:20:18.881Z",
		"size": 1971370,
		"path": "../public/images/home/video/vd1.png"
	},
	"/images/home/video/vd2.png": {
		"type": "image/png",
		"etag": "\"1ee8c3-PqItdCADLXEXSRfmG5XLLtPS6tg\"",
		"mtime": "2026-07-18T21:20:23.728Z",
		"size": 2025667,
		"path": "../public/images/home/video/vd2.png"
	},
	"/images/home/video/vd6.png": {
		"type": "image/png",
		"etag": "\"192922-BZ7ajWr0zc5AJQ6eeR9MLjf0cUM\"",
		"mtime": "2026-07-18T21:21:17.769Z",
		"size": 1648930,
		"path": "../public/images/home/video/vd6.png"
	},
	"/images/home/avatar/av3.png": {
		"type": "image/png",
		"etag": "\"128e4e-Td/HtX4ZuCA7DCOAa19E2LNbfSY\"",
		"mtime": "2026-07-18T21:06:14.454Z",
		"size": 1216078,
		"path": "../public/images/home/avatar/av3.png"
	},
	"/images/home/avatar/av2.png": {
		"type": "image/png",
		"etag": "\"1a0dc0-nTwaItmI1W1fbTk30ZwcQBHR3qA\"",
		"mtime": "2026-07-18T21:06:08.551Z",
		"size": 1707456,
		"path": "../public/images/home/avatar/av2.png"
	},
	"/images/home/video/vd3.png": {
		"type": "image/png",
		"etag": "\"22e5d7-no/MiTbpYexCvSd2xHuLeRmXTOs\"",
		"mtime": "2026-07-18T21:20:36.735Z",
		"size": 2287063,
		"path": "../public/images/home/video/vd3.png"
	},
	"/images/home/avatar/av1.png": {
		"type": "image/png",
		"etag": "\"26e25a-dakN6JrSkBoy8z/jx5DbYa7mGMI\"",
		"mtime": "2026-07-18T21:05:54.272Z",
		"size": 2548314,
		"path": "../public/images/home/avatar/av1.png"
	},
	"/images/home/criativo/im2.png": {
		"type": "image/png",
		"etag": "\"156dc0-dwofCFPZN/Fk1Dh1HEbVRD56s3g\"",
		"mtime": "2026-07-18T21:12:40.081Z",
		"size": 1404352,
		"path": "../public/images/home/criativo/im2.png"
	},
	"/images/home/avatar/av6.png": {
		"type": "image/png",
		"etag": "\"1a8892-UzPYXKrl6xrFdbxnGjKGi53J7bQ\"",
		"mtime": "2026-07-18T21:08:14.496Z",
		"size": 1738898,
		"path": "../public/images/home/avatar/av6.png"
	},
	"/images/home/avatar/av5.png": {
		"type": "image/png",
		"etag": "\"1e7339-BCD95k9PM12xmWXUo2v2Li2amDc\"",
		"mtime": "2026-07-18T21:08:00.879Z",
		"size": 1995577,
		"path": "../public/images/home/avatar/av5.png"
	},
	"/images/home/avatar/av4.png": {
		"type": "image/png",
		"etag": "\"1b843b-1zeOdUl2UmNKsfai/yGljUxzGgM\"",
		"mtime": "2026-07-18T21:06:23.488Z",
		"size": 1803323,
		"path": "../public/images/home/avatar/av4.png"
	},
	"/images/home/criativo/im1.png": {
		"type": "image/png",
		"etag": "\"1a8892-UzPYXKrl6xrFdbxnGjKGi53J7bQ\"",
		"mtime": "2026-07-18T21:08:14.496Z",
		"size": 1738898,
		"path": "../public/images/home/criativo/im1.png"
	},
	"/images/home/criativo/im3.png": {
		"type": "image/png",
		"etag": "\"17a520-OpG8iQTyigm8ohg3dx8yMH12+UE\"",
		"mtime": "2026-07-18T21:12:49.964Z",
		"size": 1549600,
		"path": "../public/images/home/criativo/im3.png"
	},
	"/images/home/criativo/im5.png": {
		"type": "image/png",
		"etag": "\"153f3b-iz+bvTOwESUbyAyvmf5RZJTIf2g\"",
		"mtime": "2026-07-18T21:13:03.953Z",
		"size": 1392443,
		"path": "../public/images/home/criativo/im5.png"
	},
	"/images/home/criativo/im4.png": {
		"type": "image/png",
		"etag": "\"144e27-a/M9n+DywEvMkaHC2xcFkBeJCeI\"",
		"mtime": "2026-07-18T21:13:14.268Z",
		"size": 1330727,
		"path": "../public/images/home/criativo/im4.png"
	},
	"/images/home/roteiro/ro1.png": {
		"type": "image/png",
		"etag": "\"146cbe-2O8b3YFbCLfe19frpqSWafKeJ+w\"",
		"mtime": "2026-07-18T21:16:13.780Z",
		"size": 1338558,
		"path": "../public/images/home/roteiro/ro1.png"
	},
	"/images/home/roteiro/ro2.png": {
		"type": "image/png",
		"etag": "\"125d83-C/nXMLq50fUqyX/TXf4k1C0EcDU\"",
		"mtime": "2026-07-18T21:16:15.412Z",
		"size": 1203587,
		"path": "../public/images/home/roteiro/ro2.png"
	},
	"/images/home/roteiro/ro3.png": {
		"type": "image/png",
		"etag": "\"156dc0-dwofCFPZN/Fk1Dh1HEbVRD56s3g\"",
		"mtime": "2026-07-18T21:16:43.387Z",
		"size": 1404352,
		"path": "../public/images/home/roteiro/ro3.png"
	},
	"/images/home/criativo/im6.png": {
		"type": "image/png",
		"etag": "\"1e263f-3Q8bxNU7oipgYkzsUoCglp0Hu2s\"",
		"mtime": "2026-07-18T21:13:39.810Z",
		"size": 1975871,
		"path": "../public/images/home/criativo/im6.png"
	},
	"/images/home/roteiro/ro6.png": {
		"type": "image/png",
		"etag": "\"17a520-OpG8iQTyigm8ohg3dx8yMH12+UE\"",
		"mtime": "2026-07-18T21:16:19.319Z",
		"size": 1549600,
		"path": "../public/images/home/roteiro/ro6.png"
	},
	"/images/home/roteiro/ro4.png": {
		"type": "image/png",
		"etag": "\"194246-Mx4YSpEYjAjl+iCdAvCUDpr0B1Q\"",
		"mtime": "2026-07-18T21:16:30.059Z",
		"size": 1655366,
		"path": "../public/images/home/roteiro/ro4.png"
	},
	"/images/home/roteiro/ro5.png": {
		"type": "image/png",
		"etag": "\"1e263f-3Q8bxNU7oipgYkzsUoCglp0Hu2s\"",
		"mtime": "2026-07-18T21:17:18.531Z",
		"size": 1975871,
		"path": "../public/images/home/roteiro/ro5.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_dPNsgb = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_dPNsgb
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
