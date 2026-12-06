"use client";

import { useState } from "react";

import ExerciseSection from "@/components/courses/layout/ExerciseSection";
import ClickOrSpeak from "@/components/courses/layout/ClickOrSpeak";

import { scrollToElementSmooth } from "@/utils/scrollToElementSmooth";

import MonsterQuizExercise from "./MonsterQuizExercise";

export default function MonsterQuizSection() {
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setStarted(true);

    scrollToElementSmooth("exercise-2-content", {
      delay: 300,
      offset: 100,
      duration: 1100,
      maxAttempts: 20,
      retryDelay: 100,
    });
  };

  return (
    <ExerciseSection width="full">
      <ClickOrSpeak
      cefrLevel="A2.2"
      instructionImageSrc="/images/courses/elementary2/anges-et-demons/exercice-2/signaletic.png"
          exerciseNumber={2}
        category="CONJUGAISON"
        title="LE PETIT MONSTRE"
        description="Zap est un petit monstre qui fait des bêtises toute la journée. Pour chaque image, choisis la phrase correctement conjuguée en tenant compte des indicateurs de temps."
        example="Aujourd'hui, hier, demain, tous les jours..."
        level="elementary-2"
        onStart={handleStart}
        started={started}
      >
        <MonsterQuizExercise />
      </ClickOrSpeak>
    </ExerciseSection>
  );
}