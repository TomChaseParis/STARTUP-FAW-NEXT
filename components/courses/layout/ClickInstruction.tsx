
"use client";

import type { ReactNode } from "react";

import ExerciseInstruction, {
  type ExerciseInstructionProps,
  type ExerciseLevel,
} from "./ExerciseInstruction";

type ClickInstructionProps = Omit<
  ExerciseInstructionProps,
  | "imageSrc"
  | "imageAlt"
  | "category"
  | "title"
  | "description"
  | "example"
  | "steps"
  | "beforeStartContent"
> & {
  exerciseNumber?: number;
  category?: string;
  title?: string;
  description?: string;
  example?: string;
  instructionImageSrc?: string;
  level?: ExerciseLevel;
  cefrLevel?: string;
  steps?: ExerciseInstructionProps["steps"];
  children?: ReactNode;
};

export default function ClickInstruction({
  exerciseNumber = 1,
  category = "COMPRÉHENSION ÉCRITE",
  title = "Découverte",
  description = "Lis attentivement les consignes, puis réalise l'exercice.",
  example = "Prends le temps de lire chaque élément avant de répondre.",
  instructionImageSrc = "/images/EXO3QCM.png",
  onStart,
  started = false,
  activityTitle,
  level = "beginner",
  cefrLevel,
  steps,
  children,
}: ClickInstructionProps) {
  const instructionSteps =
    steps ??
    [
      {
        title: "Lis",
        description:
          "Lis attentivement les consignes et observe les éléments de l'exercice.",
        icon: "sound" as const,
      },
      {
        title: "Réponds",
        description:
          "Réalise l'exercice en suivant les indications données.",
        icon: "mic" as const,
      },
    ];

  return (
    <>
      <ExerciseInstruction
        imageSrc={instructionImageSrc}
        imageAlt={`Illustration de l’exercice ${exerciseNumber}`}
        category={category}
        title={title}
        description={description}
        example={example}
        activityTitle={activityTitle}
        level={level}
        cefrLevel={cefrLevel}
        steps={instructionSteps}
        onStart={onStart}
        started={started}
      />

      {started && children && (
        <div className="container mt-8 w-full min-w-0">
          {children}
        </div>
      )}
    </>
  );
}
