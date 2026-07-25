import { a as __toESM } from "../_runtime.mjs";
import { I as require_jsx_runtime, L as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useStore } from "./store-DShnD1FX.mjs";
import { r as WandSparkles } from "../_libs/lucide-react.mjs";
import { n as PageHeader } from "./AppLayout-DiY9HbfL.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as PromptResult, t as ChoiceGrid } from "./PromptResult-CIDz4td5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/criar-avatar-oeDuPD-M.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SEX = ["Homem", "Mulher"];
var SKIN = [
	"Branco",
	"Pardo",
	"Negro",
	"Asiático"
];
var EYES = [
	"Azul",
	"Verde",
	"Castanho",
	"Mel",
	"Preto"
];
var HAIR_COLOR = [
	"Preto",
	"Castanho",
	"Loiro",
	"Ruivo",
	"Grisalho"
];
var HAIR_LENGTH = [
	"Curto",
	"Médio",
	"Longo"
];
var HAIR_STYLE = [
	"Liso",
	"Ondulado",
	"Cacheado",
	"Crespo"
];
var AGE = ["Jovem", "Adulto"];
var EXPRESSION = [
	"Sorrindo",
	"Sério",
	"Confiante",
	"Natural",
	"Elegante"
];
var OUTFIT = [
	"Casual",
	"Social",
	"Luxo",
	"Academia",
	"Vestido",
	"Praia"
];
var SEX_IMG = {
	Homem: "/images/avatars/homem.png",
	Mulher: "/images/avatars/mulher.png"
};
var SKIN_IMG = {
	Branco: "/images/avatars/pele-branca.png",
	Pardo: "/images/avatars/pele-parda.png",
	Negro: "/images/avatars/pele-negra.png",
	"Asiático": "/images/avatars/pele-asiatica.png"
};
var EYES_IMG = {
	Azul: "/images/avatars/olhos-azul.png",
	Verde: "/images/avatars/olhos-verde.png",
	Castanho: "/images/avatars/olhos-castanho.png",
	Mel: "/images/avatars/olhos-mel.png",
	Preto: "/images/avatars/olhos-preto.png"
};
var HAIRCOLOR_IMG = {
	Preto: "/images/avatars/cabelo-preto.png",
	Castanho: "/images/avatars/cabelo-castanho.png",
	Loiro: "/images/avatars/cabelo-loiro.png",
	Ruivo: "/images/avatars/cabelo-ruivo.png",
	Grisalho: "/images/avatars/cabelo-grisalho.png"
};
var AGE_IMG = {
	Jovem: "/images/avatars/idade-jovem.png",
	Adulto: "/images/avatars/idade-adulto.png"
};
var EXPRESSION_IMG = {
	Sorrindo: "/images/avatars/expressao-sorrindo.png",
	Sério: "/images/avatars/expressao-serio.png",
	Confiante: "/images/avatars/expressao-confiante.png",
	Natural: "/images/avatars/expressao-natural.png",
	Elegante: "/images/avatars/expressao-elegante.png"
};
var OUTFIT_IMG = {
	Casual: "/images/avatars/roupa-casual.png",
	Social: "/images/avatars/roupa-social.png",
	Luxo: "/images/avatars/roupa-luxo.png",
	Academia: "/images/avatars/roupa-academia.png",
	Vestido: "/images/avatars/roupa-vestido.png",
	Praia: "/images/avatars/roupa-praia.png"
};
function CreateAvatarPage() {
	const { setAvatar, addHistory } = useStore();
	const [state, setState] = (0, import_react.useState)({});
	const [prompt, setPrompt] = (0, import_react.useState)(null);
	const set = (k) => (v) => setState((s) => ({
		...s,
		[k]: v
	}));
	const generate = () => {
		if ([
			"sex",
			"skin",
			"eyes",
			"hairColor",
			"hairLength",
			"hairStyle",
			"age",
			"expression",
			"outfit"
		].some((k) => !state[k])) {
			toast.error("Preencha todas as opções");
			return;
		}
		const p = `Ultra-realistic photograph of a ${state.age?.toLowerCase()} ${state.sex?.toLowerCase()} with ${state.skin?.toLowerCase()} skin tone, ${state.eyes?.toLowerCase()} eyes, and ${state.hairLength?.toLowerCase()} ${state.hairStyle?.toLowerCase()} ${state.hairColor?.toLowerCase()} hair. Expression: ${state.expression?.toLowerCase()}. Wearing ${state.outfit?.toLowerCase()} outfit styled with attention to detail. Cinematic studio lighting with softbox key light and subtle rim light, shallow depth of field, 85mm lens equivalent, photo-real skin texture with natural pores, sharp focus on eyes. Editorial color grading, hyper-detailed, 8K quality — designed to be used as a consistent AI avatar for commercial content.`;
		setPrompt(p);
		const avatar = {
			sex: state.sex,
			age: state.age,
			skin: state.skin,
			eyes: state.eyes,
			hairColor: state.hairColor,
			hairLength: state.hairLength,
			hairType: state.hairStyle,
			expression: state.expression,
			outfit: state.outfit,
			framing: "Meio corpo",
			environment: "Estúdio",
			prompt: p
		};
		setAvatar(avatar);
		addHistory({
			type: "Avatar",
			productName: `Avatar ${avatar.sex}`,
			status: "Concluído",
			prompt: p
		});
		toast.success("Avatar criado");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Criar Avatar",
			title: "Monte seu avatar com IA",
			description: "Defina o personagem que vai estrelar seus criativos. O prompt gerado é ideal para ChatGPT ou Gemini."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card space-y-8 p-6 md:p-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Sexo",
					options: SEX,
					value: state.sex,
					onChange: set("sex"),
					images: SEX_IMG
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Cor da pele",
					options: SKIN,
					value: state.skin,
					onChange: set("skin"),
					images: SKIN_IMG
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Cor dos olhos",
					options: EYES,
					value: state.eyes,
					onChange: set("eyes"),
					images: EYES_IMG
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Cor do cabelo",
					options: HAIR_COLOR,
					value: state.hairColor,
					onChange: set("hairColor"),
					images: HAIRCOLOR_IMG
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Comprimento",
					options: HAIR_LENGTH,
					value: state.hairLength,
					onChange: set("hairLength")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Estilo do cabelo",
					options: HAIR_STYLE,
					value: state.hairStyle,
					onChange: set("hairStyle")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Idade",
					options: AGE,
					value: state.age,
					onChange: set("age"),
					images: AGE_IMG
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Expressão",
					options: EXPRESSION,
					value: state.expression,
					onChange: set("expression"),
					images: EXPRESSION_IMG
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChoiceGrid, {
					label: "Roupa",
					options: OUTFIT,
					value: state.outfit,
					onChange: set("outfit"),
					images: OUTFIT_IMG
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: generate,
					className: "btn-primary inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "h-4 w-4" }), " Gerar Prompt"]
				}) })
			]
		}),
		prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptResult, { prompt })
	] });
}
//#endregion
export { CreateAvatarPage as component };
