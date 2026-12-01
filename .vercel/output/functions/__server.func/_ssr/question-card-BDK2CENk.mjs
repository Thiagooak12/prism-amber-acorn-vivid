import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as cn } from "./shell-zNR5cfew.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/question-card-BDK2CENk.js
var import_jsx_runtime = require_jsx_runtime();
var letters = [
	"A",
	"B",
	"C",
	"D"
];
function QuestionCard({ question, index, total, selected, locked, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "border border-line bg-card p-4 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs font-semibold tracking-wide text-muted uppercase",
				children: [
					index && total ? `Questão ${index} de ${total}` : "Questão",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums",
						children: ["· ", question.id]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-serif text-xl leading-snug font-semibold text-balance text-ink",
				children: question.stem
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-2",
				children: question.options.map((option, choice) => {
					const isSelected = selected === choice;
					const isAnswer = question.answer === choice;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: locked,
						onClick: () => onSelect(choice),
						className: cn("flex w-full items-start gap-3 border px-3 py-3 text-left", locked ? isAnswer ? "border-ok bg-ok-soft" : isSelected ? "border-danger bg-danger-soft" : "border-line bg-card" : isSelected ? "border-primary bg-primary-soft" : "border-line bg-card hover:border-primary"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 grid size-7 shrink-0 place-items-center border border-current text-xs font-bold",
							children: letters[choice]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-pretty",
							children: option
						})]
					}, option);
				})
			}),
			locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("mt-4 border-l-4 px-4 py-3", selected === question.answer ? "border-ok bg-ok-soft" : "border-accent bg-accent-soft"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold",
					children: selected === question.answer ? "Certa." : `Errada. Gabarito: ${letters[question.answer]}.`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-pretty",
					children: question.explain
				})]
			}) : null
		]
	});
}
//#endregion
export { QuestionCard as t };
