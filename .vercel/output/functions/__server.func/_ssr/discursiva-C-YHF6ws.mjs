import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as cn, f as useProgress, t as Shell } from "./shell-zNR5cfew.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/discursiva-C-YHF6ws.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var temas = [
	{
		id: "digital",
		titulo: "Serviço digital e dado do cidadão",
		comando: "Disserte, em norma culta, sobre os ganhos e os riscos da digitalização do atendimento em órgãos públicos, e indique duas medidas de governança que um conselho profissional deveria adotar. Não se limite a descrever ferramentas.",
		roteiro: [
			"Tese: digitalizar amplia o alcance do serviço e concentra risco de indisponibilidade e de exposição de dado.",
			"Parágrafo 1: o ganho concreto para o profissional que não mora na capital — peticionar, consultar, acompanhar — e o limite de quem não tem acesso estável.",
			"Parágrafo 2: o risco. Conta sem menor privilégio, planilha em nuvem pessoal, sistema sem cópia testada. Relacione com confidencialidade e disponibilidade, sem citar sigla solta.",
			"Fecho: duas medidas executáveis — revisão de acesso quando alguém muda de setor, e backup com teste de restauração — ligadas a responsabilidade do órgão, não a um herói da TI."
		]
	},
	{
		id: "saude",
		titulo: "Piso da saúde e escolha orçamentária",
		comando: "A partir do debate sobre o crescimento das despesas obrigatórias da União, discorra sobre a tensão entre pisos constitucionais de saúde e educação e as regras de limite de gasto. Fundamente sem transformar o texto em panfleto.",
		roteiro: [
			"Tese: piso e limite de gasto protegem bens diferentes — a área social e a solvência — e o conflito se resolve no Congresso, não por slogan.",
			"Parágrafo 1: explique, com suas palavras, por que um piso ligado à receita cresce quando a arrecadação cresce, e como isso aperta o espaço do demais gasto.",
			"Parágrafo 2: o efeito sobre a política de saúde, inclusive assistência farmacêutica, se o piso virar teto na prática. Não invente cifra. Se usar número, que seja o percentual constitucional que você conferiu na véspera.",
			"Fecho: transparência da escolha e proteção do atendimento essencial. Evite atacar pessoa ou partido."
		]
	},
	{
		id: "energia",
		titulo: "Tecnologia não é automaticamente verde",
		comando: "Redija um texto dissertativo sobre o custo ambiental da infraestrutura digital — energia, resfriamento e lixo eletrônico — e a responsabilidade da administração pública ao ampliar serviços on-line.",
		roteiro: [
			"Tese: migrar o serviço para o digital reduz papel e deslocamento, mas desloca o impacto para eletricidade, água de resfriamento e descarte de equipamento.",
			"Parágrafo 1: data center e sala técnica consomem energia contínua. Eficiência e vida útil do equipamento entram na conta, não só a mensalidade do software.",
			"Parágrafo 2: o órgão público compra com licitação e descarta bem público por regra. Trocar máquina a cada moda e abandonar o descarte correto fere eficiência e a dimensão ecológica.",
			"Fecho: critério de compra que inclua consumo e um plano de descarte, ao lado da continuidade do serviço. Sem promessa de “impacto zero”."
		]
	}
];
function DiscursivaPage() {
	const [temaId, setTemaId] = (0, import_react.useState)("digital");
	const [show, setShow] = (0, import_react.useState)(false);
	const tema = temas.find((item) => item.id === temaId) ?? temas[0];
	const draft = useProgress((state) => state.drafts[tema.id] ?? "");
	const setDraft = useProgress((state) => state.setDraft);
	const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-[0.16em] text-accent uppercase",
			children: "Prova discursiva · nível médio"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-2 font-serif text-4xl font-semibold text-balance",
			children: "Treino de redação"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-2xl text-pretty text-muted",
			children: "Atualidades, neste edital, entram aqui — não na objetiva. Escreva primeiro. O roteiro fica escondido de propósito. O rascunho permanece neste navegador."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: temas.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					setTemaId(item.id);
					setShow(false);
				},
				className: cn("border px-3 py-2 text-left text-sm", item.id === tema.id ? "border-primary bg-primary text-primary-fg" : "border-line bg-card"),
				children: item.titulo
			}, item.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-4 max-w-3xl border border-line bg-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-2xl font-semibold",
				children: tema.titulo
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-pretty",
				children: tema.comando
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "mt-4 block max-w-3xl",
			htmlFor: "redacao",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-semibold",
				children: "Seu texto"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				id: "redacao",
				value: draft,
				onChange: (event) => setDraft(tema.id, event.target.value),
				rows: 14,
				className: "mt-2 w-full border border-line bg-card px-3 py-3 leading-relaxed outline-none focus:border-primary",
				placeholder: "Comece pela tese, em uma frase. Sem “desde os primórdios”."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-sm text-muted tabular-nums",
			children: [words, " palavras"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "mt-4 border border-ink px-4 py-3 font-semibold",
			onClick: () => setShow((value) => !value),
			children: show ? "Esconder o roteiro" : "Revelar um roteiro possível"
		}),
		show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-4 max-w-3xl list-decimal space-y-2 border-l-4 border-accent bg-accent-soft px-8 py-4",
			children: tema.roteiro.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "text-pretty",
				children: item
			}, item))
		}) : null
	] });
}
//#endregion
export { DiscursivaPage as component };
