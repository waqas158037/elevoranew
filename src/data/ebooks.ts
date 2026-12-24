export type Shelf = "Language and communication" | "Personal development" | "Well-being" | "Faith and meaning";

export interface Ebook {
  slug: string;
  /** "collection" is a planned category. "title" is a real, individual e-book. */
  kind: "collection" | "title";
  title: string;
  shelf: Shelf;
  summary: string;
  description: string;
  contents: string[];
  author?: string;
  price?: { amount: number; currency: string };
  pages?: number;
  /** Cover colours, from the brand palette. */
  cover: "navy" | "teal" | "gold" | "ivory";
}

export const shelves: Shelf[] = [
  "Language and communication",
  "Personal development",
  "Well-being",
  "Faith and meaning",
];

/**
 * No individual titles have been supplied yet, so the library lists the six confirmed categories.
 * To sell a real e-book, add an entry with kind "title" and a price. It then gets a product page
 * at /books/<slug>, an "Add to cart" button, and the cart appears in the header.
 */
const catalogue: Ebook[] = [
  {
    slug: "english-learning-and-writing-guides",
    kind: "collection",
    title: "English Learning and Writing Guides",
    shelf: "Language and communication",
    summary: "Reference guides for grammar, vocabulary and clear writing.",
    description:
      "Guides to keep beside you while you study or write, for looking something up quickly or working through a topic from the start.",
    contents: ["Grammar and usage", "Vocabulary building", "Planning, drafting and editing"],
    cover: "navy",
  },
  {
    slug: "communication-and-public-speaking-workbooks",
    kind: "collection",
    title: "Communication and Public Speaking Workbooks",
    shelf: "Language and communication",
    summary: "Exercises for preparing talks and handling conversations.",
    description:
      "Workbooks with space to plan, rehearse and reflect, for people who learn to speak well by doing it.",
    contents: ["Preparing a talk", "Practice exercises", "Reflection after speaking"],
    cover: "teal",
  },
  {
    slug: "self-development-and-habit-building-guides",
    kind: "collection",
    title: "Self-Development and Habit-Building Guides",
    shelf: "Personal development",
    summary: "Practical reading on habits, discipline and steady change.",
    description:
      "Short guides on changing one thing at a time, with ideas you can try in an ordinary week.",
    contents: ["Starting a habit", "Keeping it going", "Reviewing what works"],
    cover: "gold",
  },
  {
    slug: "emotional-well-being-resources",
    kind: "collection",
    title: "Emotional Well-being Resources",
    shelf: "Well-being",
    summary: "Gentle reading and prompts for understanding emotions.",
    description:
      "Educational reading and reflection prompts. These resources do not diagnose or treat any condition and do not replace professional care.",
    contents: ["Understanding emotions", "Reflection prompts", "Finding further support"],
    cover: "teal",
  },
  {
    slug: "islamic-learning-resources",
    kind: "collection",
    title: "Islamic Learning Resources",
    shelf: "Faith and meaning",
    summary: "Resources for study, reflection and understanding.",
    description:
      "Reading to accompany Qur’an study and personal reflection, for learners at different stages.",
    contents: ["Study companions", "Key terms explained", "Reflection pages"],
    cover: "navy",
  },
  {
    slug: "goal-setting-and-productivity-workbooks",
    kind: "collection",
    title: "Goal-Setting and Productivity Workbooks",
    shelf: "Personal development",
    summary: "Planners and worksheets for goals, weeks and priorities.",
    description:
      "Workbooks for turning intentions into plans, with pages for setting goals, planning weeks and looking back.",
    contents: ["Goal worksheets", "Weekly planning pages", "Progress reviews"],
    cover: "ivory",
  },
];

/** For testing the shop flow only (NEXT_PUBLIC_SAMPLE_EBOOK=1). Never set this on the live site. */
const sample: Ebook = {
  slug: "sample-title",
  kind: "title",
  title: "Sample Title (test only)",
  shelf: "Personal development",
  summary: "A test product for checking the cart.",
  description: "This is a test product and is not for sale.",
  contents: ["Test content"],
  price: { amount: 1, currency: "USD" },
  cover: "ivory",
};

export const ebooks: Ebook[] =
  process.env.NEXT_PUBLIC_SAMPLE_EBOOK === "1" ? [...catalogue, sample] : catalogue;

export const getEbook = (slug: string) => ebooks.find((b) => b.slug === slug);
export const canBuy = (b: Ebook) => b.kind === "title" && Boolean(b.price);
export const shopOpen = ebooks.some(canBuy);
