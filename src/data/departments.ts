import type { ImageId } from "./images";

export type DepartmentId = "free-courses" | "mind-sciences" | "professional-growth" | "life-courses";

export interface Department {
  id: DepartmentId;
  name: string;
  /** Wording supplied by Elevora Global. */
  description: string;
  headline: string;
  intro: string;
  image: ImageId;
  metaDescription: string;
}

/** The department id is also its URL: /free-courses, /mind-sciences and so on. */
export const departments: Department[] = [
  {
    id: "free-courses",
    name: "Free Courses",
    description: "Accessible introductory learning and community engagement.",
    headline: "Start learning without paying a thing.",
    intro:
      "Four introductory courses, open to anyone. They are a good way to try Elevora, meet a subject for the first time, or return to one you left behind.",
    image: "free-courses",
    metaDescription:
      "Free introductory courses from Elevora Global: Qur’an Surah Tafseer, communication skills, self-care and spoken English practice.",
  },
  {
    id: "mind-sciences",
    name: "Mind Sciences",
    description:
      "Explore mindset, emotional awareness, and well-being through structured educational programmes.",
    headline: "Understand your mind a little better.",
    intro:
      "Structured programmes on how we think, feel and respond. They are for learners who are curious about themselves and for those who support other people.",
    image: "mind-sciences",
    metaDescription:
      "Educational programmes in NLP, hypnotherapy, emotional well-being and understanding stress, anxiety and depression from Elevora Global.",
  },
  {
    id: "professional-growth",
    name: "Professional Growth",
    description: "Strengthen communication, language proficiency, and career-related abilities.",
    headline: "Say it clearly. Write it well. Be understood.",
    intro:
      "Seven courses in English and communication for study, work and the moments when the right words matter.",
    image: "professional-growth",
    metaDescription:
      "Spoken English, IELTS preparation, writing, business English and public speaking courses from Elevora Global.",
  },
  {
    id: "life-courses",
    name: "Life Courses",
    description:
      "Develop practical skills, positive habits, discipline, and personal effectiveness.",
    headline: "Build habits that shape your future.",
    intro:
      "Six courses on the things that quietly decide how a life goes: your time, your goals, your habits and the people around you.",
    image: "life-courses",
    metaDescription:
      "Courses in discipline, goal setting, time management, relationships, work-life balance and morning routines from Elevora Global.",
  },
];

/** E-books sit beside the four course departments and have their own page. */
export const ebooksDepartment = {
  name: "E-books",
  description: "Discover downloadable resources for learning and personal growth.",
  href: "/e-books",
};

export const getDepartment = (id: string) => departments.find((d) => d.id === id);
