
"use client";

import {
  useState,
  useEffect,
} from "react";

import { motion } from "framer-motion";

import ExerciseSection from "@/components/courses/layout/ExerciseSection";
import ClickInstruction from "@/components/courses/layout/ClickInstruction";
import ExerciseContainer from "@/components/activity/ExerciseContainer";

import ClassificationExercise from "./ClassificationExercise";

function ExerciseTransition() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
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
    >
      <div
        aria-hidden="true"
        className="
          absolute
          inset-y-0
          left-1/2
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
        3
      </span>
    </motion.div>
  );
}

export default function ClassificationSection() {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let animationFrameId: number | undefined;

    timeoutId = setTimeout(() => {
      const element = document.getElementById(
        "classification-exercise-content",
      );

      if (!element) return;

      const startPosition = window.scrollY;

      const targetPosition = Math.max(
        0,
        element.getBoundingClientRect().top + window.scrollY - 80,
      );

      const distance = targetPosition - startPosition;
      const duration = 2400;

      let startTime: number | null = null;

      const animateScroll = (currentTime: number) => {
        if (startTime === null) {
          startTime = currentTime;
        }

        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const easedProgress =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(
          0,
          startPosition + distance * easedProgress,
        );

        if (progress < 1) {
          animationFrameId = window.requestAnimationFrame(
            animateScroll,
          );
        }
      };

      animationFrameId = window.requestAnimationFrame(
        animateScroll,
      );
    }, 500);

    return () => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }

      if (animationFrameId !== undefined) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [started]);

  return (
    <ExerciseSection width="full">
      <ClickInstruction
        cefrLevel="A2.2"
        instructionImageSrc="/images/courses/elementary2/anges-et-demons/exercice-3/signaletic.png"
        exerciseNumber={3}
        category="CLASSIFICATION"
        title="ANGE OU DÉMON ?"
        description="Classe chaque phrase selon deux critères : Ange ou Démon, puis Passé, Présent ou Futur."
        example="Ange ou démon ? Passé, présent ou futur ? À toi de jouer !"
        level="elementary-2"
        onStart={() => setStarted(true)}
        started={started}
      >
        <div className="space-y-5 text-black">
          <div
            className="
              rounded-2xl
              border border-amber-200
              bg-gradient-to-br from-amber-50 via-white to-amber-50
              p-5
              shadow-sm
            "
          >
            <div className="mb-4 flex items-center gap-4">
              <div
                className="
                  flex h-12 w-12 shrink-0 items-center justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-amber-300
                  to-yellow-400
                  shadow-[0_10px_20px_rgba(245,158,11,0.25)]
                "
              >
                😇😈
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                  Consigne
                </p>

                <p className="text-sm text-slate-500">
                  Classe chaque phrase dans la bonne catégorie.
                </p>
              </div>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-800">
              <p>
                Dans la première partie, décide si chaque phrase décrit le
                comportement d&apos;un{" "}
                <strong>ange 😇</strong> ou d&apos;un{" "}
                <strong>démon 😈</strong>.
              </p>

              <p>
                Dans la seconde partie, classe les mêmes phrases selon le
                temps employé : <strong>passé</strong>,{" "}
                <strong>présent</strong> ou <strong>futur</strong>.
              </p>

              <p>
                Tu peux écouter chaque phrase en cliquant sur{" "}
                <strong>🔊</strong> avant de répondre.
              </p>
            </div>
          </div>
        </div>

        {started && (
          <div className="w-full">
            <ExerciseTransition />

            <div
              id="classification-exercise-content"
              className="w-full scroll-mt-24"
            >
              <ExerciseContainer exerciseId="exercise-3">
                {({ onComplete }) => (
                  <ClassificationExercise
                    onComplete={onComplete}
                  />
                )}
              </ExerciseContainer>
            </div>
          </div>
        )}
      </ClickInstruction>
    </ExerciseSection>
  );
}
