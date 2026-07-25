import { a as __toESM } from "../_runtime.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { t as getUser } from "./auth-DB_SS4Yf.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as ArrowRight, D as Image, L as Clapperboard, M as FileText, R as CircleUserRound, _ as Play, d as ShieldCheck, h as Rocket, o as Trophy, r as WandSparkles, s as TrendingUp, t as Zap, u as Sparkles, v as Percent, y as Package } from "../_libs/lucide-react.mjs";
import { n as PRODUCTS } from "./products-Dpx7-EPs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-ChSDP5HX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HOME_BADGES = [
	{
		label: "Campeão",
		icon: Trophy,
		cls: "bg-amber-400/15 text-amber-300 ring-1 ring-amber-300/30"
	},
	{
		label: "Tendência",
		icon: TrendingUp,
		cls: "bg-[#00d5ff]/15 text-[#00d5ff] ring-1 ring-[#00d5ff]/30"
	},
	{
		label: "Alta Comissão",
		icon: Percent,
		cls: "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-300/30"
	},
	{
		label: "Campeão",
		icon: Trophy,
		cls: "bg-amber-400/15 text-amber-300 ring-1 ring-amber-300/30"
	},
	{
		label: "Tendência",
		icon: TrendingUp,
		cls: "bg-[#00d5ff]/15 text-[#00d5ff] ring-1 ring-[#00d5ff]/30"
	},
	{
		label: "Alta Comissão",
		icon: Percent,
		cls: "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-300/30"
	}
];
var SECTION_TILES = [
	[],
	[
		"/images/home/avatar/av1.png",
		"/images/home/avatar/av2.png",
		"/images/home/avatar/av3.png",
		"/images/home/avatar/av4.png",
		"/images/home/avatar/av5.png",
		"/images/home/avatar/av6.png"
	],
	[
		"/images/home/criativo/im1.png",
		"/images/home/criativo/im2.png",
		"/images/home/criativo/im3.png",
		"/images/home/criativo/im4.png",
		"/images/home/criativo/im5.png",
		"/images/home/criativo/im6.png"
	],
	[
		"/images/home/roteiro/ro1.png",
		"/images/home/roteiro/ro2.png",
		"/images/home/roteiro/ro3.png",
		"/images/home/roteiro/ro4.png",
		"/images/home/roteiro/roteiro5.png",
		"/images/home/roteiro/ro6.png"
	],
	[
		"/images/home/video/vd1.png",
		"/images/home/video/vd2.png",
		"/images/home/video/vd3.png",
		"/images/home/video/vd4.png",
		"/images/home/video/vd5.png",
		"/images/home/video/vd6.png"
	]
];
var FEATURES = [
	{
		icon: Zap,
		title: "Fluxo em minutos",
		desc: "Do produto ao vídeo em poucos passos guiados."
	},
	{
		icon: WandSparkles,
		title: "Prompts de estúdio",
		desc: "Detalhados e prontos para produção premium."
	},
	{
		icon: ShieldCheck,
		title: "Sem lock-in",
		desc: "Use ChatGPT, Gemini, Grok ou o modelo que preferir."
	},
	{
		icon: Rocket,
		title: "Uso ilimitado",
		desc: "Sem créditos, sem limites — conforme seu plano."
	}
];
var SECTIONS = [
	{
		icon: Package,
		tag: "Produtos",
		title: "Encontre produtos vencedores",
		desc: "Um catálogo curado com preços, comissões e categorias, pronto para você começar a criar sem perder tempo pesquisando.",
		to: "/produtos"
	},
	{
		icon: CircleUserRound,
		tag: "Avatares",
		title: "Crie avatares realistas com IA",
		desc: "Monte personagens únicos definindo pele, olhos, cabelo, expressão e ambiente. Gere um prompt pronto para ChatGPT ou Gemini.",
		to: "/criar-avatar"
	},
	{
		icon: Image,
		tag: "Imagens",
		title: "Gere fotos publicitárias premium",
		desc: "Una avatar e produto em uma única cena editorial com iluminação, ângulo e estilo definidos por você.",
		to: "/criar-criativo"
	},
	{
		icon: FileText,
		tag: "Roteiros",
		title: "Roteiros persuasivos em segundos",
		desc: "Estruturas prontas de hook, problema, solução, demonstração e CTA — pensadas para converter em vídeo curto.",
		to: "/criar-roteiro"
	},
	{
		icon: Clapperboard,
		tag: "Vídeos",
		title: "Prompts de movimento cinemáticos",
		desc: "Biblioteca de movimentos como Mirror Selfie, Luxury Mirror e mais. Copie o prompt e abra direto no Grok.",
		to: "/videos-movimento"
	}
];
function DashboardPage() {
	const [user, setUser] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getUser().then(setUser);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-28",
		children: [
			user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-white mb-5",
				children: ["Logado como: ", user.email]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sections, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureGrid, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTA, {})
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden rounded-[32px] border border-[#1a1a1a] bg-gradient-to-b from-[#0a0a0a] via-[#080808] to-[#050505] p-8 md:p-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#00d5ff]/15 blur-[120px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#00d5ff]/10 blur-[100px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 14
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { duration: .6 },
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-5 inline-flex items-center gap-2 rounded-full border border-[#00d5ff]/30 bg-[#00d5ff]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[#00d5ff] shadow-[0_0_8px_rgba(0,213,255,0.9)]" }), "Ollflo Platform"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl lg:text-[64px]",
							children: [
								"O estúdio de criação",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient-cyan",
									children: "com IA"
								}),
								" para afiliados modernos."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-400 md:text-[17px]",
							children: "Encontre produtos vencedores, gere avatares, imagens e roteiros de nível profissional e transforme cada peça em um vídeo pronto para converter."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/login",
								className: "btn-primary inline-flex items-center gap-2",
								children: ["Entrar ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/cadastro",
								className: "btn-ghost inline-flex items-center gap-2",
								children: "Criar Conta"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid grid-cols-3 gap-6 border-t border-[#1a1a1a] pt-6 text-left",
							children: [
								{
									k: "13+",
									v: "Produtos curados"
								},
								{
									k: "5",
									v: "Movimentos premium"
								},
								{
									k: "∞",
									v: "Uso ilimitado"
								}
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-semibold text-white md:text-3xl",
								children: s.k
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-[11px] uppercase tracking-widest text-neutral-500",
								children: s.v
							})] }, s.v))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						scale: .96
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					transition: {
						duration: .7,
						delay: .15
					},
					className: "relative mx-auto w-full max-w-[280px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-6 rounded-[48px] bg-gradient-to-br from-[#00d5ff]/30 via-[#00d5ff]/5 to-transparent blur-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative aspect-[9/16] overflow-hidden rounded-[36px] border border-[#00d5ff]/30 bg-[#080808] shadow-[0_40px_120px_-40px_rgba(0,213,255,0.6)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoMockup, {})
					})]
				})]
			})
		]
	});
}
function VideoMockup() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full w-full overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				"aria-hidden": true,
				className: "absolute inset-0",
				style: { background: "radial-gradient(circle at 30% 20%, rgba(0,213,255,0.35), transparent 55%), radial-gradient(circle at 70% 80%, rgba(125,211,252,0.25), transparent 55%), linear-gradient(180deg, #0b1420, #050a12)" },
				animate: { backgroundPosition: [
					"0% 0%",
					"100% 100%",
					"0% 0%"
				] },
				transition: {
					duration: 12,
					repeat: Infinity,
					ease: "linear"
				}
			}),
			Array.from({ length: 3 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "absolute inset-x-6 h-32 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md",
				initial: {
					y: 480,
					opacity: 0
				},
				animate: {
					y: -160,
					opacity: [
						0,
						1,
						1,
						0
					]
				},
				transition: {
					duration: 6,
					repeat: Infinity,
					delay: i * 2,
					ease: "easeInOut"
				},
				style: { top: 60 }
			}, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 grid place-items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					animate: { scale: [
						1,
						1.06,
						1
					] },
					transition: {
						duration: 2.4,
						repeat: Infinity
					},
					className: "grid h-16 w-16 place-items-center rounded-full bg-[#00d5ff] text-[#001318] shadow-[0_0_60px_rgba(0,213,255,0.8)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
						className: "h-6 w-6",
						fill: "currentColor"
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-0 bottom-0 space-y-2 bg-gradient-to-t from-black/80 to-transparent p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-white/90 backdrop-blur",
						children: "Live preview"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[13px] font-semibold text-white",
						children: "Ollflo Platform"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] text-white/70",
						children: "Mirror Selfie · 9:16"
					})
				]
			})
		]
	});
}
function Sections() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-24",
		children: SECTIONS.map((s, i) => {
			const reverse = i % 2 === 1;
			const Icon = s.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
				initial: {
					opacity: 0,
					y: 24
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-80px"
				},
				transition: { duration: .6 },
				className: `grid items-center gap-10 lg:grid-cols-2 ${reverse ? "lg:[direction:rtl]" : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:[direction:ltr]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-[#00d5ff]/25 bg-[#00d5ff]/5 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
							children: s.tag
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 text-3xl font-semibold tracking-tight md:text-4xl",
							children: s.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-lg text-[15px] leading-relaxed text-neutral-400",
							children: s.desc
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: s.to,
							className: "mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#00d5ff] hover:underline",
							children: ["Explorar ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:[direction:ltr]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass-card group relative overflow-hidden p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#00d5ff]/10 blur-3xl transition-opacity group-hover:opacity-100" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-14 w-14 place-items-center rounded-2xl border border-[#00d5ff]/25 bg-[#00d5ff]/10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "h-7 w-7 text-[#00d5ff]",
									strokeWidth: 1.5
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 grid grid-cols-3 gap-2",
								children: i === 0 ? PRODUCTS.slice(0, 6).map((p, k) => {
									const badge = HOME_BADGES[k];
									const BIcon = badge.icon;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/produtos",
										className: "group/card relative aspect-square overflow-hidden rounded-xl border border-[#1a1a1a] bg-[#0a0a0a]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: p.image,
												alt: p.name,
												className: "h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-110"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider backdrop-blur-md ${badge.cls}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BIcon, { className: "h-2.5 w-2.5" }), badge.label]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "absolute inset-x-1.5 bottom-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "line-clamp-1 text-[10px] font-semibold text-white",
													children: p.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[9px] text-white/60",
													children: p.category
												})]
											})
										]
									}, p.id);
								}) : SECTION_TILES[i]?.map((src, k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "group/tile relative aspect-square overflow-hidden rounded-xl border border-[#1a1a1a] bg-[#0a0a0a]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src,
										alt: "",
										className: "h-full w-full object-cover transition-transform duration-500 group-hover/tile:scale-110"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" })]
								}, k))
							})
						]
					})
				})]
			}, s.title);
		})
	});
}
function FeatureGrid() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto mb-10 max-w-2xl text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "inline-flex items-center gap-2 rounded-full border border-[#00d5ff]/25 bg-[#00d5ff]/5 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#00d5ff]",
			children: "Por que Ollflo"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-4 text-3xl font-semibold tracking-tight md:text-4xl",
			children: "Feito para criadores que querem escalar."
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 md:grid-cols-2 lg:grid-cols-4",
		children: FEATURES.map((f, i) => {
			const Icon = f.icon;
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
				transition: { delay: i * .06 },
				className: "glass-card hover-lift p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-11 w-11 place-items-center rounded-xl border border-[#00d5ff]/25 bg-[#00d5ff]/10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "h-5 w-5 text-[#00d5ff]",
							strokeWidth: 1.6
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 text-[15px] font-semibold",
						children: f.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 text-sm text-neutral-400",
						children: f.desc
					})
				]
			}, f.title);
		})
	})] });
}
function CTA() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden rounded-[28px] border border-[#1a1a1a] bg-gradient-to-br from-[#0a0f14] via-[#080808] to-[#050505] p-10 text-center md:p-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute inset-0 opacity-70",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d5ff]/15 blur-[120px]" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mx-auto h-8 w-8 text-[#00d5ff]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-4 text-3xl font-semibold tracking-tight md:text-5xl",
					children: ["Pronto para criar em ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient-cyan",
						children: "nível estúdio?"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mt-4 max-w-xl text-neutral-400",
					children: "Escolha um plano, encontre um produto e comece a gerar criativos profissionais agora."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/planos",
						className: "btn-primary inline-flex items-center gap-2",
						children: ["Ver Planos ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/produtos",
						className: "btn-ghost inline-flex items-center gap-2",
						children: "Explorar Produtos"
					})]
				})
			]
		})]
	});
}
//#endregion
export { DashboardPage as component };
