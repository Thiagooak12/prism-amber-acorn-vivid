import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as lessonKey, f as useProgress, l as materias, n as allLessons, r as atividades, t as Shell } from "./shell-zNR5cfew.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DfThNk23.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const read = useProgress((state) => state.read);
	const answers = useProgress((state) => state.answers);
	const lessons = allLessons();
	const next = lessons.find(({ materia, aula }) => !read.includes(lessonKey(materia.id, aula.id))) ?? lessons[0];
	const answered = Object.keys(answers).length;
	const correct = Object.values(answers).filter((item) => item.correct).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-[0.18em] text-accent uppercase",
			children: "Caderno de estudos · cargo 202"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 max-w-3xl font-serif text-4xl leading-tight font-semibold text-balance sm:text-5xl",
			children: "Técnico em Informática"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-2xl text-pretty text-lg text-muted",
			children: "Apostila do edital do CRF-MG: o que o cargo faz, o que a prova cobra e como treinar sem decoreba solta."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-6 grid border border-line bg-card sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-line px-4 py-3 sm:border-r sm:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs tracking-wide text-muted uppercase",
						children: "Remuneração"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-serif text-2xl font-semibold tabular-nums",
						children: "R$ 4.372"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-line px-4 py-3 sm:border-r sm:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs tracking-wide text-muted uppercase",
						children: "Jornada"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-serif text-2xl font-semibold",
						children: "40h semanais"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs tracking-wide text-muted uppercase",
						children: "Requisito"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-pretty",
						children: "Ensino Médio e curso técnico em Informática reconhecido pelo MEC"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/aula/$materiaId/$aulaId",
				params: {
					materiaId: next.materia.id,
					aulaId: next.aula.id
				},
				className: "bg-primary px-4 py-3 font-semibold text-primary-fg",
				children: read.length === 0 ? "Começar pela primeira aula" : "Continuar a leitura"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/simulado",
				className: "border border-ink px-4 py-3 font-semibold",
				children: "Fazer um simulado"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 max-w-2xl text-sm text-pretty text-muted",
			children: [
				"Progresso neste navegador:",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-semibold text-ink tabular-nums",
					children: [
						read.length,
						"/",
						lessons.length
					]
				}),
				" ",
				"aulas marcadas",
				answered > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					" ",
					"e",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-semibold text-ink tabular-nums",
						children: [
							correct,
							"/",
							answered
						]
					}),
					" ",
					"questões certas no treino"
				] }) : null,
				". Material de estudo alinhado ao edital; não é publicação oficial do CRF-MG. Na dúvida entre o resumo e a lei, vale a lei."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl font-semibold",
					children: "O que o cargo faz"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 max-w-2xl text-pretty text-muted",
					children: "A descrição do edital é o mapa da prova específica. Cada bloco abaixo tem matéria correspondente no índice."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-3 sm:grid-cols-2",
					children: atividades.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border border-line bg-card px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-primary",
							children: item.titulo
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-pretty text-sm",
							children: item.texto
						})]
					}, item.titulo))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-2xl font-semibold",
				children: "Índice"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-8 lg:grid-cols-2",
				children: ["basico", "especifico"].map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: group === "basico" ? "Conhecimentos básicos" : "Conhecimentos específicos"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-3 divide-y divide-line border-y border-line",
					children: materias.filter((item) => item.group === group).map((item, index) => {
						const seen = item.lessons.filter((aula) => read.includes(lessonKey(item.id, aula.id))).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/materia/$id",
							params: { id: item.id },
							className: "flex items-baseline gap-3 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-6 font-serif text-lg text-accent tabular-nums",
									children: index + 1
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-semibold",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm text-pretty text-muted",
										children: item.summary
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "shrink-0 text-sm text-muted tabular-nums",
									children: [
										seen,
										"/",
										item.lessons.length
									]
								})
							]
						}) }, item.id);
					})
				})] }, group))
			})]
		})
	] }) });
}
//#endregion
export { Home as component };
