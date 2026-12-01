import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route } from "./router-CGTu6VJ0.mjs";
import { c as lessonKey, d as questionsBySubject, f as useProgress, o as getAula, t as Shell } from "./shell-zNR5cfew.mjs";
import { t as QuestionCard } from "./question-card-BDK2CENk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/aula._materiaId._aulaId-BlhfoHlE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Rich({ text }) {
	const parts = text.split(/(\*\*[^*]+\*\*)/g);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: parts.map((part, index) => part.startsWith("**") && part.endsWith("**") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
		className: "font-semibold text-ink",
		children: part.slice(2, -2)
	}, index) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, index)) });
}
var noteTone = {
	dica: "border-primary bg-primary-soft",
	prova: "border-accent bg-accent-soft",
	cuidado: "border-danger bg-danger-soft",
	lei: "border-ink bg-sunken"
};
function Blocks({ blocks }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4",
		children: blocks.map((block, index) => {
			if (block.kind === "h") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "pt-2 font-serif text-2xl font-semibold tracking-tight text-ink",
				children: block.text
			}, index);
			if (block.kind === "p") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-pretty text-ink/95",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: block.text })
			}, index);
			if (block.kind === "ul" || block.kind === "ol") {
				const Tag = block.kind === "ol" ? "ol" : "ul";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
					className: block.kind === "ol" ? "list-decimal space-y-2 pl-5 marker:text-primary" : "list-disc space-y-2 pl-5 marker:text-primary",
					children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-pretty pl-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: item })
					}, item))
				}, index);
			}
			if (block.kind === "note") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `border-l-4 px-4 py-3 ${noteTone[block.tone]}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-wide uppercase text-ink",
					children: block.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-pretty text-ink",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: block.text })
				})]
			}, index);
			if (block.kind === "table") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "space-y-2",
				children: [block.caption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "text-sm text-muted",
					children: block.caption
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto border border-line bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[36rem] border-collapse text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-sunken text-ink",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: block.headers.map((header) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2 font-semibold",
								children: header
							}, header)) })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: block.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
							className: "border-t border-line",
							children: row.map((cell, cellIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2 align-top text-ink",
								children: cell
							}, `${cell}-${cellIndex}`))
						}, row.join("|"))) })]
					})
				})]
			}, index);
			if (block.kind === "code") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "overflow-x-auto border border-line bg-ink px-4 py-3 font-mono text-sm leading-relaxed text-primary-fg",
				children: block.text
			}, index);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "divide-y divide-line border border-line bg-card",
				children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-semibold text-primary",
						children: item.t
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-pretty text-ink",
						children: item.d
					})]
				}, item.t))
			}, index);
		})
	});
}
function AulaPage() {
	const { materiaId, aulaId } = Route.useParams();
	const found = getAula(materiaId, aulaId);
	const read = useProgress((state) => state.read);
	const markRead = useProgress((state) => state.markRead);
	const unmarkRead = useProgress((state) => state.unmarkRead);
	const setLast = useProgress((state) => state.setLast);
	const answers = useProgress((state) => state.answers);
	const answer = useProgress((state) => state.answer);
	(0, import_react.useEffect)(() => {
		if (!getAula(materiaId, aulaId)) return;
		setLast(materiaId, aulaId);
	}, [
		aulaId,
		materiaId,
		setLast
	]);
	if (!found) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Aula não encontrada." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "mt-3 inline-block font-semibold text-primary",
		children: "Voltar ao início"
	})] });
	const { materia, aula, index } = found;
	const prev = materia.lessons[index - 1];
	const next = materia.lessons[index + 1];
	const key = lessonKey(materia.id, aula.id);
	const seen = read.includes(key);
	const practice = questionsBySubject(materia.id).slice(0, 2);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs font-semibold tracking-[0.16em] text-accent uppercase",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/materia/$id",
				params: { id: materia.id },
				className: "underline-offset-2 hover:underline",
				children: materia.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-muted",
				children: [
					" ",
					"· aula ",
					index + 1,
					" de ",
					materia.lessons.length
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 max-w-3xl font-serif text-4xl font-semibold text-balance",
			children: aula.title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-sm text-muted",
			children: [
				aula.minutes,
				" min de leitura · ",
				aula.edital
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 max-w-3xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blocks, { blocks: aula.blocks })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 flex flex-wrap gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "bg-primary px-4 py-3 font-semibold text-primary-fg",
				onClick: () => seen ? unmarkRead(key) : markRead(key),
				children: seen ? "Marcada como lida — desfazer" : "Marcar como lida"
			}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/aula/$materiaId/$aulaId",
				params: {
					materiaId: materia.id,
					aulaId: next.id
				},
				className: "border border-ink px-4 py-3 font-semibold",
				children: "Próxima aula"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/materia/$id",
				params: { id: materia.id },
				className: "border border-ink px-4 py-3 font-semibold",
				children: "Voltar à matéria"
			})]
		}),
		practice.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10 max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl font-semibold",
					children: "Duas questões desta matéria"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "O comentário aparece depois da escolha. O restante está no banco."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-4",
					children: practice.map((question) => {
						const saved = answers[question.id];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionCard, {
							question,
							selected: saved ? saved.choice : null,
							locked: Boolean(saved),
							onSelect: (choice) => answer(question.id, choice, choice === question.answer)
						}, question.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/questoes",
					search: {
						materia: materia.id,
						q: ""
					},
					className: "mt-4 inline-block font-semibold text-primary",
					children: ["Ver todas as questões de ", materia.title]
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "mt-8 flex justify-between gap-3 text-sm",
			children: [prev ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/aula/$materiaId/$aulaId",
				params: {
					materiaId: materia.id,
					aulaId: prev.id
				},
				className: "text-primary",
				children: ["← ", prev.title]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/aula/$materiaId/$aulaId",
				params: {
					materiaId: materia.id,
					aulaId: next.id
				},
				className: "text-primary",
				children: [next.title, " →"]
			}) : null]
		})
	] });
}
//#endregion
export { AulaPage as component };
