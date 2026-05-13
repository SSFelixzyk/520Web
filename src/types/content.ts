export type ProfileItem = {
  label: string;
  value: string;
  hiddenNote: string;
  accent: "mint" | "peach" | "blush" | "lemon" | "lavender";
};

export type FlavorItem = {
  surface: string;
  hidden: string;
};

export type SideEffect = {
  title: string;
  description: string;
  icon: "notebook" | "sparkle" | "heart" | "map" | "sushi";
};

export type Observation = {
  date: string;
  tag: string;
  title: string;
  description: string;
};

export type StoryCard = {
  title: string;
  text: string;
  sticker: string;
  easterEgg?: boolean;
};
