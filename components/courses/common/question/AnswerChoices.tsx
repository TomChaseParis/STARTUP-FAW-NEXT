
"use client";

type Choice = {
  id: string;
  label: string;
  isCorrect: boolean;
  boldText?: string;
};

type Props = {
  choices: Choice[];

  selectedChoiceId: string | null;

  selectedChoiceIds?: string[];

  multipleChoice?: boolean;

  disabled?: boolean;

  onSelect: (choiceId: string) => void;

  teacherFeedbackImage?: string;
};

export default function AnswerChoices({
  choices,
  selectedChoiceId,
  selectedChoiceIds = [],
  multipleChoice = false,
  disabled = false,
  onSelect,
  teacherFeedbackImage,
}: Props) {
  return (
    <div className="space-y-3">
      {choices.map((choice, index) => {
        const isSelected = multipleChoice
          ? selectedChoiceIds.includes(choice.id)
          : selectedChoiceId === choice.id;

        const letter = String.fromCharCode(65 + index);

        const hasSelection = multipleChoice
          ? selectedChoiceIds.length > 0
          : !!selectedChoiceId;

        const showFeedback = hasSelection && !multipleChoice;

        const showTeacherFeedback =
          showFeedback &&
          isSelected &&
          !!teacherFeedbackImage;

        const boldStart = choice.boldText
          ? choice.label.indexOf(choice.boldText)
          : -1;

        const hasBoldText = boldStart !== -1 && !!choice.boldText;

        return (
          <div
            key={choice.id}
            className="relative"
          >
            {showTeacherFeedback && (
              <div
                className="
                  pointer-events-none
                  absolute
                  right-full
                  top-1/2
                  z-30
                  mr-2
                  flex
                  -translate-y-1/2
                  items-center
                  justify-center
                  sm:mr-4
                "
              >
                <img
                  src={teacherFeedbackImage}
                  alt={
                    choice.isCorrect
                      ? "Réaction du professeur : bonne réponse"
                      : "Réaction du professeur : mauvaise réponse"
                  }
                  className="
                    block
                    h-auto
                    w-16
                    max-w-none
                    object-contain
                    sm:w-28
                  "
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => onSelect(choice.id)}
              disabled={
                disabled ||
                (!multipleChoice && !!selectedChoiceId)
              }
              className={`
                w-full
                rounded-lg
                border
                px-4
                py-3
                text-left
                text-black
                transition-all
                duration-200

                ${
                  multipleChoice
                    ? isSelected
                      ? "border-amber-500 bg-amber-100 text-amber-900 shadow-sm"
                      : "border-black/20 bg-white hover:bg-gray-50"
                    : !selectedChoiceId
                      ? "border-black/20 bg-white hover:bg-gray-50"
                      : choice.isCorrect
                        ? "border-green-500 bg-green-100 text-green-800"
                        : isSelected
                          ? "border-red-500 bg-red-100 text-red-800"
                          : "border-black/10"
                }

                ${
                  multipleChoice && isSelected
                    ? "ring-2 ring-amber-200"
                    : ""
                }
              `}
            >
              <span
                className={`
                  mr-3
                  inline-flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-full
                  text-sm
                  font-bold

                  ${
                    multipleChoice && isSelected
                      ? "bg-amber-500 text-white"
                      : "bg-slate-100 text-slate-700"
                  }
                `}
              >
                {letter}
              </span>

              {hasBoldText ? (
                <>
                  {choice.label.slice(0, boldStart)}
                  <strong className="font-bold">
                    {choice.boldText}
                  </strong>
                  {choice.label.slice(
                    boldStart + choice.boldText.length
                  )}
                </>
              ) : (
                choice.label
              )}

              {multipleChoice && isSelected && (
                <span className="float-right font-bold text-amber-600">
                  ✓
                </span>
              )}

              {showFeedback && choice.isCorrect && (
                <span className="float-right font-bold text-green-600">
                  ✓
                </span>
              )}

              {showFeedback &&
                isSelected &&
                !choice.isCorrect && (
                  <span className="float-right font-bold text-red-600">
                    ✕
                  </span>
                )}
            </button>
          </div>
        );
      })}
    </div>
  );
}
