import { createFileRoute, Link } from "@tanstack/react-router";
import { atividades, allLessons, materias } from "@/data/catalog";
import { Shell } from "@/components/shell";
import { lessonKey, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const read = useProgress((state) => state.read);
  const answers = useProgress((state) => state.answers);
  const lessons = allLessons();
  const next = lessons.find(({ materia, aula }) => !read.includes(lessonKey(materia.id, aula.id))) ?? lessons[0];
  const answered = Object.keys(answers).length;
  const correct = Object.values(answers).filter((item) => item.correct).length;

  return (
    <Shell>
      <article>
        <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">Caderno de estudos · cargo 202</p>
        <h1 className="mt-2 max-w-3xl font-serif text-4xl leading-tight font-semibold text-balance sm:text-5xl">
          Técnico em Informática
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-lg text-muted">
          Apostila do edital do CRF-MG: o que o cargo faz, o que a prova cobra e como treinar sem decoreba solta.
        </p>

        <dl className="mt-6 grid border border-line bg-card sm:grid-cols-3">
          <div className="border-b border-line px-4 py-3 sm:border-r sm:border-b-0">
            <dt className="text-xs tracking-wide text-muted uppercase">Remuneração</dt>
            <dd className="font-serif text-2xl font-semibold tabular-nums">R$ 4.372</dd>
          </div>
          <div className="border-b border-line px-4 py-3 sm:border-r sm:border-b-0">
            <dt className="text-xs tracking-wide text-muted uppercase">Jornada</dt>
            <dd className="font-serif text-2xl font-semibold">40h semanais</dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-xs tracking-wide text-muted uppercase">Requisito</dt>
            <dd className="text-pretty">Ensino Médio e curso técnico em Informática reconhecido pelo MEC</dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/aula/$materiaId/$aulaId" params={{ materiaId: next.materia.id, aulaId: next.aula.id }} className="bg-primary px-4 py-3 font-semibold text-primary-fg">
            {read.length === 0 ? "Começar pela primeira aula" : "Continuar a leitura"}
          </Link>
          <Link to="/simulado" className="border border-ink px-4 py-3 font-semibold">
            Fazer um simulado
          </Link>
        </div>

        <p className="mt-4 max-w-2xl text-sm text-pretty text-muted">
          Progresso neste navegador:{" "}
          <span className="font-semibold text-ink tabular-nums">
            {read.length}/{lessons.length}
          </span>{" "}
          aulas marcadas
          {answered > 0 ? (
            <>
              {" "}
              e{" "}
              <span className="font-semibold text-ink tabular-nums">
                {correct}/{answered}
              </span>{" "}
              questões certas no treino
            </>
          ) : null}
          . Material de estudo alinhado ao edital; não é publicação oficial do CRF-MG. Na dúvida entre o resumo e a lei, vale a lei.
        </p>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-semibold">O que o cargo faz</h2>
          <p className="mt-1 max-w-2xl text-pretty text-muted">
            A descrição do edital é o mapa da prova específica. Cada bloco abaixo tem matéria correspondente no índice.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {atividades.map((item) => (
              <li key={item.titulo} className="border border-line bg-card px-4 py-3">
                <p className="font-semibold text-primary">{item.titulo}</p>
                <p className="mt-1 text-pretty text-sm">{item.texto}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-semibold">Índice</h2>
          <div className="mt-4 grid gap-8 lg:grid-cols-2">
            {(["basico", "especifico"] as const).map((group) => (
              <div key={group}>
                <h3 className="text-xs font-semibold tracking-widest text-muted uppercase">
                  {group === "basico" ? "Conhecimentos básicos" : "Conhecimentos específicos"}
                </h3>
                <ol className="mt-3 divide-y divide-line border-y border-line">
                  {materias
                    .filter((item) => item.group === group)
                    .map((item, index) => {
                      const seen = item.lessons.filter((aula) => read.includes(lessonKey(item.id, aula.id))).length;
                      return (
                        <li key={item.id}>
                          <Link to="/materia/$id" params={{ id: item.id }} className="flex items-baseline gap-3 py-3">
                            <span className="w-6 font-serif text-lg text-accent tabular-nums">{index + 1}</span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-semibold">{item.title}</span>
                              <span className="block text-sm text-pretty text-muted">{item.summary}</span>
                            </span>
                            <span className="shrink-0 text-sm text-muted tabular-nums">
                              {seen}/{item.lessons.length}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                </ol>
              </div>
            ))}
          </div>
        </section>
      </article>
    </Shell>
  );
}
