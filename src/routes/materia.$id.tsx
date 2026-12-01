import { createFileRoute, Link } from "@tanstack/react-router";
import { getMateria } from "@/data/catalog";
import { Shell } from "@/components/shell";
import { lessonKey, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/materia/$id")({ component: MateriaPage });

function MateriaPage() {
  const { id } = Route.useParams();
  const materia = getMateria(id);
  const read = useProgress((state) => state.read);

  if (!materia) {
    return (
      <Shell>
        <p>Esta matéria não está no caderno.</p>
        <Link to="/" className="mt-3 inline-block font-semibold text-primary">
          Voltar ao início
        </Link>
      </Shell>
    );
  }

  return (
    <Shell>
      <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">{materia.kicker}</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-balance">{materia.title}</h1>
      <p className="mt-3 max-w-2xl text-pretty text-lg text-muted">{materia.summary}</p>

      <section className="mt-6 border border-line bg-card px-4 py-4">
        <h2 className="text-xs font-semibold tracking-widest text-muted uppercase">Itens do edital</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {materia.edital.map((item) => (
            <li key={item} className="text-pretty">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <ol className="mt-8 divide-y divide-line border-y border-line">
        {materia.lessons.map((aula, index) => {
          const seen = read.includes(lessonKey(materia.id, aula.id));
          return (
            <li key={aula.id}>
              <Link
                to="/aula/$materiaId/$aulaId"
                params={{ materiaId: materia.id, aulaId: aula.id }}
                className="flex items-baseline gap-3 py-4"
              >
                <span className="w-8 font-serif text-xl text-accent tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{aula.title}</span>
                  <span className="block text-sm text-muted">
                    {aula.minutes} min · {aula.edital}
                  </span>
                </span>
                <span className="text-sm font-semibold text-primary">{seen ? "Lida" : "Ler"}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </Shell>
  );
}
