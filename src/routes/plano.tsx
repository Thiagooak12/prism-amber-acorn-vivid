import { createFileRoute } from "@tanstack/react-router";
import { plano } from "@/data/catalog";
import { Shell } from "@/components/shell";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/plano")({ component: PlanoPage });

function PlanoPage() {
  const done = useProgress((state) => state.plan);
  const toggle = useProgress((state) => state.togglePlan);
  const total = plano.reduce((sum, week) => sum + week.itens.length, 0);

  return (
    <Shell>
      <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Seis semanas, em paralelo ao trabalho</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold">Plano de estudo</h1>
      <p className="mt-3 max-w-2xl text-pretty text-muted">
        Uma noite curta por bloco, não um mutirão de domingo. Marque o que fechou.{" "}
        <span className="font-semibold text-ink tabular-nums">
          {done.length}/{total}
        </span>{" "}
        itens.
      </p>
      <ol className="mt-6 max-w-3xl space-y-4">
        {plano.map((week, weekIndex) => (
          <li key={week.id} className="border border-line bg-card p-4">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              {weekIndex + 1}. {week.semana}
            </p>
            <h2 className="font-serif text-2xl font-semibold">{week.foco}</h2>
            <ul className="mt-3 space-y-2">
              {week.itens.map((item) => {
                const id = `${week.id}:${item}`;
                const on = done.includes(id);
                return (
                  <li key={id}>
                    <label className="flex items-start gap-3">
                      <input type="checkbox" className="mt-1 size-5" checked={on} onChange={() => toggle(id)} />
                      <span className={on ? "text-muted line-through" : ""}>{item}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </Shell>
  );
}
