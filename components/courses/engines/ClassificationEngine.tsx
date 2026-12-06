
"use client";

import { useRef, useState } from "react";

import type {
  ClassificationCategory,
  ClassificationData,
  ClassificationItem,
} from "../types/classificationTypes";

import type {
  ExerciseHistoryItem,
  ExerciseSessionResult,
} from "@/components/courses/common/types/exerciseSessionTypes";

type Props = {
  data: ClassificationData;
  onComplete: (result: ExerciseSessionResult) => void;
};

type ClassificationAnswer = {
  angelDemon: string;
  tense: string;
  angelDemonCorrect: boolean;
  tenseCorrect: boolean;
};

type ClassificationSelection = {
  angelDemon: string | null;
  tense: string | null;
};

const colorMap: Record<
  ClassificationCategory["color"],
  {
    bg: string;
    border: string;
    text: string;
  }
> = {
  green: {
    bg: "bg-green-50",
    border: "border-green-400",
    text: "text-green-700",
  },
  red: {
    bg: "bg-red-50",
    border: "border-red-400",
    text: "text-red-700",
  },
  blue: {
    bg: "bg-sky-50",
    border: "border-sky-400",
    text: "text-sky-700",
  },
  amber: {
    bg: "bg-amber-50",
    border: "border-amber-400",
    text: "text-amber-700",
  },
};

function getCategoryEmoji(category: ClassificationCategory): string {
  if (category.emoji) return category.emoji;

  const value = `${category.id} ${category.title}`.toLowerCase();

  if (value.includes("ange")) return "🪽";
  if (value.includes("démon") || value.includes("demon")) return "🔥";
  if (value.includes("passé") || value.includes("passe")) return "🕰️";
  if (value.includes("présent") || value.includes("present")) return "☀️";
  if (value.includes("futur")) return "🔮";

  return "✨";
}

type CategorySelectorProps = {
  title: string;
  categories: ClassificationCategory[];
  selectedCategory: string | null;
  correctCategoryId: string;
  validated: boolean;
  isCorrect: boolean;
  onSelect: (categoryId: string) => void;
};

