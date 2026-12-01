import type { Question } from "@/data/types";
import { cn } from "@/lib/cn";

const letters = ["A", "B", "C", "D"] as const;

export function QuestionCard({
  question,
  index,
  total,
  selected,
  locked,
  onSelect,
}: {
  question: Question;
  index?: number;
  total?: number;
  selected: number | null;
  locked: boolean;
  onSelect: (choice: number) => void;
}) {
  return (
    <article className="border border-line bg-card p-4 sm:p-6">
      <p className="text-xs font-semibold tracking-wide text-muted uppercase">
        {index && total ? `Questão ${index} de ${total}` : "Questão"}{" "}
        <span className="tabular-nums">· {question.id}</span>
      </p>
      <h2 className="mt-2 font-serif text-xl leading-snug font-semibold text-balance text-ink">{question.stem}</h2>
      <div className="mt-4 space-y-2">
        {question.options.map((option, choice) => {
          const isSelected = selected === choice;
          const isAnswer = question.answer === choice;
          const state = locked
            ? isAnswer
              ? "border-ok bg-ok-soft"
              : isSelected
                ? "border-danger bg-danger-soft"
                : "border-line bg-card"
            : isSelected
              ? "border-primary bg-primary-soft"
              : "border-line bg-card hover:border-primary";
          return (
            <button
              key={option}
              type="button"
              disabled={locked}
              onClick={() => onSelect(choice)}
              className={cn("flex w-full items-start gap-3 border px-3 py-3 text-left", state)}
            >
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center border border-current text-xs font-bold">
                {letters[choice]}
              </span>
              <span className="text-pretty">{option}</span>
            </button>
          );
        })}
      </div>
      {locked ? (
        <div className={cn("mt-4 border-l-4 px-4 py-3", selected === question.answer ? "border-ok bg-ok-soft" : "border-accent bg-accent-soft")}>
          <p className="text-sm font-semibold">
            {selected === question.answer ? "Certa." : `Errada. Gabarito: ${letters[question.answer]}.`}
          </p>
          <p className="mt-1 text-pretty">{question.explain}</p>
        </div>
      ) : null}
    </article>
  );
}
