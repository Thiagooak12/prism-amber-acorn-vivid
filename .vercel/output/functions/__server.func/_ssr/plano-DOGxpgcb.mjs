import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as useProgress, t as Shell, u as plano } from "./shell-zNR5cfew.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/plano-DOGxpgcb.js
var import_jsx_runtime = require_jsx_runtime();
function PlanoPage() {
	const done = useProgress((state) => state.plan);
	const toggle = useProgress((state) => state.togglePlan);
	const total = plano.reduce((sum, week) => sum + week.itens.length, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-[0.16em] text-accent uppercase",
			children: "Seis semanas, em paralelo ao trabalho"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-serif text-4xl font-semibold",
			children: "Plano de estudo"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 max-w-2xl text-pretty text-muted",
			children: [
				"Uma noite curta por bloco, não um mutirão de domingo. Marque o que fechou.",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-semibold text-ink tabular-nums",
					children: [
						done.length,
						"/",
						total
					]
				}),
				" ",
				"itens."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-6 max-w-3xl space-y-4",
			children: plano.map((week, weekIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "border border-line bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold tracking-widest text-accent uppercase",
						children: [
							weekIndex + 1,
							". ",
							week.semana
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl font-semibold",
						children: week.foco
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-2",
						children: week.itens.map((item) => {
							const id = `${week.id}:${item}`;
							const on = done.includes(id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									className: "mt-1 size-5",
									checked: on,
									onChange: () => toggle(id)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: on ? "text-muted line-through" : "",
									children: item
								})]
							}) }, id);
						})
					})
				]
			}, week.id))
		})
	] });
}
//#endregion
export { PlanoPage as component };
