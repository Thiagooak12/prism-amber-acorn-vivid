import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/shell";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/cn";

const temas = [
  {
    id: "digital",
    titulo: "Serviço digital e dado do cidadão",
    comando:
      "Disserte, em norma culta, sobre os ganhos e os riscos da digitalização do atendimento em órgãos públicos, e indique duas medidas de governança que um conselho profissional deveria adotar. Não se limite a descrever ferramentas.",
    roteiro: [
      "Tese: digitalizar amplia o alcance do serviço e concentra risco de indisponibilidade e de exposição de dado.",
      "Parágrafo 1: o ganho concreto para o profissional que não mora na capital — peticionar, consultar, acompanhar — e o limite de quem não tem acesso estável.",
      "Parágrafo 2: o risco. Conta sem menor privilégio, planilha em nuvem pessoal, sistema sem cópia testada. Relacione com confidencialidade e disponibilidade, sem citar sigla solta.",
      "Fecho: duas medidas executáveis — revisão de acesso quando alguém muda de setor, e backup com teste de restauração — ligadas a responsabilidade do órgão, não a um herói da TI.",
    ],
  },
  {
    id: "saude",
    titulo: "Piso da saúde e escolha orçamentária",
    comando:
      "A partir do debate sobre o crescimento das despesas obrigatórias da União, discorra sobre a tensão entre pisos constitucionais de saúde e educação e as regras de limite de gasto. Fundamente sem transformar o texto em panfleto.",
    roteiro: [
      "Tese: piso e limite de gasto protegem bens diferentes — a área social e a solvência — e o conflito se resolve no Congresso, não por slogan.",
      "Parágrafo 1: explique, com suas palavras, por que um piso ligado à receita cresce quando a arrecadação cresce, e como isso aperta o espaço do demais gasto.",
      "Parágrafo 2: o efeito sobre a política de saúde, inclusive assistência farmacêutica, se o piso virar teto na prática. Não invente cifra. Se usar número, que seja o percentual constitucional que você conferiu na véspera.",
      "Fecho: transparência da escolha e proteção do atendimento essencial. Evite atacar pessoa ou partido.",
    ],
  },
  {
    id: "energia",
    titulo: "Tecnologia não é automaticamente verde",
    comando:
      "Redija um texto dissertativo sobre o custo ambiental da infraestrutura digital — energia, resfriamento e lixo eletrônico — e a responsabilidade da administração pública ao ampliar serviços on-line.",
    roteiro: [
      "Tese: migrar o serviço para o digital reduz papel e deslocamento, mas desloca o impacto para eletricidade, água de resfriamento e descarte de equipamento.",
      "Parágrafo 1: data center e sala técnica consomem energia contínua. Eficiência e vida útil do equipamento entram na conta, não só a mensalidade do software.",
      "Parágrafo 2: o órgão público compra com licitação e descarta bem público por regra. Trocar máquina a cada moda e abandonar o descarte correto fere eficiência e a dimensão ecológica.",
      "Fecho: critério de compra que inclua consumo e um plano de descarte, ao lado da continuidade do serviço. Sem promessa de “impacto zero”.",
    ],
  },
] as const;

export const Route = createFileRoute("/discursiva")({ component: DiscursivaPage });

function DiscursivaPage() {
  const [temaId, setTemaId] = useState<(typeof temas)[number]["id"]>("digital");
  const [show, setShow] = useState(false);
  const tema = temas.find((item) => item.id === temaId) ?? temas[0];
  const draft = useProgress((state) => state.drafts[tema.id] ?? "");
  const setDraft = useProgress((state) => state.setDraft);
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;

  return (
    <Shell>
      <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Prova discursiva · nível médio</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-balance">Treino de redação</h1>
      <p className="mt-3 max-w-2xl text-pretty text-muted">
        Atualidades, neste edital, entram aqui — não na objetiva. Escreva primeiro. O roteiro fica escondido de propósito.
        O rascunho permanece neste navegador.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {temas.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setTemaId(item.id);
              setShow(false);
            }}
            className={cn(
              "border px-3 py-2 text-left text-sm",
              item.id === tema.id ? "border-primary bg-primary text-primary-fg" : "border-line bg-card",
            )}
          >
            {item.titulo}
          </button>
        ))}
      </div>

      <section className="mt-4 max-w-3xl border border-line bg-card p-4">
        <h2 className="font-serif text-2xl font-semibold">{tema.titulo}</h2>
        <p className="mt-2 text-pretty">{tema.comando}</p>
      </section>

      <label className="mt-4 block max-w-3xl" htmlFor="redacao">
        <span className="text-sm font-semibold">Seu texto</span>
        <textarea
          id="redacao"
          value={draft}
          onChange={(event) => setDraft(tema.id, event.target.value)}
          rows={14}
          className="mt-2 w-full border border-line bg-card px-3 py-3 leading-relaxed outline-none focus:border-primary"
          placeholder="Comece pela tese, em uma frase. Sem “desde os primórdios”."
        />
      </label>
      <p className="mt-2 text-sm text-muted tabular-nums">{words} palavras</p>

      <button type="button" className="mt-4 border border-ink px-4 py-3 font-semibold" onClick={() => setShow((value) => !value)}>
        {show ? "Esconder o roteiro" : "Revelar um roteiro possível"}
      </button>
      {show ? (
        <ol className="mt-4 max-w-3xl list-decimal space-y-2 border-l-4 border-accent bg-accent-soft px-8 py-4">
          {tema.roteiro.map((item) => (
            <li key={item} className="text-pretty">
              {item}
            </li>
          ))}
        </ol>
      ) : null}
    </Shell>
  );
}
