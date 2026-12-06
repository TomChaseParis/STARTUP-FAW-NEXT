
export type ClassificationCategory = {
  id: string;
  title: string;
  emoji?: string;
  color: "green" | "red" | "blue" | "amber";
};

export type ClassificationTask = {
  title: string;
  instruction: string;
  categories: ClassificationCategory[];
  categoryId: string;
};

export type ClassificationItem = {
  id: number;
  text: string;
  audio?: string;
  angelDemon: ClassificationTask;
  tense: ClassificationTask;
};

export type ClassificationData = {
  title: string;
  instruction: string;
  items: ClassificationItem[];
};
