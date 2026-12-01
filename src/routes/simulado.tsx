import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { QuestionCard } from "@/components/question-card";
import { Shell } from "@/components/shell";
import { banco, getMateria } from "@/data/catalog";
import type { Question } from "@/data/types";

export const Route = createFileRoute("/simulado")({ component: SimuladoPage });

const TOTAL = 20;
const SECONDS = 45 * 60;

function mix(seed: number): Question[] {
  const copy = [...banco];
  let state = seed || 1;
  for (let index = copy.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const swap = state % (index + 1);
    const current = copy[index];
    copy[index] = copy[swap];
    copy[swap] = current;
  }
  return copy.slice(0, Math.min(TOTAL, copy.length));
}

function clock(total: number) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function SimuladoPage() {
  const [seed, setSeed] = useState<number | null>(null);
  const [cursor, setCursor] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [left, setLeft] = useState(SECONDS);
  const [done, setDone] = useState(false);

  const paper = useMemo(() => (seed === null ? [] : mix(seed)), [seed]);

  useEffect(() => {
    if (seed === null || done) return;
    const timer = window.setInterval(() => {
      setLeft((value) => {
        if (value <= 1) {
          setDone(true);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [done, seed]);

  function start() {
    setSeed(Date.now() % 100000);
    setCursor(0);
    setPicks({});
    setLeft(SECONDS);
    setDone(false);
  }

  if (seed === null) {
    return (
      <Shell>
        <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Prova curta</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold">Simulado</h1>
        <p className="mt-3 max-w-2xl text-pretty">
          {TOTAL} questões sorteadas do banco, {SECONDS / 60} minutos, sem comentário no meio. No fim, o gabarito abre por matéria.
          Não substitui a extensão da prova real — serve para medir buraco.
        </p>
        <button type="button" className="mt-6 bg-primary px-4 py-3 font-semibold text-primary-fg" onClick={start}>
          Começar agora
        </button>
      </Shell>
    );
  }

  const hits = paper.filter((item) => picks[item.id] === item.answer).length;
  const blank = paper.filter((item) => picks[item.id] === undefined).length;

  if (done) {
    const bySubject = new Map<string, { hit: number; total: number }>();
    for (const item of paper) {
      const row = bySubject.get(item.subjectId) ?? { hit: 0, total: 0 };
      row.total += 1;
      if (picks[item.id] === item.answer) row.hit += 1;
      bySubject.set(item.subjectId, row);
    }
    return (
      <Shell>
        <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Resultado</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold tabular-nums">
          {hits}/{paper.length}
        </h1>
        <p className="mt-2 text-muted">
          {blank} em branco. Abaixo de 70% neste recorte, volte à matéria mais fraca antes de sortear outro.
        </p>
        <ul className="mt-4 max-w-xl divide-y divide-line border-y border-line">
          {[...bySubject.entries()].map(([id, row]) => (
            <li key={id} className="flex items-center justify-between gap-3 py-2">
              <Link to="/materia/$id" params={{ id }} className="font-semibold text-primary">
                {getMateria(id)?.title ?? id}
              </Link>
              <span className="tabular-nums">
                {row.hit}/{row.total}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-6 max-w-3xl space-y-4">
          {paper.map((question, index) => (
            <QuestionCard
              key={question.id}
              question={question}
              index={index + 1}
              total={paper.length}
              selected={picks[question.id] ?? null}
              locked
              onSelect={() => undefined}
            />
          ))}
        </div>
        <button type="button" className="mt-6 bg-primary px-4 py-3 font-semibold text-primary-fg" onClick={start}>
          Outro simulado
        </button>
      </Shell>
    );
  }

  const current = paper[cursor];

  return (
    <Shell>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Em andamento</p>
          <h1 className="font-serif text-3xl font-semibold">Simulado</h1>
        </div>
        <p className="font-serif text-3xl font-semibold tabular-nums text-primary">{clock(left)}</p>
      </div>
      <div className="mt-4 flex gap-1">
        {paper.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Questão ${index + 1}`}
            onClick={() => setCursor(index)}
            className={
              index === cursor
                ? "h-2 flex-1 bg-primary"
                : picks[item.id] === undefined
                  ? "h-2 flex-1 bg-line"
                  : "h-2 flex-1 bg-accent"
            }
          />
        ))}
      </div>
      <div className="mt-4 max-w-3xl">
        <QuestionCard
          question={current}
          index={cursor + 1}
          total={paper.length}
          selected={picks[current.id] ?? null}
          locked={false}
          onSelect={(choice) => setPicks((prev) => ({ ...prev, [current.id]: choice }))}
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            className="border border-ink px-4 py-3 font-semibold disabled:opacity-40"
            disabled={cursor === 0}
            onClick={() => setCursor((value) => value - 1)}
          >
            Anterior
          </button>
          {cursor < paper.length - 1 ? (
            <button type="button" className="bg-primary px-4 py-3 font-semibold text-primary-fg" onClick={() => setCursor((value) => value + 1)}>
              Próxima
            </button>
          ) : (
            <button type="button" className="bg-primary px-4 py-3 font-semibold text-primary-fg" onClick={() => setDone(true)}>
              Entregar
            </button>
          )}
        </div>
      </div>
    </Shell>
  );
}
