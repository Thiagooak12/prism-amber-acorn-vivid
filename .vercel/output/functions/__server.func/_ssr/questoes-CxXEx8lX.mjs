import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Route$3 } from "./router-CGTu6VJ0.mjs";
import { a as cn, f as useProgress, i as banco, l as materias, t as Shell } from "./shell-zNR5cfew.mjs";
import { t as QuestionCard } from "./question-card-BDK2CENk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/questoes-CxXEx8lX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function QuestoesPage() {
	const { materia, q } = Route$3.useSearch();
	const answers = useProgress((state) => state.answers);
	const answer = useProgress((state) => state.answer);
	const clearAnswer = useProgress((state) => state.clearAnswer);
	const [onlyWrong, setOnlyWrong] = (0, import_react.useState)(false);
	const filtered = (0, import_react.useMemo)(() => {
		return banco.filter((item) => {
			if (materia !== "todas" && item.subjectId !== materia) return false;
			if (!onlyWrong) return true;
			const saved = answers[item.id];
			return Boolean(saved && !saved.correct);
		});
	}, [
		answers,
		materia,
		onlyWrong
	]);
	const start = Math.max(0, filtered.findIndex((item) => item.id === q));
	const [cursor, setCursor] = (0, import_react.useState)(start);
	(0, import_react.useEffect)(() => {
		setCursor(start);
	}, [
		start,
		materia,
		onlyWrong
	]);
	const safeCursor = filtered.length === 0 ? 0 : Math.min(cursor, filtered.length - 1);
	const current = filtered[safeCursor];
	const saved = current ? answers[current.id] : void 0;
	const tried = banco.filter((item) => answers[item.id]);
	const hits = tried.filter((item) => answers[item.id]?.correct).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-[0.16em] text-accent uppercase",
			children: "Banco comentado"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-serif text-4xl font-semibold",
			children: "Questões"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 max-w-2xl text-pretty text-muted",
			children: [
				banco.length,
				" questões no formato da objetiva. A escolha fica salva neste navegador. Acertos no treino:",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-semibold text-ink tabular-nums",
					children: [
						hits,
						"/",
						tried.length
					]
				}),
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex gap-2 overflow-x-auto pb-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
				to: "todas",
				current: materia,
				label: "Todas"
			}), materias.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
				to: item.id,
				current: materia,
				label: item.title
			}, item.id))]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-3 flex items-center gap-2 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "checkbox",
				checked: onlyWrong,
				onChange: (event) => setOnlyWrong(event.target.checked)
			}), "Só as que errei"]
		}),
		current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 max-w-3xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionCard, {
				question: current,
				index: safeCursor + 1,
				total: filtered.length,
				selected: saved ? saved.choice : null,
				locked: Boolean(saved),
				onSelect: (choice) => answer(current.id, choice, choice === current.answer)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "border border-ink px-4 py-3 font-semibold disabled:opacity-40",
						disabled: safeCursor === 0,
						onClick: () => setCursor((value) => Math.max(0, value - 1)),
						children: "Anterior"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "bg-primary px-4 py-3 font-semibold text-primary-fg disabled:opacity-40",
						disabled: safeCursor >= filtered.length - 1,
						onClick: () => setCursor((value) => value + 1),
						children: "Próxima"
					}),
					saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "px-4 py-3 font-semibold text-primary",
						onClick: () => clearAnswer(current.id),
						children: "Responder de novo"
					}) : null
				]
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-muted",
			children: "Nenhuma questão nesse recorte."
		})
	] });
}
function Filter({ to, current, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/questoes",
		search: {
			materia: to,
			q: ""
		},
		className: cn("shrink-0 border px-3 py-2 text-sm", current === to ? "border-primary bg-primary text-primary-fg" : "border-line bg-card text-ink"),
		children: label
	});
}
//#endregion
export { QuestoesPage as component };
