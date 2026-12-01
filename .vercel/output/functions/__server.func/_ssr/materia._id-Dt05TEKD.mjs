import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Route$1 } from "./router-CGTu6VJ0.mjs";
import { c as lessonKey, f as useProgress, s as getMateria, t as Shell } from "./shell-zNR5cfew.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/materia._id-Dt05TEKD.js
var import_jsx_runtime = require_jsx_runtime();
function MateriaPage() {
	const { id } = Route$1.useParams();
	const materia = getMateria(id);
	const read = useProgress((state) => state.read);
	if (!materia) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Esta matéria não está no caderno." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "mt-3 inline-block font-semibold text-primary",
		children: "Voltar ao início"
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-[0.16em] text-accent uppercase",
			children: materia.kicker
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-serif text-4xl font-semibold text-balance",
			children: materia.title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-2xl text-pretty text-lg text-muted",
			children: materia.summary
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-6 border border-line bg-card px-4 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xs font-semibold tracking-widest text-muted uppercase",
				children: "Itens do edital"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 list-disc space-y-1 pl-5",
				children: materia.edital.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-pretty",
					children: item
				}, item))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-8 divide-y divide-line border-y border-line",
			children: materia.lessons.map((aula, index) => {
				const seen = read.includes(lessonKey(materia.id, aula.id));
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/aula/$materiaId/$aulaId",
					params: {
						materiaId: materia.id,
						aulaId: aula.id
					},
					className: "flex items-baseline gap-3 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-8 font-serif text-xl text-accent tabular-nums",
							children: String(index + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold",
								children: aula.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block text-sm text-muted",
								children: [
									aula.minutes,
									" min · ",
									aula.edital
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold text-primary",
							children: seen ? "Lida" : "Ler"
						})
					]
				}) }, aula.id);
			})
		})
	] });
}
//#endregion
export { MateriaPage as component };
