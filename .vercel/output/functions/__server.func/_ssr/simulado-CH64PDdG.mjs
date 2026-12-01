import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as banco, s as getMateria, t as Shell } from "./shell-zNR5cfew.mjs";
import { t as QuestionCard } from "./question-card-BDK2CENk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/simulado-CH64PDdG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TOTAL = 20;
var SECONDS = 2700;
function mix(seed) {
	const copy = [...banco];
	let state = seed || 1;
	for (let index = copy.length - 1; index > 0; index -= 1) {
		state = Math.imul(state, 1664525) + 1013904223 >>> 0;
		const swap = state % (index + 1);
		const current = copy[index];
		copy[index] = copy[swap];
		copy[swap] = current;
	}
	return copy.slice(0, Math.min(TOTAL, copy.length));
}
function clock(total) {
	const minutes = Math.floor(total / 60);
	const seconds = total % 60;
	return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
function SimuladoPage() {
	const [seed, setSeed] = (0, import_react.useState)(null);
	const [cursor, setCursor] = (0, import_react.useState)(0);
	const [picks, setPicks] = (0, import_react.useState)({});
	const [left, setLeft] = (0, import_react.useState)(SECONDS);
	const [done, setDone] = (0, import_react.useState)(false);
	const paper = (0, import_react.useMemo)(() => seed === null ? [] : mix(seed), [seed]);
	(0, import_react.useEffect)(() => {
		if (seed === null || done) return;
		const timer = window.setInterval(() => {
			setLeft((value) => {
				if (value <= 1) {
					setDone(true);
					return 0;
				}
				return value - 1;
			});
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [done, seed]);
	function start() {
		setSeed(Date.now() % 1e5);
		setCursor(0);
		setPicks({});
		setLeft(SECONDS);
		setDone(false);
	}
	if (seed === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-[0.16em] text-accent uppercase",
			children: "Prova curta"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-serif text-4xl font-semibold",
			children: "Simulado"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 max-w-2xl text-pretty",
			children: [
				TOTAL,
				" questões sorteadas do banco, ",
				SECONDS / 60,
				" minutos, sem comentário no meio. No fim, o gabarito abre por matéria. Não substitui a extensão da prova real — serve para medir buraco."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "mt-6 bg-primary px-4 py-3 font-semibold text-primary-fg",
			onClick: start,
			children: "Começar agora"
		})
	] });
	const hits = paper.filter((item) => picks[item.id] === item.answer).length;
	const blank = paper.filter((item) => picks[item.id] === void 0).length;
	if (done) {
		const bySubject = /* @__PURE__ */ new Map();
		for (const item of paper) {
			const row = bySubject.get(item.subjectId) ?? {
				hit: 0,
				total: 0
			};
			row.total += 1;
			if (picks[item.id] === item.answer) row.hit += 1;
			bySubject.set(item.subjectId, row);
		}
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-[0.16em] text-accent uppercase",
				children: "Resultado"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-2 font-serif text-4xl font-semibold tabular-nums",
				children: [
					hits,
					"/",
					paper.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-muted",
				children: [blank, " em branco. Abaixo de 70% neste recorte, volte à matéria mais fraca antes de sortear outro."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 max-w-xl divide-y divide-line border-y border-line",
				children: [...bySubject.entries()].map(([id, row]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/materia/$id",
						params: { id },
						className: "font-semibold text-primary",
						children: getMateria(id)?.title ?? id
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums",
						children: [
							row.hit,
							"/",
							row.total
						]
					})]
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 max-w-3xl space-y-4",
				children: paper.map((question, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionCard, {
					question,
					index: index + 1,
					total: paper.length,
					selected: picks[question.id] ?? null,
					locked: true,
					onSelect: () => void 0
				}, question.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-6 bg-primary px-4 py-3 font-semibold text-primary-fg",
				onClick: start,
				children: "Outro simulado"
			})
		] });
	}
	const current = paper[cursor];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-[0.16em] text-accent uppercase",
				children: "Em andamento"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-3xl font-semibold",
				children: "Simulado"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-serif text-3xl font-semibold tabular-nums text-primary",
				children: clock(left)
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 flex gap-1",
			children: paper.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": `Questão ${index + 1}`,
				onClick: () => setCursor(index),
				className: index === cursor ? "h-2 flex-1 bg-primary" : picks[item.id] === void 0 ? "h-2 flex-1 bg-line" : "h-2 flex-1 bg-accent"
			}, item.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 max-w-3xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionCard, {
				question: current,
				index: cursor + 1,
				total: paper.length,
				selected: picks[current.id] ?? null,
				locked: false,
				onSelect: (choice) => setPicks((prev) => ({
					...prev,
					[current.id]: choice
				}))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "border border-ink px-4 py-3 font-semibold disabled:opacity-40",
					disabled: cursor === 0,
					onClick: () => setCursor((value) => value - 1),
					children: "Anterior"
				}), cursor < paper.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "bg-primary px-4 py-3 font-semibold text-primary-fg",
					onClick: () => setCursor((value) => value + 1),
					children: "Próxima"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "bg-primary px-4 py-3 font-semibold text-primary-fg",
					onClick: () => setDone(true),
					children: "Entregar"
				})]
			})]
		})
	] });
}
//#endregion
export { SimuladoPage as component };
