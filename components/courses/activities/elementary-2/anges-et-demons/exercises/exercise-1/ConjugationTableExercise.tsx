
"use client";

import type { ExerciseSessionResult } from "@/components/courses/common/types/exerciseSessionTypes";

import ConjugationTableEngine from "@/components/courses/engines/ConjugationTableEngine";

import { conjugationTableData } from "./conjugationTableData";

type Props = {
  onComplete: (result: ExerciseSessionResult) => void;
};

type ExerciseTransitionProps = {
  number: number;
};

function ExerciseTransition({
  number,
}: ExerciseTransitionProps) {
  return (
    <div
      className="
        relative
        z-10
        -mt-[45px]
        flex
        h-[165px]
        w-full
        items-center
        justify-center
      "
      aria-label={`Étape ${number}`}
    >
      <div
        aria-hidden="true"
        className="
          absolute
          inset-y-0
          left-1/2
          w-0
          -translate-x-1/2
          border-l-2
          border-dashed
          border-[rgb(49,87,44)]
        "
      />

      <span
        className="
          relative
          z-10
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-full
          border-2
          border-white
          bg-[rgb(49,87,44)]
          text-base
          font-extrabold
          text-white
          shadow-[0_2px_8px_rgba(49,87,44,0.25)]
          ring-1
          ring-[rgb(87,204,153)]
        "
      >
        {number}
      </span>
    </div>
  );
}

export default function ConjugationTableExercise({
  onComplete,
}: Props) {
  return (
    <div
      id="exercise-1-content"
      className="w-full min-w-0 scroll-mt-10"
    >
      <ExerciseTransition number={1} />

      <ConjugationTableEngine
        data={conjugationTableData}
        onComplete={onComplete}
      />
    </div>
  );
}
