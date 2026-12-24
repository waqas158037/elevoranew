import type { DepartmentId } from "./departments";
import type { ImageId } from "./images";

export interface Course {
  slug: string;
  title: string;
  department: DepartmentId;
  image: ImageId;
  summary: string;
  overview: string[];
  /** Draft wording based on the course title. Elevora Global should check it against the real syllabus. */
  outcomes: string[];
  audience: string[];
  /** Confirmed facts only. Leave out anything not confirmed: the page then shows a placeholder. */
  free?: boolean;
  price?: { amount: number; currency: string };
  format?: string;
  duration?: string;
  requirements?: string;
  instructor?: { name: string; bio: string };
  certificate?: string;
}

export const courses: Course[] = [
  // Free Courses
  {
    slug: "quran-surah-tafseer",
    title: "Qur’an Surah Tafseer Courses",
    department: "free-courses",
    image: "quran-surah-tafseer",
    free: true,
    summary: "Study the meaning and context of selected surahs, one passage at a time.",
    overview: [
      "Many people can recite a surah long before they understand it. These courses slow down and look at what the words say, the setting they belong to and the guidance they offer.",
      "Each course takes a surah as its subject, so you can study one closely and return for another when you are ready.",
    ],
    outcomes: [
      "Follow the main themes of the surah being studied",
      "Understand key words and the context of the passage",
      "Reflect on how its guidance relates to daily life",
      "Build a steady habit of reading with understanding",
    ],
    audience: [
      "Anyone who wants to understand what they recite",
      "Learners new to tafseer",
      "Those returning to Qur’an study after a break",
    ],
  },
  {
    slug: "communication-skills",
    title: "Communication Skills Course",
    department: "free-courses",
    image: "communication-skills",
    free: true,
    summary: "Listen with attention, speak with care and handle everyday conversations well.",
    overview: [
      "Good communication is mostly small things done on purpose: listening to the end, choosing a plain word, asking before assuming.",
      "This introductory course covers those basics and gives you ways to practise them at home, among friends and at work.",
    ],
    outcomes: [
      "Listen in a way that helps the other person feel heard",
      "Put your point across simply and politely",
      "Notice what tone and body language are saying",
      "Approach a difficult conversation with a plan",
    ],
    audience: [
      "Anyone who finds conversations harder than they should be",
      "Students and first-time job seekers",
      "People who want a foundation before a longer course",
    ],
  },
  {
    slug: "self-care",
    title: "Self-Care Course",
    department: "free-courses",
    image: "self-care",
    free: true,
    summary: "Look after your energy, rest and attention with routines you can actually keep.",
    overview: [
      "Self-care is often sold as a treat. This course treats it as maintenance: sleep, rest, boundaries and the small routines that keep a person steady.",
      "You will look at your own week and choose a few changes that fit it. The course is educational and does not replace medical or psychological care.",
    ],
    outcomes: [
      "Recognise early signs that you are running low",
      "Plan rest as part of the week, not as a reward",
      "Set simple boundaries around time and attention",
      "Write a self-care plan that suits your own life",
    ],
    audience: [
      "People with busy homes, studies or jobs",
      "Carers and parents who tend to come last",
      "Anyone starting to take their well-being seriously",
    ],
  },
  {
    slug: "spoken-english-practice",
    title: "Spoken English Practice Course",
    department: "free-courses",
    image: "spoken-english-practice",
    free: true,
    summary: "Regular speaking practice for learners who know some English but rarely use it aloud.",
    overview: [
      "Reading and grammar only take a speaker so far. Fluency comes from using the language, getting stuck and carrying on.",
      "This free course is about practice: everyday topics, useful phrases and repeated chances to speak.",
    ],
    outcomes: [
      "Hold short conversations on familiar topics",
      "Use common phrases without translating first",
      "Keep going when a word will not come",
      "Hear and correct your own frequent mistakes",
    ],
    audience: [
      "Learners with basic English who lack speaking practice",
      "Students preparing for a fuller spoken English course",
      "Anyone who feels shy about speaking",
    ],
  },

  // Mind Sciences
  {
    slug: "nlp-practitioner",
    title: "NLP Practitioner Course",
    department: "mind-sciences",
    image: "nlp-practitioner",
    summary: "Study neuro-linguistic programming: how language, attention and habit shape behaviour.",
    overview: [
      "Neuro-linguistic programming, or NLP, is a collection of ideas and techniques about how people use language and attention, and how patterns of behaviour form.",
      "This course introduces the core concepts and gives you structured ways to practise them in communication and self-reflection. It is an educational programme, not a form of therapy.",
    ],
    outcomes: [
      "Explain the main ideas and vocabulary of NLP",
      "Notice patterns in your own language and that of others",
      "Practise techniques for rapport, questioning and goal framing",
      "Consider the limits of NLP and use it responsibly",
    ],
    audience: [
      "Learners curious about language and behaviour",
      "Coaches, trainers and team leaders",
      "People who want a structured route into the subject",
    ],
  },
  {
    slug: "hypnotherapy",
    title: "Hypnotherapy Course",
    department: "mind-sciences",
    image: "hypnotherapy",
    summary: "An educational introduction to hypnosis, relaxation, suggestion and ethical practice.",
    overview: [
      "Hypnosis is widely misunderstood, partly because of how it appears on stage. This course looks at what it is, how relaxation and suggestion are used, and where its limits lie.",
      "Ethics and safety run through the whole subject, including when a person should be referred to a qualified health professional.",
    ],
    outcomes: [
      "Describe what hypnosis is and what it is not",
      "Understand how relaxation and suggestion are used",
      "Recognise ethical boundaries, consent and safety",
      "Know when a concern belongs with a health professional",
    ],
    audience: [
      "Learners with a serious interest in the subject",
      "Well-being practitioners widening their knowledge",
      "Anyone who wants an informed view of hypnosis",
    ],
  },
  {
    slug: "emotional-well-being",
    title: "Emotional Well-being Course",
    department: "mind-sciences",
    image: "emotional-well-being",
    summary: "Name what you feel, understand where it comes from and respond with more care.",
    overview: [
      "Emotions carry information, but it takes practice to read them. This course helps you put words to what you feel and see what tends to set it off.",
      "From there it moves to everyday skills for responding thoughtfully, both to yourself and to other people.",
    ],
    outcomes: [
      "Describe emotions with more precision",
      "Identify common triggers and patterns",
      "Practise calmer ways to respond under pressure",
      "Support others without taking everything on",
    ],
    audience: [
      "Anyone who wants to understand their emotions better",
      "Parents, teachers and carers",
      "People going through a period of change",
    ],
  },
  {
    slug: "understanding-stress-anxiety-depression",
    title: "Understanding Stress, Anxiety & Depression: Practical Coping and Support",
    department: "mind-sciences",
    image: "stress-anxiety-depression",
    summary: "Learn what these experiences are, how they differ and where support can be found.",
    overview: [
      "Stress, anxiety and depression are common, and they are often confused with one another. This course explains the differences in plain language.",
      "It covers practical coping approaches, how to support someone else, and how to seek professional help. It cannot diagnose or treat any condition.",
    ],
    outcomes: [
      "Tell stress, anxiety and depression apart in general terms",
      "Learn everyday coping approaches and when to use them",
      "Offer steady, respectful support to someone else",
      "Know when and how to look for professional help",
    ],
    audience: [
      "Anyone who wants clear, calm information",
      "Family and friends supporting someone",
      "Teachers, managers and community workers",
    ],
  },

  // Professional Growth
  {
    slug: "english-communication-skills",
    title: "English Communication Skills",
    department: "professional-growth",
    image: "english-communication",
    summary: "Use English with confidence in meetings, messages and everyday working life.",
    overview: [
      "Knowing English and communicating in it are different skills. This course brings speaking, listening, reading and writing together around real situations.",
      "The focus is on being understood: choosing the right level of formality, checking meaning and keeping a conversation moving.",
    ],
    outcomes: [
      "Take part in discussions and share your view",
      "Match your tone to the person and the setting",
      "Write short, clear messages",
      "Ask for clarification without embarrassment",
    ],
    audience: [
      "Professionals who use English at work",
      "University students",
      "Learners who want all-round improvement",
    ],
  },
  {
    slug: "spoken-english",
    title: "Spoken English",
    department: "professional-growth",
    image: "spoken-english",
    summary: "Build fluency, clearer pronunciation and the ease to speak without rehearsing.",
    overview: [
      "This course is about speaking: sounds, rhythm, vocabulary and the confidence to use them in the moment.",
      "It goes further than casual practice by working on specific habits that hold speakers back.",
    ],
    outcomes: [
      "Speak at greater length with fewer pauses",
      "Improve pronunciation, stress and rhythm",
      "Widen the vocabulary you use when speaking",
      "Tell a story, explain an idea and give an opinion",
    ],
    audience: [
      "Learners who understand more than they can say",
      "Job seekers preparing for interviews in English",
      "Anyone moving to an English-speaking setting",
    ],
  },
  {
    slug: "english-writing-skills",
    title: "English Writing Skills",
    department: "professional-growth",
    image: "english-writing",
    summary: "Write sentences, paragraphs and documents that a reader can follow first time.",
    overview: [
      "Clear writing starts with clear thinking. This course works from the sentence up: grammar that matters, paragraphs that hold together, and documents with a point.",
      "You will learn to edit as well as write, which is where most improvement happens.",
    ],
    outcomes: [
      "Plan a piece of writing before starting it",
      "Write correct, well-shaped sentences",
      "Organise paragraphs around a single idea",
      "Edit your own work for clarity and tone",
    ],
    audience: [
      "Students writing essays and applications",
      "Professionals who write emails and reports",
      "Learners who want firmer grammar",
    ],
  },
  {
    slug: "ielts-preparation",
    title: "IELTS Preparation",
    department: "professional-growth",
    image: "ielts-preparation",
    summary: "Prepare for all four papers: Listening, Reading, Writing and Speaking.",
    overview: [
      "IELTS tests your English and your familiarity with the test itself. This course works on both, paper by paper.",
      "You will learn what each task asks for, how to use the time and how to judge your own answers. No course can promise a particular band score.",
    ],
    outcomes: [
      "Understand the format of each of the four papers",
      "Use a clear approach for each question type",
      "Manage your time under test conditions",
      "Identify the areas that need the most practice",
    ],
    audience: [
      "Candidates preparing for their first test",
      "Those planning to retake it",
      "Applicants for study, work or migration",
    ],
  },
  {
    slug: "english-for-business",
    title: "English for Business",
    department: "professional-growth",
    image: "english-for-business",
    summary: "The language of meetings, emails, negotiation and working relationships.",
    overview: [
      "Business English has its own conventions, and much of it is about judgement: how direct to be, how to disagree, how to follow up.",
      "This course practises the language through the situations where it is used.",
    ],
    outcomes: [
      "Contribute to and lead meetings in English",
      "Write professional emails, proposals and summaries",
      "Negotiate and disagree with courtesy",
      "Use business vocabulary accurately",
    ],
    audience: [
      "Professionals working with international colleagues",
      "Business owners and freelancers",
      "Graduates starting their careers",
    ],
  },
  {
    slug: "creative-writing",
    title: "Creative Writing in English",
    department: "professional-growth",
    image: "creative-writing",
    summary: "Find your voice through stories, scenes and close attention to language.",
    overview: [
      "Creative writing rewards observation. This course looks at how stories are built, how characters come alive and how a sentence creates a mood.",
      "It is practical throughout, with short pieces that you draft, share if you wish, and revise.",
    ],
    outcomes: [
      "Generate and develop ideas for writing",
      "Shape a scene with character, setting and dialogue",
      "Use description with restraint",
      "Revise a draft with a reader in mind",
    ],
    audience: [
      "New writers who want structure",
      "English learners who enjoy language",
      "Anyone with a story they keep meaning to write",
    ],
  },
  {
    slug: "public-speaking",
    title: "Public Speaking and Presentation Skills",
    department: "professional-growth",
    image: "public-speaking",
    summary: "Prepare a talk, manage nerves and hold a room’s attention.",
    overview: [
      "Most of a good talk happens before anyone hears it. This course covers how to find your message, structure it and support it with slides that help.",
      "Then it turns to delivery: voice, pace, presence and what to do with nerves.",
    ],
    outcomes: [
      "Shape a talk around one clear message",
      "Open and close with purpose",
      "Use voice, pause and eye contact well",
      "Answer questions calmly",
    ],
    audience: [
      "Professionals who present at work",
      "Students and teachers",
      "Anyone who avoids speaking in front of others",
    ],
  },

  // Life Courses
  {
    slug: "becoming-a-disciplined-person",
    title: "Becoming a Disciplined Person",
    department: "life-courses",
    image: "disciplined-person",
    summary: "Rely less on motivation and more on routines that hold on ordinary days.",
    overview: [
      "Discipline is less about force than design. When the next step is small, obvious and expected, it is far more likely to happen.",
      "This course helps you choose a few commitments, remove what gets in their way and recover quickly when you slip.",
    ],
    outcomes: [
      "Choose commitments that match your priorities",
      "Break a habit into a step small enough to repeat",
      "Shape your surroundings to support it",
      "Return to a routine after missing a day",
    ],
    audience: [
      "People who start well and struggle to continue",
      "Students managing their own time",
      "Anyone rebuilding a routine",
    ],
  },
  {
    slug: "goal-setting",
    title: "Effective Goal Setting and Goal Achievement",
    department: "life-courses",
    image: "goal-setting",
    summary: "Turn a vague intention into a plan with a first step and a way to track it.",
    overview: [
      "Goals fail for ordinary reasons: too many, too vague, or never written down. This course deals with each of these.",
      "You will leave with a small number of goals, a plan for each and a simple review habit to keep them alive.",
    ],
    outcomes: [
      "Decide which goals deserve your attention now",
      "Write goals that are specific and realistic",
      "Break each one into milestones",
      "Review progress and adjust without giving up",
    ],
    audience: [
      "Anyone at the start of a new chapter",
      "Students and early-career professionals",
      "People with many ideas and little follow-through",
    ],
  },
  {
    slug: "managing-relationships",
    title: "Managing Relationships",
    department: "life-courses",
    image: "managing-relationships",
    summary: "Build trust, set boundaries and handle disagreement with the people who matter.",
    overview: [
      "Relationships shape our days more than almost anything else, yet few of us are taught how to look after them.",
      "This course looks at trust, expectations, boundaries and repair, in families, friendships and at work.",
    ],
    outcomes: [
      "Recognise what builds and what wears down trust",
      "Express needs and expectations clearly",
      "Set boundaries with respect",
      "Work through conflict and repair afterwards",
    ],
    audience: [
      "Anyone who wants healthier relationships",
      "Couples, parents and families",
      "People who lead or work closely with others",
    ],
  },
  {
    slug: "work-life-balance",
    title: "The Art of Work-Life Balance",
    department: "life-courses",
    image: "work-life-balance",
    summary: "Make deliberate choices about where your hours and energy go.",
    overview: [
      "Balance rarely means equal hours. It means knowing what matters in this season of life and protecting it.",
      "This course helps you see where your time goes now, decide what should change and have the conversations that make it possible.",
    ],
    outcomes: [
      "Map how you spend your time and energy",
      "Define what balance means for you",
      "Create clear endings to the working day",
      "Discuss workload and expectations with others",
    ],
    audience: [
      "Professionals who rarely switch off",
      "People who work from home",
      "Parents combining work and family",
    ],
  },
  {
    slug: "time-management",
    title: "Time Management",
    department: "life-courses",
    image: "time-management",
    summary: "Plan a realistic day, protect your focus and finish what you start.",
    overview: [
      "A full calendar is not the same as a good day. This course begins with priorities and only then turns to schedules and tools.",
      "You will practise planning a week, estimating honestly and dealing with interruptions.",
    ],
    outcomes: [
      "Separate what is urgent from what is important",
      "Plan a day that fits the hours available",
      "Protect time for focused work",
      "Reduce procrastination and interruptions",
    ],
    audience: [
      "Students balancing several subjects",
      "Professionals with competing demands",
      "Anyone who ends the day wondering where it went",
    ],
  },
  {
    slug: "5-am-club",
    title: "The 5 AM Club: Building a Purposeful Morning Routine",
    department: "life-courses",
    image: "five-am-club",
    summary: "Design an early start that suits your life and gives the day a direction.",
    overview: [
      "An early morning can offer something the rest of the day does not: quiet. This course is about using that time with intention.",
      "It covers the evening before as well as the morning itself, because a good start depends on enough sleep.",
    ],
    outcomes: [
      "Design a morning routine around your own priorities",
      "Shift your wake-up time gradually",
      "Prepare the evening before and protect your sleep",
      "Adapt the routine when life gets in the way",
    ],
    audience: [
      "People who want a calmer start",
      "Anyone looking for time to read, reflect or exercise",
      "Learners who enjoy a structured challenge",
    ],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const coursesIn = (department: DepartmentId) =>
  courses.filter((c) => c.department === department);

export const featuredSlugs = [
  "public-speaking",
  "emotional-well-being",
  "quran-surah-tafseer",
  "time-management",
  "spoken-english",
];
