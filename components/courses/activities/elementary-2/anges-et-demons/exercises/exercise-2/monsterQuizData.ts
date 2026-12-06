
import { Question } from "@/hooks/useQuizEngine";

type MonsterQuizChoice = Question["choices"][number] & {
  boldText?: string;
};

type MonsterQuizQuestion = Omit<Question, "choices"> & {
  choices: MonsterQuizChoice[];
};

export const monsterQuizQuestions: MonsterQuizQuestion[] = [
  {
    id: 1,

    question: "Quelle phrase correspond à cette image ?",

    image: "/images/courses/elementary2/activity5/exercice2/q-1.png",

    teacherImage: "/images/teachers/viviane.png",

    teacherAudioQuestion:
      "/audios/courses/elementary2/activity5/exercise-2/q-1.mp3",

    choices: [
      {
        id: "a",
        label:
          "Demain, à l'école, il a volé le crayon et la gomme de sa voisine.",
        boldText: "Demain",
        isCorrect: false,
      },
      {
        id: "b",
        label:
          "Aujourd'hui, à l'école, il a volé le crayon et la gomme de sa voisine.",
        boldText: "Aujourd'hui",
        isCorrect: false,
      },
      {
        id: "c",
        label:
          "Hier, à l'école, il a volé le crayon et la gomme de sa voisine.",
        boldText: "Hier",
        isCorrect: true,
      },
    ],
  },

  {
    id: 2,

    question: "Quelle phrase correspond à cette image ?",

    image: "/images/courses/elementary2/activity5/exercice2/q-2.png",

    teacherImage: "/images/teachers/viviane.png",

    teacherAudioQuestion:
      "/audios/courses/elementary2/activity5/exercise-2/q-2.mp3",

    choices: [
      {
        id: "d",
        label: "Demain soir, après l'école, il écrit des graffitis sur le mur.",
        boldText: "Demain soir",
        isCorrect: false,
      },
      {
        id: "e",
        label:
          "Demain soir, après l'école, il va écrire des graffitis sur le mur.",
        boldText: "Demain soir",
        isCorrect: true,
      },
      {
        id: "f",
        label:
          "Demain soir, après l'école, il a écrit des graffitis sur le mur.",
        boldText: "Demain soir",
        isCorrect: false,
      },
    ],
  },

  {
    id: 3,

    question: "Quelle phrase correspond à cette image ?",

    image: "/images/courses/elementary2/activity5/exercice2/q-3.png",

    teacherImage: "/images/teachers/viviane.png",

    teacherAudioQuestion:
      "/audios/courses/elementary2/activity5/exercise-2/q-3.mp3",

    choices: [
      {
        id: "g",
        label:
          "Le week-end dernier, il passe des heures à jouer à sa console vidéo.",
        boldText: "Le week-end dernier",
        isCorrect: false,
      },
      {
        id: "h",
        label:
          "Tous les soirs, il passe des heures à jouer à sa console vidéo.",
        boldText: "Tous les soirs",
        isCorrect: true,
      },
      {
        id: "i",
        label: "Demain soir, il passe des heures à jouer à sa console vidéo.",
        boldText: "Demain soir",
        isCorrect: false,
      },
    ],
  },

  {
    id: 4,

    question: "Quelle phrase correspond à cette image ?",

    image: "/images/courses/elementary2/activity5/exercice2/q-4.png",

    teacherImage: "/images/teachers/viviane.png",

    teacherAudioQuestion:
      "/audios/courses/elementary2/activity5/exercise-2/q-4.mp3",

    choices: [
      {
        id: "j",
        label: "Toute la nuit, il a mis du poison dans la gamelle du chien.",
        boldText: "Toute la nuit",
        isCorrect: false,
      },
      {
        id: "k",
        label:
          "La nuit prochaine, il a mis du poison dans la gamelle du chien.",
        boldText: "La nuit prochaine",
        isCorrect: false,
      },
      {
        id: "l",
        label: "Pendant la nuit, il a mis du poison dans la gamelle du chien.",
        boldText: "Pendant la nuit",
        isCorrect: true,
      },
    ],
  },

  {
    id: 5,

    question: "Quelle phrase correspond à cette image ?",

    image: "/images/courses/elementary2/activity5/exercice2/q-5.png",

    teacherImage: "/images/teachers/viviane.png",

    teacherAudioQuestion:
      "/audios/courses/elementary2/activity5/exercise-2/q-5.mp3",

    choices: [
      {
        id: "m",
        label:
          "Ce matin, pendant la récréation, il s'est moqué d'une souris un peu grosse.",
        boldText: "Ce matin",
        isCorrect: true,
      },
      {
        id: "n",
        label:
          "Ce matin, pendant la récréation, il se moque d'une souris un peu grosse.",
        boldText: "Ce matin",
        isCorrect: false,
      },
      {
        id: "o",
        label:
          "Ce matin, pendant la récréation, il va se moquer d'une souris un peu grosse.",
        boldText: "Ce matin",
        isCorrect: false,
      },
    ],
  },

  {
    id: 6,

    question: "Quelle phrase correspond à cette image ?",

    image: "/images/courses/elementary2/activity5/exercice2/q-6.png",

    teacherImage: "/images/teachers/viviane.png",

    teacherAudioQuestion:
      "/audios/courses/elementary2/activity5/exercise-2/q-6.mp3",

    choices: [
      {
        id: "p",
        label: "Demain, il monte sur le toit de l'école.",
        boldText: "Demain",
        isCorrect: false,
      },
      {
        id: "q",
        label: "Demain, il va monter sur le toit de l'école.",
        boldText: "Demain",
        isCorrect: true,
      },
      {
        id: "r",
        label: "Demain, il est monté sur le toit de l'école.",
        boldText: "Demain",
        isCorrect: false,
      },
    ],
  },

  {
    id: 7,

    question: "Quelle phrase correspond à cette image ?",

    image: "/images/courses/elementary2/activity5/exercice2/q-7.png",

    teacherImage: "/images/teachers/viviane.png",

    teacherAudioQuestion:
      "/audios/courses/elementary2/activity5/exercise-2/q-7.mp3",

    choices: [
      {
        id: "s",
        label: "Demain, il monte sur le toit de l'école.",
        boldText: "Demain",
        isCorrect: false,
      },
      {
        id: "t",
        label: "Une fois, il vole la carte bancaire de son père.",
        boldText: "Une fois",
        isCorrect: false,
      },
      {
        id: "u",
        label: "Une fois, il a volé la carte bancaire de son père.",
        boldText: "Une fois",
        isCorrect: true,
      },
    ],
  },

  {
    id: 8,

    question: "Quelle phrase correspond à cette image ?",

    image: "/images/courses/elementary2/activity5/exercice2/q-8.png",

    teacherImage: "/images/teachers/viviane.png",

    teacherAudioQuestion:
      "/audios/courses/elementary2/activity5/exercise-2/q-8.mp3",

    choices: [
      {
        id: "v",
        label:
          "Tous les jours, il s'est battu à l'école avec ses petits camarades.",
        boldText: "Tous les jours",
        isCorrect: false,
      },
      {
        id: "w",
        label:
          "Tous les jours, il va se battre à l'école avec ses petits camarades.",
        boldText: "Tous les jours",
        isCorrect: false,
      },
      {
        id: "x",
        label: "Tous les jours, il se bat à l'école avec ses petits camarades.",
        boldText: "Tous les jours",
        isCorrect: true,
      },
    ],
  },
];