function CategorySelector({
  title,
  categories,
  selectedCategory,
  correctCategoryId,
  validated,
  isCorrect,
  onSelect,
}: CategorySelectorProps) {
  return (
    <div>
      <h4 className="mb-4 text-lg font-bold text-slate-900">
        {title}
      </h4>

      <div
        className={`grid gap-3 ${
          categories.length === 2
            ? "grid-cols-2"
            : "grid-cols-1 sm:grid-cols-3"
        }`}
      >
        {categories.map((category) => {
          const colors = colorMap[category.color];

          const selected = selectedCategory === category.id;
          const correct = category.id === correctCategoryId;

          const className = !validated
            ? selected
              ? `${colors.bg} ${colors.border}`
              : "border-slate-200 bg-white hover:border-amber-300 hover:bg-slate-50"
            : correct
              ? "border-green-500 bg-green-50"
              : selected
                ? "border-red-500 bg-red-50"
                : "border-slate-200 bg-white";

          return (
            <button
              key={category.id}
              type="button"
              disabled={validated}
              onClick={() => onSelect(category.id)}
              aria-pressed={selected}
              className={`
                flex
                min-h-[112px]
                flex-col
                items-center
                justify-center
                rounded-2xl
                border
                p-4
                transition-all duration-200
                hover:-translate-y-0.5
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-offset-2
                focus-visible:ring-slate-400
                sm:p-6
                ${className}
                disabled:cursor-default
              `}
            >
              <span
                aria-hidden="true"
                className={`
                  mb-3 flex h-12 w-12 items-center justify-center
                  rounded-full border border-current/20
                  text-3xl
                  ${colors.text}
                `}
              >
                {getCategoryEmoji(category)}
              </span>

              <span
                className={`text-base font-semibold sm:text-lg ${colors.text}`}
              >
                {category.title}
              </span>

              {validated && correct && (
                <span className="mt-1 text-xs font-semibold text-green-700">
                  Bonne réponse
                </span>
              )}

              {validated && selected && !correct && (
                <span className="mt-1 text-xs font-semibold text-red-700">
                  Ta réponse
                </span>
              )}
            </button>
          );
        })}
      </div>

      {validated && (
        <div
          className={`mt-4 rounded-xl border p-4 ${
            isCorrect
              ? "border-green-300 bg-green-50"
              : "border-red-300 bg-red-50"
          }`}
        >
          <p
            className={`font-semibold ${
              isCorrect ? "text-green-700" : "text-red-700"
            }`}
          >
            {isCorrect ? "Bonne réponse" : "Mauvaise réponse"}
          </p>

          {!isCorrect && (
            <p className="mt-2 text-sm text-slate-700">
              Bonne réponse :{" "}
              <strong>
                {
                  categories.find(
                    (category) => category.id === correctCategoryId,
                  )?.title
                }
              </strong>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

type QuestionCardProps = {
  item: ClassificationItem;
  questionNumber: number;
  totalQuestions: number;
  selection: ClassificationSelection;
  answer?: ClassificationAnswer;
  active: boolean;
  onSelectAngelDemon: (categoryId: string) => void;
  onSelectTense: (categoryId: string) => void;
  onValidate: () => void;
  onNext: () => void;
  isLastQuestion: boolean;
};

function QuestionCard({
  item,
  questionNumber,
  totalQuestions,
  selection,
  answer,
  active,
  onSelectAngelDemon,
  onSelectTense,
  onValidate,
  onNext,
  isLastQuestion,
}: QuestionCardProps) {
  const validated = Boolean(answer);

  const angelDemonSelection =
    answer?.angelDemon ?? selection.angelDemon;

  const tenseSelection =
    answer?.tense ?? selection.tense;

  const playAudio = () => {
    if (!item.audio) return;

    const audio = new Audio(item.audio);

    void audio.play().catch((error: unknown) => {
      console.error("Impossible de lire l'audio :", error);
    });
  };

  return (
    <article
      className={`
        rounded-2xl
        bg-white
        p-5
        shadow-xl
        ring-1
        ring-black/5
        sm:p-8
        lg:p-10
        ${active ? "border-l-4 border-amber-400" : ""}
      `}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-500">
          Question {questionNumber} / {totalQuestions}
        </p>

        {validated && (
          <span
            className={`
              rounded-full
              px-3
              py-1
              text-sm
              font-semibold
              ${
                answer.angelDemonCorrect && answer.tenseCorrect
                  ? "bg-green-100 text-green-700"
                  : "bg-amber-100 text-amber-800"
              }
            `}
          >
            {answer.angelDemonCorrect && answer.tenseCorrect
              ? "2 bonnes réponses"
              : `${Number(answer.angelDemonCorrect) + Number(answer.tenseCorrect)} / 2`}
          </span>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <div className="mb-4 flex justify-end">
          {item.audio && (
            <button
              type="button"
              onClick={playAudio}
              className="
                inline-flex h-11 w-11 items-center justify-center
                rounded-full border border-slate-200 bg-white
                text-slate-700 shadow-sm transition
                hover:border-slate-300 hover:bg-slate-100 hover:shadow
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-slate-400 focus-visible:ring-offset-2
              "
              aria-label="Écouter la phrase"
              title="Écouter la phrase"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
              >
                <path
                  d="M4.5 9.25v5.5h3.25L12 18.5v-13L7.75 9.25H4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.5 9a4.25 4.25 0 0 1 0 6M17.75 6.75a7.4 7.4 0 0 1 0 10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
        </div>

        <p className="text-center text-xl leading-relaxed text-slate-800 sm:text-2xl">
          {item.text}
        </p>
      </div>

      <div className="mt-8">
        <CategorySelector
          title="1. Ange ou démon ?"
          categories={item.angelDemon.categories}
          selectedCategory={angelDemonSelection}
          correctCategoryId={item.angelDemon.categoryId}
          validated={validated}
          isCorrect={answer?.angelDemonCorrect ?? false}
          onSelect={onSelectAngelDemon}
        />
      </div>

      <div className="mt-8 border-t border-slate-100 pt-8">
        <CategorySelector
          title="2. Passé, présent ou futur ?"
          categories={item.tense.categories}
          selectedCategory={tenseSelection}
          correctCategoryId={item.tense.categoryId}
          validated={validated}
          isCorrect={answer?.tenseCorrect ?? false}
          onSelect={onSelectTense}
        />
      </div>

      {active && (
        <div className="mt-10 flex justify-center">
          {!validated ? (
            <button
              type="button"
              disabled={!selection.angelDemon || !selection.tense}
              onClick={onValidate}
              className="
                rounded-xl
                bg-[#31572C]
                px-8
                py-3
                font-semibold
                text-white
                shadow
                transition
                hover:bg-[#264522]
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              Valider mes deux réponses
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              className="
                rounded-xl
                bg-[#31572C]
                px-8
                py-3
                font-semibold
                text-white
                shadow
                transition
                hover:bg-[#264522]
              "
            >
              {isLastQuestion ? (
                "Voir le résultat"
              ) : (
                <span className="inline-flex items-center gap-2">
                  Question suivante
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M4 10h11m-4-4 4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
            </button>
          )}
        </div>
      )}
    </article>
  );
}

export default function ClassificationEngine({
  data,
  onComplete,
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [selection, setSelection] =
    useState<ClassificationSelection>({
      angelDemon: null,
      tense: null,
    });

  const [answers, setAnswers] = useState<
    Record<number, ClassificationAnswer>
  >({});

  const startedAtRef = useRef<Date>(new Date());

  const completedRef = useRef(false);

  const currentItem = data.items[currentIndex];

  const currentAnswer = answers[currentIndex];

  const isValidated = Boolean(currentAnswer);

  const handleSelectAngelDemon = (categoryId: string) => {
    if (isValidated) return;

    setSelection((previous) => ({
      ...previous,
      angelDemon: categoryId,
    }));
  };

  const handleSelectTense = (categoryId: string) => {
    if (isValidated) return;

    setSelection((previous) => ({
      ...previous,
      tense: categoryId,
    }));
  };

  const handleValidate = () => {
    if (
      !currentItem ||
      !selection.angelDemon ||
      !selection.tense ||
      isValidated
    ) {
      return;
    }

    const answer: ClassificationAnswer = {
      angelDemon: selection.angelDemon,
      tense: selection.tense,
      angelDemonCorrect:
        selection.angelDemon === currentItem.angelDemon.categoryId,
      tenseCorrect:
        selection.tense === currentItem.tense.categoryId,
    };

    setAnswers((previous) => ({
      ...previous,
      [currentIndex]: answer,
    }));
  };

  /**
   * Conserve deux entrées indépendantes par phrase.
   *
   * Cela permet de conserver :
   * - 12 phrases ;
   * - 24 réponses évaluées ;
   * - un score individuel pour chaque classification.
   *
   * Le regroupement visuel des deux entrées dans une seule
   * carte est effectué dans le composant de résultats.
   */
  const buildHistory = (): ExerciseHistoryItem[] => {
    return data.items.flatMap((item, index) => {
      const answer = answers[index];

      const selectedAngelDemon =
        item.angelDemon.categories.find(
          (category) => category.id === answer?.angelDemon,
        );

      const correctAngelDemon =
        item.angelDemon.categories.find(
          (category) => category.id === item.angelDemon.categoryId,
        );

      const selectedTense =
        item.tense.categories.find(
          (category) => category.id === answer?.tense,
        );

      const correctTense =
        item.tense.categories.find(
          (category) => category.id === item.tense.categoryId,
        );

      return [
        {
          questionId: index * 2 + 1,
          question: `[CLASSIFICATION:${index + 1}:ANGE] ${item.text} — ${item.angelDemon.title}`,
          selectedAnswer: selectedAngelDemon?.title ?? "Aucune réponse",
          correctAnswer: correctAngelDemon?.title ?? "Non renseignée",
          isCorrect: answer?.angelDemonCorrect ?? false,
          explanation: `Ange ou démon ? ${correctAngelDemon?.title ?? "Non renseignée"}.`,
        },
        {
          questionId: index * 2 + 2,
          question: `[CLASSIFICATION:${index + 1}:TEMPS] ${item.text} — ${item.tense.title}`,
          selectedAnswer: selectedTense?.title ?? "Aucune réponse",
          correctAnswer: correctTense?.title ?? "Non renseignée",
          isCorrect: answer?.tenseCorrect ?? false,
          explanation: `Passé, présent ou futur ? ${correctTense?.title ?? "Non renseignée"}.`,
        },
      ];
    });
  };

  const finishExercise = () => {
    if (completedRef.current) return;

    completedRef.current = true;

    const history = buildHistory();

    const finishedAt = new Date();

    const correctAnswers = history.filter(
      (item) => item.isCorrect,
    ).length;

    const totalQuestions = history.length;

    const result: ExerciseSessionResult = {
      score:
        totalQuestions > 0
          ? Math.round((correctAnswers / totalQuestions) * 100)
          : 0,
      correctAnswers,
      totalQuestions,
      history,
      startedAt: startedAtRef.current,
      finishedAt,
      duration: Math.max(
        0,
        Math.round(
          (finishedAt.getTime() - startedAtRef.current.getTime()) / 1000,
        ),
      ),
    };

    onComplete(result);
  };

  const handleNext = () => {
    if (!isValidated) return;

    if (currentIndex === data.items.length - 1) {
      finishExercise();
      return;
    }

    setCurrentIndex((previous) => previous + 1);

    setSelection({
      angelDemon: null,
      tense: null,
    });
  };

  if (data.items.length === 0) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-800">
        Aucune phrase n&apos;est disponible pour cet exercice.
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl space-y-8 py-10">
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-8">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#31572C]">
              Progression de l&apos;exercice
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {data.title}
            </h2>
          </div>

          <p className="shrink-0 text-lg font-bold text-slate-700">
            {currentIndex + 1} / {data.items.length}
          </p>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-[#E8F1E6]">
          <div
            className="h-full rounded-full bg-[#31572C] transition-all duration-500"
            style={{
              width: `${((currentIndex + 1) / data.items.length) * 100}%`,
            }}
          />
        </div>

        <p className="mt-3 text-sm text-slate-500">
          {Object.keys(answers).length} phrase(s) validée(s) sur{" "}
          {data.items.length}
        </p>
      </div>

      {currentItem && (
        <QuestionCard
          key={currentItem.id}
          item={currentItem}
          questionNumber={currentIndex + 1}
          totalQuestions={data.items.length}
          selection={selection}
          answer={currentAnswer}
          active
          onSelectAngelDemon={handleSelectAngelDemon}
          onSelectTense={handleSelectTense}
          onValidate={handleValidate}
          onNext={handleNext}
          isLastQuestion={currentIndex === data.items.length - 1}
        />
      )}
    </section>
  );
}
