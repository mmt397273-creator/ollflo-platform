import { a as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as ArrowRight, C as LayoutGrid, D as Image, E as Infinity$1, M as FileText, O as History, _ as Play, a as User, b as Minus, f as Settings, g as Plus, h as Rocket, i as Video, l as Star, m as Search, n as X, r as WandSparkles, t as Zap, u as Sparkles, x as Menu, y as Package, z as Check } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BJn-dS3U.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var links = [
	{
		label: "Início",
		href: "#home"
	},
	{
		label: "Como funciona",
		href: "#how"
	},
	{
		label: "Recursos",
		href: "#features"
	},
	{
		label: "Planos",
		href: "#pricing"
	},
	{
		label: "FAQ",
		href: "#faq"
	}
];
function Navbar() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${scrolled ? "glass-strong shadow-glow" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#home",
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#00D5FF] to-[#4be3ff] text-black font-black",
							children: "O"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xl font-bold tracking-tight",
							children: "Ollflo"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "hidden lg:flex items-center gap-8",
						children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: l.href,
							className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
							children: l.label
						}, l.href))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden md:flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							className: "text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2",
							children: "Entrar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/cadastro",
							className: "btn-neon btn-neon-hover rounded-xl px-4 py-2 text-sm",
							children: "Começar agora"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "lg:hidden md:hidden p-2 -mr-2",
						onClick: () => setOpen(!open),
						"aria-label": "Menu",
						children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 22 })
					})
				]
			}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "md:hidden mt-2 glass-strong rounded-2xl p-4 animate-fade-up",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex flex-col gap-3",
					children: [links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: l.href,
						onClick: () => setOpen(false),
						className: "text-sm text-muted-foreground hover:text-foreground py-2",
						children: l.label
					}, l.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 pt-2 border-t border-white/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							onClick: () => setOpen(false),
							className: "flex-1 text-center py-2 text-sm rounded-xl glass",
							children: "Entrar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/cadastro",
							onClick: () => setOpen(false),
							className: "flex-1 text-center py-2 text-sm rounded-xl btn-neon",
							children: "Começar"
						})]
					})]
				})
			})]
		})
	});
}
var hero_mockup_default = "/assets/hero-mockup-BXqNUzqP.png";
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "home",
		className: "relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 grid-bg opacity-70 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 radial-fade pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-[#00D5FF]/20 blur-[120px] animate-pulse-glow pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-1/4 -right-40 h-96 w-96 rounded-full bg-[#00D5FF]/15 blur-[140px] animate-pulse-glow pointer-events-none",
				style: { animationDelay: "1.5s" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mx-auto max-w-7xl px-4 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "animate-fade-up",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
									size: 14,
									className: "text-[#00D5FF]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Novo · Powered by AI" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight",
								children: [
									"O estúdio de criação com",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "neon-text",
										children: "IA"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"para afiliados modernos."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed",
								children: "Crie avatares realistas, imagens publicitárias, roteiros persuasivos e vídeos profissionais usando inteligência artificial em poucos minutos."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#pricing",
									className: "btn-neon btn-neon-hover group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm",
									children: ["Começar agora", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										size: 16,
										className: "transition-transform group-hover:translate-x-1"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#how",
									className: "glass hover:bg-white/5 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm text-foreground transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
										size: 14,
										className: "text-[#00D5FF]"
									}), "Ver demonstração"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 flex items-center gap-6 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex -space-x-2",
									children: [
										0,
										1,
										2,
										3
									].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 rounded-full border-2 border-background bg-gradient-to-br from-[#00D5FF]/60 to-purple-500/60" }, i))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+2.500 criadores já usam Ollflo" })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative animate-fade-up",
						style: { animationDelay: "0.2s" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#00D5FF]/30 to-transparent blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative animate-float",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: hero_mockup_default,
								alt: "Interface Ollflo mostrando criação de vídeo vertical com avatar IA",
								width: 1024,
								height: 1280,
								className: "w-full h-auto max-w-md mx-auto drop-shadow-[0_20px_60px_rgba(0,213,255,0.35)]"
							})
						})]
					})]
				})
			})
		]
	});
}
var stats = [
	{
		value: "13+",
		label: "Produtos curados"
	},
	{
		value: "4",
		label: "Ferramentas IA"
	},
	{
		value: "∞",
		label: "Criações ilimitadas"
	},
	{
		value: "24/7",
		label: "Acesso à plataforma"
	}
];
function Stats() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative py-16 sm:py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "glass-strong rounded-3xl p-8 sm:p-10 grid grid-cols-2 md:grid-cols-4 gap-8",
				children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-4xl sm:text-5xl font-bold neon-text",
						children: s.value
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-xs sm:text-sm text-muted-foreground",
						children: s.label
					})]
				}, s.label))
			})
		})
	});
}
function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl",
		children: [
			eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-[#00D5FF] mb-4`,
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight",
				children: title
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed",
				children: subtitle
			})
		]
	});
}
var benefits = [
	{
		icon: Zap,
		title: "Criação rápida",
		desc: "Economize horas criando conteúdo."
	},
	{
		icon: Sparkles,
		title: "Prompts profissionais",
		desc: "Modelos prontos para resultados melhores."
	},
	{
		icon: Infinity$1,
		title: "Sem limites",
		desc: "Crie conforme sua necessidade."
	},
	{
		icon: LayoutGrid,
		title: "Tudo em um lugar",
		desc: "Do produto ao vídeo dentro da mesma plataforma."
	}
];
function Benefits() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Vantagens",
				title: "Por que escolher Ollflo?"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5",
				children: benefits.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-2xl p-6 hover:border-[#00D5FF]/30 hover:-translate-y-1 transition-all duration-300 animate-fade-up",
					style: { animationDelay: `${i * .08}s` },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.icon, {
							size: 24,
							className: "text-[#00D5FF] mb-4"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold",
							children: b.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: b.desc
						})
					]
				}, b.title))
			})]
		})
	});
}
var steps = [
	{
		icon: Package,
		step: "01",
		title: "Escolha seu produto",
		desc: "Encontre produtos vencedores e organize sua estratégia."
	},
	{
		icon: WandSparkles,
		step: "02",
		title: "Crie seus materiais com IA",
		desc: "Gere avatar, imagens, roteiros e ideias de vídeos automaticamente."
	},
	{
		icon: Rocket,
		step: "03",
		title: "Publique e escale",
		desc: "Transforme seus criativos em conteúdo pronto para vender."
	}
];
function HowItWorks() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "how",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Como funciona",
				title: "Do produto ao vídeo em poucos minutos."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-16 relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden md:block absolute top-16 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-[#00D5FF]/40 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid md:grid-cols-3 gap-6 lg:gap-8",
					children: steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass rounded-2xl p-6 sm:p-8 relative group hover:border-[#00D5FF]/30 transition-all duration-300 animate-fade-up",
						style: { animationDelay: `${i * .15}s` },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-[#00D5FF]/10 border border-[#00D5FF]/20 group-hover:shadow-glow transition-all",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, {
									size: 26,
									className: "text-[#00D5FF]"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute top-6 right-6 font-display text-4xl font-bold text-white/5",
								children: s.step
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-semibold",
								children: s.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground leading-relaxed",
								children: s.desc
							})
						]
					}, s.step))
				})]
			})]
		})
	});
}
var features = [
	{
		icon: User,
		title: "Avatar IA",
		desc: "Crie personagens digitais realistas para representar sua marca."
	},
	{
		icon: Image,
		title: "Criativos IA",
		desc: "Produza imagens publicitárias profissionais com aparência de agência."
	},
	{
		icon: FileText,
		title: "Roteiros IA",
		desc: "Crie hooks, copies e roteiros persuasivos para vídeos curtos."
	},
	{
		icon: Video,
		title: "Vídeos IA",
		desc: "Transforme imagens em vídeos com movimentos cinematográficos."
	}
];
function Features() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "features",
		className: "relative py-24 sm:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 radial-fade opacity-40 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-7xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Recursos",
				title: "Uma plataforma completa. Quatro superpoderes.",
				subtitle: "Tudo o que você precisa para transformar produtos em campanhas de alta performance."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5",
				children: features.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group relative glass rounded-2xl p-6 overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fade-up",
					style: { animationDelay: `${i * .1}s` },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#00D5FF]/10 via-transparent to-transparent pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-12 w-12 place-items-center rounded-xl bg-[#00D5FF]/10 border border-[#00D5FF]/20 group-hover:shadow-glow transition-all mb-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, {
									size: 22,
									className: "text-[#00D5FF]"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-semibold",
								children: f.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground leading-relaxed",
								children: f.desc
							})
						]
					})]
				}, f.title))
			})]
		})]
	});
}
var menu = [
	{
		icon: Package,
		label: "Produtos"
	},
	{
		icon: User,
		label: "Avatar IA"
	},
	{
		icon: Image,
		label: "Criativos"
	},
	{
		icon: FileText,
		label: "Roteiros"
	},
	{
		icon: Video,
		label: "Vídeos"
	},
	{
		icon: History,
		label: "Histórico"
	},
	{
		icon: Settings,
		label: "Conta"
	}
];
var projects = [
	{
		title: "Campanha Verão 2026",
		tag: "Vídeo",
		color: "from-[#00D5FF]/30 to-purple-500/20"
	},
	{
		title: "Avatar Marina",
		tag: "Avatar IA",
		color: "from-pink-500/20 to-[#00D5FF]/20"
	},
	{
		title: "Criativo Whey Pro",
		tag: "Imagem",
		color: "from-amber-500/20 to-[#00D5FF]/20"
	},
	{
		title: "Roteiro TikTok #12",
		tag: "Roteiro",
		color: "from-emerald-500/20 to-[#00D5FF]/20"
	},
	{
		title: "Anúncio Meta Ads",
		tag: "Imagem",
		color: "from-[#00D5FF]/30 to-blue-500/20"
	},
	{
		title: "Vídeo cinematográfico",
		tag: "Vídeo",
		color: "from-fuchsia-500/20 to-[#00D5FF]/20"
	}
];
function DashboardShowcase() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Interface",
				title: "Um estúdio pensado para criadores.",
				subtitle: "Fluxo intuitivo, atalhos rápidos e todos os seus projetos organizados em um só lugar."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-14 relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#00D5FF]/20 via-transparent to-purple-500/10 blur-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative glass-strong rounded-3xl overflow-hidden shadow-glow-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 px-4 py-3 border-b border-white/5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-3 rounded-full bg-red-500/70" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-3 rounded-full bg-amber-400/70" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-3 rounded-full bg-emerald-400/70" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "ml-4 text-xs text-muted-foreground",
								children: "app.ollflo.com"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-[220px_1fr] min-h-[520px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "hidden md:block border-r border-white/5 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-6 px-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-[#00D5FF] to-[#4be3ff] text-black font-black text-sm",
									children: "O"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display font-bold",
									children: "Ollflo"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								className: "space-y-1",
								children: menu.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${i === 0 ? "bg-[#00D5FF]/10 text-[#00D5FF] border border-[#00D5FF]/20" : "text-muted-foreground hover:bg-white/5"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(m.icon, { size: 16 }), m.label]
								}, m.label))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 sm:p-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-4 mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl sm:text-2xl font-bold",
									children: "Seu estúdio de criação com IA"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mt-1",
									children: "Continue de onde parou ou crie algo novo."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "glass rounded-lg px-3 py-2 flex items-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 14 }), "Buscar"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "btn-neon rounded-lg px-3 py-2 text-sm flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), " Novo projeto"]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
								children: projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "glass rounded-xl overflow-hidden group hover:border-[#00D5FF]/30 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-24 bg-gradient-to-br ${p.color} relative`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 grid-bg opacity-40" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-[#00D5FF] mb-1",
											children: p.tag
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-medium",
											children: p.title
										})]
									})]
								}, p.title))
							})]
						})]
					})]
				})]
			})]
		})
	});
}
var monthlyFeatures = [
	"Acesso à Ollflo Platform",
	"Ferramentas de IA para criação",
	"Criação de avatares",
	"Geração de criativos",
	"Roteiros inteligentes",
	"Biblioteca de prompts",
	"Atualizações da plataforma"
];
var lifetimeFeatures = [
	"Tudo do plano mensal",
	"Acesso vitalício",
	"Todas as atualizações futuras",
	"Sem mensalidade",
	"Use enquanto a plataforma existir",
	"Melhor custo-benefício"
];
var comparisonItems = [
	{
		feature: "Acesso à plataforma",
		monthly: true,
		lifetime: true
	},
	{
		feature: "Ferramentas de IA",
		monthly: true,
		lifetime: true
	},
	{
		feature: "Criação de avatares",
		monthly: true,
		lifetime: true
	},
	{
		feature: "Geração de criativos",
		monthly: true,
		lifetime: true
	},
	{
		feature: "Roteiros inteligentes",
		monthly: true,
		lifetime: true
	},
	{
		feature: "Atualizações futuras",
		monthly: "Limitadas",
		lifetime: true
	},
	{
		feature: "Pagamento único",
		monthly: false,
		lifetime: true
	},
	{
		feature: "Sem mensalidade",
		monthly: false,
		lifetime: true
	}
];
function Pricing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "pricing",
		className: "relative py-24 sm:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 radial-fade opacity-30 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-7xl px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "Planos",
					title: "Escolha como você quer evoluir com a Ollflo.",
					subtitle: "Tenha acesso às ferramentas de inteligência artificial para criar produtos, imagens, roteiros e vídeos profissionais."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-16 grid md:grid-cols-12 gap-6 items-stretch",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-5 rounded-3xl p-8 glass hover:border-[#00D5FF]/30 transition-all duration-300 hover:-translate-y-1 animate-fade-up",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-muted-foreground font-medium",
								children: "Acesso Mensal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex items-baseline gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-4xl sm:text-5xl font-bold",
									children: "R$149"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted-foreground",
									children: "/mês"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted-foreground leading-relaxed",
								children: "Para criadores que querem começar e ter acesso completo à plataforma."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 space-y-3",
								children: monthlyFeatures.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										size: 18,
										className: "text-[#00D5FF] shrink-0 mt-0.5"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f })]
								}, f))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#",
								className: "mt-8 block text-center rounded-xl px-5 py-3 text-sm font-medium glass hover:bg-white/10 transition-all",
								children: "Começar agora"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-7 relative rounded-3xl p-8 sm:p-10 glass-strong neon-border animate-fade-up flex flex-col",
						style: { animationDelay: "0.15s" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute -top-3 left-1/2 -translate-x-1/2 btn-neon rounded-full px-4 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 12 }), "Mais escolhido"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(0,213,255,0.18),transparent_70%)] pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm text-[#00D5FF] font-semibold",
										children: "Acesso Vitalício"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex items-baseline gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-5xl sm:text-6xl font-bold",
											children: "R$499"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-muted-foreground",
											children: "pagamento único"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-base text-muted-foreground leading-relaxed",
										children: "Tenha acesso permanente à Ollflo Platform pagando uma única vez."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-8 space-y-3",
										children: lifetimeFeatures.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-3 text-sm sm:text-base",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												size: 18,
												className: "text-[#00D5FF] shrink-0 mt-0.5"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f })]
										}, f))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#",
										className: "mt-8 block text-center rounded-xl px-6 py-4 text-sm sm:text-base font-semibold btn-neon btn-neon-hover",
										children: "Garantir acesso vitalício"
									})
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16 max-w-3xl mx-auto animate-fade-up",
					style: { animationDelay: "0.25s" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl overflow-hidden glass border border-white/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-4 px-6 py-4 border-b border-white/10 bg-white/[0.03]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-medium text-muted-foreground",
									children: "Recursos"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center text-sm font-semibold text-[#00D5FF]",
									children: "Mensal"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center text-sm font-semibold text-[#00D5FF]",
									children: "Vitalício"
								})
							]
						}), comparisonItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-4 px-6 py-3.5 border-b border-white/[0.04] last:border-b-0 items-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-foreground",
									children: item.feature
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center",
									children: item.monthly === true ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										size: 18,
										className: "mx-auto text-[#00D5FF]"
									}) : item.monthly === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-muted-foreground",
										children: "—"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: item.monthly
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center",
									children: item.lifetime === true ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										size: 18,
										className: "mx-auto text-[#00D5FF]"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-muted-foreground",
										children: "—"
									})
								})
							]
						}, item.feature))]
					})
				})
			]
		})]
	});
}
var testimonials = [
	{
		quote: "Minha produção de conteúdo ficou muito mais rápida.",
		name: "Rafael Costa",
		role: "Afiliado Top 1%",
		initials: "RC"
	},
	{
		quote: "Consigo criar criativos profissionais sem depender de designer.",
		name: "Marina Alves",
		role: "Criadora de conteúdo",
		initials: "MA"
	},
	{
		quote: "Minha rotina de afiliado mudou completamente.",
		name: "Lucas Ferreira",
		role: "Infoprodutor",
		initials: "LF"
	}
];
function Testimonials() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Depoimentos",
				title: "Criadores que já escalam com Ollflo."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid md:grid-cols-3 gap-5",
				children: testimonials.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass rounded-2xl p-6 hover:border-[#00D5FF]/30 transition-all animate-fade-up",
					style: { animationDelay: `${i * .1}s` },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1 text-[#00D5FF] mb-4",
							children: [...Array(5)].map((_, s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
								size: 14,
								fill: "currentColor"
							}, s))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-base leading-relaxed",
							children: [
								"\"",
								t.quote,
								"\""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#00D5FF]/50 to-purple-500/50 font-semibold text-sm",
								children: t.initials
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-medium",
								children: t.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: t.role
							})] })]
						})
					]
				}, t.name))
			})]
		})
	});
}
var faqs = [
	{
		q: "Preciso saber editar vídeos?",
		a: "Não. A Ollflo foi criada para simplificar todo o processo."
	},
	{
		q: "Posso usar minhas próprias ferramentas de IA?",
		a: "Sim. A plataforma gera estruturas e prompts profissionais."
	},
	{
		q: "Existe limite de criação?",
		a: "Depende do plano escolhido."
	},
	{
		q: "É para iniciantes?",
		a: "Sim. Foi criada para facilitar para qualquer nível."
	}
];
function Faq() {
	const [open, setOpen] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "faq",
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "FAQ",
				title: "Dúvidas frequentes."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 space-y-3",
				children: faqs.map((f, i) => {
					const isOpen = open === i;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `glass rounded-2xl overflow-hidden transition-all ${isOpen ? "border-[#00D5FF]/30" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setOpen(isOpen ? null : i),
							className: "w-full flex items-center justify-between gap-4 p-5 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: f.q
							}), isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
								size: 18,
								className: "text-[#00D5FF] shrink-0"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								size: 18,
								className: "text-muted-foreground shrink-0"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "px-5 pb-5 text-sm text-muted-foreground leading-relaxed",
									children: f.a
								})
							})
						})]
					}, f.q);
				})
			})]
		})
	});
}
function FinalCta() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-5xl px-4 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-3xl glass-strong p-10 sm:p-16 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 radial-fade opacity-80 pointer-events-none" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-20 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-[#00D5FF]/30 blur-[100px] animate-pulse-glow pointer-events-none" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto",
								children: [
									"Comece a criar conteúdo profissional com",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "neon-text",
										children: "IA"
									}),
									" hoje."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto",
								children: "Transforme produtos em criativos, vídeos e campanhas prontas para vender."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#pricing",
								className: "btn-neon btn-neon-hover group mt-8 inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm",
								children: ["Começar agora", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 16,
									className: "transition-transform group-hover:translate-x-1"
								})]
							})
						]
					})
				]
			})
		})
	});
}
var columns = [
	{
		title: "Produto",
		links: [
			"Recursos",
			"Planos",
			"Novidades",
			"Roadmap"
		]
	},
	{
		title: "Suporte",
		links: [
			"Central de ajuda",
			"Contato",
			"Status"
		]
	},
	{
		title: "Legal",
		links: [
			"Termos",
			"Privacidade",
			"Cookies"
		]
	}
];
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "relative border-t border-white/5 py-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#00D5FF] to-[#4be3ff] text-black font-black",
						children: "O"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl font-bold",
						children: "Ollflo Platform"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted-foreground max-w-sm",
					children: "O estúdio de criação com IA para afiliados, criadores e vendedores digitais."
				})] }), columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm font-semibold mb-4",
					children: c.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: c.links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#",
						className: "text-sm text-muted-foreground hover:text-[#00D5FF] transition-colors",
						children: l
					}) }, l))
				})] }, c.title))]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Ollflo Platform. Todos os direitos reservados."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Feito com IA · São Paulo, Brasil" })]
			})]
		})
	});
}
function LandingPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stats, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Benefits, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowItWorks, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardShowcase, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pricing, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Faq, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCta, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
}
var SplitComponent = LandingPage;
//#endregion
export { SplitComponent as component };
