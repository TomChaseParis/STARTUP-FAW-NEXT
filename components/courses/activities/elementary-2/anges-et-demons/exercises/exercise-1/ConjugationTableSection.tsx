
"use client";

import { useState } from "react";
import type { ComponentProps } from "react";

import ExerciseContainer from "@/components/activity/ExerciseContainer";
import ExerciseSection from "@/components/courses/layout/ExerciseSection";
import TypeInstruction from "@/components/courses/layout/TypeInstruction";

import { scrollToElementSmooth } from "@/utils/scrollToElementSmooth";

import ConjugationTableExercise from "./ConjugationTableExercise";

type Props = {
  level: ComponentProps<typeof TypeInstruction>["level"];
  cefrLevel?: string;
};

export default function ConjugationTableSection({
  level,
  cefrLevel = "",
}: Props) {
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setStarted(true);

    scrollToElementSmooth("exercise-1-content", {
      delay: 300,
      offset: 100,
      duration: 1100,
      maxAttempts: 20,
      retryDelay: 100,
    });
  };

  return (
    <ExerciseContainer exerciseId="exercise-1">
      {({ onComplete }) => (
        <ExerciseSection width="full">
          <TypeInstruction
            imageSrc="/images/courses/elementary2/anges-et-demons/exercice-1/signaletic.png"
            imageAlt="Illustration de l'exercice de conjugaison La petite souris modèle"
            level={level}
            cefrLevel={cefrLevel || "A2.2"}
            activityTitle="ANGES ET DÉMONS"
            category="EXERCICE ÉCRIT"
            title="LA PETITE SOURIS MODÈLE"
            description="Fifi est une petite souris adorable qui fait la fierté de ses parents. Complète le tableau suivant en réécrivant chaque phrase avec le verbe conjugué, comme dans l’exemple, au passé composé, au présent ou au futur proche."
            onStart={handleStart}
            started={started}
          />

          {started && (
            <ConjugationTableExercise onComplete={onComplete} />
          )}
        </ExerciseSection>
      )}
    </ExerciseContainer>
  );
}
