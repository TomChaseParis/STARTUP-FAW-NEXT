
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import type {
  TransformationPart,
  TransformationTableData,
} from "../types/conjugationTableTypes";

import { useExerciseSession } from "@/components/courses/common/hooks/useExerciseSession";

import type {
  ExerciseHistoryItem,
  ExerciseSessionResult,
} from "@/components/courses/common/types/exerciseSessionTypes";

type Props = {
  data: TransformationTableData;
  onComplete?: (result: ExerciseSessionResult) => void;
};

const ACCENT_CHARACTERS = [
  "é",
  "è",
  "ê",
  "à",
  "â",
  "ô",
  "ù",
  "û",
  "ï",
  "î",
  "ç",
];

const ELEMENTARY_2_DARK = "#31572C";

function normalizeAnswer(value: string) {
  return value.trim().toLocaleLowerCase("fr-FR");
}

function getInputKey(
  rowIndex: number,
  columnIndex: number,
  partIndex: number,
) {
  return `${rowIndex}-${columnIndex}-${partIndex}`;
}

function countInputFields(data: TransformationTableData) {
  return data.rows.reduce(
    (total, row) =>
      total +
      row.columns.reduce(
        (columnTotal, column) =>
          columnTotal +
          column.parts.filter((part) => part.type === "input").length,
        0,
      ),
    0,
  );
}

