
"use client";

import ClassificationEngine from "@/components/courses/engines/ClassificationEngine";

import type { ExerciseSessionResult } from "@/components/courses/common/types/exerciseSessionTypes";

import { classificationData } from "./classificationData";

type Props = {
  onComplete: (result: ExerciseSessionResult) => void;
};

export default function ClassificationExercise({
  onComplete,
}: Props) {
  return (
    <div id="exercise-3-content" className="w-full min-w-0">
      <ClassificationEngine
        data={classificationData}
        onComplete={onComplete}
      />
    </div>
  );
}
