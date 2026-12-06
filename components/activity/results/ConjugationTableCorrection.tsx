
import type { ExerciseHistoryItem } from "@/components/courses/common/types/exerciseSessionTypes";

type ConjugationAnswer = {
  questionId: number;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation?: string;
};

type ConjugationColumn = {
  title: string;
  sentence: string;
  answers: ConjugationAnswer[];
};

type ConjugationRow = {
  number: number;
  columns: ConjugationColumn[];
};

type Props = {
  history: ExerciseHistoryItem[];
};

const MARKER_PATTERN =
  /^\[\[CONJUGATION_TABLE\]\]\[\[ROW:(\d+)\]\]\[\[COLUMN:([^\]]+)\]\]([\s\S]*)$/;

function groupHistory(history: ExerciseHistoryItem[]): ConjugationRow[] {
  const rows = new Map<number, Map<string, ConjugationColumn>>();

  history.forEach((item) => {
    const match = item.question.match(MARKER_PATTERN);

    if (!match) return;

    const rowNumber = Number(match[1]);
    const columnTitle = match[2].trim();
    const sentence = match[3];

    if (!rows.has(rowNumber)) {
      rows.set(rowNumber, new Map());
    }

    const columns = rows.get(rowNumber)!;

    if (!columns.has(columnTitle)) {
      columns.set(columnTitle, {
        title: columnTitle,
        sentence,
        answers: [],
      });
    }

    columns.get(columnTitle)!.answers.push({
      questionId: item.questionId,
      selectedAnswer: item.selectedAnswer,
      correctAnswer: item.correctAnswer,
      isCorrect: item.isCorrect,
      explanation: item.explanation,
    });
  });

  return Array.from(rows.entries())
    .sort(([first], [second]) => first - second)
    .map(([number, columns]) => ({
      number,
      columns: Array.from(columns.values()),
    }));
}

function AnswerField({
  answer,
  index,
}: {
  answer: ConjugationAnswer;
  index: number;
}) {
  return (
    <div
      className={`
        rounded-xl
        border
        p-4
        ${
          answer.isCorrect
            ? "border-emerald-200 bg-emerald-50"
            : "border-red-200 bg-red-50"
        }
      `}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Champ {index + 1}
        </span>

        <span
          className={`
            rounded-full
            px-3
            py-1
            text-xs
            font-bold
            ${
              answer.isCorrect
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }
          `}
        >
          {answer.isCorrect ? "Correct" : "À corriger"}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Ta réponse
          </p>

          <p
            className={`
              min-h-11 rounded-lg px-3 py-2 font-semibold
              ${
                answer.isCorrect
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-red-100 text-red-800"
              }
            `}
          >
            {answer.selectedAnswer || "Aucune réponse"}
          </p>
        </div>

        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Réponse attendue
          </p>

          <p className="min-h-11 rounded-lg bg-white px-3 py-2 font-semibold text-emerald-800 ring-1 ring-emerald-200">
            {answer.correctAnswer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ConjugationTableCorrection({
  history,
}: Props) {
  const rows = groupHistory(history);

  if (rows.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-extrabold text-[#102744]">
          Correction du tableau de conjugaison
        </h4>

        <p className="mt-1 text-sm leading-relaxed text-slate-500">
          Retrouve tes réponses regroupées par ligne et par temps de conjugaison.
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            ✓ Bonne réponse
          </span>

          <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            ✕ Réponse à corriger
          </span>
        </div>
      </div>

      {rows.map((row) => {
        const rowCorrect = row.columns.reduce(
          (total, column) =>
            total +
            column.answers.filter((answer) => answer.isCorrect).length,
          0,
        );

        const rowTotal = row.columns.reduce(
          (total, column) => total + column.answers.length,
          0,
        );

        return (
          <section
            key={row.number}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-4 sm:px-5">
              <h5 className="font-extrabold text-slate-900">
                Ligne {row.number}
              </h5>

              <span
                className={`
                  rounded-full px-3 py-1 text-xs font-bold
                  ${
                    rowCorrect === rowTotal
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }
                `}
              >
                {rowCorrect} / {rowTotal} bonnes réponses
              </span>
            </header>

            <div className="space-y-5 p-4 sm:p-5">
              {row.columns.map((column) => (
                <div
                  key={column.title}
                  className="overflow-hidden rounded-xl border border-slate-200"
                >
                  <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
                    <h6 className="font-bold text-[#31572C]">
                      {column.title}
                    </h6>
                  </div>

                  <div className="space-y-4 p-4">
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Phrase à compléter
                      </p>

                      <p className="rounded-lg bg-slate-50 px-3 py-3 text-sm leading-relaxed text-slate-800">
                        {column.sentence}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {column.answers.map((answer, index) => (
                        <AnswerField
                          key={answer.questionId}
                          answer={answer}
                          index={index}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