export default function ConjugationTableEngine({
  data,
  onComplete,
}: Props) {
  const totalRows = data.rows.length;
  const totalQuestions = countInputFields(data);

  const session = useExerciseSession(totalQuestions);

  const [currentRow, setCurrentRow] = useState(0);

  const [answers, setAnswers] = useState<Record<string, string>>({});

  const [validated, setValidated] = useState(false);

  const [copiedCharacter, setCopiedCharacter] = useState<string | null>(null);

  const [copyError, setCopyError] = useState(false);

  const [validationMessage, setValidationMessage] = useState("");

  const completedRef = useRef(false);

  const row = data.rows[currentRow];

  const progress =
    totalRows > 0
      ? Math.round(((currentRow + 1) / totalRows) * 100)
      : 0;

  const allFieldsFilled =
    row?.columns.every((column, columnIndex) =>
      column.parts.every((part, partIndex) => {
        if (part.type !== "input") return true;

        const key = getInputKey(
          currentRow,
          columnIndex,
          partIndex,
        );

        return (answers[key] ?? "").trim().length > 0;
      }),
    ) ?? false;

  /*
   * =========================================================
   * TRANSMISSION DU RÉSULTAT AU SYSTÈME FAW
   * =========================================================
   */

  useEffect(() => {
    if (!session.isFinished) return;

    onComplete?.(session.result);
  }, [
    session.isFinished,
    session.result,
    onComplete,
  ]);

  /*
   * =========================================================
   * RÉPONSES
   * =========================================================
   */

  const handleChange = (
    columnIndex: number,
    partIndex: number,
    value: string,
  ) => {
    if (validated || completedRef.current) return;

    session.start();

    const key = getInputKey(
      currentRow,
      columnIndex,
      partIndex,
    );

    setAnswers((previous) => ({
      ...previous,
      [key]: value,
    }));

    setValidationMessage("");
  };

  const getValue = (
    columnIndex: number,
    partIndex: number,
  ) => {
    const key = getInputKey(
      currentRow,
      columnIndex,
      partIndex,
    );

    return answers[key] ?? "";
  };

  const isCorrect = (
    part: TransformationPart,
    columnIndex: number,
    partIndex: number,
  ) => {
    if (part.type !== "input") return true;

    return (
      normalizeAnswer(getValue(columnIndex, partIndex)) ===
      normalizeAnswer(part.answer)
    );
  };

  /*
   * =========================================================
   * HISTORIQUE : UN ÉLÉMENT PAR CHAMP À REMPLIR
   * =========================================================
   */

  const buildHistory = (): ExerciseHistoryItem[] => {
    const history: ExerciseHistoryItem[] = [];

    let questionId = 0;

    data.rows.forEach((currentDataRow, rowIndex) => {
      currentDataRow.columns.forEach((column, columnIndex) => {
        const sentence = column.parts
          .map((part) =>
            part.type === "text" ? part.value : "_____",
          )
          .join("");

        column.parts.forEach((part, partIndex) => {
          if (part.type !== "input") return;

          questionId += 1;

          const key = getInputKey(
            rowIndex,
            columnIndex,
            partIndex,
          );

          const selectedAnswer = (answers[key] ?? "").trim();

          const correct =
            normalizeAnswer(selectedAnswer) ===
            normalizeAnswer(part.answer);

          history.push({
            questionId,
            question: `[[CONJUGATION_TABLE]][[ROW:${rowIndex + 1}]][[COLUMN:${column.title}]]${sentence}`,
            selectedAnswer,
            correctAnswer: part.answer,
            isCorrect: correct,
            explanation: correct
              ? `La réponse « ${part.answer} » est correcte.`
              : `La réponse attendue était « ${part.answer} ».`,
          });
        });
      });
    });

    return history;
  };

  /*
   * =========================================================
   * PREMIÈRE VALIDATION : AFFICHAGE DES CORRECTIONS
   * =========================================================
   */

  const validate = () => {
    if (validated || completedRef.current) return;

    if (!allFieldsFilled) {
      setValidationMessage(
        "Complète tous les champs de cette ligne avant de vérifier tes réponses.",
      );
      return;
    }

    setValidationMessage("");

    // Les réponses deviennent vertes ou rouges.
    // On ne transmet pas encore le résultat à ActivityFlow.
    setValidated(true);
  };

  /*
   * =========================================================
   * DEUXIÈME VALIDATION : FINALISATION DE L'EXERCICE
   * =========================================================
   */

  const completeExercise = () => {
    if (!validated || completedRef.current) return;

    completedRef.current = true;

    const history = buildHistory();

    /*
     * Chaque champ devient une réponse de la session FAW.
     */

    history.forEach((item) => {
      session.addAnswer(item);
    });

    /*
     * Finalisation de la session.
     * Le useEffect transmet ensuite le résultat à ExerciseContainer.
     */

    session.complete();
  };

  /*
   * =========================================================
   * LIGNE SUIVANTE
   * =========================================================
   */

  const nextRow = () => {
    if (!validated || currentRow >= totalRows - 1) return;

    setCurrentRow((previous) => previous + 1);
    setValidated(false);
    setValidationMessage("");
  };

  /*
   * =========================================================
   * AIDE AU CLAVIER
   * =========================================================
   */

  const copyCharacter = async (character: string) => {
    setCopyError(false);
    setCopiedCharacter(null);

    try {
      await navigator.clipboard.writeText(character);
      setCopiedCharacter(character);
    } catch {
      setCopyError(true);
    }
  };

  if (totalRows === 0 || !row || totalQuestions === 0) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-800">
        Aucun champ à compléter n&apos;est disponible pour cet exercice.
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl">
      <div className="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/5 sm:p-6 lg:p-8">

        {/* BARRE DE PROGRESSION */}

        <div className="mb-7">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span
              className="text-sm font-semibold"
              style={{ color: ELEMENTARY_2_DARK }}
            >
              Progression
            </span>

            <span
              className="shrink-0 text-sm font-bold tabular-nums"
              style={{ color: ELEMENTARY_2_DARK }}
            >
              {currentRow + 1} / {totalRows}
            </span>
          </div>

          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8F1E6]"
            role="progressbar"
            aria-label="Progression de l'exercice"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progress}%`,
                backgroundColor: ELEMENTARY_2_DARK,
              }}
            />
          </div>

          <p className="mt-1.5 text-right text-xs text-slate-500">
            {progress}% terminé
          </p>
        </div>

        {/* AIDE AU CLAVIER */}

        <div className="mb-8 rounded-xl border border-[#dcebdd] bg-[#f5faf4] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[#31572C]">
              Copier un accent
            </p>

            <span
              className="text-xs text-slate-500"
              aria-live="polite"
            >
              {copyError
                ? "Copie impossible : vérifie les autorisations du navigateur."
                : copiedCharacter
                  ? `« ${copiedCharacter} » copié !`
                  : "Clique sur un caractère pour le copier."}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {ACCENT_CHARACTERS.map((character) => (
              <button
                key={character}
                type="button"
                onClick={() => {
                  void copyCharacter(character);
                }}
                aria-label={`Copier le caractère ${character}`}
                className={`
                  flex
                  h-10
                  min-w-10
                  items-center
                  justify-center
                  rounded-lg
                  border
                  px-3
                  text-base
                  font-bold
                  shadow-sm
                  transition-all
                  ${
                    copiedCharacter === character
                      ? "border-emerald-400 bg-emerald-100 text-emerald-700 ring-2 ring-emerald-200"
                      : "border-[#dcebdd] bg-white text-[#31572C] hover:bg-[#edf5e9]"
                  }
                `}
              >
                {character}
              </button>
            ))}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Clique sur un accent pour le copier, puis colle-le dans le
            champ avec Ctrl + V ou ⌘ + V.
          </p>
        </div>

        {/* HEADER */}

        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-500">
              Ligne {currentRow + 1} / {totalRows}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {data.title}
            </h2>

            <p className="mt-2 text-base text-slate-600">
              {data.instruction}
            </p>
          </div>
        </div>

        {/* CONTENU */}

        <div className="grid gap-10 lg:grid-cols-[1.7fr_520px]">

          {/* COLONNE GAUCHE */}

          <div className="space-y-6">
            {row.columns.map((column, columnIndex) => {
              const colors = [
                {
                  bg: "bg-sky-50",
                  border: "border-sky-200",
                  badge: "bg-sky-500",
                  title: "text-sky-700",
                },
                {
                  bg: "bg-green-50",
                  border: "border-green-200",
                  badge: "bg-green-500",
                  title: "text-green-700",
                },
                {
                  bg: "bg-amber-50",
                  border: "border-amber-200",
                  badge: "bg-amber-500",
                  title: "text-amber-700",
                },
              ];

              const color = colors[columnIndex] ?? colors[0];

              return (
                <div
                  key={column.title}
                  className={`rounded-2xl border ${color.border} ${color.bg} p-5 shadow-sm`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${color.badge}`} />

                    <h3
                      className={`text-lg font-bold uppercase tracking-wide ${color.title}`}
                    >
                      {column.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-lg leading-9 text-black">
                    {column.parts.map((part, partIndex) => {
                      if (part.type === "text") {
                        return (
                          <span key={partIndex} className="font-normal">
                            {part.value}
                          </span>
                        );
                      }

                      return (
                        <input
                          key={partIndex}
                          type="text"
                          disabled={validated}
                          value={getValue(columnIndex, partIndex)}
                          onChange={(event) =>
                            handleChange(
                              columnIndex,
                              partIndex,
                              event.target.value,
                            )
                          }
                          style={{
                            width: `${part.width ?? 90}px`,
                          }}
                          className={`
                            h-10
                            rounded-lg
                            border
                            px-2
                            py-1
                            text-center
                            text-base
                            font-medium
                            outline-none
                            transition
                            ${
                              validated
                                ? isCorrect(part, columnIndex, partIndex)
                                  ? "border-green-500 bg-green-100 text-green-700"
                                  : "border-red-500 bg-red-100 text-red-700"
                                : "border-slate-300 bg-white text-black focus:border-amber-400"
                            }
                          `}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* COLONNE DROITE */}

          <div className="sticky top-8 h-fit">
            <div className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200">
              <div className="border-b border-slate-200 bg-gradient-to-r from-amber-50 to-yellow-50 px-6 py-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                  Verbe{row.verbs.length > 1 ? "s" : ""} à conjuguer
                </p>

                <h3 className="mt-2 text-2xl font-extrabold tracking-wide text-slate-900">
                  {row.verbs.join(" · ")}
                </h3>
              </div>

              <div className="p-6">
                <Image
                  src={row.image}
                  alt="Illustration"
                  width={700}
                  height={700}
                  className="w-full rounded-3xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ACTIONS DE L'EXERCICE */}

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              {validated
                ? currentRow === totalRows - 1
                  ? "Vérifie tes corrections. Tu peux ensuite consulter ton résultat."
                  : "Tes réponses ont été vérifiées."
                : "Complète tous les champs de cette ligne avant de vérifier tes réponses."}
            </p>

            {validationMessage && (
              <p
                role="alert"
                className="mt-2 text-sm font-semibold text-red-600"
              >
                {validationMessage}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {!validated ? (
              <button
                type="button"
                onClick={validate}
                className="
                  rounded-xl
                  bg-[#31572C]
                  px-8
                  py-3
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  hover:scale-[1.02]
                  hover:bg-[#264522]
                "
              >
                Valider
              </button>
            ) : currentRow < totalRows - 1 ? (
              <button
                type="button"
                onClick={nextRow}
                className="
                  rounded-xl
                  bg-[#31572C]
                  px-8
                  py-3
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  hover:scale-[1.02]
                  hover:bg-[#264522]
                "
              >
                Suivant →
              </button>
            ) : (
              <button
                type="button"
                onClick={completeExercise}
                className="
                  rounded-xl
                  bg-[#31572C]
                  px-8
                  py-3
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  hover:scale-[1.02]
                  hover:bg-[#264522]
                "
              >
                Voir mon résultat →
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
