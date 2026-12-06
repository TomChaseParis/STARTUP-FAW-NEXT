
import type {
  ClassificationCategory,
  ClassificationData,
  ClassificationItem,
} from "@/components/courses/types/classificationTypes";

const angelDemonCategories: ClassificationCategory[] = [
  {
    id: "angel",
    title: "Ange",
    emoji: "😇",
    color: "green",
  },
  {
    id: "demon",
    title: "Démon",
    emoji: "😈",
    color: "red",
  },
];

const tenseCategories: ClassificationCategory[] = [
  {
    id: "past",
    title: "Passé",
    emoji: "⏪",
    color: "blue",
  },
  {
    id: "present",
    title: "Présent",
    emoji: "📍",
    color: "green",
  },
  {
    id: "future",
    title: "Futur",
    emoji: "⏩",
    color: "amber",
  },
];

const angelDemonAnswers = [
  "angel",
  "angel",
  "demon",
  "angel",
  "angel",
  "angel",
  "demon",
  "angel",
  "demon",
  "demon",
  "demon",
  "demon",
] as const;

const tenseAnswers = [
  "future",
  "future",
  "past",
  "past",
  "present",
  "present",
  "present",
  "past",
  "future",
  "present",
  "past",
  "future",
] as const;

const sentences = [
  {
    text: "Samedi prochain, je vais inviter mes parents au restaurant.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-1.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-1.mp3",
  },
  {
    text: "Je vais acheter un cadeau à ma grand-mère.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-2.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-2.mp3",
  },
  {
    text: "Une fois, j'ai volé des vêtements dans une boutique.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-3.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-3.mp3",
  },
  {
    text: "Hier, j'ai donné 20 € à un mendiant dans la rue.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-4.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-4.mp3",
  },
  {
    text: "Tous les dimanches matin, je vais à l'église.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-5.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-5.mp3",
  },
  {
    text: "Je dis toujours « bonjour » à mes voisins quand je les croise dans mon immeuble.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-6.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-6.mp3",
  },
  {
    text: "Quand je vais au restaurant, je pars sans payer l'addition.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-7.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-7.mp3",
  },
  {
    text: "L'année dernière, j'ai adopté un chien abandonné.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-8.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-8.mp3",
  },
  {
    text: "Après-demain, je vais attaquer une banque.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-9.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-9.mp3",
  },
  {
    text: "Chez moi, je ne fais jamais la vaisselle.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-10.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-10.mp3",
  },
  {
    text: "Ça fait trois mois que je ne me suis pas douché.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-11.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-11.mp3",
  },
  {
    text: "Cette nuit, je vais réveiller tout l'immeuble en mettant la musique à fond.",
    angelDemonAudio: "/audios/courses/elementary2/activity5/exercise-3/angel-demon/q-12.mp3",
    tenseAudio: "/audios/courses/elementary2/activity5/exercise-3/tense/q-12.mp3",
  },
] as const;

const items: ClassificationItem[] = sentences.map(
  (sentence, index) => ({
    id: index + 1,
    text: sentence.text,
    audio: sentence.angelDemonAudio,
    angelDemon: {
      title: "Ange ou démon ?",
      instruction: "Identifie le comportement décrit.",
      categories: angelDemonCategories,
      categoryId: angelDemonAnswers[index],
    },
    tense: {
      title: "Passé, présent ou futur ?",
      instruction: "Identifie le temps employé dans cette phrase.",
      categories: tenseCategories,
      categoryId: tenseAnswers[index],
    },
  }),
);

export const classificationData: ClassificationData = {
  title: "Ange ou démon ?",
  instruction:
    "Lis chaque phrase et réponds aux deux questions de classification.",
  items,
};
