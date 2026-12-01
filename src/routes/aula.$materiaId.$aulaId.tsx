import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Blocks } from "@/components/blocks";
import { QuestionCard } from "@/components/question-card";
import { Shell } from "@/components/shell";
import { getAula, questionsBySubject } from "@/data/catalog";
import { lessonKey, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/aula/$materiaId/$aulaId")({ component: AulaPage });

function AulaPage() {
  const { materiaId, aulaId } = Route.useParams();
  const found = getAula(materiaId, aulaId);
  const read = useProgress((state) => state.read);
  const markRead = useProgress((state) => state.markRead);
  const unmarkRead = useProgress((state) => state.unmarkRead);
  const setLast = useProgress((state) => state.setLast);
  const answers = useProgress((state) => state.answers);
  const answer = useProgress((state) => state.answer);

  useEffect(() => {
    if (!getAula(materiaId, aulaId)) return;
    setLast(materiaId, aulaId);
  }, [aulaId, materiaId, setLast]);

  if (!found) {
    return (
      <Shell>
        <p>Aula não encontrada.</p>
        <Link to="/" className="mt-3 inline-block font-semibold text-primary">
          Voltar ao início
        </Link>
      </Shell>
    );
  }

  const { materia, aula, index } = found;
  const prev = materia.lessons[index - 1];
  const next = materia.lessons[index + 1];
  const key = lessonKey(materia.id, aula.id);
  const seen = read.includes(key);
  const practice = questionsBySubject(materia.id).slice(0, 2);

  return (
    <Shell>
      <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
        <Link to="/materia/$id" params={{ id: materia.id }} className="underline-offset-2 hover:underline">
          {materia.title}
        </Link>
        <span className="text-muted">
          {" "}
          · aula {index + 1} de {materia.lessons.length}
        </span>
      </p>
      <h1 className="mt-2 max-w-3xl font-serif text-4xl font-semibold text-balance">{aula.title}</h1>
      <p className="mt-2 text-sm text-muted">
        {aula.minutes} min de leitura · {aula.edital}
      </p>

      <div className="mt-6 max-w-3xl">
        <Blocks blocks={aula.blocks} />
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          className="bg-primary px-4 py-3 font-semibold text-primary-fg"
          onClick={() => (seen ? unmarkRead(key) : markRead(key))}
        >
          {seen ? "Marcada como lida — desfazer" : "Marcar como lida"}
        </button>
        {next ? (
          <Link
            to="/aula/$materiaId/$aulaId"
            params={{ materiaId: materia.id, aulaId: next.id }}
            className="border border-ink px-4 py-3 font-semibold"
          >
            Próxima aula
          </Link>
        ) : (
          <Link to="/materia/$id" params={{ id: materia.id }} className="border border-ink px-4 py-3 font-semibold">
            Voltar à matéria
          </Link>
        )}
      </div>

      {practice.length > 0 ? (
        <section className="mt-10 max-w-3xl">
          <h2 className="font-serif text-2xl font-semibold">Duas questões desta matéria</h2>
          <p className="mt-1 text-sm text-muted">O comentário aparece depois da escolha. O restante está no banco.</p>
          <div className="mt-4 space-y-4">
            {practice.map((question) => {
              const saved = answers[question.id];
              return (
                <QuestionCard
                  key={question.id}
                  question={question}
                  selected={saved ? saved.choice : null}
                  locked={Boolean(saved)}
                  onSelect={(choice) => answer(question.id, choice, choice === question.answer)}
                />
              );
            })}
          </div>
          <Link to="/questoes" search={{ materia: materia.id, q: "" }} className="mt-4 inline-block font-semibold text-primary">
            Ver todas as questões de {materia.title}
          </Link>
        </section>
      ) : null}

      <nav className="mt-8 flex justify-between gap-3 text-sm">
        {prev ? (
          <Link to="/aula/$materiaId/$aulaId" params={{ materiaId: materia.id, aulaId: prev.id }} className="text-primary">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to="/aula/$materiaId/$aulaId" params={{ materiaId: materia.id, aulaId: next.id }} className="text-primary">
            {next.title} →
          </Link>
        ) : null}
      </nav>
    </Shell>
  );
}
