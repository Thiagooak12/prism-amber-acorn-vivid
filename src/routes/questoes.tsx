import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { QuestionCard } from "@/components/question-card";
import { Shell } from "@/components/shell";
import { banco, materias } from "@/data/catalog";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/cn";

type QuestoesSearch = { materia: string; q: string };

export const Route = createFileRoute("/questoes")({
  validateSearch: (search: Record<string, unknown>): QuestoesSearch => ({
    materia: typeof search.materia === "string" ? search.materia : "todas",
    q: typeof search.q === "string" ? search.q : "",
  }),
  component: QuestoesPage,
});

function QuestoesPage() {
  const { materia, q } = Route.useSearch();
  const answers = useProgress((state) => state.answers);
  const answer = useProgress((state) => state.answer);
  const clearAnswer = useProgress((state) => state.clearAnswer);
  const [onlyWrong, setOnlyWrong] = useState(false);

  const filtered = useMemo(() => {
    return banco.filter((item) => {
      if (materia !== "todas" && item.subjectId !== materia) return false;
      if (!onlyWrong) return true;
      const saved = answers[item.id];
      return Boolean(saved && !saved.correct);
    });
  }, [answers, materia, onlyWrong]);

  const start = Math.max(
    0,
    filtered.findIndex((item) => item.id === q),
  );
  const [cursor, setCursor] = useState(start);

  useEffect(() => {
    setCursor(start);
  }, [start, materia, onlyWrong]);

  const safeCursor = filtered.length === 0 ? 0 : Math.min(cursor, filtered.length - 1);
  const current = filtered[safeCursor];
  const saved = current ? answers[current.id] : undefined;
  const tried = banco.filter((item) => answers[item.id]);
  const hits = tried.filter((item) => answers[item.id]?.correct).length;

  return (
    <Shell>
      <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Banco comentado</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold">Questões</h1>
      <p className="mt-2 max-w-2xl text-pretty text-muted">
        {banco.length} questões no formato da objetiva. A escolha fica salva neste navegador. Acertos no treino:{" "}
        <span className="font-semibold text-ink tabular-nums">
          {hits}/{tried.length}
        </span>
        .
      </p>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        <Filter to="todas" current={materia} label="Todas" />
        {materias.map((item) => (
          <Filter key={item.id} to={item.id} current={materia} label={item.title} />
        ))}
      </div>

      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={onlyWrong} onChange={(event) => setOnlyWrong(event.target.checked)} />
        Só as que errei
      </label>

      {current ? (
        <div className="mt-4 max-w-3xl">
          <QuestionCard
            question={current}
            index={safeCursor + 1}
            total={filtered.length}
            selected={saved ? saved.choice : null}
            locked={Boolean(saved)}
            onSelect={(choice) => answer(current.id, choice, choice === current.answer)}
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              className="border border-ink px-4 py-3 font-semibold disabled:opacity-40"
              disabled={safeCursor === 0}
              onClick={() => setCursor((value) => Math.max(0, value - 1))}
            >
              Anterior
            </button>
            <button
              type="button"
              className="bg-primary px-4 py-3 font-semibold text-primary-fg disabled:opacity-40"
              disabled={safeCursor >= filtered.length - 1}
              onClick={() => setCursor((value) => value + 1)}
            >
              Próxima
            </button>
            {saved ? (
              <button type="button" className="px-4 py-3 font-semibold text-primary" onClick={() => clearAnswer(current.id)}>
                Responder de novo
              </button>
            ) : null}
          </div>
        </div>
      ) : (
        <p className="mt-6 text-muted">Nenhuma questão nesse recorte.</p>
      )}
    </Shell>
  );
}

function Filter({ to, current, label }: { to: string; current: string; label: string }) {
  const on = current === to;
  return (
    <Link
      to="/questoes"
      search={{ materia: to, q: "" }}
      className={cn(
        "shrink-0 border px-3 py-2 text-sm",
        on ? "border-primary bg-primary text-primary-fg" : "border-line bg-card text-ink",
      )}
    >
      {label}
    </Link>
  );
}
