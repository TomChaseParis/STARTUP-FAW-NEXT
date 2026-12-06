
"use client";

import QuizEngine from "@/components/courses/engines/QuizEngine";

import {
  useProgress,
} from "@/components/courses/engines/ProgressEngine/useProgress";

import {
  useNavigation,
} from "@/core/navigation/ActivityNavigationProvider";

import ActivityResults from "@/components/courses/common/ActivityResults/ActivityResults";

import type {
  ExerciseSessionResult,
} from "@/components/courses/common/types/exerciseSessionTypes";

import { monsterQuizQuestions } from "./monsterQuizData";

/* ========================================================= */
/* IDENTIFIANTS DE PROGRESSION                                */
/* ========================================================= */

const ACTIVITY_ID = "elementary-2-activity-5";
const EXERCISE_ID = "exercise-2";

/* ========================================================= */
/* TRANSITION VISUELLE                                        */
/* ========================================================= */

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

/* ========================================================= */
/* COMPOSANT PRINCIPAL                                        */
/* ========================================================= */

export default function MonsterQuizExercise() {
  const {
    progress,
    refresh,
  } = useProgress();

  const {
    nextExercise,
    transitionFinished,
  } = useNavigation();

  /* ======================================================= */
  /* NAVIGATION VERS L'EXERCICE SUIVANT                      */
  /* ======================================================= */

  const handleNext = () => {
    nextExercise();

    window.setTimeout(() => {
      transitionFinished();
    }, 300);
  };

  /* ======================================================= */
  /* AFFICHAGE DU RÉSULTAT                                   */
  /* ======================================================= */

  const renderResult = (
    result: ExerciseSessionResult,
    resetQuiz: () => void,
  ) => {
    const exercise = progress.getExercise(
      ACTIVITY_ID,
      EXERCISE_ID,
    );

    const bestScore =
      exercise?.bestScore ?? result.score;

    const attempts =
      exercise?.attempts ?? 1;

    return (
      <ActivityResults
        result={{
          session: result,
          bestScore,
          attempts,
        }}
        teacher="elementary-2"
        onRestart={() => {
          resetQuiz();
          refresh();
        }}
        onNext={handleNext}
      />
    );
  };

  /* ======================================================= */
  /* RENDU                                                    */
  /* ======================================================= */

  return (
    <div
      id="exercise-2-content"
      className="w-full min-w-0 scroll-mt-10"
    >
      <ExerciseTransition number={2} />

      <QuizEngine
        teacherLevel="elementary-2"
        speechEngine="openai"
        questions={monsterQuizQuestions}
        progressConfig={{
          progress,
          activityId: ACTIVITY_ID,
          exerciseId: EXERCISE_ID,
          onScoreSubmitted: () => {
            refresh();
          },
        }}
        resultRenderer={renderResult}
      />
    </div>
  );
}
